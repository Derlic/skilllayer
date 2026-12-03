# Technical Specification: SkillLayer Python Syntax Competence & Governance Engine

## 1. Objective & Scope
Implement a deterministic, TypeScript-based **Syntax Competence & Governance Engine** for SkillLayer (an adaptive AI coding assistant governor in VS Code). 

* **Strict Domain Boundary:** Syntax competence is isolated strictly to **lexing and parsing mechanics** (`indentation`, `symbols` / delimiters, and reserved `keywords`). High-level algorithmic or control-flow logic is explicitly out of scope.
* **Determinism First:** Syntax error classification, structural skeleton verification, and cloze-deletion token stripping must execute deterministically via AST/token inspection without LLM calls.
* **Code Style:** Write pure, modular TypeScript functions (<90 char line width where practical). Include brief JSDoc comments referencing relevant educational/cognitive foundations (e.g., Corbett & Anderson 1994 for knowledge tracing, Bjork 1994 for desirable difficulties) on core engine functions.

---

## 2. File Structure & Deliverables
Create the following four modules:
1. `shared/syntaxTypes.ts` — Shared TypeScript interfaces, types, and parser abstraction.
2. `server/src/engine/astInspector.ts` — Deterministic Python AST/token inspector, skeleton matcher, and AST-span cloze stripper (plus a pure-TypeScript `HeuristicPythonParser` implementation so tests run without native C++ `tree-sitter` bindings).
3. `server/src/engine/syntaxEngine.ts` — Profile state manager, bounded score updater, manual decay simulator, and tier-based governance policy engine.
4. `server/src/engine/__tests__/syntaxEngine.test.ts` — Comprehensive unit test suite verifying all tiers, bucket-isolated penalties, skeleton gatekeeping, and decay cloze reinforcement.

---

## 3. Data Model (`shared/syntaxTypes.ts`)

```typescript
export type SyntaxBucketId = 'indentation' | 'symbols' | 'keywords';

export type AstNodeType =
  | 'FunctionDef'
  | 'For'
  | 'If'
  | 'comprehension'
  | 'comprehension_if'
  | 'Pass';

export interface TokenSpan {
  token: string;           // e.g., ":", "def", "for", "if"
  bucket: SyntaxBucketId;
  astContext: AstNodeType | 'Module';
  line: number;            // 1-indexed
  startOffset: number;     // 0-indexed character offset in source
  endOffset: number;       // Exclusive character offset in source
}

export interface SyntaxErrorEvent {
  token: string;
  astContext: string;
  line: number;
  timestamp: string;       // ISO-8601
}

export interface SyntaxBucket {
  id: SyntaxBucketId;
  score: number;           // Clamped [0.0, 1.0]
  weight: number;          // symbols: 0.5, keywords: 0.3, indentation: 0.2
  lastPracticedAt: string;
  recentMistakes: SyntaxErrorEvent[]; // Capped ring buffer (max 5 items)
}

export interface LanguageSyntaxProfile {
  userId: string;
  language: 'python';
  buckets: Record<SyntaxBucketId, SyntaxBucket>;
  compositeScore: number;  // Weighted sum: sum(bucket.score * bucket.weight)
  tier: 'novice' | 'developing' | 'mastered';
  hasAchievedMastery: boolean; // Sticky flag set true once compositeScore >= 0.75
  isDecaying: boolean;     // True if hasAchievedMastery && (compositeScore < 0.70 || any bucket < 0.70)
}

export interface ParseDiagnostic {
  bucket: SyntaxBucketId;
  message: string;
  token: string;
  astContext: string;
  line: number;
}

export interface ParseResult {
  isValid: boolean;
  diagnostics: ParseDiagnostic[];
  presentNodes: AstNodeType[];
  strippableTokens: TokenSpan[]; // Exact delimiter/keyword spans outside strings/comments
}

export interface PythonSyntaxParser {
  parse(code: string): ParseResult;
}

export type GovernanceAction =
  | 'ALLOW_ESSENTIALS_LESSON'      // Tier 1 (< 0.25) or explicit lesson request
  | 'BLOCK_FIX_ERRORS'             // Tier 2/3 with active syntax errors in editor
  | 'REQUIRE_SKELETON_PSEUDOCODE'  // Tier 2 valid buffer, but missing/irrelevant skeleton
  | 'DECAY_CLOZE_PRACTICE'         // Mastered user in decay (< 0.70): return code minus 1-2 tokens
  | 'FULL_AUTONOMY';               // Mastered user (!isDecaying): unrestricted generation

export interface GovernanceRequest {
  profile: LanguageSyntaxProfile;
  currentCode: string;
  userPrompt: string;
  aiDraftCode?: string;            // Full AI-generated candidate code (used in Tier 3 / Decay)
  explicitLessonRequested?: boolean;
  requiredNodesOverride?: AstNodeType[];
}

export interface GovernanceDecision {
  action: GovernanceAction;
  updatedProfile: LanguageSyntaxProfile;
  permittedOutput?: string;        // Pseudocode comments, cloze-stripped code, or full AI code
  diagnostics?: ParseDiagnostic[];
  missingNodes?: AstNodeType[];
  strippedTokens?: TokenSpan[];
}
```

