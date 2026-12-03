# Open questions

Each question is yours to decide unless marked otherwise. When one is settled,
move it into a decision record and delete it here.

## Foundations

4. **Is skill decay over time supported by evidence?** The verified sources
   cover skill *formation* (Shen & Tamkin, 2026), not decay of existing skill.
   Decision 0006 puts decay out of scope for now and treats it as a
   hypothesis; a source would be needed to bring it back in.

## Skill dimensions

5. **Is "algorithms" a good second dimension?** Judge it against the three
   tests in decision 0004. What would count as observable evidence of
   algorithmic skill that is attributable to the developer?
17. **Why is tracing relevant to the problem?** Decision 0009 makes tracing
   the primary outcome, but the verified gap (Shen & Tamkin, 2026) is largest
   in debugging. Sources now verified (`references.md` 18–21): tracing
   correlates with code writing in introductory exams (Lopez et al., 2008;
   Venables et al., 2009), including in Python (Lister et al., 2009), and is
   proposed as a distinct, first-learned skill (Xie et al., 2019). Weakness:
   all of it is correlational or exploratory; none shows that building
   tracing skill improves writing or debugging. Your call: is this enough to
   justify tracing as the primary outcome, or does the dissertation need to
   argue the link explicitly and state the gap as a limitation?

## The syntax skill

6. **Is syntax the right first skill?** For: it is the most directly
   observable (compiler and parser errors, edits). Against: the motivating
   evidence points at debugging and conceptual understanding, and syntax is
   arguably where AI help does the least harm. A viva examiner may ask why you
   protect the skill that matters least. Partly answered by decision 0004:
   syntax is a pilot for a skill-agnostic core, not the end goal.
7. **What does "syntax skill" mean?** Knowing the rules of one language?
   Writing code that parses first time? Reading syntax correctly?
8. **What counts as evidence of syntax skill?** (Tracing evidence is settled
   by decision 0019.) If the AI writes the code, what observable behaviour
   still tells you about the learner's syntax skill? Signals from normal work
   were excluded for tracing; they may still be considered here.
8a. **Should evidence be weighted by time since AI help?** Decision 0019
   records the time; KLI (Koedinger et al., 2012) says success right after
   instruction is weaker evidence than success on a delayed task. Decide with
   question 9.
8b. **May documentation be used during checkpoints?** AI and running the code
   are excluded (decision 0019); documentation is not yet decided.
9. **How is the estimate stored and updated?** The data structure and the
   maths (BKT, PFA, something simpler). The user wants to settle this once
   the remaining definition questions are answered; choose after 7, 8 and 8a,
   not before.
10. **Should syntax be split into sub-skills** (indentation, delimiters,
   keywords), each estimated separately? Tried in the legacy prototype (see
   `docs/legacy.md`); the split itself was never justified.
11. **Are the legacy intervention ideas worth keeping?** The skeleton-first gate
   (developer writes the structure before AI fills the body) and cloze
   completion (AI output with tokens removed). Each needs a source or a clear
   argument for why it builds or preserves skill. Decide after 7 and 8.

## Evaluation

15. **What is the fixed-restriction condition?** Its form (for example a
    static instruction file) and its level. It must be a fair, realistic
    alternative, or the comparison proves nothing (decision 0007).
16. **What if recruitment falls short of three conditions?** Decide in
    advance which condition is dropped, so the choice is not made after
    seeing the data. Needs a rough participant estimate first.
18. **Does decision 0002 (no ethics approval) still hold?** It was agreed
    with the supervisor as "minimal-risk user testing". The study is now a
    three-condition controlled experiment with students, pre/post tests, and
    one condition expected to learn less. Your call, with the supervisor.
20. **How many assistance levels, with what boundaries?** A design choice
    that must be justified (decision 0014).

## Practical

21. **Development workflow for the real code.** The user wants a sustainable
    way of working that avoids technical debt and keeps them aware of why
    and how everything is implemented. Settle before any real code is
    written: structure, testing, review, how changes are explained. The user
    mentioned "P-stack" and the "software factory" idea; Claude does not
    recognise "P-stack" and needs a pointer from the user.

12. **Dissertation format.** LaTeX or Word? Does UCL or your department give a
    template and a word limit? (`FYProjectGuidelines.pdf` and
    `project_report.tex` sit next to the repo and may already answer this.)
