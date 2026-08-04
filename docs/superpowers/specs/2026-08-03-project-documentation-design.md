# SLIB Journal — Documentation Base Design

**Date:** 2026-08-03
**Status:** Approved (brainstorming complete)

## Goal

Produce a documentation set that lets two audiences reach full working understanding of
this repository from zero context:

1. **AI agents** (Claude Code and similar) starting a fresh session.
2. **New developers** joining the team.

## Decisions

| Decision                | Value                                                              | Rationale                                                                           |
| ----------------------- | ------------------------------------------------------------------ | ----------------------------------------------------------------------------------- |
| Audience                | AI agent context + new-developer onboarding                        | Chosen by the project owner; both were selected                                     |
| Language                | English (all files)                                                | Chosen by the project owner                                                         |
| Scope                   | Core 8 files                                                       | Full 12-file set would force speculation in `DECISIONS.md` / `ROADMAP.md`; deferred |
| Component catalog depth | Reusable components only (`components/ui/`, `components/shared/`)  | 257 component files total; page-level components are not reusable API surface       |
| Source of truth         | Every technical claim verified against a file before it is written | Prevents documentation drift from invention                                         |

## Deliverables

| #   | File                   | Primary audience    | Target size   |
| --- | ---------------------- | ------------------- | ------------- |
| 1   | `CLAUDE.md`            | AI agent            | 250–350 lines |
| 2   | `AGENTS.md`            | AI agent            | 120–180 lines |
| 3   | `README.md`            | Human (entry point) | 120–180 lines |
| 4   | `LESSON.md`            | New developer       | 350–500 lines |
| 5   | `docs/ARCHITECTURE.md` | Both                | 200–300 lines |
| 6   | `docs/API.md`          | Both                | 200–300 lines |
| 7   | `docs/COMPONENTS.md`   | Both                | 250–350 lines |
| 8   | `docs/STYLEGUIDE.md`   | Both                | 150–250 lines |

Out of scope for this pass: `docs/TROUBLESHOOTING.md`, `docs/ROADMAP.md`,
`docs/DECISIONS.md`, `CONTRIBUTING.md`.

## Single-Source-of-Truth Map

Each fact lives in exactly one file. Other files link to it instead of repeating it.

| Fact                  | Owner file             | Others                                                            |
| --------------------- | ---------------------- | ----------------------------------------------------------------- |
| Tech stack versions   | `CLAUDE.md`            | link                                                              |
| npm commands          | `CLAUDE.md`            | `README.md` repeats the install/run trio only (human entry point) |
| Folder map            | `CLAUDE.md`            | `docs/ARCHITECTURE.md` expands on layer responsibilities          |
| Endpoint inventory    | `docs/API.md`          | `CLAUDE.md` points to it                                          |
| Component props       | `docs/COMPONENTS.md`   | `LESSON.md` cites examples                                        |
| Style rules           | `docs/STYLEGUIDE.md`   | `CLAUDE.md` carries a ~10-line summary                            |
| Architecture diagrams | `docs/ARCHITECTURE.md` | link                                                              |

## Verified Project Facts

These were confirmed by reading the repository and are the factual base for the docs.

### Stack

| Layer             | Technology                                                                                    | Version (from `package.json`) |
| ----------------- | --------------------------------------------------------------------------------------------- | ----------------------------- |
| Framework         | Next.js App Router, `output: "standalone"`                                                    | 16.1.6                        |
| UI runtime        | React / React DOM                                                                             | 19.2.3                        |
| Language          | TypeScript (`strict`, `noUnusedLocals`, `noUnusedParameters`)                                 | ^5                            |
| Server state      | `@tanstack/react-query` (+ devtools)                                                          | ^5.100.9                      |
| Client state      | `@reduxjs/toolkit` + `react-redux`                                                            | ^2.11.2 / ^9.2.0              |
| HTTP              | `axios`                                                                                       | ^1.13.4                       |
| Component library | `antd` + `@ant-design/icons`                                                                  | ^6.3.0 / ^6.1.0               |
| Design system     | shadcn/ui (`new-york`, base `neutral`, CSS variables) + `radix-ui`                            | ^1.4.3                        |
| Styling           | Tailwind CSS v4 via `@tailwindcss/postcss`, `tw-animate-css`                                  | ^4                            |
| Forms             | `react-hook-form` + `zod` + `@hookform/resolvers`                                             | ^7.71.1 / ^4.3.6 / ^5.2.2     |
| Push              | `firebase` (FCM)                                                                              | ^11.10.0                      |
| Misc              | `moment`, `query-string`, `docx-preview`, `nextjs-toploader`, `lucide-react`, `antd-img-crop` | —                             |
| Tests             | none present                                                                                  | —                             |

### Structure

