import fs from "node:fs";
import path from "node:path";

import { getManifestPath, readManifest } from "../utils/manifest.js";

import { getFileHash } from "../utils/hash.js";

import { color } from "../ui/colors.js";

import { section, label, warning, success } from "../ui/messages.js";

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

function getStatusDisplay(status) {
  const statusStyles = {
    installed: ["green", "bold"],
    attention: ["yellow", "bold"],
    unsafe: ["red", "bold"],
    invalid: ["red", "bold"],
    untracked: ["slate"],
  };

  return color(status, ...(statusStyles[status] ?? []));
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

  console.log("");
  console.log(color("HUMANSTYLE INSTALLATIONS", "blue", "bold"));
  console.log(color("─".repeat(48), "slate"));
  console.log("");

  if (installations.length === 0) {
    console.log("No HumanStyle installations found.");

    return {
      installations,
      total: 0,
    };
  }

  console.log(
    color("Platform".padEnd(14), "slate") +
      color("Version".padEnd(12), "slate") +
      color("Status", "slate"),
  );

  console.log(color("─".repeat(48), "slate"));

  for (const installation of installations) {
    console.log(
      color(installation.platform.padEnd(14), "white") +
        color(String(installation.version ?? "Unknown").padEnd(12), "white") +
        getStatusDisplay(installation.status),
    );

    if (installation.modifiedFiles.length > 0) {
      label("Modified", installation.modifiedFiles.join(", "));
    }

    if (installation.missingFiles.length > 0) {
      label("Missing", installation.missingFiles.join(", "));
    }

    if (installation.unsafeFiles.length > 0) {
      label("Unsafe", installation.unsafeFiles.join(", "));
    }
  }

  console.log("");

  section("Summary");

  console.log(`  ${installations.length} installation(s) found.`);

  const attentionCount = installations.filter(
    (installation) => installation.status !== "installed",
  ).length;

  if (attentionCount > 0) {
    warning(`${attentionCount} installation(s) require attention.`);
  } else {
    success("All installations are healthy.");
  }

  console.log("");

  return {
    installations,
    total: installations.length,
  };
}
