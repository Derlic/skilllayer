# 0003: Remove the legacy prototype from the working tree

Date: 2026-12-03
Status: accepted

## Decision

Delete the legacy prototype from the repository and keep it only in git
history, under the tag `legacy-prototype` (commit `f06f152`). This covers:

- the policy engine (`src/`, `package.json`, `tsconfig.json`, `.env.example`)
  and its specs (`spec-1.md`, `spec-2-client.md`);
- the Supabase schema (`supabase/`);
- the syntax v1 prototype (`syntax-v1/`, `syntax-v1-spec.md`).

Develop on the `foundations` branch and merge it into `main`, so that `main`
shows the current state.

## Why

The prototype was built on designs that have since been rejected (8
abstraction layers, 4 macro-states, BKT chosen before the skill model) and was
largely AI-generated. Keeping it in the tree made it easy to build on by
accident, and the root README described the rejected design. Nothing in it is
a settled decision.

## Consequences

- Storage is open again: whether a hosted database is needed at all is decided
  after the skill model and evaluation design.
- Ideas from syntax v1 that may be worth re-examining are listed in
  `docs/legacy.md` and raised as questions in `docs/open-questions.md`, not
  carried forward as code.
- To see the old code: `git checkout legacy-prototype`.
