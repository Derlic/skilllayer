# Progress log

One entry per working session, newest first, added at the end of the session.
It is a record of what moved, kept so progress can be seen over weeks and
months. Do not rewrite past entries; correct them in a later entry.

Each entry: date, what was done, decisions made, and what is next.

---

## 2026-12-03 (later session)

**Done**
- Verified sources for open question 14 (Q-matrix: Barnes, 2005, read in
  full; three older sources with bibliographic details only) and open
  question 17 (tracing and writing: Lopez et al., 2008; Venables et al.,
  2009; Lister et al., 2009; Xie et al., 2019). Added to `references.md`.
- Closed open question 14; updated 17 with the evidence and its weakness.

- Read KLI (Koedinger et al., 2012) in full; added to `references.md`.
  Corbett & Anderson (1994) could not be fetched.
- First framing of the "skill" question (definition vs granularity) was
  premature; split into smaller questions at the user's request.

**Decisions**
- 0017: skill is a hidden state inferred from performance; an explicit
  assumption, limits recorded.
- 0018: skill means unaided ability; tracing measures taken without AI in
  all conditions; task completion reported as aided performance; review
  triggers recorded.

- 0019: evidence of tracing skill is a recorded checkpoint answer (item,
  outcome, mapping, conditions); no AI, no running code.
- Demo for the supervisor: a clickable mock with placeholders labelled
  (option C), not a working prototype.

**Next**
- Build the mock for the 2026-12-04 meeting; raise open question 18 there.
- Remaining open questions, then the data structure and maths (question 9).

---

## 2026-12-03

**Done**
- Added `CLAUDE.md` and the foundations doc skeleton (`docs/`).
- Removed the legacy prototype from the tree; kept under tag
  `legacy-prototype` and summarised in `docs/legacy.md`.
- Added `docs/status.md` and the one-topic-at-a-time working rule.
- Started this progress log.

**Decisions**
- 0001: start skill modelling with syntax only.
- 0002: no ethics approval.
- 0003: remove the legacy prototype.
- 0004: skill-agnostic core (observation → estimate → policy), piloted on
  syntax; explicit observation-to-skill mapping; three tests for new
  dimensions.
- 0005: the problem is skill erosion; code quality is a consequence, not a
  claim.
- 0006: "skill erosion" means failure to form skill; decay is future work.
- 0007: three conditions (SkillLayer, fixed restriction, unrestricted AI).
- 0008: primary outcome is a non-syntax skill (to be chosen); syntax is
  secondary.
- 0009: primary outcome is code reading and tracing; debugging is future
  work.
- 0010: the claim; task completion reported, not claimed.
- 0011: users are students who have completed one introductory Python
  course; pre-test of tracing skill.
- 0012: research question plus a sub-question on the estimate's agreement
  with an independent test.
- 0013: same in-tool tracing checkpoints in all conditions; only SkillLayer
  adapts to them.
- 0014: "assistance level" means how much of the work the AI does, on an
  ordered scale.
- 0015: levels enforced by prompt plus output filter; replies audited.
- 0016: "skill", not "competence"; "governance" dropped.

**Next**
- Define "skill" and "evidence", then the skill model (open questions 7–9).
- At the next supervisor meeting: does decision 0002 (no ethics approval)
  still hold (open question 18)?
