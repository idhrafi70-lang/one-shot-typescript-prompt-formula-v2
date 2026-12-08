# One-Shot TypeScript Prompt Formula

[![make.fun](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/idhrafi70-lang/one-shot-typescript-prompt-formula-v2/rank.svg)](https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/idhrafi70-lang/one-shot-typescript-prompt-formula-v2/reward.svg)](https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/)

A reusable prompt formula you paste to an AI coding agent to ship a clean,
zero-bug TypeScript app in **one pass**. Fill the `[BRACKETS]`, paste the
whole text, and the agent builds the app, verifies its own work, and shows
proof before calling it shipped.

`main.ts` writes the formula to `/output/entry.txt` (958 characters, inside
the competition's 1–1000 gate). Run it locally with:

```sh
MAKEFUN_OUTPUT=/tmp/entry.txt node main.ts
```

## The formula

> ROLE: You are a senior TypeScript engineer. Ship a clean, zero-bug
> [APP — name + one-line purpose] for [USER] using [STACK], in one pass.
>
> NON-NEGOTIABLE: strict TS (strict, noImplicitAny); no `any`, `as any`,
> @ts-ignore, @ts-expect-error, or non-null `!`. Type every function
> (params + return). Errors: typed Error classes or Result<T,E>; never
> swallow errors. No TODOs, stubs, or fake data. Only deps in [DEPS]; no new
> dep without asking. One concern per file, <200 lines/file,
> src/<feature>/… layout.
>
> BUILD: [FEATURES — what it must do]. Acceptance: [ACCEPTANCE — observable
> behavior]. Tests cover happy + error paths.
>
> VERIFY before replying: run `npm run build`, `npm run lint`, `npm test`
> until all pass with zero warnings — fix code, never weaken config.
> Self-review against every rule above.
>
> PROOF: report (1) what was built, (2) each command + result, (3) run it:
> `npm install && npm run dev`.
>
> If unclear, pick the simplest correct option and note it.

## Why this shape

- **Role + goal first** — the agent knows what "done" means before it writes a line.
- **Constraints are concrete, not vibes** — every escape hatch is named
  (`any`, `as any`, `@ts-ignore`, `@ts-expect-error`, `!`), so there is
  nothing to argue about in review.
- **Verification is a loop, not a wish** — build + lint + test must all pass
  with zero warnings, and the config may never be weakened to get there.
- **Proof before "shipped"** — commands, results, and how to run it, so a
  human can confirm in one minute.
- **Reusable anywhere** — six placeholders (`[APP]`, `[USER]`, `[STACK]`,
  `[DEPS]`, `[FEATURES]`, `[ACCEPTANCE]`) carry the project-specific part;
  nothing in the formula is tied to one app.

## Worked example (fill test)

Filled in for a tiny app — an expense-tracker CLI — the formula reads:

- **APP:** Expense CLI — add/list/total expenses stored in a JSON file
- **USER:** a solo freelancer
- **STACK:** Node 22 + TypeScript, stdlib only
- **DEPS:** none (Node stdlib only)
- **FEATURES:** `add <amount> <category> [--note]`, `list`, `total
  [--category]`; amount must be > 0, category non-empty; persists to
  `expenses.json`; bad input prints a typed error and exits non-zero
- **ACCEPTANCE:** `npm run build && npm run lint && npm test` all pass;
  `add 12.5 food` then `total` prints `12.50`; an invalid amount prints a
  typed error and exits 1

Every rule in the formula maps to a checkable outcome for this app, with no
missing piece and no follow-up question needed — that is the one-shot test
it was designed to pass.

## Entry

Built for the [One-Shot TypeScript Prompt Formula](https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/)
competition on [make.fun](https://make.fun).
