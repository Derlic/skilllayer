# Curated Papers — corrected

Status key:
- **Verified**: details checked against the publisher, arXiv, Crossref/DBLP or the authors' own copy.
- **Fixed**: the original entry had errors; corrected below.
- **Replaced**: the original entry did not correspond to a real paper.
- **Removed**: not an academic source.

The "How to cite in SkillLayer" notes from the Gemini version have been dropped. Several of them overstated what the papers show. Decide how each paper is used once the design is settled, not before.

---

## 1. Peng et al. (2023) — Fixed

Peng, S., Kalliamvakou, E., Cihon, P., & Demirer, M. (2023). *The Impact of AI on Developer Productivity: Evidence from GitHub Copilot*. arXiv:2302.06590.

- Error: first author is **Sida** Peng, not "Siyer". BibTeX also had "Demirer, Mert Demirer". It is an arXiv preprint, so `@misc`, not `@inproceedings`.
- What it actually shows: on **one task** (implementing an HTTP server in JavaScript), the Copilot group finished 55.8% faster, with a wide 95% CI of 21–89%. Don't present it as a general productivity figure.

## 2. Barke, James & Polikarpova (2023) — Fixed

Barke, S., James, M. B., & Polikarpova, N. (2023). Grounded Copilot: How Programmers Interact with Code-Generating Models. *Proceedings of the ACM on Programming Languages*, 7(OOPSLA1), Article 78. https://doi.org/10.1145/3586030

- Error: the authors were wrong ("Barke, T., Mbakwe, M. B., & Vasilescu, B." do not exist as this author list), and so was the title.
- What it shows: a grounded-theory study of 20 participants. It identifies two interaction modes: **acceleration** (the programmer knows what to do next and uses the tool to get there faster) and **exploration** (the programmer is unsure and uses the tool to explore options). Received an OOPSLA 2023 Distinguished Paper award.

## 3. Vaithilingam, Zhang & Glassman (2022) — Verified

