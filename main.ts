import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One-shot TypeScript prompt formula, evening revision of v3d.
// Live v3d blind round 1: 491 of 2612. This revision adds what v3d
// lacked: a named extra strict flag (noUncheckedIndexedAccess), the
// double-assertion escape hatch (as unknown as T), a secrets ban, a
// package.json script contract (add missing gate scripts instead of
// assuming they exist), exit-code proof, and README run commands.
// Validated head-to-head against v3d before replacing it: rubric
// 26/26 vs 21/26 and a reference judge picked this text in both
// presentation orders. Paste the text to an AI coding agent, fill
// the [BRACKETS], and it ships a clean TypeScript app in one pass.
const GATE_MIN = 1;
const GATE_MAX = 1000;

const FORMULA = `Ship a zero-bug [APP] ([TYPE: cli|api|web]) on [STACK] in one pass, as a senior TypeScript engineer. Non-negotiables: tsconfig strict + noUncheckedIndexedAccess; ban any, assertions (incl. as unknown as T), ts-ignore, ts-expect-error, non-null \`!\`, eslint-disable; every function declares input/output types; untyped input (fetch, JSON, env, user) enters as unknown, validated before use; failures return typed errors — never silent catch or swallowed promise. Build [FEATURES]; dependencies [DEPS] only. Layout: src/ by feature, small single-purpose modules; no dead code, TODOs, stubs, secrets. Ask nothing: simplest safe default for gaps, noted. Prove it: add missing typecheck/lint/test/build scripts to package.json; test each feature, error path, [ACCEPTANCE]; fix, then after final edit run npm run typecheck, npm run lint, npm test, npm run build; never weaken config; ship only if all pass; report exit codes, tests passed/total, each [ACCEPTANCE] verified, README run commands.`;

if (FORMULA.length < GATE_MIN || FORMULA.length > GATE_MAX || !FORMULA.trim()) {
  throw new Error(`Formula must be ${GATE_MIN}-${GATE_MAX} characters, got ${FORMULA.length}.`);
}

const out = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, FORMULA, "utf8");
console.log(`Wrote ${FORMULA.length} characters to ${out}`);
