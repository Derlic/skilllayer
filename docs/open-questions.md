# Open questions

Each question is yours to decide unless marked otherwise. When one is settled,
move it into a decision record and delete it here.

## Foundations

1. **What exactly is the problem?** Skill erosion, code-quality erosion, or
   both? The Shen & Tamkin (2026) trial supports skill erosion (lower mastery,
   biggest gap in debugging). What is the evidence for code-quality erosion?
2. **What is the dissertation's claim?** One sentence the evaluation could show
   to be true or false.
3. **Who is the user?** Students, junior developers, anyone? This decides the
   tasks, the baseline and who you recruit.

## The syntax skill

4. **Is syntax the right first skill?** For: it is the most directly
   observable (compiler and parser errors, edits). Against: the motivating
   evidence points at debugging and conceptual understanding, and syntax is
   arguably where AI help does the least harm. A viva examiner may ask why you
   protect the skill that matters least.
5. **What does "syntax competence" mean?** Knowing the rules of one language?
   Writing code that parses first time? Reading syntax correctly?
6. **What counts as evidence?** If the AI writes the code, what observable
   behaviour still tells you about the developer's syntax skill?
7. **How is the score updated?** BKT, PFA, something simpler? Choose after 5
   and 6, not before.

8. **Should syntax be split into sub-skills** (indentation, delimiters,
   keywords), each estimated separately? Tried in the legacy prototype (see
   `docs/legacy.md`); the split itself was never justified.
9. **Are the legacy intervention ideas worth keeping?** The skeleton-first gate
   (developer writes the structure before AI fills the body) and cloze
   completion (AI output with tokens removed). Each needs a source or a clear
   argument for why it builds or preserves skill. Decide after 5 and 6.

## Practical

10. **Dissertation format.** LaTeX or Word? Does UCL or your department give a
    template and a word limit? (`FYProjectGuidelines.pdf` and
    `project_report.tex` sit next to the repo and may already answer this.)
