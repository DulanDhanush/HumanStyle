import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { install } from "../../src/cli/commands/install.js";
import { update } from "../../src/cli/commands/update.js";
import { getManifestPath, readManifest } from "../../src/cli/utils/manifest.js";

function createTestEnvironment() {
  const temporaryDirectory = fs.mkdtempSync(
    path.join(os.tmpdir(), "humanstyle-update-"),
  );

  const projectRoot = path.join(temporaryDirectory, "project");
  const packageRoot = path.join(temporaryDirectory, "package");
  const skillRoot = path.join(packageRoot, "skill", "humanstyle");

  fs.mkdirSync(path.join(skillRoot, "references"), {
    recursive: true,
  });

  fs.mkdirSync(projectRoot, { recursive: true });

  fs.writeFileSync(path.join(skillRoot, "SKILL.md"), "# HumanStyle v1\n");

  fs.writeFileSync(
    path.join(skillRoot, "references", "guide.md"),
    "# Original Guide\n",
  );

  return {
    temporaryDirectory,
    projectRoot,
    packageRoot,
    skillRoot,
  };
}

function getInstallationPath(environment) {
  return path.join(environment.projectRoot, ".claude", "skills", "humanstyle");
}

function installInitialVersion(environment) {
  install({
    platform: "claude",
    projectRoot: environment.projectRoot,
    packageRoot: environment.packageRoot,
    packageVersion: "0.1.0",
  });
}

function runUpdate(environment, options = {}) {
  return update({
    platform: "claude",
    projectRoot: environment.projectRoot,
    packageRoot: environment.packageRoot,
    packageVersion: "0.2.0",
    ...options,
  });
}

function cleanup(environment) {
  fs.rmSync(environment.temporaryDirectory, {
    recursive: true,
    force: true,
  });
}

test("updates unchanged HumanStyle files", () => {
  const environment = createTestEnvironment();

  try {
    installInitialVersion(environment);

    fs.writeFileSync(
      path.join(environment.skillRoot, "SKILL.md"),
      "# HumanStyle v2\n",
    );

    const result = runUpdate(environment);

    const installedSkill = path.join(
      getInstallationPath(environment),
      "SKILL.md",
    );

    assert.equal(fs.readFileSync(installedSkill, "utf8"), "# HumanStyle v2\n");

    assert.deepEqual(result.updatedFiles, ["SKILL.md", "references/guide.md"]);
  } finally {
    cleanup(environment);
  }
});

test("preserves user-modified files without force", () => {
  const environment = createTestEnvironment();

  try {
    installInitialVersion(environment);

    const installedSkill = path.join(
      getInstallationPath(environment),
      "SKILL.md",
    );

    fs.writeFileSync(installedSkill, "# My customised HumanStyle\n");

    fs.writeFileSync(
      path.join(environment.skillRoot, "SKILL.md"),
      "# HumanStyle v2\n",
    );

    const result = runUpdate(environment);

    assert.equal(
      fs.readFileSync(installedSkill, "utf8"),
      "# My customised HumanStyle\n",
    );

    assert.deepEqual(result.conflicts, ["SKILL.md"]);

    const manifest = readManifest(
      getManifestPath(environment.projectRoot, "claude"),
    );

    assert.ok(manifest.files["SKILL.md"]);
  } finally {
    cleanup(environment);
  }
});

test("replaces user-modified files when force is enabled", () => {
  const environment = createTestEnvironment();

  try {
    installInitialVersion(environment);

    const installedSkill = path.join(
      getInstallationPath(environment),
      "SKILL.md",
    );

    fs.writeFileSync(installedSkill, "# My customised HumanStyle\n");

    fs.writeFileSync(
      path.join(environment.skillRoot, "SKILL.md"),
      "# HumanStyle v2\n",
    );

    runUpdate(environment, { force: true });

    assert.equal(fs.readFileSync(installedSkill, "utf8"), "# HumanStyle v2\n");
  } finally {
    cleanup(environment);
  }
});