---

## 4. AST Inspector & Deterministic Rules (`server/src/engine/astInspector.ts`)

### 4.1 Deterministic Error Classification
Implement `HeuristicPythonParser implements PythonSyntaxParser` (scanning lines/tokens while ignoring string literals `'...'`, `"..."` and `#` comments) so the system works deterministically in pure TypeScript:
* **`indentation` Bucket:**
  * Compound headers (`def`, `for`, `if`, `elif`, `else`, `while`, `try`, `except`, `with`, `class`) followed by a non-empty line whose leading space count is `<=` the header's indentation.
  * Inconsistent indentation dedents that do not match any prior indentation level in the block stack, or mixed tabs/spaces.
* **`symbols` Bucket:**
  * Compound headers (`def`, `for`, `if`, `elif`, `else`, `while`, `try`, `except`, `with`, `class`) missing a trailing colon `:` (before any inline `#` comment).
  * Unclosed or mismatched delimiters (`(`, `)`, `[`, `]`, `{`, `}`) or unclosed string quotes (`'`, `"`).
  * Single assignment `=` used inside an `if` / `elif` condition header (e.g., `if x = 5:`).
* **`keywords` Bucket:**
  * Non-Python keyword substitutions at statement boundaries: `else if` (instead of `elif`), `function` (instead of `def`), `foreach` (instead of `for`), or `for <var>` missing `in`.

### 4.2 Prompt-to-AST-Node Requirement Extraction
Implement `extractRequiredNodes(prompt: string, override?: AstNodeType[]): AstNodeType[]`:
* If `override` is provided, return `override`.
* Otherwise, match case-insensitive keywords in `prompt`:
  * `/\b(function|def|method|helper)\b/` -> `'FunctionDef'`
  * `/\b(loop|iterate|each|for|filter|sum|map)\b/` -> `'For'`
  * `/\b(if|condition|check|filter|active|when|whether)\b/` -> `'If'`

### 4.3 Structural Skeleton Verification
Implement `verifySkeleton(parseResult: ParseResult, requiredNodes: AstNodeType[]): { valid: boolean; missingNodes: AstNodeType[] }`:
* Reject trivial bypasses: if `parseResult.presentNodes` only contains `'Pass'` (or is empty) while `requiredNodes.length > 0`, return `valid: false`.
* Evaluate node equivalence so idiomatic Python comprehensions satisfy loop/conditional requirements:
  * `'FunctionDef'` is satisfied by `'FunctionDef'`.
  * `'For'` is satisfied by `'For'` OR `'comprehension'`.
  * `'If'` is satisfied by `'If'` OR `'comprehension_if'`.
* Return `{ valid: missingNodes.length === 0, missingNodes }`.

### 4.4 Targeted Cloze Deletion (Decay Reinforcement)
Implement `applyTargetedCloze(code: string, parseResult: ParseResult, profile: LanguageSyntaxProfile, maxBlanks = 2): { clozeCode: string; strippedTokens: TokenSpan[] }`:
* Collect recent mistake tokens across buckets sorted by newest `timestamp` (e.g., `':'`, `'for'`, `'if'`, `'def'`).
* Filter `parseResult.strippableTokens` (which only contains exact character offsets outside strings/comments) to prioritize tokens matching `recentMistakes`. If no history matches, fall back to delimiter/keyword spans (`':'`, `'if'`, `'for'`).
* Select up to `maxBlanks` (default `2`) non-overlapping spans, sort descending by `startOffset`, and **delete those exact character ranges outright** (no placeholder text, so the developer types the missing token naturally and standard AST parsing validates completion).

---

## 5. Syntax Competence Engine (`server/src/engine/syntaxEngine.ts`)

### 5.1 Profile Initialization & Recalculation
* `createInitialSyntaxProfile(userId: string, initialScore = 0.30): LanguageSyntaxProfile`:
  * Initializes buckets with weights: `symbols: 0.5`, `keywords: 0.3`, `indentation: 0.2`, each starting at `initialScore`.
* `recalculateProfileState(profile: LanguageSyntaxProfile): LanguageSyntaxProfile`:
  * `compositeScore` = `round(symbols.score * 0.5 + keywords.score * 0.3 + indentation.score * 0.2, 4)`.
  * `hasAchievedMastery` = `profile.hasAchievedMastery || compositeScore >= 0.75`.
  * `isDecaying` = `hasAchievedMastery && (compositeScore < 0.70 || Object.values(buckets).some(b => b.score < 0.70))`.
  * `tier`:
    * `'novice'` if `compositeScore < 0.25`
    * `'mastered'` if `compositeScore >= 0.75 || (hasAchievedMastery && compositeScore >= 0.70)`
    * `'developing'` otherwise (`0.25 <= compositeScore < 0.75`)

