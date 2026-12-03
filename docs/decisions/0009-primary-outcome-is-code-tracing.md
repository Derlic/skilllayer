# 0009: The primary outcome is code reading and tracing; debugging is future work

Date: 2026-12-03
Status: accepted

## Decision

The primary-outcome skill (decision 0008) is **code reading and tracing**:
the ability to read code and predict what it does, for example its output.
It is also the non-syntax skill that tests the core (decision 0004, point 2).

**Debugging** is named as a future dimension. It must pass the three tests in
decision 0004 before it is added.

## Why

- Tracing is straightforward to test, and there is precedent for measuring it
  in novice programmers (Lister et al., 2004).
- It can be observed during AI use, by asking the learner to predict what the
  AI's code will do, so evidence of it does not dry up as AI use grows (unlike
  syntax).
- Debugging has the strongest motivation (Shen & Tamkin, 2026 found the
  largest gap there) but is harder to observe in the tool and to score
  reliably.

## Consequences

- The verified evidence shows the largest gap in debugging, not tracing. The
  choice of tracing must be argued: why tracing is relevant to the problem,
  ideally with a source linking tracing to wider programming skill (open
  question 17).
- Both papers are cited from the notes in `docs/references.md`. Re-read them
  before writing the dissertation sections that rely on them.
