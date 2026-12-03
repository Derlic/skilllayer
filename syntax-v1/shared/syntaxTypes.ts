export type SyntaxBucketId = "indentation" | "symbols" | "keywords";

export type AstNodeType =
  | "FunctionDef"
  | "For"
  | "If"
  | "comprehension"
  | "comprehension_if"
  | "Pass";

export interface TokenSpan {
  token: string;
  bucket: SyntaxBucketId;
  astContext: AstNodeType | "Module";
  line: number;
  startOffset: number;
  endOffset: number;
}

export interface SyntaxErrorEvent {
  token: string;
  astContext: string;
  line: number;
  timestamp: string;
}

export interface SyntaxBucket {
  id: SyntaxBucketId;
  score: number;
  weight: number;
  lastPracticedAt: string;
  recentMistakes: SyntaxErrorEvent[];
}

export interface LanguageSyntaxProfile {
  userId: string;
  language: "python";
  buckets: Record<SyntaxBucketId, SyntaxBucket>;
  compositeScore: number;
  tier: "novice" | "developing" | "mastered";
  hasAchievedMastery: boolean;
  isDecaying: boolean;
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
  strippableTokens: TokenSpan[];
}

export interface PythonSyntaxParser {
  parse(code: string): ParseResult;
}

export type GovernanceAction =
  | "ALLOW_ESSENTIALS_LESSON"
  | "BLOCK_FIX_ERRORS"
  | "REQUIRE_SKELETON_PSEUDOCODE"
  | "DECAY_CLOZE_PRACTICE"
  | "FULL_AUTONOMY";

export interface GovernanceRequest {
  profile: LanguageSyntaxProfile;
  currentCode: string;
  userPrompt: string;
  aiDraftCode?: string;
  explicitLessonRequested?: boolean;
  requiredNodesOverride?: AstNodeType[];
}

export interface GovernanceDecision {
  action: GovernanceAction;
  updatedProfile: LanguageSyntaxProfile;
  permittedOutput?: string;
  diagnostics?: ParseDiagnostic[];
  missingNodes?: AstNodeType[];
  strippedTokens?: TokenSpan[];
}
