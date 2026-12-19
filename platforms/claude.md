# HumanStyle for Claude

## Overview

HumanStyle uses the Agent Skills format to provide Claude with reusable writing instructions, principles, and examples.

The skill is designed to improve writing clarity, naturalness, authenticity, and context awareness while preserving the writer's original meaning.

## Compatibility

HumanStyle can be used with:

- Claude Code.
- Claude.ai custom Skills.
- Compatible Claude Agent Skills implementations.

Platform availability and installation requirements may vary.

## Skill Structure

The HumanStyle skill uses the following structure:

```text
humanstyle/
├── SKILL.md
└── references/
    ├── ai-writing-patterns.md
    ├── context-guidelines.md
    ├── natural-writing-principles.md
    └── writing-examples.md
```

`SKILL.md` contains the main instructions. The reference files provide additional guidance when required.

## Installation – Claude Code

Claude Code supports custom skills stored in a project's `.claude/skills/` directory or the user's personal skills directory.

### Project-level installation

1. Open your project directory.
2. Create the following directory if it does not exist:

```text
.claude/skills/
```

3. Copy the HumanStyle skill folder into it.

The resulting structure should look like:

```text
your-project/
└── .claude/
    └── skills/
        └── humanstyle/
            ├── SKILL.md
            └── references/
                ├── ai-writing-patterns.md
                ├── context-guidelines.md
                ├── natural-writing-principles.md
                └── writing-examples.md
```

4. Open Claude Code in the project.
5. Ask Claude to rewrite or review a piece of writing.

Claude Code should discover the skill automatically when the request matches its description.

### Windows PowerShell installation

Run these commands from the HumanStyle repository root:

```powershell
New-Item -ItemType Directory -Force ".\.claude\skills" | Out-Null

Copy-Item -Recurse -Force `
    ".\skill\humanstyle" `
    ".\.claude\skills\humanstyle"
```

Open Claude Code in the directory containing `.claude`.

## Installation – Claude.ai

Claude.ai supports custom Skills through ZIP uploads on eligible plans.

### Prepare the ZIP package

From the HumanStyle repository root, run:

```powershell
Compress-Archive `
    -Path ".\skill\humanstyle" `
    -DestinationPath ".\humanstyle-claude.zip" `
    -Force
```

The ZIP should contain:

```text
humanstyle-claude.zip
└── humanstyle/
    ├── SKILL.md
    └── references/
        ├── ai-writing-patterns.md
        ├── context-guidelines.md
        ├── natural-writing-principles.md
        └── writing-examples.md
```

### Upload the Skill

1. Open Claude.
2. Navigate to Settings and Skills.
3. Find the option to upload a custom Skill.
4. Upload `humanstyle-claude.zip`.
5. Enable the Skill if required.
6. Test it with a writing request.

The exact interface may change as Claude updates its Skills functionality.

## Testing

After installation, test HumanStyle with requests such as:

**Test 1 – Academic writing**

"Improve the clarity of this paragraph while keeping its academic tone."

**Test 2 – Professional writing**

"Rewrite this LinkedIn project announcement so it sounds professional and natural."

**Test 3 – Technical writing**

"Improve this installation guide without changing the technical instructions."

**Test 4 – Personal writing**

"Help me improve this personal reflection without removing my original emotions."

Check whether Claude:

- Preserves the original meaning.
- Uses the correct writing context.
- Avoids unnecessary rewriting.
- Maintains technical accuracy.
- Produces clear and natural language.

## Limitations

- Skill availability depends on the Claude product and account.
- Custom Skills may require an eligible subscription or enabled features.
- Claude Code and Claude.ai have different installation methods.
- Skill activation is not guaranteed for every request.

## Official Documentation

- Claude Agent Skills: https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview
- Claude Agent Skills Best Practices: https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices
- Claude Code: https://code.claude.com/docs/en/skills

---

**HumanStyle – Improve the writing without replacing the writer.**
