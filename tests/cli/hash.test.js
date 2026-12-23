import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import {
    getFileHash,
    filesAreIdentical
} from "../../src/cli/utils/hash.js";

test("calculates a SHA-256 hash", () => {
    const directory = fs.mkdtempSync(
        path.join(os.tmpdir(), "humanstyle-hash-")
    );

    try {
        const file = path.join(directory, "test.txt");
        fs.writeFileSync(file, "HumanStyle");

        const hash = getFileHash(file);

        assert.match(hash, /^[a-f0-9]{64}$/);
    } finally {
        fs.rmSync(directory, { recursive: true, force: true });
    }
});

test("detects identical files", () => {
    const directory = fs.mkdtempSync(
        path.join(os.tmpdir(), "humanstyle-hash-")
    );

    try {
        const first = path.join(directory, "first.txt");
        const second = path.join(directory, "second.txt");

        fs.writeFileSync(first, "HumanStyle");
        fs.writeFileSync(second, "HumanStyle");

        assert.equal(filesAreIdentical(first, second), true);
    } finally {
        fs.rmSync(directory, { recursive: true, force: true });
    }
});

test("detects different files", () => {
    const directory = fs.mkdtempSync(
        path.join(os.tmpdir(), "humanstyle-hash-")
    );

    try {
        const first = path.join(directory, "first.txt");
        const second = path.join(directory, "second.txt");

        fs.writeFileSync(first, "HumanStyle");
        fs.writeFileSync(second, "Different content");

        assert.equal(filesAreIdentical(first, second), false);
    } finally {
        fs.rmSync(directory, { recursive: true, force: true });
    }
});

test("returns false when a file does not exist", () => {
    assert.equal(
        filesAreIdentical("missing-first.txt", "missing-second.txt"),
        false
    );
});
