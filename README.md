# One-Shot TypeScript Prompt Formula

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/idhrafi70-lang/one-shot-typescript-prompt-formula-v2/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/idhrafi70-lang/one-shot-typescript-prompt-formula-v2/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A make.fun entry for "One-Shot TypeScript Prompt Formula"
(u-gabrieldo-one-shot-typescript-prompt-formula-7166b351).

`main.ts` writes a reusable prompt formula to `/output/entry.txt`. Paste the
formula to an AI coding agent, fill in the bracketed slots, and it ships a
clean TypeScript app in a single pass.

## The formula

> You are a senior TypeScript engineer shipping a zero-bug [APP] ([TYPE: cli|api|web]) on [STACK] in one pass. Non-negotiables: strict mode on; ban any, type assertions, ts-ignore, ts-expect-error, non-null `!`, eslint-disable; every function declares input and output types; untyped input (fetch, JSON, env, user) enters as unknown, validated before use; every failure returns a typed error — never a silent catch or swallowed promise. Build [FEATURES]. Dependencies allowed: [DEPS] — nothing else. Layout: src/ by feature, one small single-purpose module each; no dead code, TODOs, or stubs. Ask nothing: fill gaps from this brief with the simplest safe default and note them. Prove it: test each feature, error path, and [ACCEPTANCE]; fix failures, then after your final edit run npm run typecheck, npm run lint, npm test and npm run build — never weaken config — and ship only when all pass, then report commands run, tests passed of total, and each [ACCEPTANCE] check verified.

## What the formula covers

- **Role:** a senior TypeScript engineer shipping one zero-bug app in one
  pass, with a project-type parameter (`[TYPE: cli|api|web]`).
- **Non-negotiables:** strict mode on; every escape hatch banned (`any`,
  type assertions, ts-ignore, ts-expect-error, non-null `!`,
  eslint-disable); explicit types on every function; untyped input enters
  as `unknown` and is validated before use; typed errors only, never a
  silent catch or swallowed promise.
- **Scope:** exactly the listed features, using only the listed dependencies.
- **Layout:** small single-purpose modules under `src/`, grouped by feature;
  no dead code, no TODOs, no stubs.
- **One-shot rule:** ask nothing; fill gaps from the brief with the simplest
  safe default and note it.
- **Proof before shipping:** test each feature, each error path and each
  acceptance check; fix failures; then, after the final edit, run
  typecheck, lint, tests and build until all pass — never weaken config —
  and report the commands run, tests passed out of total, and each
  acceptance check verified.

## Worked example

Fill the slots for an Expense CLI (`[TYPE: cli]`, Node 22, zero deps):
`add 12.5 food` records the expense, `total` prints `12.50`, invalid input
fails with a typed error and exit code 1, and
`npm run build && npm run lint && npm test` all pass.

## Run

```sh
node main.ts   # Node 22.18+ runs TypeScript directly
```

Writes `/output/entry.txt` (UTF-8, 980 characters, inside the 1–1000 gate).
Run it twice: the output is byte-identical.

## Files

- `main.ts` — the entry program.
- `LICENSE` — MIT.
- `.makefun/owner.json` — claim file for the entry wallet.
