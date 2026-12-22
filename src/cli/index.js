#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const packageRoot = path.resolve(__dirname, "../..");
const skillSource = path.join(packageRoot, "skill", "humanstyle");

const packageJson = JSON.parse(
  fs.readFileSync(path.join(packageRoot, "package.json"), "utf8"),
);

const platforms = {
  claude: ".claude/skills/humanstyle",
  cursor: ".cursor/skills/humanstyle",
};

function showHelp() {
  console.log(`
HumanStyle CLI v${packageJson.version}

A portable AI writing skill.

Usage:
  humanstyle <command> [platform]

Commands:
  install <platform>   Install HumanStyle
  update <platform>    Update an existing installation
  list                 Check platform installations
  --version            Display version
  --help               Display help

Supported platforms:
  claude
  cursor

Examples:
  humanstyle install claude
  humanstyle install cursor
  humanstyle update claude
  humanstyle list
`);
}

function getSkillFiles(directory, base = directory) {
  const entries = fs.readdirSync(directory, {
    withFileTypes: true,
  });

  let files = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      files = files.concat(getSkillFiles(fullPath, base));
    } else {
      files.push(path.relative(base, fullPath));
    }
  }

  return files;
}

function installPlatform(platform, update = false) {
  const relativeDestination = platforms[platform];

  if (!relativeDestination) {
    console.error(`Unsupported platform: ${platform}`);
    console.log("Supported platforms: claude, cursor");
    process.exitCode = 1;
    return;
  }

  const destination = path.resolve(process.cwd(), relativeDestination);

  const existing = fs.existsSync(destination);

  if (existing && !update) {
    console.error(`HumanStyle already exists at ${relativeDestination}`);

    console.log("Use the update command to update the installation.");

    process.exitCode = 1;
    return;
  }

  if (!existing && update) {
    console.error(`No HumanStyle installation found at ${relativeDestination}`);

    console.log("Use the install command first.");

    process.exitCode = 1;
    return;
  }

  const files = getSkillFiles(skillSource);

  for (const file of files) {
    const sourceFile = path.join(skillSource, file);
    const destinationFile = path.join(destination, file);

    fs.mkdirSync(path.dirname(destinationFile), { recursive: true });

    fs.copyFileSync(sourceFile, destinationFile);
  }

  console.log(`\nHumanStyle ${update ? "updated" : "installed"} successfully.`);

  console.log(`Platform: ${platform}`);
  console.log(`Location: ${destination}`);
  console.log(`Files: ${files.length}`);
}

function listInstallations() {
  console.log("\nHumanStyle installations\n");

  for (const [platform, directory] of Object.entries(platforms)) {
    const destination = path.resolve(process.cwd(), directory);

    const installed = fs.existsSync(path.join(destination, "SKILL.md"));

    console.log(`${platform}: ${installed ? "Installed" : "Not installed"}`);
  }

  console.log("");
}

function main() {
  const [, , command, platform] = process.argv;

  if (command === "--version" || command === "-v") {
    console.log(packageJson.version);
    return;
  }

  if (command === "--help" || command === "-h" || !command) {
    showHelp();
    return;
  }

  switch (command) {
    case "install":
      installPlatform(platform);
      break;

    case "update":
      installPlatform(platform, true);
      break;

    case "list":
      listInstallations();
      break;

    default:
      console.error(`Unknown command: ${command}`);
      showHelp();
      process.exitCode = 1;
  }
}

main();
