import assert from "node:assert/strict";
import test from "node:test";
import {
  HeuristicPythonParser,
  applyTargetedCloze,
  extractRequiredNodes,
  verifySkeleton,
} from "../astInspector.js";
import {
  applyManualDecay,
  createInitialSyntaxProfile,
  evaluateSyntaxAssistance,
  recordSyntaxErrors,
  recalculateProfileState,
} from "../syntaxEngine.js";
import type {
  LanguageSyntaxProfile,
  ParseDiagnostic,
} from "../../../../shared/syntaxTypes.js";

const parser = new HeuristicPythonParser();
const fixedTime = "2026-01-01T00:00:00.000Z";

function masteredProfile(): LanguageSyntaxProfile {
  return recalculateProfileState(createInitialSyntaxProfile("test-user", 0.8));
}

test("weighted bucket scores produce the expected composite", () => {
  const profile = createInitialSyntaxProfile("user", 0.5);
  const updated = recalculateProfileState({
    ...profile,
    buckets: {
      ...profile.buckets,
      symbols: { ...profile.buckets.symbols, score: 0.8 },
      keywords: { ...profile.buckets.keywords, score: 0.4 },
      indentation: { ...profile.buckets.indentation, score: 0.2 },
    },
  });
  assert.equal(updated.compositeScore, 0.56);
  assert.equal(updated.buckets.symbols.weight, 0.5);
  assert.equal(updated.buckets.keywords.weight, 0.3);
  assert.equal(updated.buckets.indentation.weight, 0.2);
});

test("missing for-colon penalizes and records only the symbols bucket", () => {
  const profile = createInitialSyntaxProfile("user", 0.8);
  const decision = evaluateSyntaxAssistance({
    profile,
    currentCode: "for order in orders\n    pass",
    userPrompt: "loop over orders",
  }, parser);
  assert.equal(decision.action, "BLOCK_FIX_ERRORS");
  assert.equal(decision.updatedProfile.buckets.symbols.score, 0.65);
  assert.equal(decision.updatedProfile.buckets.keywords.score, 0.8);
  assert.equal(decision.updatedProfile.buckets.indentation.score, 0.8);
  assert.equal(
    decision.updatedProfile.buckets.symbols.recentMistakes[0]?.token,
    ":",
  );
});

test("missing block indentation and else-if are classified separately", () => {
  const noIndent = parser.parse("if ready:\npass");
  assert.equal(noIndent.isValid, false);
  assert.ok(noIndent.diagnostics.some((item) => item.bucket === "indentation"));

  const elseIf = parser.parse("if ready:\n    pass\nelse if active:\n    pass");
  assert.ok(elseIf.diagnostics.some((item) => item.bucket === "keywords"));

  const profile = createInitialSyntaxProfile("user", 0.8);
  const updated = recordSyntaxErrors(
    profile,
    noIndent.diagnostics,
    fixedTime,
  );
  assert.equal(updated.buckets.indentation.score, 0.65);
  assert.equal(updated.buckets.symbols.score, 0.8);
});

test("Tier 2 rejects empty and pass-only skeletons with missing requirements", () => {
  const profile = createInitialSyntaxProfile("user", 0.5);
  const prompt = "Write a function that filters active orders and sums totals";
  const passOnly = evaluateSyntaxAssistance({
    profile,
    currentCode: "pass",
    userPrompt: prompt,
  }, parser);
  assert.equal(passOnly.action, "REQUIRE_SKELETON_PSEUDOCODE");
  assert.deepEqual(passOnly.missingNodes, ["FunctionDef", "For", "If"]);

  const functionOnly = evaluateSyntaxAssistance({
    profile,
    currentCode: "def sum_orders(orders):\n    pass",
    userPrompt: prompt,
  }, parser);
  assert.equal(functionOnly.action, "REQUIRE_SKELETON_PSEUDOCODE");
  assert.deepEqual(functionOnly.missingNodes, ["For", "If"]);
});

