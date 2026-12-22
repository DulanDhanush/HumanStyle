<div align="center">

# HumanStyle

### Write like yourself. Just better.

An open-source, portable AI writing skill designed to make AI-assisted writing sound more natural, authentic, and human — without losing the writer's voice.

<br>

[![GitHub Repository](https://img.shields.io/badge/GitHub-HumanStyle-181717?style=for-the-badge&logo=github)](https://github.com/DulanDhanush/HumanStyle)
[![Open Source](https://img.shields.io/badge/Open%20Source-Yes-2ea44f?style=for-the-badge)](LICENSE)
[![Status](https://img.shields.io/badge/Status-In%20Development-orange?style=for-the-badge)](https://github.com/DulanDhanush/HumanStyle)

<br>

**One writing philosophy. Multiple AI platforms. Your voice stays yours.**

</div>

---

## ✦ What is HumanStyle?

AI can produce grammatically correct writing. But correct doesn't always mean natural.

Sometimes the writing feels unnecessarily formal. Sometimes it repeats ideas, relies on predictable expressions, or sounds disconnected from the person behind the words.

**HumanStyle is an open-source AI writing skill built to address that problem.**

It helps AI assistants improve writing by identifying common AI-generated writing patterns, applying context-aware writing principles, and preserving the writer's original meaning and personality.

It isn't about making every sentence casual or removing every sophisticated word.

It's about knowing what to change, what to preserve, and when to leave the writing alone.

> Improve the writing without replacing the writer.

---

## ✦ Core Philosophy

HumanStyle follows one central principle:

**The goal is not to make writing look human. The goal is to make it communicate naturally.**

Its approach is built around six priorities:

| Principle          | What it means                                           |
| ------------------ | ------------------------------------------------------- |
| Meaning first      | Preserve the original message and intention.            |
| Natural expression | Avoid unnecessary complexity and artificial phrasing.   |
| Context awareness  | Adapt writing to its audience and purpose.              |
| Voice preservation | Maintain the writer's personality and individual style. |
| Factual integrity  | Never invent experiences, achievements, or information. |
| Editing discipline | Don't rewrite something that is already good.           |

### Writing quality priorities

HumanStyle prioritises:

1. Factual accuracy
2. Meaning preservation
3. Clarity and readability
4. Context appropriateness
5. Natural communication
6. Stylistic refinement

Style should never come at the expense of accuracy.

---

## ✦ What Can HumanStyle Do?

HumanStyle supports five primary writing modes.

| Mode          | Purpose                                                                         |
| ------------- | ------------------------------------------------------------------------------- |
| **Rewrite**   | Improve existing writing while preserving its meaning and voice.                |
| **Analyse**   | Identify unnatural patterns and explain potential improvements.                 |
| **Proofread** | Correct grammar, punctuation, and readability issues.                           |
| **Draft**     | Create context-appropriate writing from supplied information.                   |
| **Review**    | Evaluate writing and recommend improvements without automatically rewriting it. |

### Supported writing contexts

HumanStyle considers the purpose, audience, and communication style before making changes.

- 🎓 **Academic:** Essays, assignments, reports, and research-related writing.
- 💼 **Professional:** Emails, applications, workplace communication, and business documents.
- 💻 **Technical:** Documentation, README files, API explanations, and technical reports.
- 📱 **Social:** Captions, posts, announcements, and everyday communication.
- ✍️ **Personal:** Reflections, stories, and individual experiences.

The same writing approach should not be applied to every situation.

---

## ✦ How It Works

HumanStyle combines pattern awareness with context-sensitive editing.

```text
             YOUR ORIGINAL WRITING
                       │
                       ▼
              CONTEXT ANALYSIS
                       │
                       ▼
             WRITING PATTERN REVIEW
                       │
                       ▼
              IMPROVEMENT STRATEGY
                       │
                       ▼
             MEANING & FACT CHECK
                       │
                       ▼
               REVISED WRITING
                       │
                       ▼
              YOUR VOICE PRESERVED
```

### 1. Context analysis

Understand the purpose, audience, and intended tone.

### 2. Pattern recognition

Identify potentially unnatural writing patterns, including repetitive expressions, unnecessary transitions, predictable sentence structures, and excessive formality.

### 3. Context-aware improvement

Apply appropriate writing principles rather than blindly removing particular words or expressions.

### 4. Meaning preservation

Check that the original message, facts, technical details, and intended meaning remain intact.

### 5. Editing discipline

Avoid unnecessary changes when the original writing already communicates effectively.

---

## ✦ Tested Platform Integrations

HumanStyle is designed around a portable core skill, with platform-specific integration instructions.

The following integrations have been tested in their respective configurations:

| Platform | Tested integration                       | Guide                                 |
| -------- | ---------------------------------------- | ------------------------------------- |
| Claude   | Claude.ai custom skill                   | [Claude Guide](platforms/claude.md)   |
| Cursor   | Project-level Agent Skill                | [Cursor Guide](platforms/cursor.md)   |
| ChatGPT  | Project instructions and knowledge files | [ChatGPT Guide](platforms/chatgpt.md) |
| Gemini   | Uploaded Gemini Skill                    | [Gemini Guide](platforms/gemini.md)   |

**Important:** These results represent successful tests in specific configurations. They do not guarantee identical behaviour across every model version, account, subscription, or future platform update.

---

## ✦ Installation

Choose the integration guide for your preferred platform.

### Option 1 — Cursor

Clone the repository:

```bash
git clone https://github.com/DulanDhanush/HumanStyle.git
```

Copy the skill directory into your project:

```text
.cursor/
└── skills/
    └── humanstyle/
        ├── SKILL.md
        └── references/
            ├── ai-writing-patterns.md
            ├── context-guidelines.md
            ├── natural-writing-principles.md
            └── writing-examples.md
```

Restart or refresh Cursor if necessary.

Then try:

```text
Activate the HumanStyle skill.

Review the following paragraph for unnatural writing patterns.
Improve it while preserving my original meaning and voice.
```

For detailed instructions, see [platforms/cursor.md](platforms/cursor.md).

### Option 2 — Claude

For Claude Code, copy the contents of:

```text
.claude/skills/humanstyle/
```

into your project's corresponding skill directory:

```text
.claude/skills/humanstyle/
```

For Claude.ai, upload the packaged skill using the instructions in the [Claude integration guide](platforms/claude.md).

### Option 3 — ChatGPT

Use a ChatGPT Project to organise the HumanStyle instructions and reference documents.

Follow the [ChatGPT integration guide](platforms/chatgpt.md) for setup instructions.

### Option 4 — Gemini

Upload and enable the HumanStyle skill through Gemini's Skills interface.

Follow the [Gemini integration guide](platforms/gemini.md) for setup instructions.

---

## ✦ Project Structure

```text
HumanStyle/
│
├── .claude/
│   └── skills/humanstyle/
│       ├── SKILL.md
│       └── references/
│
├── .cursor/
│   └── skills/humanstyle/
│       ├── SKILL.md
│       └── references/
│
├── platforms/
│   ├── chatgpt.md
│   ├── claude.md
│   ├── cursor.md
│   └── gemini.md
│
├── research/
│   ├── sources.md
│   └── wikipedia-analysis.md
│
├── skill/
│   └── humanstyle/
│       ├── SKILL.md
│       └── references/
│           ├── ai-writing-patterns.md
│           ├── context-guidelines.md
│           ├── natural-writing-principles.md
│           └── writing-examples.md
│
├── tests/
│   ├── academic-writing.md
│   ├── professional-writing.md
│   ├── technical-writing.md
│   └── platform-validation-report.md
│
├── LICENSE
└── README.md
```

The `skill/humanstyle/` directory contains the primary implementation.

Platform-specific directories provide the corresponding integration files, while `research/` documents the research behind the writing principles.

---

## ✦ Research & Foundations

HumanStyle is informed by research and documented observations about AI-generated writing.

The project considers both linguistic research and practical writing principles.

Some of the resources informing its development include:

- [Wikipedia – Signs of AI Writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- [Linguistic Characteristics of AI-Generated Text: A Survey (2025)](https://arxiv.org/abs/2510.05136)
- [GPT Detectors Are Biased Against Non-Native English Writers (2023)](https://pmc.ncbi.nlm.nih.gov/articles/PMC10382961/)
- [Purdue Online Writing Lab](https://owl.purdue.edu/)

### An important distinction

Not every pattern associated with AI-generated writing is proof that a text was written by AI.

HumanStyle does not treat individual words, punctuation marks, or writing structures as definitive indicators of AI authorship.

It uses these observations as potential editing signals, with context determining whether an adjustment is appropriate.

---

## ✦ Testing & Validation

HumanStyle includes dedicated test suites to evaluate its behaviour across different writing contexts.

### Core test suites

| Test Suite           | Focus                                             | Test Cases |
| -------------------- | ------------------------------------------------- | ---------: |
| Academic Writing     | Essays, arguments, citations, and academic tone   |         10 |
| Professional Writing | Emails, applications, and workplace communication |         10 |
| Technical Writing    | Documentation, APIs, code comments, and accuracy  |         10 |
| **Total**            |                                                   |     **30** |

### Initial validation results

The initial 30-test suite was conducted using the HumanStyle-enabled ChatGPT Project.

| Category             | Average Score | Result                      |
| -------------------- | ------------: | --------------------------- |
| Academic Writing     |        4.96/5 | 10 tests completed          |
| Professional Writing |        4.72/5 | 10 tests completed          |
| Technical Writing    |        4.96/5 | 10 tests completed          |
| **Overall**          |    **4.88/5** | **28 PASS, 2 PARTIAL PASS** |

Three additional regression tests were conducted after refining the core instructions.

Initial integration and writing behaviour checks were also completed in Cursor, Claude, and Gemini.

For the detailed results, limitations, and testing configurations, see:

**[Cross-Platform Validation Report](tests/platform-validation-report.md)**

These scores are qualitative evaluations, not scientific measurements. The results demonstrate behaviour in the tested configurations and do not establish universal compatibility or guarantee identical results across different models.

---

## ✦ Design Principles & Limitations

HumanStyle is designed to improve writing, not to manipulate AI detection systems.

It does not:

- Guarantee that writing will pass AI detection tools.
- Promise that AI-generated text can be made indistinguishable from human writing.
- Invent personal experiences or qualifications.
- Change technical information to improve sentence flow.
- Remove all formal or sophisticated language.
- Force every writer into the same writing style.

**Authenticity is more important than artificial humanisation.**

---

## ✦ Contributing

HumanStyle is an open-source project, and contributions are welcome.

You can contribute by:

- Identifying additional writing patterns.
- Improving existing writing principles.
- Suggesting context-specific improvements.
- Adding realistic test cases.
- Testing integrations across AI platforms.
- Reporting bugs or inconsistent behaviour.
- Improving documentation.

### Contribution workflow

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Test the changes against the existing principles.
5. Submit a pull request with a clear explanation.

When contributing, prioritise evidence, clarity, factual accuracy, and practical usefulness.

---

## ✦ Roadmap

HumanStyle is actively evolving.

- [x] Develop the core writing skill and reference documents.
- [x] Create academic, professional, and technical test suites.
- [x] Complete initial ChatGPT writing validation.
- [x] Complete initial integration checks across four AI platforms.
- [ ] Expand independent cross-platform validation.
- [ ] Improve consistency across different AI models.
- [ ] Expand writing examples and test coverage.
- [ ] Introduce additional context-specific writing tests.
- [ ] Refine pattern recognition using research and practical feedback.
- [ ] Improve installation and integration workflows.
- [ ] Establish a more comprehensive evaluation process.
- [ ] Conduct independent usability testing before public release.

This roadmap reflects development progress and future intentions. Completed initial tests do not mean every planned validation activity is finished.

---

## ✦ License

HumanStyle is an open-source project.

See the [LICENSE](LICENSE) file for licensing terms.

---

<div align="center">

### Your ideas deserve your voice.

HumanStyle exists to make AI-assisted writing more natural without taking away what makes it yours.

**Write naturally. Communicate clearly. Stay yourself.**

<br>

Created by [Dulan Dhanush](https://github.com/DulanDhanush)

[GitHub Repository](https://github.com/DulanDhanush/HumanStyle) · [Report an Issue](https://github.com/DulanDhanush/HumanStyle/issues)

</div>
