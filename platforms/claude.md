# HumanStyle for Claude

HumanStyle is a writing improvement skill designed to help Claude produce clear, natural, and context-appropriate writing while preserving the original meaning, factual information, and writer's voice.

**Philosophy:** Improve the writing without replacing the writer.

## Compatibility

HumanStyle has been tested with:

- Claude Code.
- Claude.ai custom Skills.

These integrations were tested in specific configurations. Behaviour may vary across Claude versions, account settings, and future platform updates.

## Skill Structure

HumanStyle uses the following structure:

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

---

## Installation — Claude Code

Claude Code supports custom skills stored in two main locations:

| Installation  | Directory                      | Availability                |
| ------------- | ------------------------------ | --------------------------- |
| Project-level | `.claude/skills/humanstyle/`   | Within the relevant project |
| Personal      | `~/.claude/skills/humanstyle/` | Across your local projects  |

Choose the installation method that best fits your workflow.

### Option 1: Project-level installation

Use this option when you want HumanStyle available only within a particular project.

1. Clone or download the [HumanStyle repository](https://github.com/DulanDhanush/HumanStyle).
2. Open a terminal in the HumanStyle repository root.
3. Run the appropriate commands for your operating system.

**Windows PowerShell:**

```powershell
$destination = ".\.claude\skills\humanstyle"

New-Item -ItemType Directory -Force $destination | Out-Null

Copy-Item `
    ".\skill\humanstyle\*" `
    $destination `
    -Recurse `
    -Force
```

**macOS/Linux:**

```bash
mkdir -p .claude/skills/humanstyle
cp -R skill/humanstyle/. .claude/skills/humanstyle/
```

4. Open Claude Code in the project where you installed the skill.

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

### Option 2: Personal installation

Use this option when you want HumanStyle available across your local Claude Code projects.

1. Clone or download the [HumanStyle repository](https://github.com/DulanDhanush/HumanStyle).
2. Open a terminal in the HumanStyle repository root.
3. Run the appropriate commands for your operating system.

**Windows PowerShell:**

```powershell
$destination = "$HOME\.claude\skills\humanstyle"

New-Item -ItemType Directory -Force $destination | Out-Null

Copy-Item `
    ".\skill\humanstyle\*" `
    $destination `
    -Recurse `
    -Force
```

**macOS/Linux:**

```bash
mkdir -p ~/.claude/skills/humanstyle
cp -R skill/humanstyle/. ~/.claude/skills/humanstyle/
```

4. Open Claude Code in any project.

The resulting structure should look like:

```text
~/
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

### Verify the installation

For a personal installation, use:

**Windows PowerShell:**

```powershell
Get-ChildItem "$HOME\.claude\skills\humanstyle" -Recurse
```

**macOS/Linux:**

```bash
ls -R ~/.claude/skills/humanstyle
```

For project-level installations, replace the path with the relevant project's `.claude/skills/humanstyle` directory.

Claude Code should discover installed skills automatically when their descriptions match the current task. You can also explicitly request HumanStyle by using its skill name.

---

## Installation — Claude.ai

Claude.ai supports custom Skills through ZIP uploads.

### Prerequisites

Before uploading HumanStyle:

1. Open Claude Settings.
2. Navigate to Capabilities.
3. Enable Code execution and file creation (the setting may appear as Create and edit files in the updated interface).

Custom Skills are available on Free, Pro, Max, Ultra, Team, and Enterprise plans. Availability on Team and Enterprise accounts may depend on organization-level permissions.

For Team and Enterprise accounts, an administrator may need to enable Skills and Code execution and file creation through organization settings.

### Step 1: Prepare the ZIP package

Clone or download the [HumanStyle repository](https://github.com/DulanDhanush/HumanStyle).

Open PowerShell in the repository root and run:

```powershell
Compress-Archive `
    -Path ".\skill\humanstyle" `
    -DestinationPath ".\humanstyle-claude.zip" `
    -Force
```

On macOS/Linux, run:

```bash
zip -r humanstyle-claude.zip skill/humanstyle
```

The resulting package should contain:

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

Make sure the ZIP contains the `humanstyle` folder and its contents, rather than placing the files inside an additional unnecessary directory.

### Step 2: Upload the Skill

The interface may vary depending on the current Claude experience.

**Current Plugins interface:**

1. Open Plugins in the sidebar or visit `claude.ai/plugins`.
2. Select Add.
3. Choose Upload plugin.
4. Upload `humanstyle-claude.zip`.
5. Enable HumanStyle if necessary.

**Alternative Skills interface:**

1. Open Customize.
2. Select Skills.
3. Click the `+` button.
4. Select Create skill.
5. Choose Upload a skill.
6. Upload `humanstyle-claude.zip`.
7. Enable HumanStyle.

**Security note:** Only upload Skills from sources you trust. Review the included instructions and reference files before enabling a custom Skill.

### Step 3: Test HumanStyle

Start a conversation and provide a writing request.

For example:

> Improve this paragraph using HumanStyle. Preserve its original meaning, factual information, and professional tone.

Check whether Claude:

- Preserves the original meaning.
- Uses the appropriate writing context.
- Avoids unnecessary rewriting.
- Maintains technical accuracy.
- Produces clear and natural language.

---

## Troubleshooting

### Claude Code does not discover HumanStyle

Check that:

- The skill is located in the correct `.claude/skills/` directory.
- The folder contains `SKILL.md`.
- The YAML frontmatter contains a valid skill name and description.
- The skill directory is not accidentally nested inside another `humanstyle` directory.

You can explicitly request HumanStyle to check whether Claude recognises it.

### Claude.ai does not use HumanStyle

Check that:

- HumanStyle appears in your Skills list.
- The skill is enabled.
- Code execution and file creation are enabled.
- Your account or organisation permits custom Skills.

If necessary, make your request more explicit by asking Claude to use HumanStyle.

### The ZIP upload fails

Check that:

- The archive is a valid ZIP file.
- `SKILL.md` is inside the `humanstyle` folder.
- All four reference documents are included.
- The archive does not contain an unnecessary extra directory level.

---

## Limitations

- Claude Code and Claude.ai use different installation methods.
- Skill availability depends on the Claude product and account configuration.
- Skill activation is not guaranteed for every request.
- Behaviour may vary across model versions and platform updates.

## Official Documentation

- Claude Skills Help Center: https://support.claude.com/en/articles/12512180-use-skills-in-claude
- Claude Agent Skills: https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview
- Claude Code Skills: https://code.claude.com/docs/en/skills

---

**HumanStyle — Improve the writing without replacing the writer.**
