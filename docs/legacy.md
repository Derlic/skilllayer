# Legacy prototype

Removed from the working tree by decision 0003. Available under the git tag
`legacy-prototype` (`git checkout legacy-prototype`). Nothing here is a design
decision; it is a record of what was tried, for reference and for the
dissertation's account of how the design developed.

## What existed

| Part | Files | What it did |
|---|---|---|
| Policy engine (Oct 2026) | `src/`, `spec-1.md` | Express API that detected an "abstraction layer" from keywords in the prompt, read a BKT mastery score from Supabase and capped the assistance level by one of 4 macro-states. |
| Supabase schema | `supabase/migrations/001_initial_schema.sql` | Tables `users`, `capability_scores` (per layer, with BKT parameters) and `intervention_logs`. |
| VS Code client spec | `spec-2-client.md` | Spec only, never built: a command that sends editor context to the policy engine. |
| Syntax v1 (Nov 2026) | `syntax-v1/`, `syntax-v1-spec.md` | Python syntax engine in TypeScript with a heuristic parser, three score buckets, tiers and governance actions. Had a CLI demo and unit tests. |

## Known problems

- `spec-1.md` contained Gemini citation markers (`[cite: 1, 4]`) pointing at
  sources that do not exist.
- The 8 layers, macro-states and their thresholds (0.5, 0.8) had no evidential
  basis.
- Syntax v1 used numbers with no stated justification: bucket weights
  0.5/0.3/0.2, mastery threshold 0.75, decay threshold 0.70, step sizes −0.15
  and +0.10.
- Syntax v1 inferred required code structure from prompt keywords by regular
  expression (e.g. "filter" implies a loop and a condition), which is fragile.
- Syntax v1's parser was a line-based heuristic, not a real Python parser.

## Ideas worth re-examining

These are questions, not commitments. Each is listed in
`docs/open-questions.md`.

1. **Splitting syntax into sub-skills** (indentation, delimiters/symbols,
   keywords), each with its own estimate, so that an error penalises only the
   relevant sub-skill.
2. **Parse errors in the developer's own buffer as evidence**: code the
   developer typed that fails to parse counts against the relevant sub-skill.
3. **Skeleton-first gate**: before AI generates a body, the developer writes
   the structure (function header, loop, condition) themselves.
4. **Cloze completion for skill decay**: AI output is returned with one or two
   tokens removed, which the developer must supply.
