# HumanStyle – Cursor Integration

HumanStyle can be integrated into Cursor using Agent Skills. This allows Cursor's AI agent to access HumanStyle's writing methodology and supporting reference documents.

## 1. Integration Method

HumanStyle uses the Agent Skills format supported by Cursor.

The integration uses:

- `SKILL.md` – Main instructions and workflow.
- Reference documents – Supporting writing principles and examples.
- Cursor Agent – Executes the HumanStyle methodology.

## 2. Installation

### Project-Level Installation

Project-level installation makes HumanStyle available within a specific project.

1. Open your project directory.
2. Create the following directory:

```text
.cursor/skills/
```

3. Copy the HumanStyle skill folder into it.

The expected structure is:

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

### PowerShell Installation

Run the following commands from the HumanStyle repository root:

```powershell
New-Item -ItemType Directory -Force ".\.cursor\skills" | Out-Null

Copy-Item -Recurse -Force ".\skill\humanstyle" ".\.cursor\skills\humanstyle"
```

## 3. Using HumanStyle

1. Open the project in Cursor.
2. Open Agent Chat.
3. Request a writing task.
4. Ask Cursor to use the HumanStyle skill.

Example:

```text
Use the HumanStyle skill to improve the following paragraph.

Preserve the original meaning and individual writing style.

[Insert your text]
```

HumanStyle supports the following operating modes:

- Rewrite
- Analyse
- Proofread
- Draft
- Review

## 4. Testing

Recommended testing categories:

| Category             | Objective                          |
| -------------------- | ---------------------------------- |
| Academic writing     | Evaluate clarity and academic tone |
| Professional writing | Evaluate workplace communication   |
| Technical writing    | Preserve technical accuracy        |
| Personal writing     | Preserve individual voice          |
| Social media         | Maintain natural communication     |
| Writing analysis     | Identify common writing weaknesses |

## 5. Limitations

- Skill availability depends on Cursor version and configuration.
- Cursor may not automatically activate a skill for every request.
- The AI model may interpret instructions differently.
- Generated content should be reviewed for factual accuracy and meaning preservation.

## 6. Official Resources

- [Cursor](https://cursor.com/)
- [Cursor Agent Skills Documentation](https://cursor.com/docs/context/skills)

---

HumanStyle focuses on improving writing quality and authenticity. It does not guarantee AI-detector results or attempt to disguise AI-generated content.