### 5.2 Score Updates (Bounded Step Deltas)
Keep update functions pure and isolated so BKT (`updateBKT`) can drop in later:
* `recordSyntaxErrors(profile, diagnostics, timestamp)`:
  * Deduct `0.15` (clamped at `0.0`) **only** from each unique `SyntaxBucketId` present in `diagnostics`.
  * Push each `SyntaxErrorEvent` to that bucket's `recentMistakes` ring buffer (cap at 5 most recent).
* `recordValidPractice(profile, practicedBuckets: SyntaxBucketId[], timestamp)`:
  * Add `+0.10` (clamped at `1.0`) to each practiced bucket (`['symbols', 'keywords', 'indentation']` when a full skeleton or cloze completion passes).
* `applyManualDecay(profile, delta = 0.12, targetBucket?: SyntaxBucketId)`:
  * Subtracts `delta` from `targetBucket` (or all buckets if omitted) and calls `recalculateProfileState` to simulate time-based skill decay for demos and testing.

### 5.3 Governance Decision Loop (`evaluateSyntaxAssistance`)
Given a `GovernanceRequest` and `PythonSyntaxParser`:
1. **Parse Active Editor Buffer:** Run `parser.parse(currentCode)`.
2. **Tier 1 Check (Novice / Explicit Lesson):**
   * If `explicitLessonRequested === true` OR (`profile.tier === 'novice'` && `currentCode.trim() === ''`), return `ALLOW_ESSENTIALS_LESSON` with a concise Python syntax reference card (`def`, `for`, `if`, `:`, 4-space indentation).
3. **Syntax Error Gate (Applies to Tier 2 & Tier 3):**
   * If `!parseResult.isValid`:
     * Call `recordSyntaxErrors(profile, parseResult.diagnostics)`.
     * Return `BLOCK_FIX_ERRORS` with `updatedProfile` and `diagnostics` (blocks AI generation until fixed).
4. **Tier 2 Check (`developing` or `novice` with code):**
   * Extract `requiredNodes = extractRequiredNodes(userPrompt, requiredNodesOverride)`.
   * Run `verifySkeleton(parseResult, requiredNodes)`.
   * If `!valid`:
     * Return `REQUIRE_SKELETON_PSEUDOCODE` with `missingNodes` and comment-only pseudocode guidance (e.g., `# TODO: Define function header, loop over items, and check condition`).
   * If `valid`:
     * Call `recordValidPractice(profile, ['symbols', 'keywords', 'indentation'])`.
     * Return `FULL_AUTONOMY` (body unlocked) with `updatedProfile` and `permittedOutput: aiDraftCode`.
5. **Tier 3 Check (`mastered`):**
   * If `profile.isDecaying`:
     * If `aiDraftCode` is provided, run `applyTargetedCloze(aiDraftCode, parseResult, profile, 2)` and return `DECAY_CLOZE_PRACTICE` with `permittedOutput: clozeCode` and `strippedTokens`.
     * If the developer is submitting their completed cloze buffer (no `aiDraftCode` needed, `parseResult.isValid === true`), call `recordValidPractice` to restore scores >= 0.70, clearing `isDecaying` to `false`, and return `FULL_AUTONOMY`.
   * If `!profile.isDecaying`:
     * Return `FULL_AUTONOMY` with `permittedOutput: aiDraftCode`.

---

## 6. Verification & Unit Test Suite (`server/src/engine/__tests__/syntaxEngine.test.ts`)
Write unit tests covering these 7 concrete scenarios:
1. **Weighted Composite Calculation:** Verify `symbols` (`0.5`), `keywords` (`0.3`), and `indentation` (`0.2`) weights compute `compositeScore` accurately.
2. **Bucket-Isolated Penalty:** Passing `for order in orders\n    pass` (missing `:` on `for`) penalizes **only** `buckets.symbols` (`-0.15`), leaving `keywords` and `indentation` untouched, logs `':'` in `recentMistakes`, and returns `BLOCK_FIX_ERRORS`.
3. **Indentation & Keyword Classification:** Verify missing block indent triggers `indentation` penalty and `else if x:` triggers `keywords` penalty.
4. **Tier 2 Skeleton Gate & `pass`-Bypass Prevention:** For prompt `"Write a function that filters active orders and sums totals"`, submitting `pass` or `def sum_orders(orders):\n    pass` returns `REQUIRE_SKELETON_PSEUDOCODE` with `missingNodes: ['For', 'If']`.
5. **Tier 2 Valid Skeleton Unlock (Block & Comprehension):** Submitting valid `def`/`for`/`if` skeleton **or** valid `def` with generator comprehension `sum(o.total for o in orders if o.is_active)` unlocks generation and boosts bucket scores by `+0.10`.
6. **Decay Trigger & Targeted Cloze Stripping:** Starting from a mastered profile (`0.80`), calling `applyManualDecay` drops `symbols` below `0.70` and sets `isDecaying = true`. Requesting assistance returns `DECAY_CLOZE_PRACTICE` with `:` stripped from `aiDraftCode` (while preserving `:` inside any string literals like `"status: active"`).
7. **Decay Recovery:** Submitting the fixed cloze code with valid syntax boosts scores back >= 0.70, sets `isDecaying = false`, and returns `FULL_AUTONOMY`.