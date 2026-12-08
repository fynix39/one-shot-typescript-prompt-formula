# One-Shot TypeScript Prompt Formula

[![make.fun](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/fynix39/one-shot-typescript-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/fynix39/one-shot-typescript-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

An entry for the [One-Shot TypeScript Prompt Formula](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) competition on [make.fun](https://make.fun).

## What it is

A tiny program (`main.ts`) that writes one reusable prompt formula to
`/output/entry.txt`. A developer pastes the formula to an AI coding agent
and gets a clean, zero-bug TypeScript app in a single pass — no fix round.

The formula sets the agent's role and one-shot goal in line one, then makes
four things non-negotiable:

- **Strict typing, no escape hatches** — strict mode on; no `any`, no `as`
  casts, no `@ts-ignore`, no non-null assertions; unknown input validated
  with a type guard at the boundary.
- **Explicit error handling** — errors are values (`Result<T, E>`) or typed
  errors; never swallowed, never a silent catch.
- **Tests** — unit tests for every public function and every error path.
- **A build and lint gate** — `npm test`, `npx tsc --noEmit`,
  `npx eslint --max-warnings 0`, `npm run build` must all pass.

Before the agent may call the app shipped, it must run all four gates and
paste their outputs as proof; any failure means fix it and re-run the whole
gate from scratch. The formula is reusable across projects through the
placeholders `<APP>`, `<FEATURE>` and `<STACK>`, with `<COVERAGE>` and
`<SCOPE>` parameters and short variants for node, react or cli.

## Run it

Requires Node 22 or later (the grader runs Node 22.23.4). No dependencies,
no network, fully deterministic.

```sh
node main.ts
```

This writes the formula to `/output/entry.txt` when `/output` exists, and
to `./output/entry.txt` otherwise. The program validates its own output
before writing: the entry must be valid UTF-8, 1–1000 characters, and not
whitespace-only, or it fails hard instead of writing a bad entry.

## The formula

```text
You are a senior TypeScript engineer. In ONE pass, build <APP> - <FEATURE> - using <STACK>. No fix round: ship it clean, typed, tested, zero known bugs.

NON-NEGOTIABLE: strict mode on. No `any`, no `as` casts, no @ts-ignore, no non-null assertions. Type every function end to end; validate unknown input at the boundary with a type guard. Errors are values: return Result<T, E> or throw a typed error; never swallow an error, never leave a catch empty. No TODOs, no stubs, no dead code, no invented APIs: use only documented <STACK> libraries.

PROOF BEFORE SHIPPED: run `npm test` (unit tests for every public function and error path), `npx tsc --noEmit`, `npx eslint --max-warnings 0`, `npm run build`. Paste all four outputs. Any failure: fix it, then re-run all four from scratch. Shipped means all four pass in one run.

REUSE: swap <APP>, <FEATURE>, <STACK> (node, react, or cli); add <COVERAGE> or <SCOPE> to bound the work; drop tests only for spikes.
```

960 characters, pure ASCII.

## License

MIT — see [LICENSE](LICENSE).
