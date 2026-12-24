<div align="center">

<img src="assets/images/github-banner.svg" alt="HumanStyle — Write like yourself. Just better." width="100%">

<br>

[![GitHub](https://img.shields.io/badge/GitHub-HumanStyle-101828?style=flat-square&logo=github)](https://github.com/DulanDhanush/HumanStyle)
[![npm version](https://img.shields.io/npm/v/@dulandhanush/humanstyle?style=flat-square&color=2563EB)](https://www.npmjs.com/package/@dulandhanush/humanstyle)
[![License: MIT](https://img.shields.io/badge/License-MIT-2563EB.svg?style=flat-square)](LICENSE)
[![Status](https://img.shields.io/badge/Status-v0.1.0%20Released-16A34A?style=flat-square)](https://github.com/DulanDhanush/HumanStyle/releases)
[![Node.js](https://img.shields.io/badge/Node.js-22%2B-2563EB?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org/)

<br>

# Write like yourself. Just better.

**One writing philosophy. Multiple AI platforms. Your voice stays yours.**

HumanStyle is an open-source, portable AI writing skill designed to improve clarity, naturalness, and readability while preserving the original meaning, factual information, and individual voice.

[Explore Features](#-features) ·
[Installation](#-installation) ·
[CLI](#-command-line-interface) ·
[Documentation](#-documentation)

</div>

---

## ✦ What is HumanStyle?

AI can produce grammatically correct writing. But correct doesn't always mean natural.

Sometimes writing feels unnecessarily formal. Sometimes it repeats ideas, relies on predictable expressions, or sounds disconnected from the person behind the words.

**HumanStyle helps AI assistants improve writing without replacing the person behind it.**

It combines context-aware editing, writing pattern awareness, and natural writing principles to help produce clearer and more appropriate communication.

HumanStyle isn't about making every sentence casual or removing every sophisticated word.

It's about knowing what to change, what to preserve, and when to leave the writing alone.

> **Improve the writing without replacing the writer.**

## ✦ Core Philosophy

The goal is not to make writing look human. The goal is to make it communicate naturally.

HumanStyle follows six priorities:

| Principle          | What it means                                           |
| ------------------ | ------------------------------------------------------- |
| Meaning first      | Preserve the original message and intention.            |
| Natural expression | Avoid unnecessary complexity and artificial phrasing.   |
| Context awareness  | Adapt writing to its audience and purpose.              |
| Voice preservation | Maintain the writer's personality and individual style. |
| Factual integrity  | Never invent experiences, achievements, or information. |
| Editing discipline | Don't rewrite something that is already good.           |

### Writing quality priorities

1. Factual accuracy
2. Meaning preservation
3. Clarity and readability
4. Context appropriateness
5. Natural communication
6. Stylistic refinement

Style should never come at the expense of accuracy.

---

## ✦ Features

HumanStyle supports five primary writing modes.

| Mode          | Purpose                                                                         |
| ------------- | ------------------------------------------------------------------------------- |
| **Rewrite**   | Improve existing writing while preserving its meaning and voice.                |
| **Analyse**   | Identify unnatural patterns and explain potential improvements.                 |
| **Proofread** | Correct grammar, punctuation, and readability issues.                           |
| **Draft**     | Create context-appropriate writing from supplied information.                   |
| **Review**    | Evaluate writing and recommend improvements without automatically rewriting it. |

### Supported writing contexts

- 🎓 **Academic:** Essays, assignments, reports, and research-related writing.
- 💼 **Professional:** Emails, applications, workplace communication, and business documents.
- 💻 **Technical:** Documentation, README files, API explanations, and technical reports.
- 📱 **Social:** Captions, posts, announcements, and everyday communication.
- ✏️ **Personal:** Reflections, stories, and individual experiences.

The same writing approach should not be applied to every situation.

---

## ✦ How It Works

HumanStyle combines writing pattern awareness with context-sensitive editing.

```text
             YOUR ORIGINAL WRITING
                      |
                      v
               CONTEXT ANALYSIS
                      |
                      v
             WRITING PATTERN REVIEW
                      |
                      v
              IMPROVEMENT STRATEGY
                      |
                      v
              MEANING & FACT CHECK
                      |
                      v
                REVISED WRITING
                      |
                      v
               YOUR VOICE PRESERVED
```

### 1. Context analysis

Understand the purpose, audience, and intended tone.

### 2. Pattern recognition

Identify potentially unnatural patterns, including repetitive expressions, unnecessary transitions, predictable sentence structures, and excessive formality.

### 3. Context-aware improvement

Apply appropriate writing principles rather than blindly removing particular words or expressions.

### 4. Meaning preservation

Check that the original message, facts, technical details, and intended meaning remain intact.

### 5. Editing discipline

Avoid unnecessary changes when the original writing already communicates effectively.

---

## ✦ Platform Compatibility

HumanStyle follows a portable-core architecture.

The core writing instructions and reference materials are maintained independently of individual AI platforms. Platform-specific guides explain how to use those materials in different environments.

| Platform | Integration                              | Documentation                         |
| -------- | ---------------------------------------- | ------------------------------------- |
| Claude   | Claude Code Skills / Claude.ai           | [Claude Guide](platforms/claude.md)   |
| Cursor   | Agent Skills                             | [Cursor Guide](platforms/cursor.md)   |
| ChatGPT  | Project instructions and knowledge files | [ChatGPT Guide](platforms/chatgpt.md) |
| Gemini   | Gems and available skill workflows       | [Gemini Guide](platforms/gemini.md)   |

Availability and installation methods may vary depending on the platform, subscription, and product updates.

See the individual integration guides for setup instructions and limitations.

---

## ✦ Installation

HumanStyle is publicly available through npm.

### Option 1 — Install using npm (Recommended)

**Requirements:**

- Node.js 22 or later.
- npm.

Install HumanStyle globally:

```bash
npm install -g @dulandhanush/humanstyle
```

Verify the installation:

```bash
humanstyle --version
```

Display available commands:

```bash
humanstyle --help
```

You can now use the HumanStyle CLI to manage supported project-level integrations.

### Option 2 — Manual installation

You can also install HumanStyle manually by cloning the repository.

```bash
git clone https://github.com/DulanDhanush/HumanStyle.git
```

#### Cursor

Copy the canonical skill directory:

```text
skill/humanstyle/
```

Into your Cursor project:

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

Refresh Cursor if necessary.

You can then try:

```text
Activate the HumanStyle skill.

Review the following paragraph for unnatural writing patterns.
Improve it while preserving my original meaning and voice.
```

See the [Cursor integration guide](platforms/cursor.md) for further instructions.

#### Claude

For Claude Code, copy the HumanStyle skill into your project's:

```text
.claude/skills/humanstyle/
```

For Claude.ai, follow the setup instructions in the [Claude integration guide](platforms/claude.md).

#### ChatGPT

Use a ChatGPT Project to organise the HumanStyle instructions and reference documents.

Follow the [ChatGPT integration guide](platforms/chatgpt.md) for setup instructions.

#### Gemini

Follow the [Gemini integration guide](platforms/gemini.md) for the available setup method.

---

## ✦ Command-Line Interface

HumanStyle includes a Node.js CLI for managing supported project-level integrations.

It is designed to help users install, update, inspect, and remove HumanStyle installations without manually copying files.

### Requirements

- Node.js 22 or later.
- A project directory where you want to manage an integration.
- A supported platform: Claude or Cursor.

### Available commands

| Command     | Description                      |
| ----------- | -------------------------------- |
| `install`   | Install HumanStyle.              |
| `update`    | Update an existing installation. |
| `uninstall` | Remove an installation.          |
| `list`      | List HumanStyle installations.   |

### Available options

| Option            | Description                                           |
| ----------------- | ----------------------------------------------------- |
| `--platform`      | Target platform: `claude` or `cursor`.                |
| `--project`       | Project directory. Defaults to the current directory. |
| `--force`         | Replace or remove modified files.                     |
| `--help`, `-h`    | Display help.                                         |
| `--version`, `-v` | Display version.                                      |

### Usage examples

Install HumanStyle for Claude:

```bash
humanstyle install --platform claude
```

Install for Cursor:

```bash
humanstyle install --platform cursor
```

Install into a specific project:

```bash
humanstyle install --platform claude --project ./my-project
```

Update an installation:

```bash
humanstyle update --platform claude
```

Force an update:

```bash
humanstyle update --platform claude --force
```

Remove an installation:

```bash
humanstyle uninstall --platform claude
```

List installations:

```bash
humanstyle list
```

**Important:** The automated CLI currently supports Claude and Cursor project-level integrations. ChatGPT and Gemini setup instructions are available separately in their respective platform guides.

---

## ✦ Project Architecture

HumanStyle separates its writing instructions from platform integrations and distribution tooling.

```text
HumanStyle/
│
├── .claude/
│   └── skills/humanstyle/
│
├── .cursor/
│   └── skills/humanstyle/
│
├── assets/
│   ├── brand/
│   └── images/
│
├── platforms/
│   ├── chatgpt.md
│   ├── claude.md
│   ├── cursor.md
│   └── gemini.md
│
├── research/
│
├── skill/
│   └── humanstyle/
│       ├── SKILL.md
│       └── references/
│
├── src/
│   └── cli/
│       ├── commands/
│       └── utils/
│
├── tests/
│
├── BRAND_GUIDE.md
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE
├── README.md
└── package.json
```

### Architecture responsibilities

| Component                 | Responsibility                                            |
| ------------------------- | --------------------------------------------------------- |
| `skill/humanstyle/`       | Canonical HumanStyle writing instructions and references. |
| `platforms/`              | Platform-specific integration documentation.              |
| `.claude/` and `.cursor/` | Project-level integration copies.                         |
| `src/cli/`                | Command-line installation and management logic.           |
| `tests/`                  | Writing validation and automated CLI tests.               |
| `research/`               | Research and supporting documentation.                    |
| `assets/`                 | Brand identity and visual resources.                      |

The `skill/humanstyle/` directory is the canonical implementation. Platform-specific copies should remain consistent with it.

---

## ✦ Research & Foundations

HumanStyle is informed by research and documented observations about AI-generated writing.

Some resources informing its development include:

- [Wikipedia — Signs of AI Writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- [Linguistic Characteristics of AI-Generated Text: A Survey (2025)](https://arxiv.org/abs/2510.05136)
- [GPT Detectors Are Biased Against Non-Native English Writers (2023)](https://pmc.ncbi.nlm.nih.gov/articles/PMC10382961/)
- [Purdue Online Writing Lab](https://owl.purdue.edu/)

### An important distinction

Not every pattern associated with AI-generated writing is proof that a text was written by AI.

HumanStyle does not treat individual words, punctuation marks, or writing structures as definitive indicators of AI authorship.

It uses these observations as potential editing signals, with context determining whether an adjustment is appropriate.

---

## ✦ Testing & Validation

HumanStyle includes dedicated test suites covering different writing contexts.

| Test Suite           | Focus                                             | Test Cases |
| -------------------- | ------------------------------------------------- | ---------: |
| Academic Writing     | Essays, arguments, citations, and academic tone   |         10 |
| Professional Writing | Emails, applications, and workplace communication |         10 |
| Technical Writing    | Documentation, APIs, code comments, and accuracy  |         10 |
| **Total**            |                                                   |     **30** |

Testing evaluates:

- Meaning preservation.
- Naturalness and readability.
- Context appropriateness.
- Factual and technical accuracy.
- Individual voice preservation.
- Avoidance of unnecessary rewriting.

The writing test suites and CLI automated tests are maintained separately.

Their existence does not mean every platform or test case has already passed. Validation continues as the project evolves.

---

## ✦ Design Principles & Limitations

HumanStyle is designed to improve writing, not manipulate AI detection systems.

It does not:

- Guarantee that writing will pass AI detection tools.
- Promise that AI-generated text can become indistinguishable from human writing.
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

See [CONTRIBUTING.md](CONTRIBUTING.md) for further information.

---

## ✦ Roadmap

HumanStyle is actively evolving.

- [ ] Complete cross-platform validation.
- [ ] Improve consistency across different AI models.
- [ ] Expand writing examples and test coverage.
- [ ] Introduce additional context-specific writing tests.
- [ ] Refine pattern recognition using research and practical feedback.
- [ ] Improve documentation and installation workflows.
- [ ] Explore additional platform integrations.

This roadmap reflects development intentions, not completed features.

---

## ✦ Documentation

- [Installation Guide](#-installation)
- [Command-Line Interface](#-command-line-interface)
- [Claude Integration](platforms/claude.md)
- [Cursor Integration](platforms/cursor.md)
- [ChatGPT Integration](platforms/chatgpt.md)
- [Gemini Integration](platforms/gemini.md)
- [Brand Guide](BRAND_GUIDE.md)
- [Changelog](CHANGELOG.md)
- [Contributing Guidelines](CONTRIBUTING.md)

**npm Package:** [@dulandhanush/humanstyle](https://www.npmjs.com/package/@dulandhanush/humanstyle)

---

## ✦ License

HumanStyle is an open-source project distributed under the MIT License.

See the [LICENSE](LICENSE) file for licensing terms.

---

<div align="center">

## Your ideas deserve your voice.

HumanStyle exists to make AI-assisted writing more natural without taking away what makes it yours.

<br>

**Write naturally. Communicate clearly. Stay yourself.**

<br>

Created with care by **[Dulan Dhanush](https://github.com/DulanDhanush)**

[GitHub Repository](https://github.com/DulanDhanush/HumanStyle) · [npm Package](https://www.npmjs.com/package/@dulandhanush/humanstyle) · [Report an Issue](https://github.com/DulanDhanush/HumanStyle/issues)

<br>

<sub>HumanStyle — Write like yourself. Just better.</sub>

</div>
