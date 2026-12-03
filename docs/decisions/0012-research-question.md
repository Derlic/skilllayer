# 0012: The research question and one sub-question

Date: 2026-12-03
Status: accepted

## Decision

> **RQ.** Does adjusting AI assistance to evidence of a learner's skill lead
> to more code reading and tracing skill than a fixed restriction or
> unrestricted AI assistance?

> **SQ.** Does SkillLayer's in-tool estimate of tracing skill agree with an
> independent tracing test?

## Why

- The RQ follows directly from the claim (decision 0010).
- If the answer to the RQ is "no", the SQ separates the two ways SkillLayer
  can fail: the estimate is wrong, or the estimate is right but the policy
  does not help. An examiner will ask which.
- The SQ uses data the study already collects (the pre- and post-tests), so
  it adds analysis, not participants.

## Consequences

- The evaluation must keep the tracing tests independent of the in-tool
  evidence (different items), or the agreement in the SQ is circular.
- How agreement is measured (for example a correlation) is for the
  evaluation design.
