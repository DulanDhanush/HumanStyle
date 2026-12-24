import fs from "node:fs";
import path from "node:path";

import { assertNoSymlinks, ensureDirectorySafe } from "../utils/files.js";

import {
  getManifestPath,
  readManifest,
  writeManifest,
} from "../utils/manifest.js";

import { getFileHash } from "../utils/hash.js";

import { success, warning, section, label } from "../ui/messages.js";

const PLATFORMS = {
  claude: ".claude/skills/humanstyle",
  cursor: ".cursor/skills/humanstyle",
};

function getFileStatus(filePath) {
  try {
    return fs.lstatSync(filePath);
  } catch (error) {
    if (error.code === "ENOENT") {
      return null;
    }

    throw error;
  }
}

function removeEmptyDirectories(directory, stopDirectory) {
  const resolvedDirectory = path.resolve(directory);
  const resolvedStopDirectory = path.resolve(stopDirectory);

  if (
    resolvedDirectory !== resolvedStopDirectory &&
    !resolvedDirectory.startsWith(resolvedStopDirectory + path.sep)
  ) {
    return;
  }

  const stats = getFileStatus(resolvedDirectory);

  if (!stats) return;

  if (stats.isSymbolicLink() || !stats.isDirectory()) {
    return;
  }

  for (const entry of fs.readdirSync(resolvedDirectory)) {
    const entryPath = path.join(resolvedDirectory, entry);
    const entryStats = getFileStatus(entryPath);

    if (entryStats?.isDirectory() && !entryStats.isSymbolicLink()) {
      removeEmptyDirectories(entryPath, resolvedStopDirectory);
    }
  }

  if (fs.readdirSync(resolvedDirectory).length === 0) {
    fs.rmdirSync(resolvedDirectory);
  }
}

function getManagedFilePath(installationDirectory, relativePath) {
  const filePath = path.resolve(
    installationDirectory,
    ...relativePath.split("/"),
  );

  const relative = path.relative(path.resolve(installationDirectory), filePath);

  if (
    relative === ".." ||
    relative.startsWith(`..${path.sep}`) ||
    path.isAbsolute(relative)
  ) {
    throw new Error(`Unsafe manifest file path: ${relativePath}`);
  }

  return filePath;
}

export function uninstall({
  platform,
  projectRoot = process.cwd(),
  force = false,
}) {
  if (!Object.hasOwn(PLATFORMS, platform)) {
    throw new Error(`Unsupported platform: ${platform}`);
  }

  if (typeof force !== "boolean") {
    throw new Error("The force option must be a boolean.");
  }

  const root = path.resolve(projectRoot);
  const installationDirectory = path.resolve(root, PLATFORMS[platform]);

  const manifestPath = getManifestPath(root, platform);

  if (!fs.existsSync(root) || !fs.lstatSync(root).isDirectory()) {
    throw new Error(`Invalid project directory: ${root}`);
  }

  assertNoSymlinks(root);
  assertNoSymlinks(path.dirname(manifestPath));

  const manifest = readManifest(manifestPath);

  if (!manifest) {
    throw new Error(
      `No HumanStyle ${platform} installation manifest was found.`,
    );
  }

  if (manifest.platform !== platform) {
    throw new Error("The installation manifest platform does not match.");
  }

  const removedFiles = [];
  const preservedFiles = [];
  const missingFiles = [];
  const filesToRemove = [];
  const remainingEntries = {};

  for (const [relativePath, metadata] of Object.entries(manifest.files)) {
    const filePath = getManagedFilePath(installationDirectory, relativePath);

    assertNoSymlinks(path.dirname(filePath));

    const stats = getFileStatus(filePath);

    if (!stats) {
      missingFiles.push(relativePath);
      continue;
    }

    // Never follow or remove symbolic links or special filesystem entries.
    if (!stats.isFile() || stats.isSymbolicLink()) {
      preservedFiles.push(relativePath);
      remainingEntries[relativePath] = metadata;
      continue;
    }

    const currentHash = getFileHash(filePath);
    const isModified = currentHash !== metadata.sha256;

    if (isModified && !force) {
      preservedFiles.push(relativePath);
      remainingEntries[relativePath] = metadata;
      continue;
    }

    filesToRemove.push({
      relativePath,
      filePath,
      content: fs.readFileSync(filePath),
      mode: stats.mode,
    });
  }

  // Back up file contents before making changes so they can be restored
  // if the uninstall operation fails.
  const removedBackups = [];

  try {
    for (const file of filesToRemove) {
      fs.unlinkSync(file.filePath);
      removedBackups.push(file);
      removedFiles.push(file.relativePath);
    }

    if (Object.keys(remainingEntries).length > 0) {
      const updatedManifest = {
        ...manifest,
        files: remainingEntries,
      };

      writeManifest(manifestPath, updatedManifest);
    } else {
      fs.unlinkSync(manifestPath);
    }
  } catch (error) {
    const rollbackErrors = [];

    for (const file of removedBackups.reverse()) {
      try {
        ensureDirectorySafe(path.dirname(file.filePath));

        fs.writeFileSync(file.filePath, file.content, {
          flag: "wx",
          mode: file.mode,
        });
      } catch (rollbackError) {
        rollbackErrors.push(rollbackError.message);
      }
    }

    if (rollbackErrors.length > 0) {
      throw new Error(
        `Uninstallation failed. Some files could not be restored: ${rollbackErrors.join("; ")}`,
        { cause: error },
      );
    }

    throw new Error(
      `Uninstallation failed. Removed files were restored: ${error.message}`,
      { cause: error },
    );
  }

  // Clean up only empty directories inside the HumanStyle installation.
  removeEmptyDirectories(installationDirectory, installationDirectory);

  // Remove the manifest directory only when it is empty.
  const manifestDirectory = path.dirname(manifestPath);

  if (
    fs.existsSync(manifestDirectory) &&
    !fs.lstatSync(manifestDirectory).isSymbolicLink() &&
    fs.lstatSync(manifestDirectory).isDirectory() &&
    fs.readdirSync(manifestDirectory).length === 0
  ) {
    fs.rmdirSync(manifestDirectory);
  }

  console.log("");
  success("HumanStyle uninstallation completed.");

  section("Uninstallation details");
  label("Platform", platform === "claude" ? "Claude" : "Cursor");
  label("Removed", `${removedFiles.length} files`);
  label("Preserved", `${preservedFiles.length} files`);
  label("Missing", `${missingFiles.length} files`);

  // Retain the original output format for compatibility with existing tests.
  console.log(`Files preserved: ${preservedFiles.length}`);

  if (preservedFiles.length > 0) {
    console.log("");
    warning(
      "Some files were preserved because they were modified or could not be safely removed.",
    );

    section("Preserved files");

    for (const file of preservedFiles) {
      console.log(`  ${file}`);
    }

    console.log("");
    warning(
      "Use --force only if you intentionally want to remove modified files.",
    );
  }

  console.log("");

  return {
    platform,
    removedFiles,
    preservedFiles,
    missingFiles,
    manifestRetained: Object.keys(remainingEntries).length > 0,
  };
}
