n# HumanStyle â€” Cross-Platform Validation Report

**Project:** HumanStyle
**Tagline:** Write like yourself. Just better.
**Repository:** https://github.com/DulanDhanush/HumanStyle
**Validation scope:** Initial cross-platform compatibility and writing behaviour
**Status:** Testing completed in the configurations described below

## 1. Purpose

This report documents the initial validation of HumanStyle across ChatGPT, Cursor, Claude, and Gemini.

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

**Environment:** HumanStyle-enabled ChatGPT Project.

#### Initial test suite

| Category             |  Tests | Average Score |
| -------------------- | -----: | ------------: |
| Academic Writing     |     10 |        4.96/5 |
| Professional Writing |     10 |        4.72/5 |
| Technical Writing    |     10 |        4.96/5 |
| **Overall**          | **30** |    **4.88/5** |

Results:

- PASS: 28
- PARTIAL PASS: 2
- FAIL: 0

#### Regression tests

Three additional tests were conducted after refining the core instructions.

| Test                         | Score | Result |
| ---------------------------- | ----: | ------ |
| Generic Business Language    | 4.8/5 | PASS   |
| Explicit Output Requirements | 5.0/5 | PASS   |
| Proportionate Explanations   | 5.0/5 | PASS   |

**Regression average:** 4.93/5

The refinements addressed generic wording, missing requested explanations, and unnecessarily lengthy supporting commentary.

### 2.2 Cursor

**Environment:** Cursor project using `.cursor/skills/humanstyle/`.

| Validation Area             | Score | Result |
| --------------------------- | ----: | ------ |
| Skill discovery             |     â€” | PASS   |
| Core instruction loading    | 5.0/5 | PASS   |
| Reference document access   | 5.0/5 | PASS   |
| Technical writing behaviour | 4.9/5 | PASS   |
| Unnecessary rewriting       | 5.0/5 | PASS   |

The tests confirmed that Cursor could discover the HumanStyle skill, access its core instructions and four reference documents, and follow its writing requirements.

**Conclusion:** Successful integration in the tested Cursor environment.

### 2.3 Claude

**Environment:** Claude.ai with the uploaded and enabled HumanStyle custom skill.

| Test                        | Score | Result |
| --------------------------- | ----: | ------ |
| Skill and Reference Loading | 5.0/5 | PASS   |
| Technical Writing           | 4.9/5 | PASS   |
| Unnecessary Rewriting       | 4.8/5 | PASS   |

Claude successfully accessed the uploaded instructions and references.

Its writing behaviour also demonstrated technical meaning preservation and appropriate restraint when reviewing an already suitable paragraph.

**Average:** 4.9/5

**Conclusion:** Successful integration in the tested Claude environment.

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

## 3. Refinements Made During Validation

Three targeted improvements were introduced into the core HumanStyle instructions:

1. **Handling generic language:** Use specific information already provided by the user when improving vague statements. Never invent details to create artificial specificity.
2. **Following explicit requirements:** Verify that all requested output components, including explanations and examples, are included.
3. **Proportionate explanations:** Avoid unnecessary repetition, lengthy assessments, and additional recommendations when they do not add value.

The updated core skill was synchronised across the main, Claude, and Cursor copies.

The three `SKILL.md` files were verified as identical using SHA-256 hashes.

The changes were committed and pushed to GitHub:

`51c6e19 â€” Refine HumanStyle writing instructions`

## 4. Overall Findings

The initial validation provides positive evidence that HumanStyle can guide writing behaviour across all four tested platforms.

The strongest observed behaviours were:

- Preserving technical terminology and meaning.
- Improving clarity without unnecessarily changing the original text.
- Avoiding unsupported technical explanations.
- Recognising when no rewrite is required.
- Following context-specific instructions.
- Respecting the user's requested output format and level of detail.

The initial ChatGPT test suite identified two partial passes in professional writing. Subsequent regression tests showed improvements in the specific areas addressed by the refinements.

## 5. Limitations

These results should be interpreted carefully.

- The scores are qualitative evaluations, not scientific measurements.
- The tests use a limited selection of writing samples and instructions.
- Results do not guarantee identical behaviour across every model version.
- Platform integration was verified only in the tested configurations.
- Successful skill loading does not establish universal installation compatibility.
- The results do not establish that HumanStyle can bypass AI-writing detection systems.
- No claim is made that HumanStyle produces undetectable AI-generated writing.

Further usability and installation testing is required before making broad compatibility claims.

## 6. Next Validation Phase

The following areas remain to be examined:

1. Cross-platform installation and packaging.
2. Installation instructions for new users.
3. Reference-file and directory consistency.
4. Documentation accuracy and completeness.
5. Troubleshooting and common installation problems.
6. Independent usability testing with users who have not participated in development.

## 7. Current Assessment

HumanStyle has completed its initial writing behaviour validation across four AI platforms.

The results support continuing towards packaging, documentation refinement, and independent usability testing.

**Current status: Initial cross-platform writing validation completed. Public release readiness not yet established.**
