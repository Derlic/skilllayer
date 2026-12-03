# 0017: Skill is a hidden state, inferred from performance

Date: 2026-12-03
Status: accepted

## Decision

**Skill** is a hidden (latent) state of the learner. It is never observed
directly; performance on tasks is evidence of it, and several observations
are needed to infer it.

This follows Koedinger, Corbett & Perfetti (2012), who define a knowledge
component as "an acquired unit of cognitive function or structure that can be
inferred from performance on a set of related tasks" and state that it is not
directly observable. It is adopted as an explicit **assumption**, not a
finding the study tests.

Not decided here: whether skill is unaided ability (the next definitions
question), how finely skills are split (open question 10), and what counts as
evidence (open question 8).

## Why

- The claim (decision 0010) is about *forming* skill, a lasting change. That
  only makes sense if skill is distinct from a single performance.
- It gives the sub-question (decision 0012) a clear meaning: the in-tool
  estimate and the independent tracing test are two kinds of evidence about
  one hidden state.
- The rejected alternative, skill as performance on a defined set of tasks,
  narrows the claim to "scores higher on these tasks" and leaves the adaptive
  policy without a reason to act on anything beyond the last task.

## Known limitations

- **Untested assumption.** The study assumes the in-tool checkpoints and the
  pre/post-test reflect the same hidden state. It cannot show this; if the
  answer to the sub-question is "no", this assumption is one possible cause.
  To be stated in the dissertation's limitations (`foundations.md` §9).
- **Momentary performance versus skill** (open question 8a). Koedinger et al.
  (2012) note that success straight after instruction is weaker evidence than
  success on a delayed task. A checkpoint answered just after AI help may
  show the help, not the skill. Must be addressed when "evidence" is defined.
- **One source.** The view rests on KLI. Corbett & Anderson (1994) has not
  yet been read; it should be checked for consistency before the skill model
  is fixed.

## Consequences

- `foundations.md` §5 defines skill on this basis; §9 lists the untested
  assumption.
- Any estimate SkillLayer computes is an estimate of a hidden state, with
  uncertainty, not a measurement.
