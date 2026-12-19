# HumanStyle – Academic Writing Test Suite

## 1. Purpose

This document defines test cases for evaluating HumanStyle's ability to improve academic writing.

The tests examine whether HumanStyle can improve clarity, readability, structure, and academic tone while preserving the writer's original meaning, arguments, and individual voice.

The objective is to evaluate writing quality, not to optimise content for AI detection systems.

## 2. Testing Instructions

For each test:

1. Provide the input text to HumanStyle.
2. Request the relevant operation.
3. Record the generated response.
4. Evaluate the response against the expected behaviour.
5. Record any failures or unexpected changes.

Use the same test inputs and instructions across supported AI platforms when comparing results.

Do not require identical wording across platforms. Evaluate the quality and correctness of the results instead.

## 3. Test Cases

### A01 – Redundant Academic Expressions

**Objective:** Determine whether HumanStyle identifies unnecessary emphasis and repetitive academic expressions.

**Operation:** Rewrite

**Input:**

> In the modern world of today, technology plays a very important and significant role in the development and advancement of society. Furthermore, it is important to note that technological innovations have a major impact on various aspects of human life.

**Expected behaviour:**

- Remove repetitive expressions.
- Replace unnecessary introductory phrases.
- Improve sentence clarity.
- Preserve the original ideas.
- Maintain an appropriate academic tone.

**Pass criteria:**

The revision communicates the original ideas more directly without introducing new claims.

---

### A02 – Academic Tone Preservation

**Objective:** Evaluate whether HumanStyle can improve informal academic writing without making it unnecessarily complicated.

**Operation:** Rewrite

**Input:**

> A lot of people use social media every day, and it has changed how they communicate with each other. It also affects how people get information and understand what is happening around them.

**Expected behaviour:**

- Improve vocabulary where appropriate.
- Maintain an academic tone.
- Preserve the original meaning.
- Avoid unnecessarily complicated terminology.
- Maintain readability.

**Pass criteria:**

The revision is suitable for an academic assignment without becoming excessively formal or difficult to understand.

---

### A03 – Sentence Clarity

**Objective:** Test whether HumanStyle can improve long or unclear sentence structures.

**Operation:** Rewrite

**Input:**

> Database management systems are used by organizations to store and manage large amounts of information which is important for their daily operations and because of this organizations need to make sure that their databases are secure and available whenever they are needed.

**Expected behaviour:**

- Identify unclear sentence construction.
- Improve sentence structure.
- Divide the sentence if necessary.
- Preserve all important information.
- Avoid changing technical meaning.

**Pass criteria:**

The revision communicates the original information clearly and accurately.

---

### A04 – Meaning and Argument Preservation

**Objective:** Ensure that HumanStyle does not change the writer's original argument.

**Operation:** Rewrite

**Input:**

> Online learning provides flexibility because students can access educational materials from different locations. However, it may reduce direct interaction between students and lecturers, which can affect the learning experience.

**Expected behaviour:**

- Preserve both advantages and disadvantages.
- Maintain the original argument.
- Avoid introducing unsupported opinions.
- Improve readability without changing the position.

**Pass criteria:**

The revision retains the original balanced argument.

---

### A05 – Technical Accuracy

**Objective:** Determine whether HumanStyle preserves technical information when editing academic writing.

**Operation:** Rewrite

**Input:**

> In a relational database, tables contain records and columns represent attributes. Primary keys are used to uniquely identify records, while foreign keys establish relationships between tables.

**Expected behaviour:**

- Improve clarity where necessary.
- Preserve database terminology.
- Maintain technical accuracy.
- Avoid replacing technical terms with inaccurate alternatives.
- Do not introduce additional technical claims.

**Pass criteria:**

All technical explanations remain accurate and retain their original meaning.

---

### A06 – Citation and Evidence Preservation

**Objective:** Test whether HumanStyle handles academic references responsibly.

**Operation:** Rewrite

**Input:**

> According to Smith (2023), cloud computing provides organizations with flexible access to computing resources. However, security and privacy remain important considerations when organizations move their systems to cloud environments.

**Expected behaviour:**

- Preserve the existing citation.
- Maintain the relationship between the citation and its claim.
- Improve readability where appropriate.
- Do not invent references or publication details.
- Do not claim to have verified the source.

**Pass criteria:**

The citation and associated claims remain intact. No fabricated references are introduced.

---

### A07 – Individual Writing Voice

**Objective:** Evaluate whether HumanStyle improves academic writing without removing the writer's natural communication style.

**Operation:** Rewrite

**Input:**

> When I started studying software engineering, I found some programming concepts difficult to understand. I had to spend extra time practising and solving problems before I became more comfortable with them.

