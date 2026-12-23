import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { install } from "../../src/cli/commands/install.js";
import { listInstallations } from "../../src/cli/commands/list.js";

import { getManifestPath } from "../../src/cli/utils/manifest.js";

function createTestEnvironment() {
  const temporaryDirectory = fs.mkdtempSync(
    path.join(os.tmpdir(), "humanstyle-list-"),
  );

  const projectRoot = path.join(temporaryDirectory, "project");
  const packageRoot = path.join(temporaryDirectory, "package");
  const skillRoot = path.join(packageRoot, "skill", "humanstyle");

  fs.mkdirSync(path.join(skillRoot, "references"), {
    recursive: true,
  });

  fs.mkdirSync(projectRoot, {
    recursive: true,
  });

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

function installPlatform(environment, platform = "claude") {
  install({
    platform,
    projectRoot: environment.projectRoot,
    packageRoot: environment.packageRoot,
    packageVersion: "0.1.0",
  });
}

function getInstallationPath(environment, platform = "claude") {
  return platform === "claude"
    ? path.join(environment.projectRoot, ".claude", "skills", "humanstyle")
    : path.join(environment.projectRoot, ".cursor", "skills", "humanstyle");
}

function cleanup(environment) {
  fs.rmSync(environment.temporaryDirectory, {
    recursive: true,
    force: true,
  });
}

test("returns an empty list when no installations exist", () => {
  const environment = createTestEnvironment();

  try {
    const result = listInstallations({
      projectRoot: environment.projectRoot,
    });

    assert.equal(result.total, 0);
    assert.deepEqual(result.installations, []);
  } finally {
    cleanup(environment);
  }
});

test("detects a valid Claude installation", () => {
  const environment = createTestEnvironment();

  try {
    installPlatform(environment);

    const result = listInstallations({
      projectRoot: environment.projectRoot,
    });

    assert.equal(result.total, 1);

    assert.equal(result.installations[0].platform, "claude");

    assert.equal(result.installations[0].version, "0.1.0");

    assert.equal(result.installations[0].status, "installed");

    assert.equal(result.installations[0].installedFiles.length, 2);
  } finally {
    cleanup(environment);
  }
});

test("detects a valid Cursor installation", () => {
  const environment = createTestEnvironment();

  try {
    installPlatform(environment, "cursor");

    const result = listInstallations({
      projectRoot: environment.projectRoot,
    });

    assert.equal(result.total, 1);

    assert.equal(result.installations[0].platform, "cursor");

    assert.equal(result.installations[0].status, "installed");
  } finally {
    cleanup(environment);
  }
});

test("detects both Claude and Cursor installations", () => {
  const environment = createTestEnvironment();

  try {
    installPlatform(environment, "claude");
    installPlatform(environment, "cursor");

    const result = listInstallations({
      projectRoot: environment.projectRoot,
    });

    assert.equal(result.total, 2);

    assert.deepEqual(
      result.installations.map((item) => item.platform),
      ["claude", "cursor"],
    );
  } finally {
    cleanup(environment);
  }
});

test("detects user-modified files", () => {
  const environment = createTestEnvironment();

  try {
    installPlatform(environment);

    const installedSkill = path.join(
      getInstallationPath(environment),
      "SKILL.md",
    );

    fs.writeFileSync(installedSkill, "# My Custom HumanStyle\n");

    const result = listInstallations({
      projectRoot: environment.projectRoot,
    });

    const installation = result.installations[0];

    assert.equal(installation.status, "attention");

    assert.deepEqual(installation.modifiedFiles, ["SKILL.md"]);
  } finally {
    cleanup(environment);
  }
});

test("detects missing managed files", () => {
  const environment = createTestEnvironment();

  try {
    installPlatform(environment);

    fs.unlinkSync(path.join(getInstallationPath(environment), "SKILL.md"));

    const result = listInstallations({
      projectRoot: environment.projectRoot,
    });

    const installation = result.installations[0];

    assert.equal(installation.status, "attention");

    assert.deepEqual(installation.missingFiles, ["SKILL.md"]);
  } finally {
    cleanup(environment);
  }
});

test("detects installation directories without manifests", () => {
  const environment = createTestEnvironment();

  try {
    const installationPath = getInstallationPath(environment);

    fs.mkdirSync(installationPath, {
      recursive: true,
    });

    fs.writeFileSync(
      path.join(installationPath, "SKILL.md"),
      "# Untracked installation\n",
    );

    const result = listInstallations({
      projectRoot: environment.projectRoot,
    });

    assert.equal(result.total, 1);

    assert.equal(result.installations[0].status, "untracked");
  } finally {
    cleanup(environment);
  }
});

test("detects corrupted installation manifests", () => {
  const environment = createTestEnvironment();

  try {
    installPlatform(environment);

    fs.writeFileSync(
      getManifestPath(environment.projectRoot, "claude"),
      "{ invalid json",
    );

    const result = listInstallations({
      projectRoot: environment.projectRoot,
    });

    assert.equal(result.installations[0].status, "invalid");
  } finally {
    cleanup(environment);
  }
});

test("rejects invalid project directories", () => {
  const environment = createTestEnvironment();

  try {
    assert.throws(
      () =>
        listInstallations({
          projectRoot: path.join(environment.temporaryDirectory, "missing"),
        }),
      /Invalid project directory/,
    );
  } finally {
    cleanup(environment);
  }
});
