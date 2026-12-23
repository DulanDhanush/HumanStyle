import fs from "node:fs";
import path from "node:path";

import {
    getFilesRecursively,
    copyFileSafely,
    ensureDirectorySafe,
    assertNoSymlinks
} from "../utils/files.js";

import {
    createManifest,
    getManifestPath,
    writeManifest
} from "../utils/manifest.js";

const PLATFORMS = {
    claude: ".claude/skills/humanstyle",
    cursor: ".cursor/skills/humanstyle"
};

/**
 * Install HumanStyle into a supported platform.
 *
 * @param {object} options
 * @param {string} options.platform
 * @param {string} options.projectRoot
 * @param {string} options.packageRoot
 * @param {string} options.packageVersion
 */
export function install({
    platform,
    projectRoot = process.cwd(),
    packageRoot,
    packageVersion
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

    const root = path.resolve(projectRoot);
    const source = path.resolve(
        packageRoot,
        "skill",
        "humanstyle"
    );

    const destination = path.resolve(
        root,
        PLATFORMS[platform]
    );

    const manifestPath = getManifestPath(root, platform);

    if (!fs.existsSync(source)) {
        throw new Error(`HumanStyle skill source not found: ${source}`);
    }

    assertNoSymlinks(root);
    assertNoSymlinks(destination);
    assertNoSymlinks(path.dirname(manifestPath));

    if (fs.existsSync(destination)) {
        throw new Error(
            `HumanStyle installation already exists: ${destination}. Use update instead.`
        );
    }

    if (fs.existsSync(manifestPath)) {
        throw new Error(
            `An installation manifest already exists: ${manifestPath}. Resolve it before installing.`
        );
    }

    const files = getFilesRecursively(source);

    if (!files.includes("SKILL.md")) {
        throw new Error("The HumanStyle source does not contain SKILL.md.");
    }

    const createdFiles = [];
    let manifestCreated = false;

    try {
        ensureDirectorySafe(destination);

        for (const file of files) {
            const sourceFile = path.join(source, file);

            const copiedFile = copyFileSafely(
                sourceFile,
                destination,
                file
            );

            createdFiles.push(copiedFile);
        }

        const manifest = createManifest(
            platform,
            packageVersion,
            destination,
            files.map(file => file.split(path.sep).join("/"))
        );

        writeManifest(manifestPath, manifest);
        manifestCreated = true;

        console.log("\nHumanStyle installed successfully.");
        console.log(`Platform: ${platform}`);
        console.log(`Version: ${packageVersion}`);
        console.log(`Location: ${destination}`);
        console.log(`Files installed: ${createdFiles.length}`);

        return manifest;

    } catch (error) {
        if (manifestCreated && fs.existsSync(manifestPath)) {
            fs.unlinkSync(manifestPath);
        }

        for (const file of createdFiles.reverse()) {
            if (fs.existsSync(file)) {
                fs.unlinkSync(file);
            }
        }

        if (fs.existsSync(destination)) {
            const remaining = fs.readdirSync(destination);

            if (remaining.length === 0) {
                fs.rmdirSync(destination);
            }
        }

        throw new Error(
            `Installation failed and created files were rolled back: ${error.message}`,
            { cause: error }
        );
    }
}
