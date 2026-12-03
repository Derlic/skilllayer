# SkillLayer: foundations

Working foundation of the dissertation. Each section is empty on purpose: it is
filled in only once we have agreed on its content. Questions in italics are
prompts and are removed when the section is written.

## 1. Problem

Settled so far (decision 0005): the problem is skill erosion through reliance
on AI coding assistance. Code-quality erosion is discussed as a possible
consequence only. "Skill erosion" means failure to form skill while learning
or practising with AI help (decision 0006); decay of skill already held is a
hypothesis for future work.

*What goes wrong when developers use AI coding assistants, for whom, and what
is the evidence? Separate what is shown by studies from what is plausible but
unshown.*

## 2. Claim

> Learners whose AI assistance is adjusted to evidence of their skill by
> SkillLayer form more code reading and tracing skill than learners given
> either a fixed restriction on AI assistance or unrestricted AI assistance.

(Decision 0010.) Syntax is a secondary outcome (0008). Task completion is
reported but not claimed. The evaluation can show "better than" the
alternatives tested, not that SkillLayer is necessary (0007).

## 3. Research question

> **RQ.** Does adjusting AI assistance to evidence of a learner's skill lead
> to more code reading and tracing skill than a fixed restriction or
> unrestricted AI assistance?

> **SQ.** Does SkillLayer's in-tool estimate of tracing skill agree with an
> independent tracing test?

(Decision 0012.) The SQ separates a wrong estimate from a policy that does not
help, if the answer to the RQ is "no".

## 4. Scope and non-goals

Settled so far: Python (decision 0001); users are students who have completed
one introductory Python course, with prior tracing skill measured by a
pre-test (decision 0011). Working developers are future work.

*What SkillLayer does and deliberately does not do. Language, IDE, user group,
task types.*

## 5. Definitions

- **Assistance level:** a point on an ordered scale of how much of the work
  the AI does, from explaining concepts to writing the full solution
  (decision 0014). Number of levels and boundaries not yet fixed.

- Terms (decision 0016): "skill" only, never "competence"; no "governance" —
  SkillLayer *regulates AI assistance* for an individual learner.

- **Skill:** a hidden (latent) state of the learner, never observed directly
  and inferred from performance on several tasks (decision 0017, following
  Koedinger et al., 2012). An assumption, not something the study tests.
  Skill means what the learner can do **without AI help** (decision 0018).
  Still open: how finely skills are split (open question 10).

- **Aided performance:** what the learner achieves with the AI at the
  assistance level they were given, shown by task completion. Reported
  separately from skill and descriptive only (decision 0018).

- **Evidence (of tracing skill):** a recorded answer to an explicit tracing
  checkpoint, with four parts: item, outcome, the skill(s) it maps to, and
  the conditions (no AI, no running the code; time since last AI help
  recorded). Signals from normal work do not count (decision 0019).

## 6. Skill model (starting with syntax)

Settled so far (decision 0004): a skill-agnostic core of observation →
estimate → policy, piloted on syntax; each observation is mapped explicitly to
the skill(s) it counts towards; new dimensions must pass three tests.

*What syntax skill is, what observable evidence counts toward it, how the
estimate is updated, and how it decides the assistance permitted.*

## 7. Evaluation

Settled so far:
- Three conditions: SkillLayer, fixed restriction, unrestricted AI (0007).
- Primary outcome: code reading and tracing; secondary: syntax; task
  completion reported, not claimed (0008–0010).
- Tracing pre-test and post-test, with items independent of the in-tool
  evidence (0011, 0012).
- All conditions answer the same in-tool tracing checkpoints; only SkillLayer
  uses them to adjust assistance (0013).
- All tracing measures (pre-test, checkpoints, post-test) are answered
  without AI in every condition; task completion is reported as aided
  performance (0018).
- Assistance levels enforced by prompt plus output filter; a sample of
  replies audited afterwards and the violation rate reported (0015).

*How we would know the claim is true. Conditions compared, measures, tasks,
participants, and what result would count against the claim.*

## 8. Related work

*Built from `docs/references.md` only. How SkillLayer differs from the closest
prior work.*

## 9. Risks and limitations

Settled so far:
- Skill is assumed to be a single hidden state that both the in-tool
  checkpoints and the tracing test reflect (decision 0017). The study does
  not test this; a "no" to the SQ may come from this assumption failing.
- Learners will have AI in practice; why unaided tracing skill matters must
  be argued, not assumed (decision 0018). Review triggers are listed there.
- In-tool checkpoints may show momentary performance after AI help rather
  than skill (open question 8a).

*What could make the results invalid or uninteresting, and how each is
mitigated.*
