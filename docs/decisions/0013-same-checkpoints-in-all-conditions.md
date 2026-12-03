# 0013: All conditions answer the same in-tool tracing checkpoints

Date: 2026-12-03
Status: accepted

## Decision

Learners in all three conditions (decision 0007) answer the same in-tool
tracing checkpoints (for example "predict what this code will do"), at the
same points in the tasks. Only in the SkillLayer condition are the answers
used to adjust the AI assistance.

## Why

- Each checkpoint is also tracing practice. If only the SkillLayer group
  answered them, a better tracing score could come from extra practice
  rather than from adaptation, and the claim (decision 0010) would not be
  tested.
- With the same checkpoints everywhere, the only difference between
  SkillLayer and the fixed restriction is whether assistance is adjusted to
  the evidence, which is what the claim is about.
- It gives an in-tool estimate in every condition, so the sub-question
  (decision 0012) can use data from all participants.

## Consequences

- "Unrestricted AI assistance" means the AI is unrestricted; learners still
  answer checkpoints. The dissertation must say so, and must not present the
  unrestricted condition as ordinary AI use.
- The study cannot show whether the checkpoints alone help. That is outside
  the claim.
- Checkpoint items must differ from the pre- and post-test items (decision
  0012).
