import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import {
  getFilesRecursively,
  isPathInside,
  copyFileSafely,
} from "../../src/cli/utils/files.js";

/**
 * Create a symbolic link.
 *
 * Uses junctions for directory links on Windows.
 */
function createSymbolicLink(target, linkPath, type = "file") {
  const linkType =
    process.platform === "win32" && type === "dir" ? "junction" : type;

  fs.symlinkSync(target, linkPath, linkType);
}

test("lists files recursively", () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "humanstyle-files-"));

  try {
    fs.mkdirSync(path.join(directory, "references"));

    fs.writeFileSync(path.join(directory, "SKILL.md"), "Skill");

    fs.writeFileSync(path.join(directory, "references", "guide.md"), "Guide");

    assert.deepEqual(getFilesRecursively(directory), [
      "SKILL.md",
      path.join("references", "guide.md"),
    ]);
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
});

test("recognises paths inside a directory", () => {
  const directory = path.resolve("test-directory");

  assert.equal(isPathInside(directory, path.join(directory, "file.txt")), true);
});

test("rejects paths outside a directory", () => {
  const directory = path.resolve("test-directory");

  assert.equal(isPathInside(directory, path.resolve("outside.txt")), false);
});

test("does not consider the directory itself a child path", () => {
  const directory = path.resolve("test-directory");

  assert.equal(isPathInside(directory, directory), false);
});

test("copies a file without overwriting existing files", () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "humanstyle-files-"));

  try {
    const source = path.join(directory, "source.txt");
    const destination = path.join(directory, "installation");

    fs.mkdirSync(destination);
    fs.writeFileSync(source, "Original content");

    const copied = copyFileSafely(source, destination, "references/guide.txt");

    assert.equal(fs.readFileSync(copied, "utf8"), "Original content");

    fs.writeFileSync(copied, "User content");

    assert.throws(
      () => copyFileSafely(source, destination, "references/guide.txt"),
      /already exists|exist/i,
    );

    assert.equal(fs.readFileSync(copied, "utf8"), "User content");
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
});

test("rejects path traversal attempts", () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "humanstyle-files-"));

  try {
    const source = path.join(directory, "source.txt");

    fs.writeFileSync(source, "Test");

    assert.throws(
      () =>
        copyFileSafely(
          source,
          path.join(directory, "installation"),
          "../outside.txt",
        ),
      /Invalid relative file path/,
    );
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
});

// Security regression tests

test("rejects dangling symbolic links during recursive file scanning", () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "humanstyle-files-"));

  try {
    const danglingLink = path.join(directory, "missing.txt");

    createSymbolicLink(
      path.join(directory, "nonexistent-target.txt"),
      danglingLink,
    );

    assert.throws(
      () => getFilesRecursively(directory),
      /Symbolic links are not supported/,
    );
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
});

test("rejects symbolic links pointing outside the source directory", () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "humanstyle-files-"));

  try {
    const sourceDirectory = path.join(directory, "source");
    const externalFile = path.join(directory, "external.txt");

    fs.mkdirSync(sourceDirectory);

    fs.writeFileSync(externalFile, "External content");

    createSymbolicLink(
      externalFile,
      path.join(sourceDirectory, "external-link.txt"),
    );

    assert.throws(
      () => getFilesRecursively(sourceDirectory),
      /Symbolic links are not supported/,
    );
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
});

test("rejects symbolic links in destination parent directories", () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "humanstyle-files-"));

  try {
    const source = path.join(directory, "source.txt");
    const installation = path.join(directory, "installation");
    const externalDirectory = path.join(directory, "external");

    fs.writeFileSync(source, "Test content");

    fs.mkdirSync(installation);
    fs.mkdirSync(externalDirectory);

    createSymbolicLink(
      externalDirectory,
      path.join(installation, "references"),
      "dir",
    );

    assert.throws(
      () => copyFileSafely(source, installation, "references/guide.txt"),
      /Symbolic links are not supported/,
    );

    assert.equal(
      fs.existsSync(path.join(externalDirectory, "guide.txt")),
      false,
    );
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
});
