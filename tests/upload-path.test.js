import test from "node:test";
import assert from "node:assert/strict";
import { isOwnUpload } from "../api/generate-test.js";

const me = "5f0c2a9e-1b7d-4c3a-9e2f-8a6b4d1c7e30";

test("accepts the user's own upload", () => {
    assert.equal(isOwnUpload(`${me}/k3j9x2.pdf`, me), true);
});

test("rejects other users, traversal and odd names", () => {
    const other = "0a1b2c3d-0000-4000-8000-000000000000";
    for (const path of [
        `${other}/k3j9x2.pdf`,
        `${me}/../${other}/k3j9x2.pdf`,
        `${me}/nested/k3j9x2.pdf`,
        `${me}/k3j9x2.exe`,
        `${me}/K3J9X2.pdf`,
        `${me}k3j9x2.pdf`,
        `${me}/${"a".repeat(120)}.pdf`,
        "",
        null,
        42,
    ]) {
        assert.equal(isOwnUpload(path, me), false, String(path));
    }
});
