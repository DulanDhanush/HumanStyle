import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { randomUUID } from "node:crypto";

import {
  getFilesRecursively,
  copyFileSafely,
  assertNoSymlinks,
  getPathStats,
} from "../utils/files.js";

import { getFileHash } from "../utils/hash.js";

import {
  createManifest,
  getManifestPath,
  readManifest,
  writeManifest,
} from "../utils/manifest.js";

import { success, warning, section, label } from "../ui/messages.js";

const PLATFORMS = {
  claude: ".claude/skills/humanstyle",
  cursor: ".cursor/skills/humanstyle",
};

function getInstallationDirectory(projectRoot, platform) {
  return path.resolve(projectRoot, PLATFORMS[platform]);
}

function getManagedFilePath(installationDirectory, relativePath) {
  const filePath = path.resolve(
    installationDirectory,
    ...relativePath.split("/"),
  );

  const relative = path.relative(installationDirectory, filePath);

  if (
    relative === ".." ||
    relative.startsWith(`..${path.sep}`) ||
    path.isAbsolute(relative)
  ) {
    throw new Error(`Invalid managed file path: ${relativePath}`);
  }

  return filePath;
}

export function update({
  platform,
  projectRoot = process.cwd(),
  packageRoot,
  packageVersion,
  force = false,
}) {
  if (!Object.hasOwn(PLATFORMS, platform)) {
    throw new Error(`Unsupported platform: ${platform}`);
  }

  if (!packageRoot) {
    throw new Error("Package root is required.");
  }

  if (!packageVersion) {
    throw new Error("Package version is required.");
  }

  if (typeof force !== "boolean") {
    throw new Error("Force must be a boolean.");
  }

  const root = path.resolve(projectRoot);
  const source = path.resolve(packageRoot, "skill", "humanstyle");
  const destination = getInstallationDirectory(root, platform);
  const manifestPath = getManifestPath(root, platform);

  assertNoSymlinks(root);
  assertNoSymlinks(destination);
  assertNoSymlinks(path.dirname(manifestPath));

  if (!fs.existsSync(source)) {
    throw new Error(`HumanStyle skill source not found: ${source}`);
  }

  const destinationStats = getPathStats(destination);

  if (!destinationStats) {
    throw new Error("HumanStyle is not installed. Use install instead.");
  }

  if (!destinationStats.isDirectory() || destinationStats.isSymbolicLink()) {
    throw new Error("Invalid HumanStyle installation directory.");
  }

  const oldManifest = readManifest(manifestPath);

  if (!oldManifest) {
    throw new Error(
      "Installation manifest not found. Refusing to update an unmanaged installation.",
    );
  }

  if (oldManifest.platform !== platform) {
    throw new Error("Installation manifest platform mismatch.");
  }

  const newFiles = getFilesRecursively(source).map((file) =>
    file.split(path.sep).join("/"),
  );

  if (!newFiles.includes("SKILL.md")) {
    throw new Error("The HumanStyle source does not contain SKILL.md.");
  }

  const oldFiles = Object.keys(oldManifest.files);

  const conflicts = [];
  const updatedFiles = [];
  const addedFiles = [];
  const removedFiles = [];
  const preservedFiles = [];

  const operations = [];

  const trackedFiles = new Set();
  const preservedEntries = {};

  for (const relativePath of newFiles) {
    const sourceFile = getManagedFilePath(source, relativePath);
    const destinationFile = getManagedFilePath(destination, relativePath);

    const oldEntry = oldManifest.files[relativePath];

    const destinationStats = getPathStats(destinationFile);

    // Preserve symbolic links, including dangling symbolic links.
    if (destinationStats?.isSymbolicLink()) {
      conflicts.push(relativePath);
      preservedFiles.push(relativePath);

      if (oldEntry) {
        trackedFiles.add(relativePath);
        preservedEntries[relativePath] = oldEntry;
      }

      continue;
    }

    // This file was not previously managed by HumanStyle.
    if (!oldEntry) {
      if (destinationStats) {
        conflicts.push(relativePath);
        preservedFiles.push(relativePath);
        continue;
      }

      operations.push({
        type: "add",
        relativePath,
        sourceFile,
        destinationFile,
      });

      trackedFiles.add(relativePath);
      continue;
    }

    if (!destinationStats) {
      operations.push({
        type: "add",
        relativePath,
        sourceFile,
        destinationFile,
      });

      trackedFiles.add(relativePath);
      continue;
    }

    if (!destinationStats.isFile()) {
      conflicts.push(relativePath);
      preservedFiles.push(relativePath);

      trackedFiles.add(relativePath);
      preservedEntries[relativePath] = oldEntry;
      continue;
    }

    const currentHash = getFileHash(destinationFile);
    const wasModified = currentHash !== oldEntry.sha256;

    if (wasModified && !force) {
      conflicts.push(relativePath);
      preservedFiles.push(relativePath);

      trackedFiles.add(relativePath);
      preservedEntries[relativePath] = oldEntry;
      continue;
    }

    operations.push({
      type: "update",
      relativePath,
      sourceFile,
      destinationFile,
    });

    trackedFiles.add(relativePath);
  }

  // Process files that existed in the previous installation
  // but are no longer included in the new package.
  for (const relativePath of oldFiles) {
    if (newFiles.includes(relativePath)) {
      continue;
    }

    const destinationFile = getManagedFilePath(destination, relativePath);

    const destinationStats = getPathStats(destinationFile);

    if (!destinationStats) {
      continue;
    }

    // Preserve symbolic links, including dangling symbolic links.
    if (destinationStats.isSymbolicLink()) {
      conflicts.push(relativePath);
      preservedFiles.push(relativePath);

      trackedFiles.add(relativePath);
      preservedEntries[relativePath] = oldManifest.files[relativePath];

      continue;
    }

    if (!destinationStats.isFile()) {
      conflicts.push(relativePath);
      preservedFiles.push(relativePath);

      trackedFiles.add(relativePath);
      preservedEntries[relativePath] = oldManifest.files[relativePath];

      continue;
    }

    const currentHash = getFileHash(destinationFile);

    const wasModified = currentHash !== oldManifest.files[relativePath].sha256;

    if (wasModified && !force) {
      conflicts.push(relativePath);
      preservedFiles.push(relativePath);

      trackedFiles.add(relativePath);
      preservedEntries[relativePath] = oldManifest.files[relativePath];

      continue;
    }

    operations.push({
      type: "remove",
      relativePath,
      destinationFile,
    });
  }

  const backupDirectory = fs.mkdtempSync(
    path.join(os.tmpdir(), "humanstyle-update-"),
  );

  const backups = [];
  const createdFiles = [];
  const temporaryFiles = [];

  const manifestBackup = path.join(backupDirectory, "previous-manifest.json");

  try {
    fs.copyFileSync(manifestPath, manifestBackup, fs.constants.COPYFILE_EXCL);

    for (const operation of operations) {
      const { type, relativePath, destinationFile } = operation;

      if (type === "remove" || type === "update") {
        const backup = path.join(backupDirectory, ...relativePath.split("/"));

        fs.mkdirSync(path.dirname(backup), {
          recursive: true,
        });

        fs.copyFileSync(destinationFile, backup, fs.constants.COPYFILE_EXCL);

        backups.push({
          destinationFile,
          backup,
        });
      }

      if (type === "remove") {
        fs.unlinkSync(destinationFile);
        removedFiles.push(relativePath);
        continue;
      }

      if (type === "update") {
        const replacement = path.join(
          path.dirname(destinationFile),
          `.humanstyle-${randomUUID()}.tmp`,
        );

        temporaryFiles.push(replacement);

        fs.copyFileSync(
          operation.sourceFile,
          replacement,
          fs.constants.COPYFILE_EXCL,
        );

        fs.renameSync(replacement, destinationFile);

        temporaryFiles.pop();

        updatedFiles.push(relativePath);
        continue;
      }

      if (type === "add") {
        const copiedFile = copyFileSafely(
          operation.sourceFile,
          destination,
          relativePath,
        );

        createdFiles.push(copiedFile);
        addedFiles.push(relativePath);
      }
    }

    // Exclude preserved files from manifest generation.
    // Their original manifest entries are restored afterwards.
    const managedFiles = [...trackedFiles]
      .filter((relativePath) => !Object.hasOwn(preservedEntries, relativePath))
      .sort();

    const newManifest = createManifest(
      platform,
      packageVersion,
      destination,
      managedFiles,
    );

    // Restore original hashes for preserved files.
    for (const [relativePath, entry] of Object.entries(preservedEntries)) {
      newManifest.files[relativePath] = entry;
    }

    writeManifest(manifestPath, newManifest);

    // Branded update summary
    console.log("");

    success("HumanStyle updated successfully.");

    section("Update details");

    label("Platform", platform === "claude" ? "Claude" : "Cursor");
    label("Version", packageVersion);

    console.log("");

    label("Updated", `${updatedFiles.length} files`);
    label("Added", `${addedFiles.length} files`);
    label("Removed", `${removedFiles.length} files`);
    label("Preserved", `${preservedFiles.length} files`);

    if (conflicts.length > 0) {
      console.log("");

      warning(`${conflicts.length} file(s) require attention.`);

      section("Files requiring attention");

      for (const file of conflicts) {
        console.log(`  ${file}`);
      }

      console.log("");
      warning(
        "Use --force only if you intentionally want to replace modified files.",
      );
    }

    console.log("");

    return {
      updatedFiles,
      addedFiles,
      removedFiles,
      preservedFiles,
      conflicts,
    };
  } catch (error) {
    const rollbackErrors = [];

    // Restore the previous manifest.
    try {
      if (getPathStats(manifestBackup)) {
        fs.copyFileSync(manifestBackup, manifestPath);
      }
    } catch (rollbackError) {
      rollbackErrors.push(rollbackError.message);
    }

    // Remove temporary replacement files.
    for (const file of temporaryFiles) {
      try {
        if (getPathStats(file)) {
          fs.unlinkSync(file);
        }
      } catch (rollbackError) {
        rollbackErrors.push(rollbackError.message);
      }
    }

    // Remove newly installed files.
    for (const file of createdFiles.reverse()) {
      try {
        if (getPathStats(file)) {
          fs.unlinkSync(file);
        }
      } catch (rollbackError) {
        rollbackErrors.push(rollbackError.message);
      }
    }

    // Restore files that were updated or removed.
    for (const backup of backups.reverse()) {
      try {
        fs.copyFileSync(backup.backup, backup.destinationFile);
      } catch (rollbackError) {
        rollbackErrors.push(rollbackError.message);
      }
    }

    const rollbackMessage = rollbackErrors.length
      ? ` Rollback encountered errors: ${rollbackErrors.join("; ")}`
      : " Rollback completed.";

    throw new Error(`Update failed: ${error.message}${rollbackMessage}`, {
      cause: error,
    });
  } finally {
    fs.rmSync(backupDirectory, {
      recursive: true,
      force: true,
    });
  }
}
