import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { HeuristicPythonParser } from "./engine/astInspector.js";
import {
  applyManualDecay,
  createInitialSyntaxProfile,
  evaluateSyntaxAssistance,
} from "./engine/syntaxEngine.js";
import type {
  LanguageSyntaxProfile,
  SyntaxErrorEvent,
} from "../../shared/syntaxTypes.js";

const readline = createInterface({ input: stdin, output: stdout });
const input = readline[Symbol.asyncIterator]();

async function readLine(prompt: string): Promise<string> {
  stdout.write(prompt);
  const result = await input.next();
  if (result.done) throw new Error("Input ended before the demo was complete.");
  return result.value;
}

async function readCode(label: string): Promise<string> {
  console.log(`\n${label} (enter .done on its own line when finished):`);
  const lines: string[] = [];
  while (true) {
    const line = await readLine("| ");
    if (line === ".done") return lines.join("\n");
    lines.push(line);
  }
}

function createDemoProfile(mode: string): LanguageSyntaxProfile {
  if (mode === "1") return createInitialSyntaxProfile("demo-user", 0.3);
  if (mode === "2") return createInitialSyntaxProfile("demo-user", 0.55);
  if (mode === "3") return createInitialSyntaxProfile("demo-user", 0.8);
  if (mode === "4") {
    const profile = applyManualDecay(
      createInitialSyntaxProfile("demo-user", 0.8),
      0.12,
      "symbols",
    );
    const mistake: SyntaxErrorEvent = {
      token: ":",
      astContext: "If",
      line: 1,
      timestamp: new Date().toISOString(),
    };
    return {
      ...profile,
      buckets: {
        ...profile.buckets,
        symbols: {
          ...profile.buckets.symbols,
          recentMistakes: [mistake],
        },
      },
    };
  }
  throw new Error("Choose 1, 2, 3, or 4.");
}

async function main(): Promise<void> {
  console.log("SkillLayer Syntax v1 — local interactive demo");
  console.log("1. Novice  2. Developing  3. Mastered  4. Mastered, decaying");
  const mode = await readLine("Choose a profile [1-4]: ");
  const profile = createDemoProfile(mode.trim());
  const userPrompt = await readLine("\nWhat are you trying to write? ");
  const currentCode = await readCode("Paste your current Python editor buffer");
  const aiDraftCode = await readCode(
    "Optional: paste candidate AI-generated Python code (or .done to skip)",
  );
  const decision = evaluateSyntaxAssistance({
    profile,
    currentCode,
    userPrompt,
    ...(aiDraftCode.length > 0 ? { aiDraftCode } : {}),
  }, new HeuristicPythonParser());

  console.log("\n--- Governance decision ---");
  console.log(`Action: ${decision.action}`);
  console.log(
    `Tier: ${decision.updatedProfile.tier}; `
    + `score: ${decision.updatedProfile.compositeScore}; `
    + `decaying: ${decision.updatedProfile.isDecaying}`,
  );
  console.log("Bucket scores:", {
    symbols: decision.updatedProfile.buckets.symbols.score,
    keywords: decision.updatedProfile.buckets.keywords.score,
    indentation: decision.updatedProfile.buckets.indentation.score,
  });
  if (decision.diagnostics?.length) {
    console.log("Diagnostics:", decision.diagnostics);
  }
  if (decision.missingNodes?.length) {
    console.log("Missing syntax nodes:", decision.missingNodes);
  }
  if (decision.strippedTokens?.length) {
    console.log("Removed tokens for cloze practice:", decision.strippedTokens);
  }
  if (decision.permittedOutput !== undefined) {
    console.log("\n--- Permitted output ---");
    console.log(decision.permittedOutput || "(empty string)");
  } else {
    console.log("\nNo generated output permitted for this decision.");
  }
}

main()
  .catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(() => readline.close());
