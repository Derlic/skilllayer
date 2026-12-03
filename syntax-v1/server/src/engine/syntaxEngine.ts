import type {
  AstNodeType,
  GovernanceDecision,
  GovernanceRequest,
  LanguageSyntaxProfile,
  ParseDiagnostic,
  PythonSyntaxParser,
  SyntaxBucket,
  SyntaxBucketId,
  SyntaxErrorEvent,
} from "../../../shared/syntaxTypes.js";
import {
  applyTargetedCloze,
  extractRequiredNodes,
  verifySkeleton,
} from "./astInspector.js";

const bucketWeights: Record<SyntaxBucketId, number> = {
  symbols: 0.5,
  keywords: 0.3,
  indentation: 0.2,
};
const bucketIds = Object.keys(bucketWeights) as SyntaxBucketId[];

function clamp(score: number): number {
  return Math.min(1, Math.max(0, score));
}

/** Recomputes mastery tier and decay state from the independent skill buckets. */
export function recalculateProfileState(
  profile: LanguageSyntaxProfile,
): LanguageSyntaxProfile {
  const compositeScore = Number(bucketIds.reduce(
    (total, id) => total + profile.buckets[id].score * bucketWeights[id],
    0,
  ).toFixed(4));
  const hasAchievedMastery = profile.hasAchievedMastery || compositeScore >= 0.75;
  const isDecaying = hasAchievedMastery && (
    compositeScore < 0.7
    || bucketIds.some((id) => profile.buckets[id].score < 0.7)
  );
  const tier = compositeScore < 0.25
    ? "novice"
    : compositeScore >= 0.75 || (hasAchievedMastery && compositeScore >= 0.7)
      ? "mastered"
      : "developing";
  return { ...profile, compositeScore, hasAchievedMastery, isDecaying, tier };
}

/** Initializes a Python syntax profile with weighted, independently tracked buckets. */
export function createInitialSyntaxProfile(
  userId: string,
  initialScore = 0.3,
): LanguageSyntaxProfile {
  if (!Number.isFinite(initialScore) || initialScore < 0 || initialScore > 1) {
    throw new RangeError("initialScore must be between 0 and 1");
  }
  const now = new Date().toISOString();
  const createBucket = (id: SyntaxBucketId): SyntaxBucket => ({
    id,
    score: initialScore,
    weight: bucketWeights[id],
    lastPracticedAt: now,
    recentMistakes: [],
  });
  const buckets: Record<SyntaxBucketId, SyntaxBucket> = {
    symbols: createBucket("symbols"),
    keywords: createBucket("keywords"),
    indentation: createBucket("indentation"),
  };
  return recalculateProfileState({
    userId,
    language: "python",
    buckets,
    compositeScore: 0,
    tier: "developing",
    hasAchievedMastery: false,
    isDecaying: false,
  });
}

/** Applies one bounded penalty per affected bucket and retains five recent errors. */
export function recordSyntaxErrors(
  profile: LanguageSyntaxProfile,
  diagnostics: ParseDiagnostic[],
  timestamp = new Date().toISOString(),
): LanguageSyntaxProfile {
  const affected = new Set(diagnostics.map(({ bucket }) => bucket));
  const buckets = { ...profile.buckets };
  for (const id of affected) {
    const events: SyntaxErrorEvent[] = diagnostics
      .filter((item) => item.bucket === id)
      .map(({ token, astContext, line }) => ({ token, astContext, line, timestamp }));
    buckets[id] = {
      ...profile.buckets[id],
      score: clamp(profile.buckets[id].score - 0.15),
      recentMistakes: [...profile.buckets[id].recentMistakes, ...events].slice(-5),
    };
  }
  return recalculateProfileState({ ...profile, buckets });
}

/** Rewards valid practice only in the buckets the caller says were exercised. */
export function recordValidPractice(
  profile: LanguageSyntaxProfile,
  practicedBuckets: SyntaxBucketId[],
  timestamp = new Date().toISOString(),
): LanguageSyntaxProfile {
  const buckets = { ...profile.buckets };
  for (const id of new Set(practicedBuckets)) {
    buckets[id] = {
      ...profile.buckets[id],
      score: clamp(profile.buckets[id].score + 0.1),
      lastPracticedAt: timestamp,
    };
  }
  return recalculateProfileState({ ...profile, buckets });
}