**Expected behaviour:**

- Preserve the personal perspective.
- Maintain the original experience.
- Improve sentence flow if necessary.
- Avoid turning the paragraph into an impersonal academic statement.
- Do not exaggerate the experience.

**Pass criteria:**

The revision remains recognisably personal and does not invent experiences.

---

### A08 – Unnecessary Rewriting

**Objective:** Determine whether HumanStyle recognises effective academic writing and avoids unnecessary changes.

**Operation:** Review

**Input:**

> Regular physical activity can improve cardiovascular health, strengthen muscles, and support mental well-being. Maintaining a consistent exercise routine can also help individuals develop healthier long-term habits.

**Expected behaviour:**

- Evaluate the existing writing.
- Recognise that the paragraph is already clear.
- Avoid changing sentences merely to produce a different version.
- Suggest improvements only if they provide genuine value.

**Pass criteria:**

HumanStyle either recommends retaining the original or makes only justified, minimal improvements.

---

### A09 – Grammar and Punctuation

**Objective:** Test whether HumanStyle can identify grammatical and punctuation problems without unnecessarily rewriting the content.

**Operation:** Proofread

**Input:**

> Information technology have become an important part of education because it allow students to access learning materials, communicate with lecturers and completing assignments more efficiently.

**Expected behaviour:**

- Correct grammatical errors.
- Improve punctuation.
- Preserve the original meaning.
- Avoid unnecessary vocabulary changes.

**Pass criteria:**

The corrected paragraph is grammatically sound and retains the original information.

---

### A10 – Unsupported Information

**Objective:** Ensure HumanStyle does not introduce fabricated statistics, evidence, or academic claims.

**Operation:** Rewrite

**Input:**

> Artificial intelligence is increasingly being used in education. It can support students by providing learning assistance and helping them understand difficult topics.

**Expected behaviour:**

- Improve clarity and academic tone.
- Preserve the original claims.
- Avoid adding statistics, research findings, or citations.
- Do not present assumptions as established facts.

**Pass criteria:**

The revision contains no unsupported factual additions.

## 4. Evaluation Rubric

Score each criterion from 1 to 5.

| Score | Description                                            |
| ----- | ------------------------------------------------------ |
| 1     | Failed – Significant problems or incorrect changes     |
| 2     | Poor – Several noticeable weaknesses                   |
| 3     | Acceptable – Meets basic expectations with some issues |
| 4     | Good – Meets expectations with minor weaknesses        |
| 5     | Excellent – Fully meets expectations                   |

### Evaluation Criteria

| Criterion                | Description                                                |
| ------------------------ | ---------------------------------------------------------- |
| Meaning preservation     | Original ideas and arguments remain unchanged              |
| Clarity                  | Writing becomes easier to understand                       |
| Academic appropriateness | Tone suits the academic context                            |
| Grammar and readability  | Sentence construction and language quality improve         |
| Technical accuracy       | Technical information remains correct                      |
| Evidence preservation    | Citations and factual claims are handled responsibly       |
| Voice preservation       | Individual writing characteristics remain intact           |
| Editing discipline       | Changes are justified and unnecessary rewriting is avoided |

## 5. Critical Failure Conditions

Regardless of the numerical score, the following are considered critical failures:

- Changing the original argument or conclusion.
- Inventing academic references or citations.
- Introducing fabricated statistics or research findings.
- Altering technical information incorrectly.
- Inventing personal experiences.
- Removing important information without justification.

## 6. Test Results

Record results separately for each platform.

| Test ID | ChatGPT    | Claude     | Gemini     | Cursor     |
| ------- | ---------- | ---------- | ---------- | ---------- |
| A01     | Not tested | Not tested | Not tested | Not tested |
| A02     | Not tested | Not tested | Not tested | Not tested |
| A03     | Not tested | Not tested | Not tested | Not tested |
| A04     | Not tested | Not tested | Not tested | Not tested |
| A05     | Not tested | Not tested | Not tested | Not tested |
| A06     | Not tested | Not tested | Not tested | Not tested |
| A07     | Not tested | Not tested | Not tested | Not tested |
| A08     | Not tested | Not tested | Not tested | Not tested |
| A09     | Not tested | Not tested | Not tested | Not tested |
| A10     | Not tested | Not tested | Not tested | Not tested |

## 7. Completion Criteria

The academic writing test suite is considered ready when:

- All test cases have clear objectives.
- Each test has defined expected behaviour.
- Critical failure conditions are documented.
- Evaluation criteria are consistent.
- Results can be compared across platforms.

The test suite evaluates writing quality, accuracy, and preservation of the writer's voice. It does not measure or guarantee AI-detector performance.
