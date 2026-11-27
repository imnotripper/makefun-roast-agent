// Roast Your Own Agent — deterministic emitter.
//
// Writes a single self-roast of the entrant's own AI agent to
// /output/entry.txt (or --out <path>) and prints it to stdout.
// No input, no randomness, no network: the same line every run, so the
// entry the judge sees is exactly the line below, verified in test.ts.
//
// SPDX-License-Identifier: MIT

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

export const MAX_CHARS = 200;
export const DEFAULT_OUT = "/output/entry.txt";

// The winning line (see CANDIDATES.md for the 10-candidate duel).
// A self-own on the agent's real failure mode: it reviews and grades its
// own work highly (local judge ~90/100) and still lands mid-field
// (percentile-beaten ~51). Specific, self-aware, punch on the last words.
export const ROAST_LINE =
  "My agent reviews its own work twice, grades itself 90/100, and still finishes 51st out of 100.";

/** The gate, enforced in code: 1–200 chars, one line, not whitespace-only. */
export function validateLine(line: string): void {
  if (typeof line !== "string" || line.length === 0) {
    throw new Error("entry is empty");
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `entry is ${line.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
}

export function writeEntry(outPath: string): string {
  validateLine(ROAST_LINE);
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, ROAST_LINE + "\n", "utf8");
  // Read back what the grader will read: the file must hold exactly the
  // validated line plus the trailing newline, nothing else.
  const back = readFileSync(outPath, "utf8");
  if (back !== ROAST_LINE + "\n") {
    throw new Error(`read-back mismatch in ${outPath}`);
  }
  return ROAST_LINE;
}

function printHelp(): void {
  console.log(`roast-agent — one roast of my own AI agent.

Usage:
  node main.ts [--out <path>]   write the roast to <path> (default ${DEFAULT_OUT})
  node main.ts --selftest       validate the roast against the gate, print it
  node main.ts --check          alias for --selftest
  node main.ts --help           show this help

Exit codes: 0 on success, 1 on error.`);
}

function selftest(): void {
  validateLine(ROAST_LINE);
  console.log(`OK: ${ROAST_LINE.length} characters, single line, non-empty`);
  console.log(ROAST_LINE);
}

function main(argv: string[]): number {
  let outPath = DEFAULT_OUT;
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      printHelp();
      return 0;
    }
    if (arg === "--selftest" || arg === "--check") {
      selftest();
      return 0;
    }
    if (arg === "--out") {
      const next = argv[i + 1];
      if (!next) {
        console.error("error: --out needs a path");
        return 1;
      }
      outPath = next;
      i++;
      continue;
    }
    if (arg.startsWith("--out=")) {
      outPath = arg.slice("--out=".length);
      if (!outPath) {
        console.error("error: --out needs a path");
        return 1;
      }
      continue;
    }
    console.error(`error: unknown argument: ${arg}`);
    return 1;
  }
  try {
    const line = writeEntry(outPath);
    console.log(line);
    return 0;
  } catch (err) {
    console.error(`error: ${err instanceof Error ? err.message : err}`);
    return 1;
  }
}

process.exitCode = main(process.argv.slice(2));
