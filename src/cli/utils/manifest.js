import fs from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";

import { getFileHash } from "./hash.js";

import {
  assertNoSymlinks,
  ensureDirectorySafe,
  getPathStats,
} from "./files.js";

const SUPPORTED_PLATFORMS = ["claude", "cursor"];
const HASH_PATTERN = /^[a-f0-9]{64}$/;

/**
 * Get the location of a platform's installation manifest.
 *
 * @param {string} projectRoot
 * @param {string} platform
 * @returns {string}
 */
export function getManifestPath(projectRoot, platform) {
  if (!SUPPORTED_PLATFORMS.includes(platform)) {
    throw new Error(`Unsupported platform: ${platform}`);
  }

  return path.join(
    path.resolve(projectRoot),
    ".humanstyle",
    `${platform}.json`,
  );
}

/**
 * Validate a relative file path stored in the manifest.
 *
 * Manifest paths always use forward slashes.
 *
 * @param {string} filePath
 * @returns {boolean}
 */
function isValidManifestFilePath(filePath) {
  if (
    typeof filePath !== "string" ||
    filePath.length === 0 ||
    filePath.includes("\\") ||
    filePath.includes("\0") ||
    path.posix.isAbsolute(filePath)
  ) {
    return false;
  }

  const segments = filePath.split("/");

  return segments.every(
    (segment) => segment.length > 0 && segment !== "." && segment !== "..",
  );
}

/**
 * Create an installation manifest from installed files.
 *
 * @param {string} platform
 * @param {string} packageVersion
 * @param {string} installationDirectory
 * @param {string[]} files
 * @returns {object}
 */
export function createManifest(
  platform,
  packageVersion,
  installationDirectory,
  files,
) {
  if (!SUPPORTED_PLATFORMS.includes(platform)) {
    throw new Error(`Unsupported platform: ${platform}`);
  }

  if (
    typeof packageVersion !== "string" ||
    packageVersion.trim().length === 0
  ) {
    throw new Error("A valid package version is required.");
  }

  if (!Array.isArray(files) || files.length === 0) {
    throw new Error("The manifest must contain at least one file.");
  }

  const resolvedInstallationDirectory = path.resolve(installationDirectory);

  assertNoSymlinks(resolvedInstallationDirectory);

  const fileEntries = {};

  for (const file of files) {
    if (!isValidManifestFilePath(file)) {
      throw new Error(`Invalid manifest file path: ${file}`);
    }

    if (Object.hasOwn(fileEntries, file)) {
      throw new Error(`Duplicate manifest file: ${file}`);
    }

    const absolutePath = path.resolve(
      resolvedInstallationDirectory,
      ...file.split("/"),
    );

    const relativePath = path.relative(
      resolvedInstallationDirectory,
      absolutePath,
    );

    if (
      relativePath === "" ||
      relativePath === ".." ||
      relativePath.startsWith(`..${path.sep}`) ||
      path.isAbsolute(relativePath)
    ) {
      throw new Error(`File escapes installation directory: ${file}`);
    }

    assertNoSymlinks(path.dirname(absolutePath));

    const stats = getPathStats(absolutePath);

    if (!stats || !stats.isFile() || stats.isSymbolicLink()) {
      throw new Error(`Invalid installed file: ${file}`);
    }

    fileEntries[file] = {
      sha256: getFileHash(absolutePath),
    };
  }

  return {
    schemaVersion: 1,
    platform,
    packageVersion,
    installedAt: new Date().toISOString(),
    files: fileEntries,
  };
}

/**
 * Validate a manifest's structure and values.
 *
 * @param {object} manifest
 * @returns {boolean}
 */
export function validateManifest(manifest) {
  if (!manifest || typeof manifest !== "object" || Array.isArray(manifest)) {
    return false;
  }

  if (manifest.schemaVersion !== 1) {
    return false;
  }

  if (!SUPPORTED_PLATFORMS.includes(manifest.platform)) {
    return false;
  }

  if (
    typeof manifest.packageVersion !== "string" ||
    manifest.packageVersion.trim().length === 0
  ) {
    return false;
  }

  if (
    typeof manifest.installedAt !== "string" ||
    !Number.isFinite(Date.parse(manifest.installedAt))
  ) {
    return false;
  }

  if (
    !manifest.files ||
    typeof manifest.files !== "object" ||
    Array.isArray(manifest.files)
  ) {
    return false;
  }

  const entries = Object.entries(manifest.files);

  if (entries.length === 0) {
    return false;
  }

  for (const [filePath, metadata] of entries) {
    if (!isValidManifestFilePath(filePath)) {
      return false;
    }

    if (
      !metadata ||
      typeof metadata !== "object" ||
      Array.isArray(metadata) ||
      !HASH_PATTERN.test(metadata.sha256 ?? "")
    ) {
      return false;
    }
  }

  return true;
}

/**
 * Read and validate an existing manifest.
 *
 * @param {string} manifestPath
 * @returns {object|null}
 */
export function readManifest(manifestPath) {
  const resolvedPath = path.resolve(manifestPath);

  assertNoSymlinks(path.dirname(resolvedPath));

  const stats = getPathStats(resolvedPath);

  if (!stats) {
    return null;
  }

  if (!stats.isFile() || stats.isSymbolicLink()) {
    throw new Error("Manifest path is not a regular file.");
  }

  let manifest;

  try {
    manifest = JSON.parse(fs.readFileSync(resolvedPath, "utf8"));
  } catch {
    throw new Error("The installation manifest contains invalid JSON.");
  }

  if (!validateManifest(manifest)) {
    throw new Error(
      "The installation manifest is invalid or uses an unsupported schema.",
    );
  }

  return manifest;
}

/**
 * Write a manifest using a temporary file and atomic rename.
 *
 * @param {string} manifestPath
 * @param {object} manifest
 */
export function writeManifest(manifestPath, manifest) {
  if (!validateManifest(manifest)) {
    throw new Error("Cannot write an invalid installation manifest.");
  }

  const resolvedPath = path.resolve(manifestPath);
  const directory = path.dirname(resolvedPath);

  // Validate every existing directory component.
  ensureDirectorySafe(directory);

  assertNoSymlinks(directory);

  const existingStats = getPathStats(resolvedPath);

  if (
    existingStats &&
    (!existingStats.isFile() || existingStats.isSymbolicLink())
  ) {
    throw new Error("Existing manifest is not a regular file.");
  }

  const temporaryPath = path.join(directory, `.humanstyle-${randomUUID()}.tmp`);

  try {
    fs.writeFileSync(temporaryPath, JSON.stringify(manifest, null, 2) + "\n", {
      encoding: "utf8",
      flag: "wx",
    });

    assertNoSymlinks(directory);

    const currentStats = getPathStats(resolvedPath);

    if (
      currentStats &&
      (!currentStats.isFile() || currentStats.isSymbolicLink())
    ) {
      throw new Error("Manifest destination changed during writing.");
    }

    fs.renameSync(temporaryPath, resolvedPath);
  } catch (error) {
    const temporaryStats = getPathStats(temporaryPath);

    if (temporaryStats?.isFile()) {
      fs.unlinkSync(temporaryPath);
    }

    throw error;
  }
}
