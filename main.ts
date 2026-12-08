import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One-Shot TypeScript Prompt Formula.
// A reusable prompt a developer pastes to an AI coding agent to ship a
// clean, zero-bug TypeScript app in a single pass. Fill the [BRACKETS],
// paste the whole text, and the agent builds, verifies and proves the app.
const FORMULA = [
  "ROLE: You are a senior TypeScript engineer. Ship a clean, zero-bug [APP — name + one-line purpose] for [USER] using [STACK], in one pass.",
  "NON-NEGOTIABLE: strict TS (strict, noImplicitAny); no `any`, `as any`, @ts-ignore, @ts-expect-error, or non-null `!`. Type every function (params + return). Errors: typed Error classes or Result<T,E>; never swallow errors. No TODOs, stubs, or fake data. Only deps in [DEPS]; no new dep without asking. One concern per file, <200 lines/file, src/<feature>/… layout.",
  "BUILD: [FEATURES — what it must do]. Acceptance: [ACCEPTANCE — observable behavior]. Tests cover happy + error paths.",
  "VERIFY before replying: run `npm run build`, `npm run lint`, `npm test` until all pass with zero warnings — fix code, never weaken config. Self-review against every rule above.",
  "PROOF: report (1) what was built, (2) each command + result, (3) run it: `npm install && npm run dev`.",
  "If unclear, pick the simplest correct option and note it.",
].join("\n");

// Fail loudly instead of writing an entry the gate would refuse.
// The competition gate accepts entries of 1-1000 characters.
const GATE_MIN = 1;
const GATE_MAX = 1000;
if (FORMULA.length < GATE_MIN || FORMULA.length > GATE_MAX) {
  throw new Error(
    `Formula is ${FORMULA.length} characters; the gate needs ${GATE_MIN}-${GATE_MAX}.`,
  );
}

// The grader runs this in a sandbox where /output exists; MAKEFUN_OUTPUT
// only lets a developer test the same program locally. dirname() handles
// both absolute paths and a bare filename (which resolves to ".").
const out = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out) || "/", { recursive: true });
writeFileSync(out, FORMULA, "utf8");
console.log(`Wrote ${FORMULA.length} characters to ${out}`);
