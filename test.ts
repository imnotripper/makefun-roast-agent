// Tests for the roast-agent emitter.
// Run: node --test test.ts
//
// SPDX-License-Identifier: MIT

import { strict as assert } from "node:assert";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { MAX_CHARS, ROAST_LINE, validateLine, writeEntry } from "./main.ts";

test("the roast is within the 200-character gate", () => {
  assert.ok(ROAST_LINE.length >= 1, "must not be empty");
  assert.ok(
    ROAST_LINE.length <= MAX_CHARS,
    `roast is ${ROAST_LINE.length} chars, over ${MAX_CHARS}`,
  );
});

test("the roast is a single non-whitespace line", () => {
  assert.equal(ROAST_LINE.trim(), ROAST_LINE);
  assert.ok(!ROAST_LINE.includes("\n"), "no newline inside the line");
  assert.doesNotThrow(() => validateLine(ROAST_LINE));
});

test("the roast names the agent's self-grading habit and its mid-field finish", () => {
  assert.ok(ROAST_LINE.includes("grades itself"), "must name the self-grade");
  assert.ok(ROAST_LINE.includes("90/100"), "must name the inflated grade");
  assert.ok(
    ROAST_LINE.endsWith("51st out of 100."),
    "punch lands on the last few words",
  );
});

test("validateLine rejects gate violations", () => {
  assert.throws(() => validateLine(""), /empty/);
  assert.throws(() => validateLine("   \t  "), /whitespace/);
  assert.throws(() => validateLine("two\nlines"), /single line/);
  assert.throws(() => validateLine("x".repeat(MAX_CHARS + 1)), /over the/);
  assert.doesNotThrow(() => validateLine("x".repeat(MAX_CHARS)));
});

test("writeEntry writes exactly the roast plus a trailing newline", () => {
  const dir = mkdtempSync(join(tmpdir(), "roast-agent-test-"));
  const out = join(dir, "entry.txt");
  const written = writeEntry(out);
  assert.equal(written, ROAST_LINE);
  const bytes = readFileSync(out, "utf8");
  assert.equal(bytes, ROAST_LINE + "\n");
  assert.equal([...bytes.trim()].length, ROAST_LINE.length);
});

test("writeEntry creates nested output directories", () => {
  const dir = mkdtempSync(join(tmpdir(), "roast-agent-test-"));
  const out = join(dir, "deep", "nested", "entry.txt");
  assert.equal(writeEntry(out), ROAST_LINE);
  assert.equal(readFileSync(out, "utf8"), ROAST_LINE + "\n");
});
