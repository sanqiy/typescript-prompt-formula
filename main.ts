// One-Shot TypeScript Prompt Formula
// A tiny program that prints a reusable prompt formula: the exact text a
// developer pastes to an AI coding agent to ship a clean, zero-bug
// TypeScript app in a single pass. Pure Node, no dependencies.

const fs = require("node:fs");
const path = require("node:path");

// --- The formula, built from named sections so each part stays editable. ---

const ROLE =
  "You are a senior TypeScript engineer. Build [APP] in one pass: [FEATURES]. Stack: [STACK].";

const CONSTRAINTS =
  "Rules (non-negotiable): strict mode on; no any, no type casts, no @ts-ignore or @ts-expect-error, no unused code; every function fully typed; every error handled explicitly — no silent catches, no TODOs, no stubs. One module per concern in src/, pure functions, no globals, no new dependencies without asking.";

const VERIFY =
  "Before you call it shipped, prove it: 1) npm run build passes with zero errors, 2) npm run lint passes, 3) npm test passes with a test for every new branch, 4) run the app end to end and paste the output. If any step fails, fix it and re-run all four — never ship a failing build.";

const DELIVER =
  "Deliverable: working code, the full test log, and one line saying what changed and how it was verified.";

const VARIANTS =
  "Variants: for a bugfix, set [FEATURES] to the failing case plus the expected behaviour; for a tiny script, keep steps 1, 2 and 4 and skip step 3.";

const FORMULA = [ROLE, CONSTRAINTS, VERIFY, DELIVER, VARIANTS].join(" ");

// --- Output: print to stdout and write the entry file. ---

const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, FORMULA + "\n", "utf8");
process.stdout.write(FORMULA + "\n");