Vaithilingam, P., Zhang, T., & Glassman, E. L. (2022). Expectation vs. Experience: Evaluating the Usability of Code Generation Tools Powered by Large Language Models. In *CHI Conference on Human Factors in Computing Systems Extended Abstracts (CHI EA '22)*. ACM. https://doi.org/10.1145/3491101.3519665

- It is a 7-page late-breaking work (extended abstract), not a full paper. Weigh it accordingly.

## 4. "Anthropic (2024/2026), Observational Analysis of Cognitive Engagement…" — Replaced

The cited title does not exist. The real study is:

Shen, J. H., & Tamkin, A. (2026). *How AI Impacts Skill Formation*. arXiv:2601.20245. Blog summary: https://www.anthropic.com/research/AI-assistance-coding-skills

- What it actually is: a **randomised controlled trial** (not observational) with 52 mostly junior developers learning **Trio**, an async Python library.
- What it actually found: the AI group was not significantly faster (about 2 min), but scored significantly lower on a mastery quiz (about 50% vs about 67%). The biggest gap was on **debugging** questions. Participants who used AI for conceptual questions or explanations scored higher; those who delegated code generation scored below 40%.
- The Gemini version's "48-hour delayed transfer test" claim is **false**: the study measured comprehension shortly after the task. The claim that "SkillLayer is the first closed-loop system…" is also unsupported. Drop it unless you do a proper prior-art search.

## 5. Bjork (1994) — Verified

Bjork, R. A. (1994). Memory and metamemory considerations in the training of human beings. In J. Metcalfe & A. P. Shimamura (Eds.), *Metacognition: Knowing about knowing* (pp. 185–205). MIT Press.

- Fix: the BibTeX was missing editors and publisher.

## 6. Buçinca, Malaya & Gajos (2021) — Fixed

Buçinca, Z., Malaya, M. B., & Gajos, K. Z. (2021). To Trust or to Think: Cognitive Forcing Functions Can Reduce Overreliance on AI in AI-assisted Decision-making. *Proceedings of the ACM on Human-Computer Interaction*, 5(CSCW1), Article 188. https://doi.org/10.1145/3449287

- Error: the title was truncated ("…Overreliance on AI Advice"). It is a journal article (PACM HCI), so `@article`.
- What it actually shows: in an experiment with N = 199 participants making **decisions with AI** (not coding), cognitive forcing designs **reduced but did not eliminate** overreliance. Participants rated the most effective designs **least favourably**, and the benefit went mostly to people high in need for cognition. It does not "prove" a System 1 → System 2 shift. The friction-vs-satisfaction trade-off is directly relevant to SkillLayer.

## 7a. Lister et al. (2004) — Verified, but its role needs changing

Lister, R., Adams, E. S., Fitzgerald, S., Fone, W., Hamer, J., Lindholm, M., McCartney, R., Moström, J. E., Sanders, K., Seppälä, O., Simon, B., & Thomas, L. (2004). A multi-national study of reading and tracing skills in novice programmers. *ACM SIGCSE Bulletin*, 36(4), 119–150. https://doi.org/10.1145/1041624.1041673

- This paper is **not** neo-Piagetian. It is about novices' ability to read, trace and predict the output of code. Lister's neo-Piagetian work came later (around 2011). It is actually useful for syntax and comprehension measurement: **predicting output** is the kind of checkpoint it validates.

## 7b. Dreyfus & Dreyfus (1980) — Verified

Dreyfus, S. E., & Dreyfus, H. L. (1980). *A Five-Stage Model of the Mental Activities Involved in Directed Skill Acquisition* (Report ORC 80-2). Operations Research Center, University of California, Berkeley. DTIC ADA084551.

- Your Dreyfus-to-macro-state mapping is set aside. If you cite Dreyfus at all, note that the five stages lack empirical support (Gobet & Chassy, 2009).

## 8. Corbett & Anderson (1994) — Verified

Corbett, A. T., & Anderson, J. R. (1994). Knowledge tracing: Modeling the acquisition of procedural knowledge. *User Modeling and User-Adapted Interaction*, 4(4), 253–278. https://doi.org/10.1007/BF01099821

- Content not yet read: the authors' lab copy timed out and the publisher copy is closed (2026-12-03). Do not describe what the model estimates from this entry until it has been read.
- Checked against Crossref (DOI 10.1007/BF01099821) on 2026-12-03: title, authors, journal, volume, issue and pages match. Crossref gives the issue date as 1995; the paper is conventionally cited as 1994. Check the year on the Springer page before final submission.

## 9. Pavlik, Cen & Koedinger (2009) — Fixed

Pavlik, P. I., Jr., Cen, H., & Koedinger, K. R. (2009). Performance Factors Analysis – A New Alternative to Knowledge Tracing. In *Proceedings of the 14th International Conference on Artificial Intelligence in Education (AIED 2009)*, Frontiers in Artificial Intelligence and Applications, Vol. 200 (pp. 531–538). IOS Press.

- Error: pages were "315–324"; correct is **531–538**.
- The note about applying "negative weighting penalties … to unverified AI copy/paste" was a Gemini design idea, not something in the paper.

## 10. Piech et al. (2015) — Correct as far as I know (not web-checked this session)

Piech, C., Bassen, J., Huang, J., Ganguli, S., Sahami, M., Guibas, L. J., & Sohl-Dickstein, J. (2015). Deep Knowledge Tracing. In *Advances in Neural Information Processing Systems 28 (NeurIPS 2015)*.

- The note mentioned "BKT/DKVMN". DKVMN is a different model (Zhang et al., 2017) that SkillLayer does not use. Removed.

## 11. "Malan et al. (2023/2024), CS50.ai: Adapting Socratic Pedagogy…" — Fixed

The title and authors were invented. The real paper is:

Liu, R., Zenke, C., Liu, C., Holmes, A., Thornton, P., & Malan, D. J. (2024). Teaching CS50 with AI: Leveraging Generative Artificial Intelligence in Computer Science Education. In *Proceedings of the 55th ACM Technical Symposium on Computer Science Education (SIGCSE 2024)*, pp. 750–756. https://doi.org/10.1145/3626252.3630938

- Check the DOI and pages against the ACM Digital Library before final submission (one index lists different values).
- The claim that CS50.ai is a "static, web-chat tutor" is wrong: the CS50 Duck also runs **inside VS Code**, with an "explain highlighted code" feature. That makes it closer prior art than the Gemini note suggested.

## 12. "CodeRabbit / Teqnovos Architectural Technical Reports" — Removed

These are not academic publications. If you discuss these products, cite their websites as grey literature (with an access date) in a related-work or industry section, and don't make claims about them you can't point to on the page.

## 13. Harel (1987) — Correct as far as I know (not web-checked this session)

Harel, D. (1987). Statecharts: A visual formalism for complex systems. *Science of Computer Programming*, 8(3), 231–274. https://doi.org/10.1016/0167-6423(87)90035-9

- Only cite this if SkillLayer ends up using a hierarchical state machine. That is still an open design decision.

---

## 14. Barnes (2005) — Verified (open question 14)

Barnes, T. (2005). The Q-matrix Method: Mining Student Response Data for Knowledge. AAAI 2005 workshop paper, AAAI Technical Report WS-05-02. https://www.aaai.org/Papers/Workshops/2005/WS-05-02/WS05-02-006.pdf

- Checked 2026-12-03 by reading the full text from aaai.org. The workshop's exact title and the paper's page numbers are not printed in the PDF, so check them on the AAAI proceedings index before final submission.
- What it says: a q-matrix is "a binary matrix showing the relationship between test items and latent or underlying attributes, or concepts". It holds a one where a question relates to a concept and a zero where it does not. Barnes credits the idea to Tatsuoka's rule-space work (Tatsuoka, 1983; Birenbaum et al., 1993). The paper's own contribution is to derive the matrix from student response data instead of writing it by hand. It reports only "preliminary results".
- Use: the source for decision 0004's explicit observation-to-skill mapping. Note the difference: in SkillLayer an expert writes the mapping; Barnes mines it from data.

## 15. Birenbaum, Kelly & Tatsuoka (1993) — Bibliographic details verified; content not read

Birenbaum, M., Kelly, A. E., & Tatsuoka, K. K. (1993). Diagnosing knowledge states in algebra using the rule-space model. *Journal for Research in Mathematics Education*, 24(5), 442–459. https://doi.org/10.5951/jresematheduc.24.5.0442

- Details checked against Crossref on 2026-12-03. Crossref also lists the JSTOR DOI 10.2307/749153 for the same article.
- Barnes (2005) gives this paper as the source of the q-matrix. I have not read it. [UNVERIFIED: what it says about the q-matrix.] Cite it only for the origin of the term, through Barnes, until it has been read.

## 16. Tatsuoka (1983) — Bibliographic details verified; content not read

Tatsuoka, K. K. (1983). Rule space: An approach for dealing with misconceptions based on item response theory. *Journal of Educational Measurement*, 20(4), 345–354. https://doi.org/10.1111/j.1745-3984.1983.tb00212.x

- Details checked against Crossref on 2026-12-03. Wiley and JSTOR refused automated access. [UNVERIFIED: whether this paper itself defines the Q-matrix.] It is commonly cited as the origin, but do not cite it for that until it has been read.

## 17. Cen, Koedinger & Junker (2006) — Bibliographic details verified; content not read

Cen, H., Koedinger, K., & Junker, B. (2006). Learning Factors Analysis – A General Method for Cognitive Model Evaluation and Improvement. In *Intelligent Tutoring Systems (ITS 2006)*, Lecture Notes in Computer Science, vol. 4053 (pp. 164–175). Springer. https://doi.org/10.1007/11774303_17

- Details checked against Crossref on 2026-12-03, except the LNCS volume number (4053), which Crossref did not return. [UNVERIFIED: volume number] Check it on the Springer page. Springer refused automated access.
- [UNVERIFIED: that it uses a Q-matrix to link knowledge-tracing-style models to skills.] It would link the Q-matrix to the knowledge-tracing family (PFA, entry 9, comes from the same group), but it has not been read.

## 18. Lopez, Whalley, Robbins & Lister (2008) — Verified (open question 17)

Lopez, M., Whalley, J., Robbins, P., & Lister, R. (2008). Relationships between reading, tracing and writing skills in introductory programming. In *Proceedings of the Fourth International Workshop on Computing Education Research (ICER '08)* (pp. 101–112). ACM. https://doi.org/10.1145/1404520.1404531

- Details checked against Crossref; abstract read through OpenAlex, 2026-12-03.
- What it shows (from the abstract): end-of-first-semester exam answers. Code tracing scores correlated with code writing scores, and so did "explain in plain English" scores. A path diagram from a stepwise regression "suggests the possibility of a hierarchy". At the bottom is knowledge of constructs. Above it come explaining, Parsons puzzles and tracing iterative code, with writing at the top.
- Limits: correlational, one exam at one institution. It does not show that practising tracing improves writing.

## 19. Venables, Tan & Lister (2009) — Verified (open question 17)

Venables, A., Tan, G., & Lister, R. (2009). A closer look at tracing, explaining and code writing skills in the novice programmer. In *Proceedings of the Fifth International Workshop on Computing Education Research (ICER '09)* (pp. 117–128). ACM. https://doi.org/10.1145/1584322.1584336

- Details checked against Crossref; abstract read through OpenAlex, 2026-12-03.
- What it shows (from the abstract): a replication on a different exam, "broadly consistent" with Lopez et al. (2008). The link between explaining and writing was sensitive to which questions were asked. The abstract states that Lopez et al.'s tracing and explaining questions together accounted for 46% of the variance in code writing.

## 20. Lister, Fidge & Teague (2009) — Verified (open question 17)

Lister, R., Fidge, C., & Teague, D. (2009). Further evidence of a relationship between explaining, tracing and writing skills in introductory programming. In *Proceedings of the 14th Annual ACM SIGCSE Conference on Innovation and Technology in Computer Science Education (ITiCSE '09)* (pp. 161–165). ACM. https://doi.org/10.1145/1562877.1562930

- Details checked against Crossref; abstract read through OpenAlex, 2026-12-03.
- What it shows (from the abstract): a replication at a new university, **in Python**, using a non-parametric analysis. "Students who cannot trace code usually cannot explain code", and students who do reasonably well at writing "have also usually acquired the ability to both trace code and explain code". Of the three, this is the closest match to SkillLayer's users (Python, introductory).

## 21. Xie et al. (2019) — Verified (open question 17)

Xie, B., Loksa, D., Nelson, G. L., Davidson, M. J., Dong, D., Kwik, H., Tan, A. H., Hwa, L., Li, M., & Ko, A. J. (2019). A theory of instruction for introductory programming skills. *Computer Science Education*, 29(2–3), 205–253. https://doi.org/10.1080/08993408.2019.1565235

- Details checked against Crossref; abstract read through OpenAlex, 2026-12-03.
- What it says (from the abstract): it proposes four skills that novices learn incrementally, with **tracing** listed first and treated as a distinct skill. The other three are writing syntax, comprehending templates and writing code with templates. An exploratory mixed-methods study found that teaching the skills incrementally improved completion and error rates and post-test understanding.
- Limits: exploratory study; it supports tracing as a separate, teachable skill, not a causal effect of tracing on writing.

## 22. Koedinger, Corbett & Perfetti (2012) — Verified, read in full

Koedinger, K. R., Corbett, A. T., & Perfetti, C. (2012). The Knowledge-Learning-Instruction Framework: Bridging the Science-Practice Chasm to Enhance Robust Student Learning. *Cognitive Science*, 36(5), 757–798. https://doi.org/10.1111/j.1551-6709.2012.01245.x

- Details checked against Crossref. Read on 2026-12-03 from the authors' final version (CMU repository on figshare, labelled "Authors' final version"). Page numbers below are not given; quote from the journal version before final submission.
- Defines a knowledge component (KC) as "an acquired unit of cognitive function or structure that can be inferred from performance on a set of related tasks". These tasks are called assessment events. The term is used broadly and covers "concept, principle, fact, or skill".
- KCs and learning events are unobservable; "Knowledge Components cause student performances, which can be observed in Assessment Events". "All KCs ... are not directly observable and multiple Assessment Events (AEs) are needed to infer" whether a KC has been acquired.
- Timing matters: success right after instruction is "weaker evidence of robust learning than success on a delayed AE". Learning is robust when it lasts, transfers to new situations or speeds up later learning.
- Use: the source for treating skill as inferred rather than observed (open question on the definition of skill), and a caution on what in-tool checkpoints can show.

---

## Corrected BibTeX

```bibtex
@misc{peng2023impact,
  title         = {The Impact of {AI} on Developer Productivity: Evidence from {GitHub} {Copilot}},
  author        = {Peng, Sida and Kalliamvakou, Eirini and Cihon, Peter and Demirer, Mert},
  year          = {2023},
  eprint        = {2302.06590},
  archivePrefix = {arXiv},
  primaryClass  = {cs.SE}
}

@article{barke2023grounded,
  title   = {Grounded {Copilot}: How Programmers Interact with Code-Generating Models},
  author  = {Barke, Shraddha and James, Michael B. and Polikarpova, Nadia},
  journal = {Proceedings of the ACM on Programming Languages},
  volume  = {7},
  number  = {OOPSLA1},
  articleno = {78},
  year    = {2023},
  doi     = {10.1145/3586030}
}

@inproceedings{vaithilingam2022expectation,
  title     = {Expectation vs.\ Experience: Evaluating the Usability of Code Generation Tools Powered by Large Language Models},
  author    = {Vaithilingam, Priyan and Zhang, Tianyi and Glassman, Elena L.},
  booktitle = {CHI Conference on Human Factors in Computing Systems Extended Abstracts},
  series    = {CHI EA '22},
  publisher = {ACM},
  year      = {2022},
  doi       = {10.1145/3491101.3519665}
}

@misc{shen2026skill,
  title         = {How {AI} Impacts Skill Formation},
  author        = {Shen, Judy Hanwen and Tamkin, Alex},
  year          = {2026},
  eprint        = {2601.20245},
  archivePrefix = {arXiv}
}

@incollection{bjork1994memory,
  title     = {Memory and metamemory considerations in the training of human beings},
  author    = {Bjork, Robert A.},
  booktitle = {Metacognition: Knowing about Knowing},
  editor    = {Metcalfe, Janet and Shimamura, Arthur P.},
  publisher = {MIT Press},
  pages     = {185--205},
  year      = {1994}
}

@article{bucinca2021trust,
  title   = {To Trust or to Think: Cognitive Forcing Functions Can Reduce Overreliance on {AI} in {AI}-assisted Decision-making},
  author  = {Bu{\c{c}}inca, Zana and Malaya, Maja Barbara and Gajos, Krzysztof Z.},
  journal = {Proceedings of the ACM on Human-Computer Interaction},
  volume  = {5},
  number  = {CSCW1},
  articleno = {188},
  year    = {2021},
  doi     = {10.1145/3449287}
}

@article{lister2004multinational,
  title   = {A multi-national study of reading and tracing skills in novice programmers},
  author  = {Lister, Raymond and Adams, Elizabeth S. and Fitzgerald, Sue and Fone, William and Hamer, John and Lindholm, Morten and McCartney, Robert and Mostr{\"o}m, Jan Erik and Sanders, Kate and Sepp{\"a}l{\"a}, Otto and Simon, Beth and Thomas, Lynda},
  journal = {ACM SIGCSE Bulletin},
  volume  = {36},
  number  = {4},
  pages   = {119--150},
  year    = {2004},
  doi     = {10.1145/1041624.1041673}
}

@techreport{dreyfus1980fivestage,
  title       = {A Five-Stage Model of the Mental Activities Involved in Directed Skill Acquisition},
  author      = {Dreyfus, Stuart E. and Dreyfus, Hubert L.},
  institution = {Operations Research Center, University of California, Berkeley},
  number      = {ORC 80-2},
  year        = {1980}
}

@article{corbett1994knowledge,
  title   = {Knowledge tracing: Modeling the acquisition of procedural knowledge},
  author  = {Corbett, Albert T. and Anderson, John R.},
  journal = {User Modeling and User-Adapted Interaction},
  volume  = {4},
  number  = {4},
  pages   = {253--278},
  year    = {1994},
  doi     = {10.1007/BF01099821}
}

@inproceedings{pavlik2009pfa,
  title     = {Performance Factors Analysis -- A New Alternative to Knowledge Tracing},
  author    = {Pavlik Jr., Philip I. and Cen, Hao and Koedinger, Kenneth R.},
  booktitle = {Proceedings of the 14th International Conference on Artificial Intelligence in Education (AIED 2009)},
  series    = {Frontiers in Artificial Intelligence and Applications},
  volume    = {200},
  pages     = {531--538},
  publisher = {IOS Press},
  year      = {2009}
}

@inproceedings{piech2015deep,
  title     = {Deep Knowledge Tracing},
  author    = {Piech, Chris and Bassen, Jonathan and Huang, Jonathan and Ganguli, Surya and Sahami, Mehran and Guibas, Leonidas J. and Sohl-Dickstein, Jascha},
  booktitle = {Advances in Neural Information Processing Systems 28},
  year      = {2015}
}

@inproceedings{liu2024cs50,
  title     = {Teaching {CS50} with {AI}: Leveraging Generative Artificial Intelligence in Computer Science Education},
  author    = {Liu, Rongxin and Zenke, Carter and Liu, Charlie and Holmes, Andrew and Thornton, Patrick and Malan, David J.},
  booktitle = {Proceedings of the 55th ACM Technical Symposium on Computer Science Education V. 1},
  series    = {SIGCSE 2024},
  pages     = {750--756},
  publisher = {ACM},
  year      = {2024},
  doi       = {10.1145/3626252.3630938}
}

@article{harel1987statecharts,
  title   = {Statecharts: A visual formalism for complex systems},
  author  = {Harel, David},
  journal = {Science of Computer Programming},
  volume  = {8},
  number  = {3},
  pages   = {231--274},
  year    = {1987},
  doi     = {10.1016/0167-6423(87)90035-9}
}

@inproceedings{barnes2005qmatrix,
  title     = {The {Q}-matrix Method: Mining Student Response Data for Knowledge},
  author    = {Barnes, Tiffany},
  booktitle = {{AAAI} 2005 Workshop},
  note      = {AAAI Technical Report WS-05-02; workshop title and pages to be checked},
  publisher = {AAAI Press},
  year      = {2005}
}

@article{birenbaum1993diagnosing,
  title   = {Diagnosing Knowledge States in Algebra Using the Rule-Space Model},
  author  = {Birenbaum, Menucha and Kelly, Anthony E. and Tatsuoka, Kikumi K.},
  journal = {Journal for Research in Mathematics Education},
  volume  = {24},
  number  = {5},
  pages   = {442--459},
  year    = {1993},
  doi     = {10.5951/jresematheduc.24.5.0442}
}

@article{tatsuoka1983rule,
  title   = {Rule Space: An Approach for Dealing with Misconceptions Based on Item Response Theory},
  author  = {Tatsuoka, Kikumi K.},
  journal = {Journal of Educational Measurement},
  volume  = {20},
  number  = {4},
  pages   = {345--354},
  year    = {1983},
  doi     = {10.1111/j.1745-3984.1983.tb00212.x}
}

@inproceedings{cen2006lfa,
  title     = {Learning Factors Analysis -- A General Method for Cognitive Model Evaluation and Improvement},
  author    = {Cen, Hao and Koedinger, Kenneth R. and Junker, Brian},
  booktitle = {Intelligent Tutoring Systems (ITS 2006)},
  series    = {Lecture Notes in Computer Science},
  volume    = {4053},
  pages     = {164--175},
  publisher = {Springer},
  year      = {2006},
  doi       = {10.1007/11774303_17}
}

@inproceedings{lopez2008relationships,
  title     = {Relationships between Reading, Tracing and Writing Skills in Introductory Programming},
  author    = {Lopez, Mike and Whalley, Jacqueline and Robbins, Phil and Lister, Raymond},
  booktitle = {Proceedings of the Fourth International Workshop on Computing Education Research},
  series    = {ICER '08},
  pages     = {101--112},
  publisher = {ACM},
  year      = {2008},
  doi       = {10.1145/1404520.1404531}
}

@inproceedings{venables2009closer,
  title     = {A Closer Look at Tracing, Explaining and Code Writing Skills in the Novice Programmer},
  author    = {Venables, Anne and Tan, Grace and Lister, Raymond},
  booktitle = {Proceedings of the Fifth International Workshop on Computing Education Research},
  series    = {ICER '09},
  pages     = {117--128},
  publisher = {ACM},
  year      = {2009},
  doi       = {10.1145/1584322.1584336}
}

@inproceedings{lister2009further,
  title     = {Further Evidence of a Relationship between Explaining, Tracing and Writing Skills in Introductory Programming},
  author    = {Lister, Raymond and Fidge, Colin and Teague, Donna},
  booktitle = {Proceedings of the 14th Annual ACM SIGCSE Conference on Innovation and Technology in Computer Science Education},
  series    = {ITiCSE '09},
  pages     = {161--165},
  publisher = {ACM},
  year      = {2009},
  doi       = {10.1145/1562877.1562930}
}

@article{xie2019theory,
  title   = {A Theory of Instruction for Introductory Programming Skills},
  author  = {Xie, Benjamin and Loksa, Dastyni and Nelson, Greg L. and Davidson, Matthew J. and Dong, Dongsheng and Kwik, Harrison and Tan, Alex Hui and Hwa, Leanne and Li, Min and Ko, Amy J.},
  journal = {Computer Science Education},
  volume  = {29},
  number  = {2--3},
  pages   = {205--253},
  year    = {2019},
  doi     = {10.1080/08993408.2019.1565235}
}

@article{koedinger2012kli,
  title   = {The Knowledge-Learning-Instruction Framework: Bridging the Science-Practice Chasm to Enhance Robust Student Learning},
  author  = {Koedinger, Kenneth R. and Corbett, Albert T. and Perfetti, Charles},
  journal = {Cognitive Science},
  volume  = {36},
  number  = {5},
  pages   = {757--798},
  year    = {2012},
  doi     = {10.1111/j.1551-6709.2012.01245.x}
}
```
