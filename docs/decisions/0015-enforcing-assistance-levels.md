# 0015: Assistance levels are enforced by prompt plus output filter, and audited

Date: 2026-12-03
Status: accepted

## Decision

Each assistance level (decision 0014) is enforced in two ways while the study
runs:

1. **Prompt:** the model is instructed to stay within the level.
2. **Output filter:** for the lower levels, replies that contain code beyond
   a set limit are blocked or regenerated.

After the study, a sample of replies is **audited** against their level, and
the rate of violations is reported in the dissertation (manipulation check).

## Why

- A model told to give "hints only" can still write code, especially when
  pressed. If levels leak, the conditions are not what the study says they
  are, and the results cannot be interpreted.
- The filter keeps levels mostly intact during the study; the audit gives an
  honest figure for how well it worked.
- A rule-based filter is simpler and more predictable than a second AI model
  as checker, which would bring its own reliability question.

## Consequences

- The filter's rules (what counts as code, the size limit per level) are
  design choices and must be justified.
- The audit needs a defined sampling method and a coding scheme for "within
  level", fixed before the audit.
- Filtering applies in all conditions that use a restricted level, so the
  fixed-restriction condition is enforced the same way as SkillLayer.