test("installs newly added reference files", () => {
  const environment = createTestEnvironment();

  try {
    installInitialVersion(environment);

    fs.writeFileSync(
      path.join(environment.skillRoot, "references", "new-guide.md"),
      "# New Guide\n",
    );

    const result = runUpdate(environment);

    const newFile = path.join(
      getInstallationPath(environment),
      "references",
      "new-guide.md",
    );

    assert.equal(fs.existsSync(newFile), true);
    assert.deepEqual(result.addedFiles, ["references/new-guide.md"]);
  } finally {
    cleanup(environment);
  }
});

test("removes obsolete unchanged files", () => {
  const environment = createTestEnvironment();

  try {
    installInitialVersion(environment);

    fs.unlinkSync(path.join(environment.skillRoot, "references", "guide.md"));

    const result = runUpdate(environment);

    const obsoleteFile = path.join(
      getInstallationPath(environment),
      "references",
      "guide.md",
    );

    assert.equal(fs.existsSync(obsoleteFile), false);

    assert.deepEqual(result.removedFiles, ["references/guide.md"]);
  } finally {
    cleanup(environment);
  }
});

test("preserves obsolete files that users have modified", () => {
  const environment = createTestEnvironment();

  try {
    installInitialVersion(environment);

    const installedGuide = path.join(
      getInstallationPath(environment),
      "references",
      "guide.md",
    );

    fs.writeFileSync(installedGuide, "# My Custom Guide\n");

    fs.unlinkSync(path.join(environment.skillRoot, "references", "guide.md"));

    const result = runUpdate(environment);

    assert.equal(fs.existsSync(installedGuide), true);

    assert.equal(
      fs.readFileSync(installedGuide, "utf8"),
      "# My Custom Guide\n",
    );

    assert.deepEqual(result.conflicts, ["references/guide.md"]);

    const manifest = readManifest(
      getManifestPath(environment.projectRoot, "claude"),
    );

    assert.ok(manifest.files["references/guide.md"]);
  } finally {
    cleanup(environment);
  }
});

test("refuses to update when the installation manifest is missing", () => {
  const environment = createTestEnvironment();

  try {
    installInitialVersion(environment);

    fs.unlinkSync(getManifestPath(environment.projectRoot, "claude"));

    assert.throws(() => runUpdate(environment), /manifest not found/i);
  } finally {
    cleanup(environment);
  }
});

test("rejects unsupported platforms", () => {
  const environment = createTestEnvironment();

  try {
    assert.throws(
      () =>
        update({
          platform: "chatgpt",
          projectRoot: environment.projectRoot,
          packageRoot: environment.packageRoot,
          packageVersion: "0.2.0",
        }),
      /Unsupported platform/,
    );
  } finally {
    cleanup(environment);
  }
});
// Additional security and reliability tests

test("preserves dangling symbolic links instead of treating them as missing files", () => {
  const environment = createTestEnvironment();

  try {
    installInitialVersion(environment);

    const installation = getInstallationPath(environment);

    const installedGuide = path.join(installation, "references", "guide.md");

    fs.unlinkSync(installedGuide);

    fs.symlinkSync(
      path.join(environment.temporaryDirectory, "missing-target.md"),
      installedGuide,
      "file",
    );

    fs.writeFileSync(
      path.join(environment.skillRoot, "references", "guide.md"),
      "# Updated Guide\n",
    );

    const result = runUpdate(environment);

    assert.equal(fs.lstatSync(installedGuide).isSymbolicLink(), true);

    assert.ok(result.conflicts.includes("references/guide.md"));

    assert.ok(result.preservedFiles.includes("references/guide.md"));

    const manifest = readManifest(
      getManifestPath(environment.projectRoot, "claude"),
    );

    assert.ok(manifest.files["references/guide.md"]);
  } finally {
    cleanup(environment);
  }
});

