import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { readFile } from "node:fs/promises";
import { HeuristicPythonParser } from "./engine/astInspector.js";
import {
  applyManualDecay,
  createInitialSyntaxProfile,
  evaluateSyntaxAssistance,
} from "./engine/syntaxEngine.js";
import type {
  GovernanceAction,
  LanguageSyntaxProfile,
  SyntaxErrorEvent,
} from "../../shared/syntaxTypes.js";

const host = "127.0.0.1";
const port = Number(process.env.SYNTAX_V1_PORT ?? 4177);
const parser = new HeuristicPythonParser();
const dashboard = await readFile(new URL("../public/index.html", import.meta.url));

interface DecisionRecord {
  id: number;
  timestamp: string;
  prompt: string;
  currentCode: string;
  aiDraftCode: string;
  action: GovernanceAction;
  scoreBefore: number;
  scoreAfter: number;
  bucketScoresBefore: Record<string, number>;
  tierBefore: LanguageSyntaxProfile["tier"];
  tierAfter: LanguageSyntaxProfile["tier"];
  bucketScores: Record<string, number>;
  path: {
    id: string;
    label: string;
    state: "passed" | "stopped" | "skipped";
    next?: string;
  }[];
  diagnostics: ReturnType<HeuristicPythonParser["parse"]>["diagnostics"];
  missingNodes: string[];
  permittedOutput?: string;
}

let profile = createInitialSyntaxProfile("visualizer", 0.55);
let decisions: DecisionRecord[] = [];
let nextDecisionId = 1;

function resetProfile(preset: string): void {
  if (!["novice", "developing", "mastered", "decaying"].includes(preset)) {
    throw new Error("preset must be novice, developing, mastered, or decaying");
  }
  const score = preset === "novice" ? 0.2
    : preset === "developing" ? 0.55 : 0.8;
  profile = createInitialSyntaxProfile("visualizer", score);
  if (preset === "decaying") {
    profile = applyManualDecay(profile, 0.12, "symbols");
    const mistake: SyntaxErrorEvent = {
      token: ":",
      astContext: "If",
      line: 1,
      timestamp: new Date().toISOString(),
    };
    profile = {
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
  decisions = [];
  nextDecisionId = 1;
}

function sendJson(
  response: ServerResponse,
  status: number,
  value: unknown,
): void {
  response.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
  });
  response.end(JSON.stringify(value));
}

async function readJson(request: IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = [];
  let length = 0;
  for await (const chunk of request) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    length += buffer.length;
    if (length > 1_000_000) throw new Error("Request body exceeds 1 MB.");
    chunks.push(buffer);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8")) as unknown;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function getPath(
  action: GovernanceAction,
  tier: LanguageSyntaxProfile["tier"],
  decaying: boolean,
  hasDraft: boolean,
  parseIsValid: boolean,
  missingCount: number,
): DecisionRecord["path"] {
  const path: DecisionRecord["path"] = [];
  const add = (
    id: string,
    label: string,
    state: DecisionRecord["path"][number]["state"],
    next?: string,
  ) => {
    path.push({ id, label, state, ...(next ? { next } : {}) });
  };
  add("start", "Start", "passed", "parse");
  add("parse", "Parse active editor buffer", "passed", "lesson_gate");

  if (action === "ALLOW_ESSENTIALS_LESSON") {
    add("lesson_gate", "Novice + empty buffer or explicit lesson?", "passed", "lesson");
    add("lesson", "Return Python syntax essentials", "stopped");
    return path;
  }

  add("lesson_gate", "Novice + empty buffer or explicit lesson?", "passed", "syntax_gate");
  add(
    "syntax_gate",
    parseIsValid ? "Syntax valid?" : "Syntax errors found",
    parseIsValid ? "passed" : "stopped",
    parseIsValid ? "tier_gate" : "block",
  );
  if (!parseIsValid) {
    add("block", "Block generation; fix syntax errors", "stopped");
    return path;
  }

  if (tier !== "mastered") {
    add("tier_gate", "Novice / developing profile", "passed", "skeleton_gate");
    add(
      "skeleton_gate",
      `Required syntax skeleton (${missingCount} missing)`,
      missingCount === 0 ? "passed" : "stopped",
      missingCount === 0 ? "practice" : "guidance",
    );
    if (missingCount > 0) {
      add("guidance", "Return comment-only skeleton guidance", "stopped");
    } else {
      add("practice", "Reward valid practice (+0.10 per bucket)", "passed", "tier2_auto");
      add("tier2_auto", "Permit candidate output", "stopped");
    }
    return path;
  }

  add("tier_gate", "Mastered profile", "passed", "decay_gate");
  add(
    "decay_gate",
    "Any bucket < 0.70 or composite < 0.70?",
    "passed",
    decaying ? "candidate_gate" : "mastered_auto",
  );
  if (!decaying) {
    add("mastered_auto", "Full autonomy", "stopped");
    return path;
  }
  add(
    "candidate_gate",
    "Candidate AI code supplied?",
    "passed",
    hasDraft ? "cloze" : "recovery",
  );
  if (hasDraft) {
    add("cloze", "Remove up to 2 remembered syntax tokens", "stopped");
  } else {
    add("recovery", "Reward completed cloze practice", "passed", "recovered_auto");
    add("recovered_auto", "Restore full autonomy", "stopped");
  }
  return path;
}

