import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import {
  createManifest,
  getManifestPath,
  validateManifest,
  readManifest,
  writeManifest,
} from "../../src/cli/utils/manifest.js";

function createTestInstallation() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "humanstyle-manifest-"));

  const installation = path.join(root, "humanstyle");

  fs.mkdirSync(installation);

  fs.writeFileSync(path.join(installation, "SKILL.md"), "# HumanStyle");

  return { root, installation };
}

function createValidManifest() {
  return {
    schemaVersion: 1,
    platform: "claude",
    packageVersion: "0.1.0",
    installedAt: new Date().toISOString(),
    files: {
      "SKILL.md": {
        sha256: "a".repeat(64),
      },
    },
  };
}

// Existing tests

test("creates a valid installation manifest", () => {
  const { root, installation } = createTestInstallation();

  try {
    const manifest = createManifest("claude", "0.1.0", installation, [
      "SKILL.md",
    ]);

    assert.equal(validateManifest(manifest), true);
    assert.equal(manifest.platform, "claude");
    assert.equal(manifest.packageVersion, "0.1.0");
    assert.ok(manifest.files["SKILL.md"].sha256);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("rejects unsupported platforms", () => {
  assert.throws(
    () => getManifestPath(process.cwd(), "chatgpt"),
    /Unsupported platform/,
  );
});

test("rejects duplicate manifest files", () => {
  const { root, installation } = createTestInstallation();

  try {
    assert.throws(
      () =>
        createManifest("claude", "0.1.0", installation, [
          "SKILL.md",
          "SKILL.md",
        ]),
      /Duplicate manifest file/,
    );
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("rejects invalid manifest structures", () => {
  assert.equal(validateManifest(null), false);
  assert.equal(validateManifest({}), false);

  assert.equal(
    validateManifest({
      schemaVersion: 99,
      platform: "claude",
    }),
    false,
  );
});

test("saves and reads a manifest", () => {
  const { root, installation } = createTestInstallation();

  try {
    const manifest = createManifest("claude", "0.1.0", installation, [
      "SKILL.md",
    ]);

    const manifestPath = getManifestPath(root, "claude");

    writeManifest(manifestPath, manifest);

    const loaded = readManifest(manifestPath);

    assert.equal(validateManifest(loaded), true);
    assert.equal(loaded.platform, "claude");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("returns null when a manifest does not exist", () => {
  const { root } = createTestInstallation();

  try {
    const manifestPath = getManifestPath(root, "claude");

    assert.equal(readManifest(manifestPath), null);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("rejects corrupted manifest JSON", () => {
  const { root } = createTestInstallation();

  try {
    const manifestPath = getManifestPath(root, "claude");

    fs.mkdirSync(path.dirname(manifestPath), {
      recursive: true,
    });

    fs.writeFileSync(manifestPath, "{ invalid json");

    assert.throws(() => readManifest(manifestPath), /invalid JSON/);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

// Security regression tests

test("rejects path traversal in manifest file entries", () => {
  const manifest = createValidManifest();

  manifest.files["../outside.txt"] = {
    sha256: "a".repeat(64),
  };

  assert.equal(validateManifest(manifest), false);
});

test("rejects absolute paths in manifest file entries", () => {
  const manifest = createValidManifest();

  manifest.files[path.resolve("outside.txt")] = {
    sha256: "a".repeat(64),
  };

  assert.equal(validateManifest(manifest), false);
});

test("rejects malformed SHA-256 hashes", () => {
  const invalidHashes = [
    "",
    "abc123",
    "g".repeat(64),
    "a".repeat(63),
    "a".repeat(65),
  ];

  for (const hash of invalidHashes) {
    const manifest = createValidManifest();

    manifest.files["SKILL.md"].sha256 = hash;

    assert.equal(
      validateManifest(manifest),
      false,
      `Expected hash to be rejected: ${hash}`,
    );
  }
});

test("rejects unsupported manifest schema versions", () => {
  const manifest = createValidManifest();

  manifest.schemaVersion = 2;

  assert.equal(validateManifest(manifest), false);
});

test("rejects empty manifest file collections", () => {
  const manifest = createValidManifest();

  manifest.files = {};

  assert.equal(validateManifest(manifest), false);
});

test("rejects symbolic links in installed file paths", () => {
  const { root, installation } = createTestInstallation();

  try {
    const externalFile = path.join(root, "external.txt");
    const linkPath = path.join(installation, "external-link.txt");

    fs.writeFileSync(externalFile, "External content");

    const linkType = process.platform === "win32" ? "file" : undefined;

    fs.symlinkSync(externalFile, linkPath, linkType);

    assert.throws(
      () =>
        createManifest("claude", "0.1.0", installation, ["external-link.txt"]),
      /Invalid installed file/,
    );
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("rejects symbolic links in manifest parent directories", () => {
  const { root } = createTestInstallation();

  try {
    const externalDirectory = path.join(root, "external");
    const linkedDirectory = path.join(root, ".humanstyle");

    fs.mkdirSync(externalDirectory);

    fs.symlinkSync(
      externalDirectory,
      linkedDirectory,
      process.platform === "win32" ? "junction" : "dir",
    );

    const manifestPath = getManifestPath(root, "claude");

    assert.throws(
      () => readManifest(manifestPath),
      /Symbolic links are not supported/,
    );
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("rejects invalid package versions when creating manifests", () => {
  const { root, installation } = createTestInstallation();

  try {
    assert.throws(
      () => createManifest("claude", "", installation, ["SKILL.md"]),
      /valid package version/,
    );
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
test("replaces an existing manifest successfully", () => {
  const { root, installation } = createTestInstallation();

  try {
    const manifestPath = getManifestPath(root, "claude");

    const firstManifest = createManifest("claude", "0.1.0", installation, [
      "SKILL.md",
    ]);

    writeManifest(manifestPath, firstManifest);

    const secondManifest = {
      ...firstManifest,
      packageVersion: "0.2.0",
    };

    assert.doesNotThrow(() => {
      writeManifest(manifestPath, secondManifest);
    });

    const loaded = readManifest(manifestPath);

    assert.equal(loaded.packageVersion, "0.2.0");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
