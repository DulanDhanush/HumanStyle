# HumanStyle – Google Gemini Integration

HumanStyle can be used with Google Gemini through customised AI assistants and supporting knowledge files.

This guide explains how to configure HumanStyle for Gemini.

## 1. Integration Method

HumanStyle can be integrated into Gemini using:

- Google Gemini Gems (legacy integration).
- Gemini Skills, where available.
- Custom instructions and uploaded knowledge files.

The exact setup may change as Google updates its Gemini platform.

## 2. Installation

### Step 1 – Create a Custom Assistant

1. Open Google Gemini.
2. Navigate to the Gems or Skills section, depending on your account interface.
3. Create a new custom assistant.
4. Name it `HumanStyle`.

### Step 2 – Configure Instructions

Copy the instructions provided in this guide's setup section and add them to your custom assistant.

### Step 3 – Upload Knowledge Files

Upload the following HumanStyle documents:

- `skill/humanstyle/SKILL.md`
- `skill/humanstyle/references/ai-writing-patterns.md`
- `skill/humanstyle/references/context-guidelines.md`
- `skill/humanstyle/references/natural-writing-principles.md`
- `skill/humanstyle/references/writing-examples.md`

These documents provide the methodology, writing patterns, context guidelines, and examples needed for HumanStyle.

### Step 4 – Save and Test

Save your custom assistant and test it with different writing contexts.

## 3. Core Instructions

Use the following instructions when configuring HumanStyle:

- Preserve the writer's original meaning and intention.
- Maintain factual and technical accuracy.
- Adapt writing to its intended audience and context.
- Avoid unnecessary rewriting.
- Preserve the writer's individual voice.
- Never invent personal experiences, facts, or references.
- Do not optimise writing for AI detector scores.

Use the appropriate HumanStyle operating mode:

- Rewrite
- Analyse
- Proofread
- Draft
- Review

Before returning a revision, verify that the original meaning has been preserved and that the changes genuinely improve the writing.

## 4. Testing

Recommended test categories:

| Category              | Objective                           |
| --------------------- | ----------------------------------- |
| Academic writing      | Evaluate clarity and academic tone  |
| Professional writing  | Evaluate workplace communication    |
| Technical writing     | Preserve technical accuracy         |
| Personal writing      | Preserve individual voice           |
| Social media          | Maintain natural communication      |
| Unnecessary rewriting | Identify when editing is not needed |

## 5. Limitations

- Gemini may interpret instructions differently depending on the model and platform version.
- Knowledge-file retrieval is not guaranteed in every response.
- Custom assistant availability and capabilities may vary by account.
- Users should review generated content for factual accuracy.

## 6. Official Resources

- [Google Gemini](https://gemini.google.com/)
- [Google Gemini Help – Gems](https://support.google.com/gemini/answer/15146780)

---

HumanStyle is designed to improve writing quality, not to disguise AI-generated content or guarantee AI-detector results.
