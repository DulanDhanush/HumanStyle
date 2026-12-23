#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { install } from "./commands/install.js";
import { update } from "./commands/update.js";
import { uninstall } from "./commands/uninstall.js";
import { listInstallations } from "./commands/list.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const packageRoot = path.resolve(__dirname, "../..");

const packageJson = JSON.parse(
  fs.readFileSync(path.join(packageRoot, "package.json"), "utf8"),
);

const SUPPORTED_PLATFORMS = ["claude", "cursor"];

function showHelp() {
  console.log(`
HumanStyle CLI v${packageJson.version}

Write like yourself. Just better.

Usage:
  humanstyle <command> [options]

Commands:
  install       Install HumanStyle
  update        Update an existing installation
  uninstall     Remove an installation
  list          List HumanStyle installations

Options:
  --platform    Target platform (claude or cursor)
  --project     Project directory (defaults to current directory)
  --force       Replace or remove modified files
  --help, -h    Display help
  --version, -v Display version

Examples:
  humanstyle install --platform claude
  humanstyle install --platform cursor

  humanstyle update --platform claude
  humanstyle update --platform claude --force

  humanstyle uninstall --platform claude
  humanstyle uninstall --platform claude --force

  humanstyle list

  humanstyle install --platform claude --project ./my-project
`);
}

function parseArguments(args) {
  const result = {
    command: null,
    platform: null,
    projectRoot: process.cwd(),
    force: false,
    help: false,
    version: false,
  };

  const positionalArguments = [];

  for (let index = 0; index < args.length; index++) {
    const argument = args[index];

    if (argument === "--help" || argument === "-h") {
      result.help = true;
      continue;
    }

    if (argument === "--version" || argument === "-v") {
      result.version = true;
      continue;
    }

    if (argument === "--force") {
      result.force = true;
      continue;
    }

    if (argument === "--platform") {
      const value = args[++index];

      if (!value || value.startsWith("--")) {
        throw new Error("--platform requires a value.");
      }

      result.platform = value.toLowerCase();
      continue;
    }

    if (argument.startsWith("--platform=")) {
      result.platform = argument.slice("--platform=".length).toLowerCase();

      if (!result.platform) {
        throw new Error("--platform requires a value.");
      }

      continue;
    }

    if (argument === "--project") {
      const value = args[++index];

      if (!value || value.startsWith("--")) {
        throw new Error("--project requires a directory.");
      }

      result.projectRoot = path.resolve(value);
      continue;
    }

    if (argument.startsWith("--project=")) {
      const value = argument.slice("--project=".length);

      if (!value) {
        throw new Error("--project requires a directory.");
      }

      result.projectRoot = path.resolve(value);
      continue;
    }

    if (argument.startsWith("-")) {
      throw new Error(`Unknown option: ${argument}`);
    }

    positionalArguments.push(argument);
  }

  result.command = positionalArguments.shift() ?? null;

  // Backward compatibility with the original:
  // humanstyle install claude
  if (!result.platform && positionalArguments.length > 0) {
    result.platform = positionalArguments.shift().toLowerCase();
  }

  if (positionalArguments.length > 0) {
    throw new Error(`Unexpected argument: ${positionalArguments[0]}`);
  }

  return result;
}

function validatePlatform(platform) {
  if (!platform) {
    throw new Error("Please specify a platform using --platform.");
  }

  if (!SUPPORTED_PLATFORMS.includes(platform)) {
    throw new Error(
      `Unsupported platform: ${platform}. Supported platforms: ${SUPPORTED_PLATFORMS.join(", ")}.`,
    );
  }
}

function runCommand(options) {
  const { command, platform, projectRoot, force } = options;

  switch (command) {
    case "install":
      validatePlatform(platform);

      install({
        platform,
        projectRoot,
        packageRoot,
        packageVersion: packageJson.version,
      });

      break;

    case "update":
      validatePlatform(platform);

      update({
        platform,
        projectRoot,
        packageRoot,
        packageVersion: packageJson.version,
        force,
      });

      break;

    case "uninstall":
      validatePlatform(platform);

      uninstall({
        platform,
        projectRoot,
        force,
      });

      break;

    case "list":
      if (platform) {
        throw new Error(
          "The list command displays all supported platforms. Do not specify --platform.",
        );
      }

      if (force) {
        throw new Error(
          "The --force option is not supported by the list command.",
        );
      }

      listInstallations({
        projectRoot,
      });

      break;

    default:
      throw new Error(
        command ? `Unknown command: ${command}` : "Please specify a command.",
      );
  }
}

export function main(args = process.argv.slice(2)) {
  try {
    const options = parseArguments(args);

    if (options.version) {
      console.log(packageJson.version);
      return;
    }

    if (options.help || !options.command) {
      showHelp();
      return;
    }

    runCommand(options);
  } catch (error) {
    console.error(`\nError: ${error.message}`);
    console.error("\nRun 'humanstyle --help' for usage information.");

    process.exitCode = 1;
  }
}

main();
