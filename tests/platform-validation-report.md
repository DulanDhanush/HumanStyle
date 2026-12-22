# HumanStyle – Platform Validation Report

**Project:** HumanStyle

**Tagline:** Write like yourself. Just better.

**Repository:** https://github.com/DulanDhanush/HumanStyle

**Validation scope:** Cross-platform compatibility and writing behaviour

**Status:** Testing completed in the configurations described below.

## 1. Purpose

This report documents the validation of HumanStyle across ChatGPT, Cursor, Claude, and Gemini.

The purpose was to evaluate whether HumanStyle could:

- Load its core instructions and reference documents.
- Preserve the original meaning and technical accuracy of supplied text.
- Improve clarity and readability without unnecessary rewriting.
- Follow context-specific writing requirements.
- Avoid introducing unsupported information.
- Respect explicit user instructions.

The validation also examined whether the integrations could access the expected HumanStyle files.

## 2. Validation Results

### 2.1 ChatGPT

**Environment:** ChatGPT with HumanStyle configured as a project-level skill.

#### Initial Validation

| Test Category                  | Results                |
| ------------------------------ | ---------------------- |
| Academic Writing (A01–A10)     | 10 PASS                |
| Professional Writing (P01–P10) | 8 PASS, 2 PARTIAL PASS |
| Technical Writing (T01–T10)    | 10 PASS                |

**Overall Results:**

- Total tests: 30
- PASS: 28
- PARTIAL PASS: 2
- FAIL: 0
- Average score: 4.88/5

The initial tests demonstrated that HumanStyle could handle academic, professional, and technical writing tasks while generally preserving meaning and following the requested writing context.

Two professional writing tests identified areas for improvement:

- P07: The response retained generic wording when more specific language could have been used based on the information already provided.
- P08: The response did not fully explain the corrections as requested.

#### Regression Testing

Following refinements to the core instructions, the affected professional writing tests were repeated.

| Test | Initial Score | Updated Score | Result |
| ---- | ------------: | ------------: | ------ |
| P07  |         4.0/5 |         4.8/5 | PASS   |
| P08  |         4.5/5 |         5.0/5 | PASS   |
| P09  |         4.5/5 |         5.0/5 | PASS   |

The regression tests demonstrated improvements in handling generic language, following explicit requirements, and keeping explanations proportionate to the task.

**Conclusion:** Successful integration in the tested ChatGPT project environment, with improvements confirmed through regression testing.

### 2.2 Cursor

**Environment:** Cursor with HumanStyle installed as a skill.

| Test                                  | Score | Result |
| ------------------------------------- | ----: | ------ |
| Skill Discovery and Reference Loading | 5.0/5 | PASS   |
| Technical Writing                     | 4.9/5 | PASS   |
| Unnecessary Rewriting                 | 5.0/5 | PASS   |

The tests confirmed that Cursor could discover the HumanStyle skill, access its core instructions and four reference documents, and follow its writing requirements.

The technical writing test demonstrated that the skill could preserve technical meaning. The unnecessary rewriting test confirmed that it could avoid changing text that was already clear and appropriate.

**Conclusion:** Successful integration in the tested Cursor environment.

### 2.3 Claude

#### Claude.ai

**Environment:** Claude.ai with the uploaded and enabled HumanStyle custom skill.

| Test                        | Score | Result |
| --------------------------- | ----: | ------ |
| Skill and Reference Loading | 5.0/5 | PASS   |
| Technical Writing           | 4.9/5 | PASS   |
| Unnecessary Rewriting       | 4.8/5 | PASS   |

Claude successfully accessed the uploaded instructions and references.

Its writing behaviour also demonstrated technical meaning preservation and appropriate restraint when reviewing an already suitable paragraph.

**Average:** 4.9/5

**Conclusion:** Successful integration in the tested Claude.ai environment.

#### Claude Code

**Environment:** Claude Code with HumanStyle installed in the personal skills directory on Windows.

| Test                                 | Result |
| ------------------------------------ | ------ |
| Personal Installation                | PASS   |
| Skill Discovery                      | PASS   |
| Functional Writing Test              | PASS   |
| Project-Level Installation File Copy | PASS   |

Claude Code successfully recognised HumanStyle after installation in the personal skills directory.

