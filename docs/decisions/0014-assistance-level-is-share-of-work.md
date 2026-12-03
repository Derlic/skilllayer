# 0014: "Assistance level" means how much of the work the AI does

Date: 2026-12-03
Status: accepted

## Decision

An **assistance level** is a point on an ordered scale of how much of the
work the AI does for the learner. A working example of the scale (the number
of levels and their boundaries are not yet fixed):

1. explains concepts only;
2. gives hints or pseudocode;
3. writes part of the code;
4. writes the full solution.

SkillLayer's policy chooses a level from the skill estimate. The fixed
restriction (decision 0007) is one level held constant for everyone.
Unrestricted AI is the top level with no limit.

## Why

- An ordered scale gives the policy more than an on/off choice.
- It makes the fixed-restriction condition simple to define: the same scale,
  without adaptation.
- It is consistent with the notes on Shen & Tamkin (2026) in
  `docs/references.md`: learners who asked the AI conceptual questions scored
  higher than those who delegated code generation. (From the notes; re-read
  the paper before relying on this in the dissertation.)

## Consequences

- The number of levels and their boundaries are design choices, not taken
  from a source; the dissertation must say so and justify them.
- The study depends on the AI actually keeping to the level it is given.
  How that is enforced and checked is an open question (19).
- Which level the fixed restriction uses is still open question 15.