test("preserves dangling symbolic links to obsolete managed files", () => {
  const environment = createTestEnvironment();

  try {
    installInitialVersion(environment);

    const installedGuide = path.join(
      getInstallationPath(environment),
      "references",
      "guide.md",
    );

    fs.unlinkSync(installedGuide);

    fs.symlinkSync(
      path.join(environment.temporaryDirectory, "missing-guide.md"),
      installedGuide,
      "file",
    );

    fs.unlinkSync(path.join(environment.skillRoot, "references", "guide.md"));

    const result = runUpdate(environment);

    assert.equal(fs.lstatSync(installedGuide).isSymbolicLink(), true);

    assert.ok(result.conflicts.includes("references/guide.md"));
    assert.ok(result.preservedFiles.includes("references/guide.md"));

    const manifest = readManifest(
      getManifestPath(environment.projectRoot, "claude"),
    );

    assert.ok(manifest.files["references/guide.md"]);
  } finally {
    cleanup(environment);
  }
});

test("preserves dangling symbolic links instead of treating them as missing files", () => {
  const environment = createTestEnvironment();

  try {
    installInitialVersion(environment);

    const installation = getInstallationPath(environment);

    const installedGuide = path.join(installation, "references", "guide.md");

    fs.unlinkSync(installedGuide);

    fs.symlinkSync(
      path.join(environment.temporaryDirectory, "missing-target.md"),
      installedGuide,
      "file",
    );

    fs.writeFileSync(
      path.join(environment.skillRoot, "references", "guide.md"),
      "# Updated Guide\n",
    );

    const result = runUpdate(environment);

    assert.equal(fs.lstatSync(installedGuide).isSymbolicLink(), true);

    assert.ok(result.conflicts.includes("references/guide.md"));

    assert.ok(result.preservedFiles.includes("references/guide.md"));

    const manifest = readManifest(
      getManifestPath(environment.projectRoot, "claude"),
    );

    assert.ok(manifest.files["references/guide.md"]);
  } finally {
    cleanup(environment);
  }
});

test("rolls back previously updated files when a later operation fails", () => {
  const environment = createTestEnvironment();

  try {
    installInitialVersion(environment);

    const installation = getInstallationPath(environment);

    const installedSkill = path.join(installation, "SKILL.md");
    const installedReferences = path.join(installation, "references");

    const originalSkill = fs.readFileSync(installedSkill, "utf8");

    // Prepare a package update.
    fs.writeFileSync(
      path.join(environment.skillRoot, "SKILL.md"),
      "# HumanStyle v2\n",
    );

    fs.writeFileSync(
      path.join(environment.skillRoot, "references", "new-guide.md"),
      "# New Guide\n",
    );

    // Replace the references directory with a regular file.
    // This causes the later file-addition operation to fail.
    fs.rmSync(installedReferences, {
      recursive: true,
      force: true,
    });

    fs.writeFileSync(installedReferences, "Blocking file");

    assert.throws(() => runUpdate(environment), /Update failed/);

    // The earlier SKILL.md update must have been rolled back.
    assert.equal(fs.readFileSync(installedSkill, "utf8"), originalSkill);

    // The blocking file must remain untouched.
    assert.equal(fs.readFileSync(installedReferences, "utf8"), "Blocking file");
  } finally {
    cleanup(environment);
  }
});

test("preserves unrelated files during an update", () => {
  const environment = createTestEnvironment();

  try {
    installInitialVersion(environment);

    const installation = getInstallationPath(environment);

    const userFile = path.join(installation, "my-custom-notes.txt");

    fs.writeFileSync(userFile, "My personal notes");

    runUpdate(environment);

    assert.equal(fs.existsSync(userFile), true);

    assert.equal(fs.readFileSync(userFile, "utf8"), "My personal notes");
  } finally {
    cleanup(environment);
  }
});
