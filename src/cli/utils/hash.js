import fs from "node:fs";
import crypto from "node:crypto";

/**
 * Calculate the SHA-256 hash of a file.
 *
 * @param {string} filePath
 * @returns {string}
 */
export function getFileHash(filePath) {
    const fileContent = fs.readFileSync(filePath);

    return crypto
        .createHash("sha256")
        .update(fileContent)
        .digest("hex");
}

/**
 * Check whether two files have identical content.
 *
 * @param {string} firstFile
 * @param {string} secondFile
 * @returns {boolean}
 */
export function filesAreIdentical(firstFile, secondFile) {
    if (!fs.existsSync(firstFile) || !fs.existsSync(secondFile)) {
        return false;
    }

    return getFileHash(firstFile) === getFileHash(secondFile);
}