- 402 `.ts`/`.tsx` files; 257 under `src/components/`.
- Route groups: `src/app/(public)/`, `src/app/(profile)/`, `src/app/api/auth/`, `src/app/auth/callback/`.
- API layer: `src/lib/api/client.ts`, `queryClient.ts`, `services/` (14 files), `hooks/` (14 + `firebase/`).
- Contexts: `AuthContext`, `ThemeContext`, `TranslationContext`.
- Redux: `src/redux/reducers/{journal,assignAuthor}.ts` + `selectors/`.
- i18n: `src/locales/{uz,ru,en}.json`, 586 lines each, kept in lockstep.
- Reusable UI: `src/components/ui/` (18 files), `src/components/shared/` (24 files).
- Article workflow stages: `payment-stage/`, `technical-stage/`, `review-stage/`, `final-stage/`, `plagiarism-check/`.
- Utilities: `src/utils/` (11 modules, barrel-exported).
- Constants: `src/constants/{common,enums,envUrl,session-constants}.ts`.

### Conventions found in code

- Path alias `@/*` → `./src/*` (`tsconfig.json`).
- Barrel exports (`index.ts`) at every layer: `utils`, `constants`, `types`, `components/*`, `lib/api/services`, `lib/api/hooks`.
- Service objects are named exports in camelCase: `articleService`, `authService`, …
- Hooks re-exported with `export *` from `src/lib/api/hooks/index.ts`.
- Commits follow Conventional Commits (`feat(scope):`, `fix(scope):`, `docs:`, `style:`, `refactor:`), with some bare `update` commits in history.
- Prettier: `printWidth 100`, double quotes, semicolons, trailing commas `all`, `prettier-plugin-tailwindcss`.
- Husky `pre-commit` contains `npm run format` then `npm run build`, but see the rough edges below —
  it does not currently run.
- ESLint: `next/core-web-vitals` + `next/typescript`; `@typescript-eslint/no-explicit-any` is **off**,
  `no-unused-vars` is **error**.

### Auth / API behaviour (`src/lib/api/client.ts`)

- Base URL from `NEXT_PUBLIC_API_URL`, fallback `http://localhost:8080/api`; timeout 30 000 ms.
- Access token held in memory via `TokenService`; refresh token in an httpOnly cookie read by
  `src/app/api/auth/refresh/route.ts`.
- Requests to `/user/profile` are cancelled when no token exists.
- The `Authorization` header is deliberately **not** attached for `/journal-config`.
- Anonymous flow: `x-anonymous-token` request header, echoed back in responses and persisted.
- 401 handling: single-flight refresh guarded by `isRefreshing` + `failedQueue`; on failure tokens are
  cleared and the browser is redirected to `/`.

### Environment variables (names only, no values ever documented)

`NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_FILE_URL`, `NEXT_PUBLIC_BILLING_URL`,
`NEXT_PUBLIC_REDIRECT_URL`, `NEXT_PUBLIC_NOTIFICATION_FCM_SEGMENT`, `NODE_ENV`.

The Dockerfile forwards only `NEXT_PUBLIC_FILE_URL`, `NEXT_PUBLIC_API_URL`,
`NEXT_PUBLIC_REDIRECT_URL` as build args.

### Known rough edges to document (not fix in this pass)

- `organization.service.ts` exists but is **not** exported from `src/lib/api/services/index.ts`
  (13 of 14 services are barrelled).
- 81 occurrences of `: any` / `as any`; the ESLint rule that would catch them is disabled.
- No test suite and no test tooling in `package.json`.
- GitLab CI files are stored as `.gitlab/*.yml.txt` (inactive `.txt` extension).
- No `.env.example` in the repository.
- `.husky/pre-commit` is tracked with file mode `100644`, so git skips it as non-executable. The
  format + build gate it describes runs for nobody. Verified with `git ls-files -s .husky/pre-commit`.
- Root layout hardcodes `lang="uz"` while the app supports uz/ru/en.

## Constraints

1. **Facts only.** Every claim must be verifiable in the repository. No invention.
2. **Mark unknowns.** Where the code does not answer a question, write
   `❓ NEEDS CONFIRMATION: <question>` rather than guessing.
3. **Cite locations.** Non-obvious explanations carry a path, e.g. `src/lib/api/client.ts:24`.
4. **Real examples.** Every code block is taken from this repository. No generic samples.
5. **No secrets.** No tokens, passwords, API keys, or `.env` values. Variable names only.
6. **No duplication.** One fact, one home, per the map above.
7. **Freshness footer.** Every file ends with a last-updated date and a note on when to update it.
8. **Scannable.** Tables, checklists, and Mermaid diagrams over prose walls.

## Success Criteria

- A fresh agent session reading only `CLAUDE.md` can add a new API-backed feature following the
  documented workflow without reading unrelated files.
- A new developer can go from clone to running app using `README.md` alone.
- `LESSON.md` traces at least one complete request path with real code from this repository.
- `npm run format:check` passes on all created files.
- No file contains an environment variable value, token, or credential.

---

_Last updated: 2026-08-03_
_Update this spec when the documentation scope, audience, or language decision changes._
