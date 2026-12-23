import fs from "node:fs";
import path from "node:path";

/**
 * Return filesystem information without following symbolic links.
 *
 * Returns null only when the path does not exist.
 *
 * @param {string} targetPath
 * @returns {import("node:fs").Stats|null}
 */
export function getPathStats(targetPath) {
  try {
    return fs.lstatSync(targetPath);
  } catch (error) {
    if (error.code === "ENOENT") {
      return null;
    }

    throw error;
  }
}

/**
 * Get all regular files inside a directory recursively.
 * Symbolic links and unsupported filesystem entries are rejected.
 *
 * @param {string} directory
 * @returns {string[]}
 */
export function getFilesRecursively(directory) {
  const root = path.resolve(directory);
  const rootStats = getPathStats(root);

  if (!rootStats || !rootStats.isDirectory() || rootStats.isSymbolicLink()) {
    throw new Error(`Invalid source directory: ${root}`);
  }

  const files = [];

  function walk(currentDirectory) {
    const entries = fs.readdirSync(currentDirectory, {
      withFileTypes: true,
    });

    for (const entry of entries) {
      const fullPath = path.join(currentDirectory, entry.name);
      const stats = getPathStats(fullPath);

      if (!stats) {
        throw new Error(`Filesystem entry disappeared: ${fullPath}`);
      }

      if (stats.isSymbolicLink()) {
        throw new Error(`Symbolic links are not supported: ${fullPath}`);
      }

      if (stats.isDirectory()) {
        walk(fullPath);
      } else if (stats.isFile()) {
        files.push(path.relative(root, fullPath));
      } else {
        throw new Error(`Unsupported filesystem entry: ${fullPath}`);
      }
    }
  }

  walk(root);

  return files.sort();
}

/**
 * Check whether a path is inside a specified directory.
 *
 * The base directory itself is not considered a child.
 *
 * @param {string} baseDirectory
 * @param {string} targetPath
 * @returns {boolean}
 */
export function isPathInside(baseDirectory, targetPath) {
  const relativePath = path.relative(
    path.resolve(baseDirectory),
    path.resolve(targetPath),
  );

  return (
    relativePath !== "" &&
    relativePath !== ".." &&
    !relativePath.startsWith(`..${path.sep}`) &&
    !path.isAbsolute(relativePath)
  );
}

/**
 * Reject symbolic links in every existing component of a path.
 *
 * Uses lstatSync so dangling symbolic links are also detected.
 *
 * @param {string} targetPath
 */
export function assertNoSymlinks(targetPath) {
  const resolvedPath = path.resolve(targetPath);
  const parsed = path.parse(resolvedPath);

  let currentPath = parsed.root;

  const segments = resolvedPath
    .slice(parsed.root.length)
    .split(path.sep)
    .filter(Boolean);

  for (const segment of segments) {
    currentPath = path.join(currentPath, segment);

    const stats = getPathStats(currentPath);

    if (stats?.isSymbolicLink()) {
      throw new Error(
        `Symbolic links are not supported in installation paths: ${currentPath}`,
      );
    }
  }
}

/**
 * Create a directory tree while rejecting symbolic links
 * and non-directory path components.
 *
 * @param {string} directory
 */
export function ensureDirectorySafe(directory) {
  const resolvedDirectory = path.resolve(directory);
  const parsed = path.parse(resolvedDirectory);

  let currentPath = parsed.root;

  const segments = resolvedDirectory
    .slice(parsed.root.length)
    .split(path.sep)
    .filter(Boolean);

  for (const segment of segments) {
    currentPath = path.join(currentPath, segment);

    const stats = getPathStats(currentPath);

    if (stats) {
      if (stats.isSymbolicLink() || !stats.isDirectory()) {
        throw new Error(`Unsafe directory component: ${currentPath}`);
      }
    } else {
      try {
        fs.mkdirSync(currentPath);
      } catch (error) {
        // Handle a directory created by another process.
        if (error.code !== "EEXIST") {
          throw error;
        }

        const existingStats = getPathStats(currentPath);

        if (
          !existingStats ||
          existingStats.isSymbolicLink() ||
          !existingStats.isDirectory()
        ) {
          throw new Error(`Unsafe directory component: ${currentPath}`);
        }
      }
    }
  }
}

/**
 * Validate a relative file path.
 *
 * @param {string} relativePath
 * @returns {boolean}
 */
function isSafeRelativePath(relativePath) {
  if (
    typeof relativePath !== "string" ||
    relativePath.length === 0 ||
    relativePath.includes("\0") ||
    path.isAbsolute(relativePath)
  ) {
    return false;
  }

  return !relativePath
    .split(/[\\/]/)
    .some((segment) => segment === ".." || segment === "." || segment === "");
}

/**
 * Copy a regular file without overwriting existing files.
 *
 * @param {string} sourceFile
 * @param {string} destinationBase
 * @param {string} relativePath
 * @returns {string}
 */
export function copyFileSafely(sourceFile, destinationBase, relativePath) {
  if (!isSafeRelativePath(relativePath)) {
    throw new Error("Invalid relative file path.");
  }

  const resolvedBase = path.resolve(destinationBase);

  const destinationFile = path.resolve(resolvedBase, relativePath);

  if (!isPathInside(resolvedBase, destinationFile)) {
    throw new Error(
      `Destination path escapes installation directory: ${relativePath}`,
    );
  }

  const baseStats = getPathStats(resolvedBase);

  if (!baseStats || !baseStats.isDirectory() || baseStats.isSymbolicLink()) {
    throw new Error("Destination base must be a regular directory.");
  }

  assertNoSymlinks(resolvedBase);
  assertNoSymlinks(path.dirname(destinationFile));

  const sourceStats = getPathStats(sourceFile);

  if (!sourceStats || !sourceStats.isFile() || sourceStats.isSymbolicLink()) {
    throw new Error(`Invalid source file: ${sourceFile}`);
  }

  ensureDirectorySafe(path.dirname(destinationFile));

  // Recheck the destination immediately before copying.
  assertNoSymlinks(path.dirname(destinationFile));

  fs.copyFileSync(sourceFile, destinationFile, fs.constants.COPYFILE_EXCL);

  return destinationFile;
}
