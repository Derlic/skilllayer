# SkillLayer

Final-year undergraduate project and dissertation. SkillLayer is a tool that
regulates how much AI coding assistance a developer receives, based on evidence
of what they can already do, so that AI use does not erode their skills or the
quality of their code.

## Current phase: rebuilding the foundations

The project is being rebuilt from first principles. The earlier material was
largely AI-generated (Gemini) and contained invented citations and conflicting
designs.

- The earlier prototype (policy engine, Supabase schema, syntax v1) has been
  removed from the tree (decision 0003). It survives only under the git tag
  `legacy-prototype`, summarised in `docs/legacy.md`. Do not reuse its code,
  numbers or structure without a new decision record.
- Only what is in `docs/decisions/` is settled. Everything else is open.
- `docs/foundations.md` is the working foundation of the dissertation.

Rejected or set aside (do not reintroduce without a new decision record): the
8 abstraction layers, the 3×2 epistemological matrix, the 3 competence
dimensions, the Dreyfus-to-macro-state mapping, and the 4 macro-states.

## How to work with me

- **I make the decisions.** For any design, research or scope question, give
  the options, the trade-offs and your recommendation, then wait. Do not build
  a choice into code or docs until I have agreed. Record each agreed choice as a
  decision record in `docs/decisions/`.
- **One thing at a time.** Each reply deals with one topic and asks for at
  most one decision. Give the most important objection first, not all of them
  at once. Park other concerns in `docs/open-questions.md` and say in one line
  that you have parked them. Keep replies short; detail goes in the docs.
- **Be critical, including of my ideas.** Point out weak reasoning, unsupported
  claims, circular arguments, scope creep and things that will not survive a
  viva. Agreement is not the goal; a defensible dissertation is.
- **Separate evidence from assumption.** Say whether a statement comes from a
  source (cite it), is an assumption, or is your opinion.
- **Never invent sources.** Check every citation against a primary source
  (publisher, arXiv, DOI, the authors' page) before it goes into
  `docs/references.md`. If it cannot be checked, mark it `[UNVERIFIED]`. Never
  describe a paper's findings from memory alone.
- **Smallest thing that answers the research question.** Push back on features,
  layers or frameworks that the research question does not need.
- **Plain writing.** No marketing language ("revolutionary", "first-ever",
  "paradigm"), no filler. British English in all prose.
- **Keep docs current.** If something we agree changes a doc, update the doc in
  the same piece of work.

## Repository map

- `docs/status.md` — where the work stands and what is waiting on me. Read
  it at the start of every session and update it before a session ends.
- `docs/progress-log.md` — one dated entry per session, newest first. Add an
  entry before a session ends; never rewrite past entries.
- `docs/foundations.md` — problem, research question, scope, definitions,
  skill model, evaluation. The source the dissertation is written from.
- `docs/decisions/` — one short file per settled decision, numbered.
- `docs/open-questions.md` — unresolved questions, with whose call each is.
- `docs/references.md` — verified literature with notes and BibTeX.
- `docs/legacy.md` — what the removed prototype did, its known problems, and
  ideas from it that are open questions.

## Git

- Work on the `foundations` branch; merge into `main` when a piece of work is
  done, so `main` always shows the current state.

## Commands

None yet: the code will be rebuilt once the foundations are settled.
