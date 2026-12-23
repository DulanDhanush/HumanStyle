import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { install } from "../../src/cli/commands/install.js";
import { readManifest, getManifestPath } from "../../src/cli/utils/manifest.js";

function createTestEnvironment() {
  const temporaryDirectory = fs.mkdtempSync(
    path.join(os.tmpdir(), "humanstyle-install-"),
  );

  const projectRoot = path.join(temporaryDirectory, "project");
  const packageRoot = path.join(temporaryDirectory, "package");
  const skillRoot = path.join(packageRoot, "skill", "humanstyle");

  fs.mkdirSync(projectRoot, { recursive: true });
  fs.mkdirSync(path.join(skillRoot, "references"), {
    recursive: true,
  });

  fs.writeFileSync(path.join(skillRoot, "SKILL.md"), "# HumanStyle\n");

  fs.writeFileSync(
    path.join(skillRoot, "references", "guide.md"),
    "# Writing Guide\n",
  );

  return {
    temporaryDirectory,
    projectRoot,
    packageRoot,
    skillRoot,
  };
}

function cleanup(environment) {
  fs.rmSync(environment.temporaryDirectory, {
    recursive: true,
    force: true,
  });
}

test("installs HumanStyle and creates a manifest", () => {
  const environment = createTestEnvironment();

  try {
    const manifest = install({
      platform: "claude",
      projectRoot: environment.projectRoot,
      packageRoot: environment.packageRoot,
      packageVersion: "0.1.0",
    });

    const installationPath = path.join(
      environment.projectRoot,
      ".claude",
      "skills",
      "humanstyle",
    );

    assert.equal(fs.existsSync(path.join(installationPath, "SKILL.md")), true);

    assert.equal(
      fs.existsSync(path.join(installationPath, "references", "guide.md")),
      true,
    );

    assert.equal(manifest.platform, "claude");
    assert.equal(manifest.packageVersion, "0.1.0");

    const manifestPath = getManifestPath(environment.projectRoot, "claude");

    assert.equal(fs.existsSync(manifestPath), true);

    const savedManifest = readManifest(manifestPath);

    assert.equal(savedManifest.platform, "claude");
    assert.equal(Object.keys(savedManifest.files).length, 2);
  } finally {
    cleanup(environment);
  }
});

test("refuses to install over an existing installation", () => {
  const environment = createTestEnvironment();

  try {
    const options = {
      platform: "claude",
      projectRoot: environment.projectRoot,
      packageRoot: environment.packageRoot,
      packageVersion: "0.1.0",
    };

    install(options);

    assert.throws(() => install(options), /installation already exists/i);
  } finally {
    cleanup(environment);
  }
});

test("preserves unrelated project files", () => {
  const environment = createTestEnvironment();

  try {
    const existingFile = path.join(
      environment.projectRoot,
      "important-project-file.txt",
    );

    fs.writeFileSync(existingFile, "Do not modify this file.");

    install({
      platform: "claude",
      projectRoot: environment.projectRoot,
      packageRoot: environment.packageRoot,
      packageVersion: "0.1.0",
    });

    assert.equal(
      fs.readFileSync(existingFile, "utf8"),
      "Do not modify this file.",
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
        install({
          platform: "chatgpt",
          projectRoot: environment.projectRoot,
          packageRoot: environment.packageRoot,
          packageVersion: "0.1.0",
        }),
      /Unsupported platform/,
    );
  } finally {
    cleanup(environment);
  }
});

test("rolls back copied files when manifest creation fails", () => {
  const environment = createTestEnvironment();

  try {
    // Make the manifest parent path a file instead of a directory.
    // This forces manifest creation to fail after skill files are copied.
    fs.writeFileSync(
      path.join(environment.projectRoot, ".humanstyle"),
      "Blocking file",
    );

    assert.throws(
      () =>
        install({
          platform: "claude",
          projectRoot: environment.projectRoot,
          packageRoot: environment.packageRoot,
          packageVersion: "0.1.0",
        }),
      /Installation failed/,
    );

    const installationPath = path.join(
      environment.projectRoot,
      ".claude",
      "skills",
      "humanstyle",
    );

    assert.equal(fs.existsSync(path.join(installationPath, "SKILL.md")), false);

    assert.equal(
      fs.existsSync(path.join(installationPath, "references", "guide.md")),
      false,
    );
  } finally {
    cleanup(environment);
  }
});
