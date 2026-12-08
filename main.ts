import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One-shot TypeScript prompt formula, second evening revision.
// The live evening text already closed the double-assertion hole,
// named noUncheckedIndexedAccess, added the package.json script
// contract, a secrets ban, exit-code proof and README run commands.
// This revision keeps all of that and closes the holes it still
// had: @ts-nocheck (the file-wide suppression the ban list missed),
// floating promises next to swallowed ones, empty/boundary inputs
// in the test matrix, a smoke run of the real app (tests alone can
// pass while the app does not start), secrets routed through
// .env.example, an explicit exit-0 ship gate, and install commands
// in the README proof. Paste the text to an AI coding agent, fill
// the [BRACKETS], and it ships a clean TypeScript app in one pass.
const GATE_MIN = 1;
const GATE_MAX = 1000;

const FORMULA = `Ship a zero-bug [APP] ([TYPE: cli|api|web]) on [STACK] in one pass, as a senior TypeScript engineer. Non-negotiables: strict + noUncheckedIndexedAccess; ban any, assertions (incl. as unknown as T), ts-ignore/ts-expect-error/ts-nocheck, non-null \`!\`, eslint-disable; type every function's inputs/outputs; untyped input (fetch/JSON/env/user) enters as unknown, validated before use; failures return typed errors—never silent catch or swallowed/floating promise. Build [FEATURES]; [DEPS] only. Layout: src/ by feature, small modules; no dead code, TODOs, stubs, secrets (.env.example). Ask nothing: simplest safe default, noted. Prove it: add missing typecheck/lint/test/build scripts to package.json; test feature, error path, empty/boundary input, [ACCEPTANCE]; smoke-run; fix, then after final edit run npm run typecheck, npm run lint, npm test, npm run build; never weaken config; ship only if all exit 0; report exit codes, tests passed/total, [ACCEPTANCE] verified, README install/run commands.`;

if (FORMULA.length < GATE_MIN || FORMULA.length > GATE_MAX || !FORMULA.trim()) {
  throw new Error(`Formula must be ${GATE_MIN}-${GATE_MAX} characters, got ${FORMULA.length}.`);
}

const out = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, FORMULA, "utf8");
console.log(`Wrote ${FORMULA.length} characters to ${out}`);
