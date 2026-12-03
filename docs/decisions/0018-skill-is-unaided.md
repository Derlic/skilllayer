# 0018: Skill means unaided ability; aided performance reported separately

Date: 2026-12-03
Status: accepted

## Decision

- **Skill** (a hidden state, decision 0017) means what the learner can do
  **without AI help**.
- Every tracing measure — pre-test, in-tool checkpoints, post-test — is
  answered without AI, in all three conditions. This fixes a gap: decisions
  0008–0013 did not say so.
- Task completion (reported, not claimed, decision 0010) is described as
  **aided performance**: what the learner achieves with the AI at the
  assistance level they were given. It is kept separate from skill.

Not decided here: what else "unaided" excludes, such as running the code
(open question 8b).

## Why

- Decision 0006 defines erosion as failure to form skill while practising
  with AI help; that is only measurable if skill is measured apart from the
  help.
- Fair comparison: if AI were allowed during tracing measures, the
  unrestricted condition would score well because of the tool, not the
  learner.
- Argument, not yet sourced: tracing is how a developer checks code,
  including AI-written code, and checking cannot be handed to the thing being
  checked. To be argued explicitly in the dissertation, or sourced.

Rejected: skill as aided ability (scores mix learner and model, change when
the model changes, favour the unrestricted condition by construction, and
need a different research question); both as separate skills (doubles the
measures and the skill model; scope creep). Aided skill as a dimension is
future work.

## Limitations

- Aided performance mixes the learner with the assistance level they
  received, so across conditions it is descriptive only and supports no
  claim.
- Learners outside the study will have AI; the dissertation must argue why
  unaided tracing skill still matters (see Why).

## Triggers for review

Revisit this decision, with a new record giving the reason, if:

1. unaided tracing cannot be measured inside the tool without breaking the
   learner's workflow;
2. the supervisor or the marking criteria require skill to be measured as
   practised, with AI;
3. piloting shows unaided tracing items are too easy or too hard to separate
   learners.
