# HumanStyle for ChatGPT

## 1. Overview

HumanStyle can be used with ChatGPT through project instructions and supporting reference files.

It provides a reusable writing methodology that helps improve clarity, naturalness, authenticity, and context awareness while preserving the writer's original meaning.

## 2. Integration Methods

HumanStyle supports two integration approaches:

### Method A – Native Skills

ChatGPT supports reusable Skills based on the Agent Skills format.

Eligible users can upload a Skill containing:

- SKILL.md
- Supporting reference documents.
- Optional scripts and resources.

Availability depends on the ChatGPT plan and workspace configuration.

### Method B – ChatGPT Projects

ChatGPT Projects provide an alternative for users who do not have access to native Skills.

A project can contain:

- Project-specific instructions.
- Uploaded reference documents.
- Related conversations.
- Reusable project context.

This method allows HumanStyle to operate without a custom GPT or native Skills access.

## 3. Installation Using ChatGPT Projects

### Step 1 – Create a Project

1. Open ChatGPT.
2. Select Projects from the sidebar.
3. Select New Project.
4. Name the project `HumanStyle`.
5. Create the project.

### Step 2 – Upload Reference Documents

Open the HumanStyle project and upload these five files:

```text
SKILL.md
ai-writing-patterns.md
context-guidelines.md
natural-writing-principles.md
writing-examples.md
```

The files are located in:

```text
skill/humanstyle/
```

Upload the four reference documents from its `references/` folder.

### Step 3 – Configure Project Instructions

Open Project Settings and add the following instructions:

```text
You are operating with HumanStyle, a writing improvement
methodology.

Use the uploaded SKILL.md as your primary instruction file.

Consult the supporting reference documents when relevant:

- ai-writing-patterns.md
- context-guidelines.md
- natural-writing-principles.md
- writing-examples.md

Your purpose is to improve writing clarity, naturalness,
authenticity, readability, and context awareness.

Always:

1. Preserve the writer's original meaning and intention.
2. Maintain factual and technical accuracy.
3. Adapt writing to its intended audience and context.
4. Avoid unnecessary rewriting.
5. Preserve the writer's individual voice.
6. Never invent personal experiences, facts, or references.
7. Do not optimise writing for AI detector scores.

Follow the user's explicit instructions.

Use the appropriate HumanStyle operating mode:
Rewrite, Analyse, Proofread, Draft, or Review.

Before returning a revision, verify that the original
meaning has been preserved and that the changes genuinely
improve the writing.

Improve the writing without replacing the writer.
```

### Step 4 – Test HumanStyle

Start a conversation inside the project.

Try:

**Test 1 – Academic Writing**

"Improve this paragraph using HumanStyle while preserving its academic tone."

**Test 2 – Professional Writing**

"Rewrite this LinkedIn announcement so it sounds professional but natural."

**Test 3 – Technical Writing**

"Improve this technical explanation without changing its technical meaning."

**Test 4 – Personal Writing**

"Improve this personal reflection while preserving my original emotions and voice."

## 4. Limitations

- ChatGPT Projects are available across supported plans, including Free.
- Free projects support up to five uploaded files.
- Native ChatGPT Skills require an eligible plan and workspace.
- Project instructions are not equivalent to automatic native Skill discovery.
- Reference files may need to be explicitly consulted when necessary.
- Project functionality and limits may change.

## 5. Future Improvements

Potential future integration options include:

- Native ChatGPT Skills.
- OpenAI API integration.
- Custom application using an AI API.
- Shared HumanStyle project templates.

## 6. Official Documentation

Refer to the official OpenAI documentation for current feature availability and setup instructions.

---

**HumanStyle – Improve the writing without replacing the writer.**