test("Tier 2 accepts block and comprehension skeletons and rewards practice", () => {
  const profile = createInitialSyntaxProfile("user", 0.5);
  const prompt = "Write a function that filters active orders and sums totals";
  const block = "def total(orders):\n    for order in orders:\n        if order.active:\n            pass";
  const comprehension = [
    "def total(orders):",
    "    return sum(o.total for o in orders if o.is_active)",
  ].join("\n");
  for (const currentCode of [block, comprehension]) {
    const parsed = parser.parse(currentCode);
    assert.equal(parsed.isValid, true, JSON.stringify(parsed.diagnostics));
    const decision = evaluateSyntaxAssistance({
      profile,
      currentCode,
      userPrompt: prompt,
      aiDraftCode: "return 0",
    }, parser);
    assert.equal(decision.action, "FULL_AUTONOMY");
    assert.equal(decision.updatedProfile.buckets.symbols.score, 0.6);
    assert.equal(decision.updatedProfile.buckets.keywords.score, 0.6);
    assert.equal(decision.updatedProfile.buckets.indentation.score, 0.6);
  }

  assert.deepEqual(extractRequiredNodes("sum and filter"), ["For", "If"]);
  assert.deepEqual(extractRequiredNodes("ignored", ["If"]), ["If"]);
  const passOnly = parser.parse("pass");
  assert.deepEqual(
    verifySkeleton(passOnly, ["For"]).missingNodes,
    ["For"],
  );
});

test("decay produces a cloze that never strips punctuation in string literals", () => {
  const profile = applyManualDecay(masteredProfile(), 0.12, "symbols");
  assert.equal(profile.isDecaying, true);
  assert.equal(profile.buckets.symbols.score, 0.68);
  const draft = [
    'message = "status: active"',
    "if ready:",
    "    pass",
  ].join("\n");
  const decision = evaluateSyntaxAssistance({
    profile,
    currentCode: "",
    userPrompt: "show code",
    aiDraftCode: draft,
  }, parser);
  assert.equal(decision.action, "DECAY_CLOZE_PRACTICE");
  assert.ok(decision.permittedOutput?.includes('"status: active"'));
  assert.ok(!decision.permittedOutput?.includes("if ready:"));
  assert.equal(decision.strippedTokens?.length, 2);

  const fallback = applyTargetedCloze(
    draft,
    parser.parse(draft),
    profile,
    1,
  );
  assert.ok(fallback.clozeCode.includes('"status: active"'));
  assert.equal(fallback.strippedTokens[0]?.token, ":");
});

test("valid completed cloze practice restores decayed buckets", () => {
  const profile = applyManualDecay(masteredProfile(), 0.12, "symbols");
  const code = "if ready:\n    pass";
  const decision = evaluateSyntaxAssistance({
    profile,
    currentCode: code,
    userPrompt: "continue",
  }, parser);
  assert.equal(decision.action, "FULL_AUTONOMY");
  assert.equal(decision.updatedProfile.buckets.symbols.score, 0.78);
  assert.equal(decision.updatedProfile.isDecaying, false);
  assert.ok(decision.updatedProfile.buckets.symbols.score >= 0.7);
});

test("scanner ignores strings and comments and finds delimiter and keyword errors", () => {
  const valid = parser.parse('text = "if x = 1: # ([{" # if x = 3:\n');
  assert.equal(valid.isValid, true);
  assert.equal(valid.strippableTokens.length, 0);

  const errors = parser.parse("if x = 5:\n    values = (1]");
  assert.ok(errors.diagnostics.some((item) =>
    item.bucket === "symbols" && item.token === "="
  ));
  assert.ok(errors.diagnostics.some((item) =>
    item.bucket === "symbols" && item.token === "]"
  ));
  assert.ok(parser.parse("for item:\n    pass").diagnostics.some(
    (item: ParseDiagnostic) => item.bucket === "keywords",
  ));
});
