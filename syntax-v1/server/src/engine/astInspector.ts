import type {
  AstNodeType,
  LanguageSyntaxProfile,
  ParseDiagnostic,
  ParseResult,
  PythonSyntaxParser,
  SyntaxBucketId,
  TokenSpan,
} from "../../../shared/syntaxTypes.js";

interface LexToken {
  text: string;
  kind: "identifier" | "punctuation" | "operator";
  line: number;
  start: number;
  end: number;
}

interface LexResult {
  tokens: LexToken[];
  diagnostics: ParseDiagnostic[];
}

const compoundKeywords = new Set([
  "def", "for", "if", "elif", "else", "while", "try", "except", "with", "class",
]);
const closeToOpen: Record<string, string> = { ")": "(", "]": "[", "}": "{" };

function diagnostic(
  bucket: SyntaxBucketId,
  message: string,
  token: string,
  line: number,
  astContext = "Module",
): ParseDiagnostic {
  return { bucket, message, token, astContext, line };
}

function lexPython(code: string): LexResult {
  const tokens: LexToken[] = [];
  const diagnostics: ParseDiagnostic[] = [];
  let index = 0;
  let line = 1;

  while (index < code.length) {
    const char = code[index];
    if (char === "\n") {
      line += 1;
      index += 1;
      continue;
    }
    if (char === " " || char === "\t" || char === "\r") {
      index += 1;
      continue;
    }
    if (char === "#") {
      while (index < code.length && code[index] !== "\n") index += 1;
      continue;
    }
    if (char === "'" || char === '"') {
      const quote = char;
      const triple = code.slice(index, index + 3) === quote.repeat(3);
      const width = triple ? 3 : 1;
      const start = index;
      const startLine = line;
      index += width;
      let closed = false;
      while (index < code.length) {
        if (code[index] === "\\") {
          if (code[index + 1] === "\n") line += 1;
          index += Math.min(2, code.length - index);
          continue;
        }
        if (code[index] === "\n") {
          if (!triple) break;
          line += 1;
          index += 1;
          continue;
        }
        if (code.slice(index, index + width) === quote.repeat(width)) {
          index += width;
          closed = true;
          break;
        }
        index += 1;
      }
      if (!closed) {
        diagnostics.push(diagnostic(
          "symbols",
          "Unclosed string literal.",
          quote,
          startLine,
        ));
        if (!triple && index < code.length && code[index] === "\n") {
          line += 1;
          index += 1;
        }
      }
      if (index <= start) index = start + width;
      continue;
    }
    if (/[A-Za-z_]/.test(char)) {
      const start = index;
      while (index < code.length && /[A-Za-z0-9_]/.test(code[index])) index += 1;
      tokens.push({
        text: code.slice(start, index),
        kind: "identifier",
        line,
        start,
        end: index,
      });
      continue;
    }
    if ("()[]{}:".includes(char)) {
      tokens.push({
        text: char,
        kind: "punctuation",
        line,
        start: index,
        end: index + 1,
      });
      index += 1;
      continue;
    }
    if ("=<>!+-*/%@&|^~".includes(char)) {
      const start = index;
      while (
        index + 1 < code.length
        && "=<>!".includes(code[index + 1])
        && "=<>!".includes(code[index])
      ) {
        index += 1;
      }
      index += 1;
      tokens.push({
        text: code.slice(start, index),
        kind: "operator",
        line,
        start,
        end: index,
      });
      continue;
    }
    index += 1;
  }
  return { tokens, diagnostics };
}

function classifyToken(token: LexToken, lineTokens: LexToken[]): TokenSpan | undefined {
  const first = lineTokens[0]?.text;
  let bucket: SyntaxBucketId;
  let astContext: TokenSpan["astContext"] = "Module";

  if (token.text === ":") {
    bucket = "symbols";
    if (first === "def") astContext = "FunctionDef";
    else if (first === "for") astContext = "For";
    else if (first === "if" || first === "elif") astContext = "If";
  } else if (["def", "for", "if", "elif"].includes(token.text)) {
    bucket = "keywords";
    astContext = token.text === "def"
      ? "FunctionDef"
      : token.text === "for" ? "For" : "If";
  } else {
    return undefined;
  }

  return {
    token: token.text,
    bucket,
    astContext,
    line: token.line,
    startOffset: token.start,
    endOffset: token.end,
  };
}

