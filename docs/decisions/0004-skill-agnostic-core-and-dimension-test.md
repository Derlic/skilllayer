# 0004: A skill-agnostic core, piloted on syntax, with a test for new dimensions

Date: 2026-12-03
Status: accepted

## Decision

1. **Syntax is the pilot dimension** for a core model that does not depend on
   any one skill. The core has three parts:
   - *observation*: skill, pass/fail, time, source;
   - *estimate*: one per skill, per developer;
   - *policy*: maps the estimates to an assistance level.
2. **The core is tested against one non-syntax skill** (for example a
   "predict the output" checkpoint) before its data structure is fixed.
3. **No requirement that skills be mutually exclusive.** Instead, each kind
   of observation is mapped explicitly to the skill or skills it counts
   towards (cf. the knowledge-tracing "Q-matrix"; [UNVERIFIED]: source still
   to be found and checked).
4. **A dimension is added only if it passes three tests:**
   - it is observable and attributable to the developer rather than the AI;
   - it changes the policy (otherwise it is not worth estimating);
   - it is relevant to the problem, backed by a source or a clear argument.

## Why

- Syntax is easy to observe but is arguably the skill AI affects least, so it
  is only justified as a pilot for a structure that later skills reuse
  (refines 0001).
- Evidence of syntax skill comes from code the developer typed, so it thins
  out as AI use grows. Testing the core against a comprehension-type skill
  early stops the data structure being shaped around syntax alone.
- Non-overlapping skills are not achievable in practice (one observation can
  reflect several skills). Making the observation-to-skill mapping explicit is
  achievable and defensible.
- The three tests guard against adding dimensions for their own sake, which
  is how the earlier taxonomies grew.

## Still open

- Which non-syntax skill is used for the test in point 2.
- What counts as evidence of syntax competence, and how the estimate is
  updated (open questions 7–9).
- A verified source for the Q-matrix idea.
