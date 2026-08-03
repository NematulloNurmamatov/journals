# AGENTS.md

Working protocol for agents operating on `slib-journal`. `CLAUDE.md` says **what the project
is** — stack, folder map, conventions, prohibitions. This file says **how to work in it** — the
task cycle, who may touch what, and when to stop and ask. If a rule here looks like it repeats a
convention, it doesn't: it links to `CLAUDE.md` instead.

## Read first

1. `CLAUDE.md` — tech stack, folder map, conventions, "Do not" list.
2. This file.

Do not start implementation work having read only one of the two.

## Roles

| Role        | Does                                                                    | Does not                                           |
| ----------- | ----------------------------------------------------------------------- | -------------------------------------------------- |
| Planner     | Reads the task, proposes a plan, lists files to touch                   | Write or commit code                               |
| Implementer | Implements the approved plan, runs `npm run lint` and `npm run build`   | Skip verification or expand scope silently         |
| Reviewer    | Reads the diff, checks it against `CLAUDE.md` conventions and this file | Approve changes to restricted files without asking |

There is no tester role: the project has no automated test suite (see `CLAUDE.md`, "What this
project is").

## Task cycle

1. Read the relevant files (see `## Context economy` below for cheap starting points).
2. Restate the task and the plan before touching anything.
3. Get approval before implementing if the plan touches more than three files, or any file in
   the restricted or never-edit lists below.
4. Implement.
5. Run `npm run lint`.
6. Run `npm run build`.
7. Report what was verified and what was not (see `## Reporting`).

## Verification without tests

`npm run lint` and `npm run build` are the only automated gates in this repository — there is no
test suite. `npm run build` is the real type-check: `tsconfig.json` sets `"noEmit": true`, so
`tsc` never runs standalone, and type errors only surface through the Next.js build.

That is a narrow guarantee. A clean lint and a clean build prove the code compiles and follows
lint rules — they prove nothing about runtime behavior, data correctness, or whether a UI flow
still works for a user. Never claim a change "works" on the strength of a build passing. To
verify behavior, either read the code path end to end and state the reasoning, or run the app
(`npm run dev`) and exercise the change. Say explicitly which of the two you did, or that you did
neither and the change is unverified beyond compiling.

## File permissions

**Free to edit** — components, pages, hooks, services, types, locales, utils:

| Area       | Path                    |
| ---------- | ----------------------- |
| Components | `src/components/`       |
| Pages      | `src/app/`              |
| Hooks      | `src/lib/api/hooks/`    |
| Services   | `src/lib/api/services/` |
| Types      | `src/types/`            |
| Locales    | `src/locales/`          |
| Utils      | `src/utils/`            |

**Ask first** — changes here can break the whole app or the build/deploy pipeline:

| Path                      |
| ------------------------- |
| `src/lib/api/client.ts`   |
| `src/providers/index.tsx` |
| `src/app/layout.tsx`      |
| `next.config.ts`          |
| `tsconfig.json`           |
| `eslint.config.mjs`       |
| `.prettierrc`             |
| `Dockerfile`              |
| `docker-compose.yml`      |
| `.gitlab/*`               |
| `.husky/*`                |
| `package.json`            |

**Never** — no edit without an explicit, separate user instruction outside the current task:

| Path                        |
| --------------------------- |
| `.env*`                     |
| `package-lock.json` by hand |
| `node_modules/`             |
| `.next/`                    |

## Splitting large tasks

Split at the layer boundary, in dependency order: types → service → hook → component → route. One
commit per layer, and each commit must build on its own (`npm run build` passes at that commit),
not just at the end of the sequence.

## Commits

Conventional Commits, imperative mood, scoped to the feature or area touched. Scopes actually in
use in this repository's history (`git log --oneline`): `article-create`, `review-stage`,
`technical-stage`, `modals`, `plagiarism-check`, `hooks`, `api`, `types`. A handful of bare
`update` commits also exist in history — they are not the convention to follow.

**The pre-commit hook does not run.** `.husky/pre-commit` contains `npm run format` and
`npm run build`, but it is tracked with mode `100644` (verified with
`git ls-files -s .husky/pre-commit`), and git skips non-executable hook files. Nothing is
enforced at commit time. Because of this, run `npm run lint` and `npm run build` yourself before
every commit — do not rely on the hook. If the hook is ever made executable, commits become slow
and will fail on any type error; do not reach for `--no-verify` to work around that without
asking first.

## Context economy

Read these barrels before reading a whole subsystem — they answer most "what exists / what's
exported" questions cheaply:

- `src/lib/api/services/index.ts` — every backend service
- `src/lib/api/hooks/index.ts` — every query/mutation hook
- `src/types/index.ts` — every shared type
- `src/utils/index.ts` — every utility
- the per-folder `index.ts` under `src/components/*/` — that folder's public components

Not worth reading in full: `package-lock.json` (~397 KB, generated), `public/` (static assets,
not logic), and `src/locales/{uz,ru,en}.json` (586 lines each) — for locales, read the one key
you need with a targeted search, not the whole file.

## When to stop and ask

- A change would touch a file in the "ask first" or "never" tables above.
- The requirement conflicts with a documented convention in `CLAUDE.md`.
- A fix requires adding a new dependency.
- A translation key would be added to fewer than all three files in `src/locales/`.
- The task implies deleting user-facing functionality.

## Reporting

State three things, every time: what was changed, what was verified and how (command and its
result), and what was not verified. Do not report a change as working without a command and its
output backing that claim — "it compiles" and "it works" are different claims and must not be
conflated.

---

_Last updated: 2026-08-03_
_Update this file when: the workflow, restricted-file list, or commit convention changes._
