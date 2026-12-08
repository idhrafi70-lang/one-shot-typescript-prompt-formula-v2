import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One-shot TypeScript prompt formula, candidate v3d ("Merged champion").
// Merges the Antigravity + Gemini critique of v3b2: compressed ban list
// incl. eslint-disable, [TYPE] variant, full runnable commands, tests
// before the final-edit gate, per-check acceptance proof.
// Paste the text to an AI coding agent, fill the [BRACKETS], and it ships
// a clean TypeScript app in a single pass.
const GATE_MIN = 1;
const GATE_MAX = 1000;

const FORMULA = `You are a senior TypeScript engineer shipping a zero-bug [APP] ([TYPE: cli|api|web]) on [STACK] in one pass. Non-negotiables: strict mode on; ban any, type assertions, ts-ignore, ts-expect-error, non-null \`!\`, eslint-disable; every function declares input and output types; untyped input (fetch, JSON, env, user) enters as unknown, validated before use; every failure returns a typed error — never a silent catch or swallowed promise. Build [FEATURES]. Dependencies allowed: [DEPS] — nothing else. Layout: src/ by feature, one small single-purpose module each; no dead code, TODOs, or stubs. Ask nothing: fill gaps from this brief with the simplest safe default and note them. Prove it: test each feature, error path, and [ACCEPTANCE]; fix failures, then after your final edit run npm run typecheck, npm run lint, npm test and npm run build — never weaken config — and ship only when all pass, then report commands run, tests passed of total, and each [ACCEPTANCE] check verified.`;

if (FORMULA.length < GATE_MIN || FORMULA.length > GATE_MAX) {
  throw new Error(`Formula must be ${GATE_MIN}-${GATE_MAX} characters, got ${FORMULA.length}.`);
}

const out = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, FORMULA, "utf8");
console.log(`Wrote ${FORMULA.length} characters to ${out}`);
