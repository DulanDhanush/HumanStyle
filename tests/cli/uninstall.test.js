import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { install } from "../../src/cli/commands/install.js";
import { uninstall } from "../../src/cli/commands/uninstall.js";

import { getManifestPath, readManifest } from "../../src/cli/utils/manifest.js";

function createTestEnvironment() {
  const temporaryDirectory = fs.mkdtempSync(
    path.join(os.tmpdir(), "humanstyle-uninstall-"),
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

function getInstallationPath(environment, platform = "claude") {
  if (platform === "claude") {
    return path.join(
      environment.projectRoot,
      ".claude",
      "skills",
      "humanstyle",
    );
  }

  return path.join(environment.projectRoot, ".cursor", "skills", "humanstyle");
}

function installInitialVersion(environment, platform = "claude") {
  install({
    platform,
    projectRoot: environment.projectRoot,
    packageRoot: environment.packageRoot,
    packageVersion: "0.1.0",
  });
}

function runUninstall(environment, options = {}) {
  return uninstall({
    platform: "claude",
    projectRoot: environment.projectRoot,
    ...options,
  });
}

function cleanup(environment) {
  fs.rmSync(environment.temporaryDirectory, {
    recursive: true,
    force: true,
  });
}

test("removes unchanged HumanStyle files and installation directories", () => {
  const environment = createTestEnvironment();

  try {
    installInitialVersion(environment);

    const result = runUninstall(environment);

    assert.equal(fs.existsSync(getInstallationPath(environment)), false);

    assert.equal(
      fs.existsSync(getManifestPath(environment.projectRoot, "claude")),
      false,
    );

    assert.deepEqual(result.removedFiles, ["SKILL.md", "references/guide.md"]);

    assert.deepEqual(result.preservedFiles, []);
    assert.equal(result.manifestRetained, false);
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

    const result = runUninstall(environment);

    assert.equal(fs.existsSync(installedSkill), true);

    assert.equal(
      fs.readFileSync(installedSkill, "utf8"),
      "# My customised HumanStyle\n",
    );

    assert.deepEqual(result.preservedFiles, ["SKILL.md"]);

    assert.equal(result.manifestRetained, true);

    const manifest = readManifest(
      getManifestPath(environment.projectRoot, "claude"),
    );

    assert.ok(manifest.files["SKILL.md"]);
    assert.equal(manifest.files["references/guide.md"], undefined);

    assert.equal(
      fs.existsSync(
        path.join(getInstallationPath(environment), "references", "guide.md"),
      ),
      false,
    );
  } finally {
    cleanup(environment);
  }
});

test("removes user-modified files when force is enabled", () => {
  const environment = createTestEnvironment();

  try {
    installInitialVersion(environment);

    const installedSkill = path.join(
      getInstallationPath(environment),
      "SKILL.md",
    );

    fs.writeFileSync(installedSkill, "# My customised HumanStyle\n");

    const result = runUninstall(environment, { force: true });

    assert.equal(fs.existsSync(installedSkill), false);

    assert.deepEqual(result.preservedFiles, []);
    assert.equal(result.manifestRetained, false);
  } finally {
    cleanup(environment);
  }
});

test("preserves unrelated files inside the installation directory", () => {
  const environment = createTestEnvironment();

  try {
    installInitialVersion(environment);

    const installationPath = getInstallationPath(environment);

    const unrelatedFile = path.join(installationPath, "my-notes.txt");

    fs.writeFileSync(unrelatedFile, "My personal notes\n");

    runUninstall(environment);

    assert.equal(fs.existsSync(unrelatedFile), true);

    assert.equal(fs.readFileSync(unrelatedFile, "utf8"), "My personal notes\n");

    assert.equal(fs.existsSync(installationPath), true);
  } finally {
    cleanup(environment);
  }
});

test("preserves unrelated files in the platform parent directory", () => {
  const environment = createTestEnvironment();

  try {
    installInitialVersion(environment);

    const unrelatedFile = path.join(
      environment.projectRoot,
      ".claude",
      "my-settings.json",
    );

    fs.writeFileSync(unrelatedFile, '{"custom": true}\n');

    runUninstall(environment);

    assert.equal(fs.existsSync(unrelatedFile), true);

    assert.equal(fs.readFileSync(unrelatedFile, "utf8"), '{"custom": true}\n');
  } finally {
    cleanup(environment);
  }
});

test("handles already missing managed files", () => {
  const environment = createTestEnvironment();

  try {
    installInitialVersion(environment);

    const installedSkill = path.join(
      getInstallationPath(environment),
      "SKILL.md",
    );

    fs.unlinkSync(installedSkill);

    const result = runUninstall(environment);

    assert.deepEqual(result.missingFiles, ["SKILL.md"]);

    assert.equal(result.manifestRetained, false);

    assert.equal(
      fs.existsSync(getManifestPath(environment.projectRoot, "claude")),
      false,
    );
  } finally {
    cleanup(environment);
  }
});

test("refuses to uninstall when the installation manifest is missing", () => {
  const environment = createTestEnvironment();

  try {
    installInitialVersion(environment);

    fs.unlinkSync(getManifestPath(environment.projectRoot, "claude"));

    assert.throws(() => runUninstall(environment), /manifest/i);

    assert.equal(
      fs.existsSync(path.join(getInstallationPath(environment), "SKILL.md")),
      true,
    );
  } finally {
    cleanup(environment);
  }
});

test("rejects unsupported platforms", () => {
  const environment = createTestEnvironment();

  try {
    assert.throws(
      () =>
        uninstall({
          platform: "chatgpt",
          projectRoot: environment.projectRoot,
        }),
      /Unsupported platform/,
    );
  } finally {
    cleanup(environment);
  }
});

test("uninstalls Cursor installation correctly", () => {
  const environment = createTestEnvironment();

  try {
    installInitialVersion(environment, "cursor");

    const result = uninstall({
      platform: "cursor",
      projectRoot: environment.projectRoot,
    });

    assert.equal(
      fs.existsSync(getInstallationPath(environment, "cursor")),
      false,
    );

    assert.equal(
      fs.existsSync(getManifestPath(environment.projectRoot, "cursor")),
      false,
    );

    assert.deepEqual(result.removedFiles, ["SKILL.md", "references/guide.md"]);
  } finally {
    cleanup(environment);
  }
});

test("preserves modified files when force is not a boolean", () => {
  const environment = createTestEnvironment();

  try {
    installInitialVersion(environment);

    assert.throws(
      () => runUninstall(environment, { force: "true" }),
      /force option must be a boolean/i,
    );

    assert.equal(
      fs.existsSync(path.join(getInstallationPath(environment), "SKILL.md")),
      true,
    );
  } finally {
    cleanup(environment);
  }
});