async function handle(request: IncomingMessage, response: ServerResponse) {
  const url = new URL(request.url ?? "/", `http://${host}:${port}`);
  if (request.method === "GET" && url.pathname === "/") {
    response.writeHead(200, {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
    });
    response.end(dashboard);
    return;
  }
  if (request.method === "GET" && url.pathname === "/api/state") {
    sendJson(response, 200, { profile, decisions });
    return;
  }
  if (request.method !== "POST") {
    sendJson(response, 404, { error: "Not found" });
    return;
  }

  const body = await readJson(request);
  if (!isRecord(body)) throw new Error("Request body must be an object.");

  if (url.pathname === "/api/reset") {
    if (typeof body.preset !== "string") {
      throw new Error("preset must be a string.");
    }
    resetProfile(body.preset);
    sendJson(response, 200, { profile, decisions });
    return;
  }

  if (url.pathname !== "/api/decide") {
    sendJson(response, 404, { error: "Not found" });
    return;
  }
  if (
    typeof body.userPrompt !== "string"
    || typeof body.currentCode !== "string"
    || (body.aiDraftCode !== undefined && typeof body.aiDraftCode !== "string")
  ) {
    throw new Error("userPrompt/currentCode/aiDraftCode must be strings.");
  }

  const before = profile;
  const requestProfile = {
    profile: before,
    userPrompt: body.userPrompt,
    currentCode: body.currentCode,
    ...(body.aiDraftCode !== undefined
      ? { aiDraftCode: body.aiDraftCode as string }
      : {}),
  };
  const parsed = parser.parse(body.currentCode);
  const draft = typeof body.aiDraftCode === "string" ? body.aiDraftCode : "";
  const decision = evaluateSyntaxAssistance(requestProfile, parser);
  profile = decision.updatedProfile;
  const missingNodes = decision.missingNodes ?? [];
  const record: DecisionRecord = {
    id: nextDecisionId++,
    timestamp: new Date().toISOString(),
    prompt: body.userPrompt,
    currentCode: body.currentCode,
    aiDraftCode: draft,
    action: decision.action,
    scoreBefore: before.compositeScore,
    scoreAfter: profile.compositeScore,
    bucketScoresBefore: {
      symbols: before.buckets.symbols.score,
      keywords: before.buckets.keywords.score,
      indentation: before.buckets.indentation.score,
    },
    tierBefore: before.tier,
    tierAfter: profile.tier,
    bucketScores: {
      symbols: profile.buckets.symbols.score,
      keywords: profile.buckets.keywords.score,
      indentation: profile.buckets.indentation.score,
    },
    path: getPath(
      decision.action,
      before.tier,
      before.isDecaying,
      draft.length > 0,
      parsed.isValid,
      decision.missingNodes?.length ?? 0,
    ),
    diagnostics: decision.diagnostics ?? parsed.diagnostics,
    missingNodes,
    ...(decision.permittedOutput !== undefined
      ? { permittedOutput: decision.permittedOutput }
      : {}),
  };
  decisions = [record, ...decisions].slice(0, 100);
  sendJson(response, 200, { profile, decision: record });
}

const server = createServer((request, response) => {
  void handle(request, response).catch((error: unknown) => {
    const message = error instanceof Error ? error.message : "Unexpected error";
    if (!response.headersSent) sendJson(response, 400, { error: message });
    else response.destroy();
  });
});

server.listen(port, host, () => {
  console.log(`Syntax v1 dashboard: http://${host}:${port}`);
  console.log("Local-only prototype; decision history resets when the process stops.");
});

function closeServer(): void {
  server.close(() => process.exit(0));
}

process.on("SIGINT", closeServer);
process.on("SIGTERM", closeServer);
