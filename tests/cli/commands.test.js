import test from "node:test";
import assert from "node:assert/strict";

import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PROJECT_ROOT = path.resolve(__dirname, "../..");
const CLI_PATH = path.join(PROJECT_ROOT, "src", "cli", "index.js");

function createTemporaryProject() {
  return fs.mkdtempSync(path.join(os.tmpdir(), "humanstyle-cli-"));
}

function runCLI(args, projectRoot) {
  const cliArgs = [...args];

  if (projectRoot) {
    cliArgs.push("--project", projectRoot);
  }

  return spawnSync(process.execPath, [CLI_PATH, ...cliArgs], {
    cwd: PROJECT_ROOT,
    encoding: "utf8",
    windowsHide: true,
  });
}

function cleanup(projectRoot) {
  fs.rmSync(projectRoot, {
    recursive: true,
    force: true,
  });
}

function getInstallationPath(projectRoot, platform) {
  const relativePath =
    platform === "claude"
      ? ".claude/skills/humanstyle"
      : ".cursor/skills/humanstyle";

  return path.join(projectRoot, relativePath);
}

// --------------------------------------------------
// Help and version
// --------------------------------------------------

test("displays CLI help information", () => {
  const result = runCLI(["--help"]);

  assert.equal(result.status, 0);
  assert.match(result.stdout, /HumanStyle CLI/);
  assert.match(result.stdout, /install/);
  assert.match(result.stdout, /update/);
  assert.match(result.stdout, /uninstall/);
  assert.match(result.stdout, /list/);
});

test("displays the current package version", () => {
  const result = runCLI(["--version"]);

  assert.equal(result.status, 0);
  assert.match(result.stdout, /0\.1\.0/);
});

// --------------------------------------------------
// Argument validation
// --------------------------------------------------

test("rejects installation without a platform", () => {
  const result = runCLI(["install"]);

  assert.equal(result.status, 1);
  assert.match(result.stderr, /specify a platform/i);
});

test("rejects unsupported platforms", () => {
  const result = runCLI(["install", "--platform", "invalid"]);

  assert.equal(result.status, 1);
  assert.match(result.stderr, /Unsupported platform/i);
});

test("rejects unknown commands", () => {
  const result = runCLI(["unknown"]);

  assert.equal(result.status, 1);
  assert.match(result.stderr, /Unknown command/i);
});

// --------------------------------------------------
// Installation
// --------------------------------------------------

test("installs HumanStyle for Claude", () => {
  const project = createTemporaryProject();

  try {
    const result = runCLI(["install", "--platform", "claude"], project);

    const installationPath = getInstallationPath(project, "claude");

    assert.equal(result.status, 0);
    assert.match(result.stdout, /installed successfully/i);

    assert.ok(fs.existsSync(path.join(installationPath, "SKILL.md")));

    assert.ok(fs.existsSync(path.join(installationPath, "references")));

    assert.ok(fs.existsSync(path.join(project, ".humanstyle", "claude.json")));
  } finally {
    cleanup(project);
  }
});

test("installs HumanStyle for Cursor", () => {
  const project = createTemporaryProject();

  try {
    const result = runCLI(["install", "--platform", "cursor"], project);

    const installationPath = getInstallationPath(project, "cursor");

    assert.equal(result.status, 0);
    assert.match(result.stdout, /installed successfully/i);

    assert.ok(fs.existsSync(path.join(installationPath, "SKILL.md")));

    assert.ok(fs.existsSync(path.join(project, ".humanstyle", "cursor.json")));
  } finally {
    cleanup(project);
  }
});

// --------------------------------------------------
// Listing
// --------------------------------------------------

test("lists multiple platform installations", () => {
  const project = createTemporaryProject();

  try {
    runCLI(["install", "--platform", "claude"], project);

    runCLI(["install", "--platform", "cursor"], project);

    const result = runCLI(["list"], project);

    assert.equal(result.status, 0);
    assert.match(result.stdout, /claude/i);
    assert.match(result.stdout, /cursor/i);
    assert.match(result.stdout, /2 installation/i);
  } finally {
    cleanup(project);
  }
});

// --------------------------------------------------
// Updating
// --------------------------------------------------

test("updates an existing HumanStyle installation", () => {
  const project = createTemporaryProject();

  try {
    runCLI(["install", "--platform", "claude"], project);

    const result = runCLI(["update", "--platform", "claude"], project);

    assert.equal(result.status, 0);
    assert.match(result.stdout, /updated successfully/i);
  } finally {
    cleanup(project);
  }
});

// --------------------------------------------------
// Uninstallation
// --------------------------------------------------

test("uninstalls an existing HumanStyle installation", () => {
  const project = createTemporaryProject();

  try {
    runCLI(["install", "--platform", "claude"], project);

    const result = runCLI(["uninstall", "--platform", "claude"], project);

    assert.equal(result.status, 0);
    assert.match(result.stdout, /uninstallation completed/i);

    assert.equal(fs.existsSync(getInstallationPath(project, "claude")), false);
  } finally {
    cleanup(project);
  }
});

test("preserves user-modified files during uninstallation", () => {
  const project = createTemporaryProject();

  try {
    runCLI(["install", "--platform", "claude"], project);

    const skillPath = path.join(
      getInstallationPath(project, "claude"),
      "SKILL.md",
    );

    fs.appendFileSync(
      skillPath,
      "\nUser modification for integration testing.\n",
    );

    const result = runCLI(["uninstall", "--platform", "claude"], project);

    assert.equal(result.status, 0);
    assert.match(result.stdout, /Files preserved: 1/);

    assert.ok(fs.existsSync(skillPath));

    assert.match(
      fs.readFileSync(skillPath, "utf8"),
      /User modification for integration testing/,
    );
  } finally {
    cleanup(project);
  }
});
