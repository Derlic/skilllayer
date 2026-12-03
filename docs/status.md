# Status

Where the work stands between sessions. Read this first; replace it as things
move on. Settled decisions live in `docs/decisions/`, not here.

Last updated: 2026-12-03

## What the user has said (not yet agreed as foundation text)

In the user's words, summarised:

- **Problem.** Developers increasingly rely on AI agents and do not
  understand the code written for them. The gap between their understanding
  and the implementation widens, and over time their ability to read and
  write code declines, so the gap grows further.
- **Aim.** A governance tool that gives each developer the level of AI
  assistance that suits their competence, eventually measured on several
  dimensions.
- **Syntax first.** Syntax is acknowledged as a skill AI affects little. It is
  a pilot: a quick way to arrive at a model, a data structure and simple maths
  that later, more important skills can reuse.
- **Python.** Chosen because its syntax is small, indentation matters and the
  AST is available.
- **Users.** Leaning towards students for the first version, with the aim of
  being practical for working developers later.
- **Dimensions.** Wants dimensions that do not overlap; suggested syntax and
  algorithms as a first pair, but unsure.

## Claude's critique so far (for the record)

- The decline-over-time claim has no verified source yet (open question 4).
  Shen & Tamkin (2026) covers skill formation, not decay.
- Evidence of syntax skill comes only from code the developer typed, so it
  becomes sparse as AI use grows. Evidence of comprehension (for example
  predicting the output of AI code) grows with AI use instead.
- Mutually exclusive skills are not achievable; what must be explicit is the
  mapping from each observation to the skill(s) it counts towards.

## Waiting on the user: proposed decision 0004

Not yet agreed. If accepted, record it as
`docs/decisions/0004-skill-agnostic-core-and-dimension-test.md`:

1. **Syntax is the pilot dimension** for a core model that does not depend on
   any one skill: *observation* (skill, pass/fail, time, source) → *estimate*
   (per skill, per developer) → *policy* (estimate → assistance level).
2. **The core is tested against one non-syntax skill** (for example a
   "predict the output" checkpoint) before its data structure is fixed.
3. **No MECE requirement on skills.** Instead, each observation is mapped
   explicitly to the skill(s) it counts towards (cf. the knowledge-tracing
   "Q-matrix" [UNVERIFIED: find and check a source]).
4. **A dimension is added only if it passes three tests:** observable and
   attributable to the developer rather than the AI; changes the policy;
   relevant to the problem (source or clear argument).

## Next after that

The foundations questions, one at a time: the problem (open question 1), then
the claim (2), then the user group (3).

## Side issue

`/voice` did not work: Terminal had no microphone permission. Fix:
`tccutil reset Microphone com.apple.Terminal`, restart Terminal, hold space
in Claude Code, allow the prompt.