/** Simulates time-based decay for demos without coupling it to practice updates. */
export function applyManualDecay(
  profile: LanguageSyntaxProfile,
  delta = 0.12,
  targetBucket?: SyntaxBucketId,
): LanguageSyntaxProfile {
  if (!Number.isFinite(delta) || delta < 0) {
    throw new RangeError("delta must be a non-negative finite number");
  }
  const targets = targetBucket ? [targetBucket] : bucketIds;
  const buckets = { ...profile.buckets };
  for (const id of targets) {
    buckets[id] = {
      ...profile.buckets[id],
      score: clamp(profile.buckets[id].score - delta),
    };
  }
  return recalculateProfileState({ ...profile, buckets });
}

function lessonCard(): string {
  return [
    "# Python syntax essentials",
    "def function_name():",
    "    pass",
    "for item in items:",
    "    pass",
    "if condition:",
    "    pass",
    "# Use a colon after compound headers and indent blocks by four spaces.",
  ].join("\n");
}

function pseudocodeGuidance(missingNodes: AstNodeType[]): string {
  const labels: Record<AstNodeType, string> = {
    FunctionDef: "define a function",
    For: "loop over the relevant items",
    If: "check the required condition",
    comprehension: "build a comprehension",
    comprehension_if: "filter the comprehension",
    Pass: "write the required structure",
  };
  return `# TODO: ${missingNodes.map((node) => labels[node]).join(", ")}`;
}

/** Applies syntax gates before permitting generated Python code. */
export function evaluateSyntaxAssistance(
  request: GovernanceRequest,
  parser: PythonSyntaxParser,
): GovernanceDecision {
  const profile = recalculateProfileState(request.profile);
  const parseResult = parser.parse(request.currentCode);

  if (
    request.explicitLessonRequested === true
    || (profile.tier === "novice" && request.currentCode.trim() === "")
  ) {
    return {
      action: "ALLOW_ESSENTIALS_LESSON",
      updatedProfile: profile,
      permittedOutput: lessonCard(),
    };
  }

  if (!parseResult.isValid) {
    return {
      action: "BLOCK_FIX_ERRORS",
      updatedProfile: recordSyntaxErrors(profile, parseResult.diagnostics),
      diagnostics: parseResult.diagnostics,
    };
  }

  if (profile.tier !== "mastered") {
    const requiredNodes = extractRequiredNodes(
      request.userPrompt,
      request.requiredNodesOverride,
    );
    const skeleton = verifySkeleton(parseResult, requiredNodes);
    if (!skeleton.valid) {
      return {
        action: "REQUIRE_SKELETON_PSEUDOCODE",
        updatedProfile: profile,
        permittedOutput: pseudocodeGuidance(skeleton.missingNodes),
        missingNodes: skeleton.missingNodes,
      };
    }
    return {
      action: "FULL_AUTONOMY",
      updatedProfile: recordValidPractice(
        profile,
        ["symbols", "keywords", "indentation"],
      ),
      permittedOutput: request.aiDraftCode,
    };
  }

  if (profile.isDecaying) {
    if (request.aiDraftCode !== undefined) {
      const draftParse = parser.parse(request.aiDraftCode);
      const cloze = applyTargetedCloze(
        request.aiDraftCode,
        draftParse,
        profile,
        2,
      );
      return {
        action: "DECAY_CLOZE_PRACTICE",
        updatedProfile: profile,
        permittedOutput: cloze.clozeCode,
        strippedTokens: cloze.strippedTokens,
      };
    }
    return {
      action: "FULL_AUTONOMY",
      updatedProfile: recordValidPractice(
        profile,
        ["symbols", "keywords", "indentation"],
      ),
      permittedOutput: request.currentCode,
    };
  }

  return {
    action: "FULL_AUTONOMY",
    updatedProfile: profile,
    permittedOutput: request.aiDraftCode,
  };
}
