# 0019: Evidence of tracing skill is a recorded checkpoint answer

Date: 2026-12-03
Status: accepted

## Decision

Evidence of tracing skill comes **only from explicit tracing checkpoints**
(for example, predicting the output of a short Python snippet). Each piece of
evidence is a record with four parts:

1. **Item:** which checkpoint was answered.
2. **Outcome:** whether the answer was correct.
3. **Mapping:** the skill(s) the item counts towards, stated explicitly in
   advance (the Q-matrix idea, decision 0004; Barnes, 2005).
4. **Conditions:** the checkpoint is answered with no AI and without running
   the code (including in a debugger); the time since the learner last had AI
   help is recorded with it.

Signals from normal work (edits, errors, accepting AI code) are not evidence
of tracing skill.

## Why

- Attribution: a checkpoint answer is the learner's own, consistent with
  skill as unaided ability (decision 0018). Signals from AI-assisted work mix
  learner and model.
- Consistent with decision 0013: every condition answers the same
  checkpoints.
- Running the code turns output prediction into reading the output, so it
  would not be evidence of tracing.

## Limitations

- Evidence is sparse, and checkpoints interrupt the learner's work.
- Recording the time since AI help does not by itself address open question
  8a; how (or whether) to weight it is still open.
- Whether documentation may be used during checkpoints is not decided.

## Consequences

- Open question 8b is settled for AI and code execution; only documentation
  remains.
- Signals from normal work may be considered later for syntax, the secondary
  outcome (open question 8).
