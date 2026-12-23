import fs from "node:fs";
import path from "node:path";

import { getManifestPath, readManifest } from "../utils/manifest.js";

import { getFileHash } from "../utils/hash.js";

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

function inspectInstallation(platform, projectRoot) {
  const installationDirectory = path.resolve(projectRoot, PLATFORMS[platform]);

  const manifestPath = getManifestPath(projectRoot, platform);

  const installationStats = getFileStatus(installationDirectory);
  const manifestStats = getFileStatus(manifestPath);

  // Neither the installation nor its manifest exists.
  if (!installationStats && !manifestStats) {
    return null;
  }

  // An installation exists without a manifest.
  if (!manifestStats) {
    return {
      platform,
      version: null,
      status: "untracked",
      installedFiles: [],
      modifiedFiles: [],
      missingFiles: [],
      unsafeFiles: [],
    };
  }

  // A manifest exists but is not a regular file.
  if (!manifestStats.isFile() || manifestStats.isSymbolicLink()) {
    return {
      platform,
      version: null,
      status: "invalid",
      installedFiles: [],
      modifiedFiles: [],
      missingFiles: [],
      unsafeFiles: [],
    };
  }

  let manifest;

  try {
    manifest = readManifest(manifestPath);
  } catch {
    return {
      platform,
      version: null,
      status: "invalid",
      installedFiles: [],
      modifiedFiles: [],
      missingFiles: [],
      unsafeFiles: [],
    };
  }

  if (!manifest) {
    return null;
  }

  if (manifest.platform !== platform) {
    return {
      platform,
      version: manifest.packageVersion,
      status: "invalid",
      installedFiles: [],
      modifiedFiles: [],
      missingFiles: [],
      unsafeFiles: [],
    };
  }

  const installedFiles = [];
  const modifiedFiles = [];
  const missingFiles = [];
  const unsafeFiles = [];

  for (const [relativePath, metadata] of Object.entries(manifest.files)) {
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
      unsafeFiles.push(relativePath);
      continue;
    }

    const stats = getFileStatus(filePath);

    if (!stats) {
      missingFiles.push(relativePath);
      continue;
    }

    if (!stats.isFile() || stats.isSymbolicLink()) {
      unsafeFiles.push(relativePath);
      continue;
    }

    const currentHash = getFileHash(filePath);

    if (currentHash !== metadata.sha256) {
      modifiedFiles.push(relativePath);
    } else {
      installedFiles.push(relativePath);
    }
  }

  let status = "installed";

  if (unsafeFiles.length > 0) {
    status = "unsafe";
  } else if (modifiedFiles.length > 0 || missingFiles.length > 0) {
    status = "attention";
  }

  return {
    platform,
    version: manifest.packageVersion,
    status,
    installedFiles,
    modifiedFiles,
    missingFiles,
    unsafeFiles,
  };
}

export function listInstallations({ projectRoot = process.cwd() } = {}) {
  const root = path.resolve(projectRoot);

  const rootStats = getFileStatus(root);

  if (!rootStats || !rootStats.isDirectory() || rootStats.isSymbolicLink()) {
    throw new Error(`Invalid project directory: ${root}`);
  }

  const installations = [];

  for (const platform of Object.keys(PLATFORMS)) {
    const installation = inspectInstallation(platform, root);

    if (installation) {
      installations.push(installation);
    }
  }

  console.log("\nHumanStyle Installations\n");

  if (installations.length === 0) {
    console.log("No HumanStyle installations found.");

    return {
      installations,
      total: 0,
    };
  }

  console.log("Platform".padEnd(14) + "Version".padEnd(12) + "Status");

  console.log("-".repeat(48));

  for (const installation of installations) {
    console.log(
      installation.platform.padEnd(14) +
        String(installation.version ?? "Unknown").padEnd(12) +
        installation.status,
    );

    if (installation.modifiedFiles.length > 0) {
      console.log(`  Modified files: ${installation.modifiedFiles.join(", ")}`);
    }

    if (installation.missingFiles.length > 0) {
      console.log(`  Missing files: ${installation.missingFiles.join(", ")}`);
    }

    if (installation.unsafeFiles.length > 0) {
      console.log(`  Unsafe files: ${installation.unsafeFiles.join(", ")}`);
    }
  }

  console.log(`\n${installations.length} installation(s) found.`);

  return {
    installations,
    total: installations.length,
  };
}