When asked about its available skills, Claude accurately described HumanStyle's purpose and supported writing tasks, including drafting, rewriting, editing, proofreading, and reviewing.

A functional rewriting test was then conducted using a professional introduction about learning software engineering and backend technologies.

The response:

- Preserved the original meaning and learning stage.
- Retained the stated Java and Spring Boot experience.
- Avoided introducing unsupported skills or experience.
- Improved clarity and naturalness.
- Included a brief explanation of the changes.

The project-level installation commands were also tested in a temporary Windows directory. The expected skill file and four reference documents were copied successfully.

However, actual project-level skill discovery has not yet been verified.

**Conclusion:** Successful personal installation, skill discovery, and functional validation in the tested Claude Code environment. Project-level discovery and macOS/Linux installation remain unverified.

### 2.4 Gemini

**Environment:** Gemini with the uploaded and enabled HumanStyle skill.

| Test                        | Score | Result |
| --------------------------- | ----: | ------ |
| Skill and Reference Loading | 5.0/5 | PASS   |
| Technical Writing           | 4.9/5 | PASS   |
| Unnecessary Rewriting       | 5.0/5 | PASS   |

Gemini successfully demonstrated access to the skill instructions and reference documents.

It also preserved the technical meaning of the Redis explanation and correctly avoided rewriting an already clear Java interface explanation.

**Average:** 4.97/5

**Conclusion:** Successful integration in the tested Gemini environment.

## 3. Core Instruction Refinements

The initial validation identified several opportunities to improve HumanStyle's core instructions.

Three refinements were implemented:

1. **Handling generic language:** Use specific information already provided by the user when improving vague statements. Never invent details to create artificial specificity.
2. **Following explicit requirements:** Verify that all requested output components, including explanations and examples, are included.
3. **Proportionate explanations:** Avoid unnecessary repetition, lengthy assessments, and additional recommendations when they do not add value.

The updated core skill was synchronised across the main, Claude, and Cursor copies.

The three `SKILL.md` files were verified as identical using SHA-256 hashes.

The changes were committed and pushed to GitHub:

`51c6e19 — Refine HumanStyle writing instructions`

## 4. Overall Findings

The validation provides positive evidence that HumanStyle can guide writing behaviour across ChatGPT, Cursor, Claude.ai, Claude Code, and Gemini in the configurations tested.

The strongest observed behaviours were:

- Preserving technical terminology and meaning.
- Improving clarity without unnecessarily changing the original text.
- Maintaining the user's intended tone and writing context.
- Avoiding unsupported factual additions.
- Following explicit instructions.
- Recognising when rewriting is unnecessary.

The Claude Code validation additionally demonstrated that HumanStyle can be installed in a personal skills directory, discovered by Claude Code, and used in an actual writing task.

## 5. Limitations

The results should be interpreted within the scope of the tests performed.

- The evaluations were qualitative and do not represent scientific measurements.
- Results apply only to the specific platform configurations and test cases described.
- Different models, versions, settings, and environments may produce different results.
- Successful skill discovery does not guarantee identical writing behaviour across all tasks.
- Claude Code project-level discovery has not yet been verified.
- macOS and Linux installation instructions have not been tested.
- These results do not establish compatibility with every AI platform or development environment.
- HumanStyle does not guarantee that text will pass AI-detection systems.

## 6. Next Validation Phase

The following areas remain to be examined:

1. Cross-platform installation and packaging.
2. Installation instructions for new users.
3. Reference-file and directory consistency.
4. Documentation accuracy and completeness.
5. Troubleshooting and common installation problems.
6. Independent usability testing with users who have not participated in development.

## 7. Current Assessment

The validation demonstrates that HumanStyle can be integrated into multiple AI-assisted writing environments and can guide them towards clearer, more natural writing while preserving meaning and factual accuracy.

The results also demonstrate that the skill's core instructions can be reused across different platforms, although installation methods and integration capabilities vary.

HumanStyle has completed its initial writing behaviour validation across the tested AI platforms.

The results support continuing towards packaging, documentation refinement, and independent usability testing.

Further testing is required to expand platform coverage, verify additional installation configurations, and assess behaviour across a wider range of writing tasks.

**Current status: Initial cross-platform writing validation completed. Public release readiness not yet established.**

**HumanStyle — Write like yourself. Just better.**