/** Provides deterministic lexical checks and a deliberately small Python skeleton. */
export class HeuristicPythonParser implements PythonSyntaxParser {
  parse(code: string): ParseResult {
    const lexed = lexPython(code);
    const diagnostics = [...lexed.diagnostics];
    const byLine = new Map<number, LexToken[]>();
    for (const token of lexed.tokens) {
      const lineTokens = byLine.get(token.line) ?? [];
      lineTokens.push(token);
      byLine.set(token.line, lineTokens);
    }

    const presentNodes = new Set<AstNodeType>();
    const strippableTokens: TokenSpan[] = [];
    const delimiterStack: LexToken[] = [];
    for (const token of lexed.tokens) {
      if (token.text in closeToOpen) {
        const opener = delimiterStack.pop();
        if (!opener || opener.text !== closeToOpen[token.text]) {
          diagnostics.push(diagnostic(
            "symbols",
            `Mismatched closing delimiter '${token.text}'.`,
            token.text,
            token.line,
          ));
          if (opener) delimiterStack.push(opener);
        }
      } else if ("([{".includes(token.text) && token.kind === "punctuation") {
        delimiterStack.push(token);
      }
      const span = classifyToken(token, byLine.get(token.line) ?? []);
      if (span) strippableTokens.push(span);
    }
    for (const opener of delimiterStack) {
      diagnostics.push(diagnostic(
        "symbols",
        `Unclosed delimiter '${opener.text}'.`,
        opener.text,
        opener.line,
      ));
    }

    let previousIndent = 0;
    let previousWasHeader = false;
    const indentationLevels = [0];
    for (const [lineNumber, rawLine] of code.split("\n").entries()) {
      const content = rawLine.replace(/#.*$/, "");
      if (!content.trim()) continue;
      const indentText = content.match(/^[ \t]*/)?.[0] ?? "";
      const spaces = (indentText.match(/ /g) ?? []).length;
      const tabs = (indentText.match(/\t/g) ?? []).length;
      const indent = [...indentText].reduce(
        (column, char) => char === "\t" ? column + 8 - (column % 8) : column + 1,
        0,
      );
      const lineTokens = byLine.get(lineNumber + 1) ?? [];
      const first = lineTokens[0]?.text;
      const isHeader = first !== undefined && compoundKeywords.has(first);

      if (spaces > 0 && tabs > 0) {
        diagnostics.push(diagnostic(
          "indentation",
          "Do not mix tabs and spaces for indentation.",
          "indentation",
          lineNumber + 1,
        ));
      }
      if (previousWasHeader && indent <= previousIndent) {
        diagnostics.push(diagnostic(
          "indentation",
          "Expected an indented block after the compound statement.",
          "indentation",
          lineNumber + 1,
        ));
      }
      if (indent > previousIndent && !previousWasHeader) {
        diagnostics.push(diagnostic(
          "indentation",
          "Unexpected indentation level.",
          "indentation",
          lineNumber + 1,
        ));
      }
      if (indent < previousIndent) {
        while (indentationLevels.length > 1
          && indentationLevels[indentationLevels.length - 1] > indent) {
          indentationLevels.pop();
        }
        if (indentationLevels[indentationLevels.length - 1] !== indent) {
          diagnostics.push(diagnostic(
            "indentation",
            "Dedent does not match a previous indentation level.",
            "indentation",
            lineNumber + 1,
          ));
          indentationLevels.push(indent);
        }
      } else if (indent > previousIndent) {
        indentationLevels.push(indent);
      }

      const trimmed = content.trimStart();
      const tokenTexts = lineTokens.map(({ text }) => text);
      const colonIndex = tokenTexts.lastIndexOf(":");
      if (first && compoundKeywords.has(first) && colonIndex === -1) {
        diagnostics.push(diagnostic(
          "symbols",
          `Compound statement '${first}' must end with a colon.`,
          ":",
          lineNumber + 1,
          first,
        ));
      }
      if (
        (first === "if" || first === "elif")
        && tokenTexts.some((text, index) =>
          text === "="
          && tokenTexts[index - 1] !== "="
          && tokenTexts[index + 1] !== "="
        )
      ) {
        diagnostics.push(diagnostic(
          "symbols",
          "Use a comparison operator, not assignment, in a condition.",
          "=",
          lineNumber + 1,
          first,
        ));
      }

      if (/^else\s+if\b/.test(trimmed)) {
        diagnostics.push(diagnostic(
          "keywords",
          "Use 'elif' instead of 'else if'.",
          "else if",
          lineNumber + 1,
        ));
      } else if (/^function\b/.test(trimmed)) {
        diagnostics.push(diagnostic(
          "keywords",
          "Use 'def' to define a Python function.",
          "function",
          lineNumber + 1,
        ));
      } else if (/^foreach\b/.test(trimmed)) {
        diagnostics.push(diagnostic(
          "keywords",
          "Use 'for' to start a Python loop.",
          "foreach",
          lineNumber + 1,
        ));
      } else if (first === "for") {
        const inIndex = tokenTexts.indexOf("in", 1);
        if (inIndex === -1 || inIndex > colonIndex && colonIndex !== -1) {
          diagnostics.push(diagnostic(
            "keywords",
            "A for statement needs 'in' and an iterable.",
            "for",
            lineNumber + 1,
          ));
        }
      }

      if (first === "def") presentNodes.add("FunctionDef");
      if (first === "for") presentNodes.add("For");
      if (first === "if" || first === "elif") presentNodes.add("If");
      if (first === "pass") presentNodes.add("Pass");
      if (
        tokenTexts.includes("for")
        && (tokenTexts.includes("(") || tokenTexts.includes("[") || tokenTexts.includes("{"))
        && first !== "for"
      ) {
        presentNodes.add("comprehension");
      }
      if (
        tokenTexts.includes("if")
        && presentNodes.has("comprehension")
        && first !== "if"
        && first !== "elif"
      ) {
        presentNodes.add("comprehension_if");
      }

      previousIndent = indent;
      previousWasHeader = isHeader;
    }

    return {
      isValid: diagnostics.length === 0,
      diagnostics,
      presentNodes: [...presentNodes],
      strippableTokens,
    };
  }
}

/** Extracts the syntax structures explicitly suggested by a natural-language prompt. */
export function extractRequiredNodes(
  prompt: string,
  override?: AstNodeType[],
): AstNodeType[] {
  if (override !== undefined) return [...override];
  const requirements: AstNodeType[] = [];
  if (/\b(function|def|method|helper)\b/i.test(prompt)) {
    requirements.push("FunctionDef");
  }
  if (
    /\b(loop|iterate|each|for|filter(?:s|ed|ing)?|sum(?:s|med|ming)?|map)\b/i
      .test(prompt)
  ) {
    requirements.push("For");
  }
  if (/\b(if|condition|check|filter|active|when|whether)\b/i.test(prompt)) {
    requirements.push("If");
  }
  return requirements;
}

/** Checks required syntax structures while accepting equivalent comprehensions. */
export function verifySkeleton(
  parseResult: ParseResult,
  requiredNodes: AstNodeType[],
): { valid: boolean; missingNodes: AstNodeType[] } {
  const present = new Set(parseResult.presentNodes);
  const bypass = requiredNodes.length > 0
    && (present.size === 0 || [...present].every((node) => node === "Pass"));
  const equivalents: Record<AstNodeType, AstNodeType[]> = {
    FunctionDef: ["FunctionDef"],
    For: ["For", "comprehension"],
    If: ["If", "comprehension_if"],
    comprehension: ["comprehension"],
    comprehension_if: ["comprehension_if"],
    Pass: ["Pass"],
  };
  const missingNodes = requiredNodes.filter((required) =>
    bypass || !equivalents[required].some((node) => present.has(node))
  );
  return { valid: missingNodes.length === 0, missingNodes };
}

/** Removes exact code-token spans to reinforce recently weakened syntax. */
export function applyTargetedCloze(
  code: string,
  parseResult: ParseResult,
  profile: LanguageSyntaxProfile,
  maxBlanks = 2,
): { clozeCode: string; strippedTokens: TokenSpan[] } {
  if (!Number.isInteger(maxBlanks) || maxBlanks <= 0) {
    return { clozeCode: code, strippedTokens: [] };
  }
  const recentMistakes = Object.values(profile.buckets)
    .flatMap((bucket) => bucket.recentMistakes)
    .sort((a, b) => b.timestamp.localeCompare(a.timestamp));
  const tokenRank = new Map<string, number>();
  for (const mistake of recentMistakes) {
    if (!tokenRank.has(mistake.token)) tokenRank.set(mistake.token, tokenRank.size);
  }
  const candidates = parseResult.strippableTokens.filter((span) =>
    span.startOffset >= 0
    && span.endOffset <= code.length
    && span.startOffset < span.endOffset
    && code.slice(span.startOffset, span.endOffset) === span.token
  );
  const matchingHistory = candidates.filter((span) => tokenRank.has(span.token));
  const preferred = matchingHistory.length > 0
    ? matchingHistory.sort((a, b) =>
      tokenRank.get(a.token)! - tokenRank.get(b.token)!
      || a.startOffset - b.startOffset
    )
    : candidates.filter((span) => [":", "if", "for"].includes(span.token))
      .sort((a, b) =>
        [":", "if", "for"].indexOf(a.token)
          - [":", "if", "for"].indexOf(b.token)
        || a.startOffset - b.startOffset
      );
  const selected: TokenSpan[] = [];
  for (const candidate of preferred) {
    if (selected.length >= maxBlanks) break;
    if (selected.some((span) =>
      candidate.startOffset < span.endOffset && span.startOffset < candidate.endOffset
    )) continue;
    selected.push(candidate);
  }
  const strippedTokens = [...selected].sort((a, b) => b.startOffset - a.startOffset);
  let clozeCode = code;
  for (const span of strippedTokens) {
    clozeCode = clozeCode.slice(0, span.startOffset)
      + clozeCode.slice(span.endOffset);
  }
  return { clozeCode, strippedTokens };
}
