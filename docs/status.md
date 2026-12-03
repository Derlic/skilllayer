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

## Settled this session

- **Decision 0004** accepted: skill-agnostic core (observation → estimate →
  policy), piloted on syntax, tested against one non-syntax skill before the
  data structure is fixed; explicit observation-to-skill mapping instead of
  non-overlapping skills; three tests for adding a dimension.
- **Decision 0005** accepted: the problem is skill erosion; code quality is
  discussed as a possible consequence, not claimed or measured.
- **Decision 0006** accepted: "skill erosion" means failure to form skill;
  decay of existing skill is a hypothesis for future work.
- **Decision 0007** accepted: three conditions (SkillLayer, fixed
  restriction, unrestricted AI).
- **Decision 0008** accepted: primary outcome is a non-syntax skill (to be
  chosen), syntax is secondary.
- **Decision 0009** accepted: primary outcome is code reading and tracing;
  debugging is a future dimension.
- **Decision 0010** accepted: the claim (see `foundations.md` §2); task
  completion is reported, not claimed.
- **Decision 0011** accepted: users are students who have completed one
  introductory Python course; pre-test of tracing skill in every condition.
- **Decision 0012** accepted: research question plus one sub-question on
  whether the in-tool estimate agrees with an independent tracing test.
- **Decision 0013** accepted: all conditions answer the same in-tool tracing
  checkpoints; only SkillLayer adapts to them.
- **Decision 0014** accepted: "assistance level" means how much of the work
  the AI does, on an ordered scale.
- **Decision 0015** accepted: levels enforced by prompt plus output filter;
  replies audited and violation rate reported.
- **Decision 0016** accepted: use "skill", not "competence"; drop
  "governance" (SkillLayer regulates AI assistance).
- Started `docs/progress-log.md`, one entry per session.

## Sources (third session, 2026-12-03)

- Open question 14 closed: the Q-matrix is sourced to Barnes (2005), read
  in full (`references.md` 14). Tatsuoka (1983), Birenbaum et al. (1993)
  and Cen et al. (2006) have verified bibliographic details but have not
  been read; what they say is marked [UNVERIFIED].
- Open question 17: four verified sources (`references.md` 18–21) link
  tracing to code writing, all correlational or exploratory. Still the
  user's call whether that is enough.

## Next

- **Decision 0017** accepted: skill is a hidden state inferred from
  performance (KLI), adopted as an explicit assumption with its limits
  recorded.

- **Decision 0018** accepted: skill means unaided ability; all tracing
  measures answered without AI; task completion reported as aided
  performance; three review triggers recorded.

- **Decision 0019** accepted: evidence of tracing skill is a recorded
  checkpoint answer (item, outcome, mapping, conditions).

Next:
- Tonight: a clickable mock for the supervisor meeting on 2026-12-04
  (option C): settled parts shown as settled, everything else labelled
  "illustrative, not decided". User to veto placeholders before building.
- Then the remaining open questions, ending with the data structure and maths
  for storing and updating skill (open question 9), which the user wants to
  decide.
Corbett & Anderson (1994) still to be read (lab copy timed out).

Waiting on the user: raise open question 18 (does 0002, no ethics approval,
still hold?) with the supervisor at the next meeting. Foundations work
carries on meanwhile.

## Side issue

`/voice` did not work, and failed again on 2026-12-03 (second session):
Terminal had no microphone permission. Fix:
`tccutil reset Microphone com.apple.Terminal`, restart Terminal, hold space
in Claude Code, allow the prompt.
