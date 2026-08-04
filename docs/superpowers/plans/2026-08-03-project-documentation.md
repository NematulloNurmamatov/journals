# SLIB Journal Documentation Base — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create eight English-language documentation files so that an AI agent or a new developer can understand and safely extend this repository from zero context.

**Architecture:** Documentation-only change — no source file is modified. Each task reads a bounded set of real source files, writes exactly one Markdown file grounded in what it read, verifies every path and version claim against the repository, and commits. Facts live in exactly one file; the rest cross-link.

**Tech Stack:** Markdown, Mermaid diagrams, Prettier 3 (`printWidth 100`).

**Spec:** [`docs/superpowers/specs/2026-08-03-project-documentation-design.md`](../specs/2026-08-03-project-documentation-design.md)

## Global Constraints

Every task's requirements implicitly include this section.

1. **Language:** English. All prose, headings, and tables in English. Code stays as written in the repo (Uzbek comments in source are quoted verbatim if a snippet includes them).
2. **Facts only.** Every technical claim must be verifiable by reading a file in this repository. If the code does not answer a question, write `❓ NEEDS CONFIRMATION: <question>` instead of guessing.
3. **No secrets.** Never write a token, password, API key, or `.env` value. Environment variables are documented by **name and purpose only**.
4. **Cite paths.** Non-obvious claims carry a repo-relative path, optionally with a line number: `src/lib/api/client.ts:24`.
5. **Real examples only.** Every code block is copied or minimally trimmed from this repository. No `Hello World`, no invented APIs.
6. **No duplication.** Follow the ownership map in the spec. If a fact is owned by another file, link to that file instead of restating it.
7. **Freshness footer.** Every created file ends with:

   ```
   ---

   *Last updated: 2026-08-03*
   *Update this file when: <specific trigger for this file>*
   ```

8. **Versions come only from `package.json`.** Never state a version from memory.
9. **Formatting:** Prettier-clean. Tables, checklists, and Mermaid over long prose.
10. **Do not modify source.** This plan creates Markdown only. If a source bug is found, document it under "known rough edges" — do not fix it here.

## File Structure

| File                   | Responsibility                                                                                                 |
| ---------------------- | -------------------------------------------------------------------------------------------------------------- |
| `CLAUDE.md`            | Per-session agent briefing: stack, commands, folder map, conventions, feature workflow, prohibitions, pitfalls |
| `AGENTS.md`            | Agent working protocol: roles, task cycle, file permissions, commit rules, stop conditions                     |
| `README.md`            | Human entry point: what it is, requirements, install, env setup, run, deploy, doc links                        |
| `LESSON.md`            | Eight-lesson onboarding course with real code paths from this repo                                             |
| `docs/ARCHITECTURE.md` | Layers, provider hierarchy, data flow, auth flow, article workflow — with Mermaid                              |
| `docs/API.md`          | Base URL, auth scheme, endpoint inventory by service, Next route handlers, how to add an endpoint              |
| `docs/COMPONENTS.md`   | Catalog of reusable components in `src/components/ui/` and `src/components/shared/`                            |
| `docs/STYLEGUIDE.md`   | Naming, TypeScript rules, Prettier/ESLint config, Tailwind v4 + antd boundary, design tokens                   |

**Task order matters.** `CLAUDE.md` (Task 1) establishes the facts other files link to. `docs/API.md` (Task 3) and `docs/COMPONENTS.md` (Task 4) must exist before `LESSON.md` (Task 8) cites them.

---

### Task 1: `CLAUDE.md` — agent session briefing

**Files:**

- Create: `CLAUDE.md`
- Read first: `package.json`, `tsconfig.json`, `next.config.ts`, `components.json`, `.prettierrc`, `eslint.config.mjs`, `.husky/pre-commit`, `.gitignore`, `src/lib/api/client.ts`, `src/providers/index.tsx`, `src/constants/envUrl.ts`

**Interfaces:**

- Consumes: nothing (first task).
- Produces: the canonical stack table, command table, and folder map. Tasks 2–8 link here with `See [CLAUDE.md](CLAUDE.md)` instead of repeating them.

- [ ] **Step 1: Read the configuration files**

Run:

```bash
cat package.json tsconfig.json next.config.ts components.json .prettierrc eslint.config.mjs .husky/pre-commit
```

Record: exact dependency versions, the `paths` alias, `output: "standalone"`, the four allowed image hostnames, shadcn style/baseColor, Prettier settings, the two disabled ESLint rules, and the pre-commit command chain.

- [ ] **Step 2: Confirm the folder map**

Run:

```bash
find src -maxdepth 2 -type d | sort
```

Expected: `src/app`, `src/assets`, `src/components`, `src/constants`, `src/contexts`, `src/lib`, `src/locales`, `src/providers`, `src/redux`, `src/types`, `src/utils` plus their immediate children.

- [ ] **Step 3: Confirm the environment variable names**

Run:

```bash
grep -rho "process\.env\.[A-Z_0-9]*" src | sort -u
```

Expected exactly six: `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_BILLING_URL`, `NEXT_PUBLIC_FILE_URL`, `NEXT_PUBLIC_NOTIFICATION_FCM_SEGMENT`, `NEXT_PUBLIC_REDIRECT_URL`, `NODE_ENV`. If the output differs, document what the command actually returns.

- [ ] **Step 4: Write `CLAUDE.md`**

The file must contain these sections in this order. Target 250–350 lines.

1. **`# CLAUDE.md`** + one-paragraph note that this is the first file to read each session.
2. **`## What this project is`** — three sentences: a scientific journal platform for submitting, reviewing, and publishing articles; serves public readers and authenticated authors; state = active development, no test suite.
3. **`## Tech stack`** — table with columns `Layer | Technology | Version | Used for`. Versions copied verbatim from `package.json`. Include: Next.js 16.1.6, React 19.2.3, TypeScript ^5, `@tanstack/react-query` ^5.100.9, `@reduxjs/toolkit` ^2.11.2, `axios` ^1.13.4, `antd` ^6.3.0, `radix-ui` ^1.4.3 (shadcn/ui), `tailwindcss` ^4, `react-hook-form` ^7.71.1, `zod` ^4.3.6, `firebase` ^11.10.0. Add a final row: `Tests | none | — | No test tooling is installed`.
4. **`## Quick start`** — fenced `bash` block, one command per block:
   ```bash
   npm install
   ```
   ```bash
   npm run dev
   ```
   State that a `.env.local` with `NEXT_PUBLIC_API_URL` is required, and that without it `src/lib/api/client.ts` falls back to `http://localhost:8080/api`.
5. **`## Commands`** — table `Command | What it does | When to use`. Rows for `npm run dev`, `npm run build`, `npm start`, `npm run lint`, `npm run format`, `npm run format:check`. Add a note about the pre-commit hook, stating the **verified** situation: `.husky/pre-commit` contains `npm run format` and `npm run build`, but the file is committed with mode `100644` (not executable), so **git skips it and it currently runs for nobody**. Verify with `git ls-files -s .husky/pre-commit` before writing this. Consequence for the agent: formatting and type-checking are **not** enforced automatically — run `npm run lint` and `npm run build` manually. Add `❓ NEEDS CONFIRMATION: should the hook be made executable (`git update-index --chmod=+x .husky/pre-commit`), or is it intentionally disabled?`
6. **`## Folder map`** — fenced tree of `src/` two levels deep, one-line comment per directory.
7. **`## Where to change what`** — table `I want to change… | Go to…` with at least these rows:
   | Change | Location |
   |---|---|
   | A backend call | `src/lib/api/services/<domain>.service.ts` |
   | How a call is cached/refetched | `src/lib/api/hooks/use<Domain>.ts` |
   | Global request/response behaviour | `src/lib/api/client.ts` |
   | React Query defaults | `src/lib/api/queryClient.ts` |
   | A URL/route | `src/app/(public)/…` or `src/app/(profile)/…` |
   | Provider order | `src/providers/index.tsx` |
   | Any user-facing text | `src/locales/uz.json`, `ru.json`, `en.json` (all three) |
   | A reusable component | `src/components/ui/` or `src/components/shared/` |
   | Design tokens | `src/app/globals.css` |
   | Shared types | `src/types/<domain>/` |
8. **`## Conventions`** — each rule followed by a real snippet from this repo:
   - Import alias `@/*` (from `tsconfig.json`).
   - Barrel exports at every layer; show `src/lib/api/services/index.ts`.
   - Service naming: camelCase object exports (`articleService`, `authService`).
   - Hook naming: `use<Domain>`, re-exported with `export *` from `src/lib/api/hooks/index.ts`.
   - Class merging via `cn()` from `src/utils/cn.ts`.
   - Conventional Commits, confirmed from `git log` (`feat(review-stage): …`, `fix(modals): …`, `docs: …`).
9. **`## Adding a feature`** — numbered checklist:
   1. Add or extend types in `src/types/<domain>/`, export from that folder's `index.ts`.
   2. Add the call to `src/lib/api/services/<domain>.service.ts` using `apiClient`.
   3. Export the service from `src/lib/api/services/index.ts`.
   4. Add a `useQuery`/`useMutation` hook in `src/lib/api/hooks/use<Domain>.ts`.
   5. Export the hook from `src/lib/api/hooks/index.ts`.
   6. Build the component under the matching `src/components/` group.
   7. Add the route under the correct `src/app/` route group.
   8. Add translation keys to **all three** files in `src/locales/`.
   9. Run `npm run lint` and `npm run build`.
10. **`## Do not`** — with the reason for each:
    - Do not call `axios` or `fetch` directly — always `apiClient` from `src/lib/api`, or the refresh/anonymous-token logic is bypassed.
    - Do not hardcode user-facing strings — use the translation context; missing keys in one locale cause silent gaps.
    - Do not add new `: any`. Note honestly that 81 occurrences already exist and that `@typescript-eslint/no-explicit-any` is disabled in `eslint.config.mjs`, so the linter will **not** catch it.
    - Do not commit `.env*` — ignored by `.gitignore`.
    - Do not edit the interceptor logic in `src/lib/api/client.ts` without explicit approval.
    - Do not leave unused variables or parameters — `noUnusedLocals`/`noUnusedParameters` in `tsconfig.json` plus `no-unused-vars: "error"` will fail the build, and the build runs on every commit.
11. **`## Pitfalls`** — each with a path:
    - `src/lib/api/client.ts` skips the `Authorization` header for `/journal-config`.
    - The same file cancels `/user/profile` requests when no token is present.
    - Anonymous users are tracked with the `x-anonymous-token` header, read from responses and replayed on requests.
    - 401 refresh is single-flight (`isRefreshing` + `failedQueue`); a failed refresh clears tokens and hard-redirects to `/`.
    - `organization.service.ts` is **not** exported from `src/lib/api/services/index.ts` — import it by path.
    - `next.config.ts` allows images only from four hostnames; a new image host must be added there.
    - `output: "standalone"` in `next.config.ts` is required by the Dockerfile — do not remove it.
    - `src/app/layout.tsx` hardcodes `lang="uz"` even though the app supports uz/ru/en.
    - GitLab CI files are stored as `.gitlab/*.yml.txt`; `❓ NEEDS CONFIRMATION: is the `.txt` extension intentional (pipeline disabled) or an accident?`
12. **`## Environment variables`** — table `Name | Purpose | Where read`. **Names only, never values.** Note that the Dockerfile forwards only three of them as build args.
13. **`## Open questions`** — collected `❓ NEEDS CONFIRMATION:` items.
14. **`## More documentation`** — links to `README.md`, `AGENTS.md`, `LESSON.md`, `docs/ARCHITECTURE.md`, `docs/API.md`, `docs/COMPONENTS.md`, `docs/STYLEGUIDE.md`.
15. Freshness footer per Global Constraint 7. Trigger: _"the stack, folder layout, or feature workflow changes."_

- [ ] **Step 5: Verify every path mentioned in the file exists**

Run:

```bash
grep -oE '`(src|docs|public|\.husky|\.gitlab)/[A-Za-z0-9_./()\[\]-]+`' CLAUDE.md | tr -d '`' | sort -u | while read -r p; do [ -e "$p" ] || echo "MISSING: $p"; done
```

Expected: no `MISSING:` lines. Fix any that appear.

- [ ] **Step 6: Verify no secrets leaked**

Run:

```bash
grep -nE '(NEXT_PUBLIC_[A-Z_]+=|Bearer [A-Za-z0-9]|api[_-]?key|password|secret)' CLAUDE.md
```

Expected: no line assigns a value to an environment variable and no credential appears. Prose mentions of the word "token" in describing the auth flow are fine.

- [ ] **Step 7: Format and check length**

```bash
npx prettier --write CLAUDE.md && wc -l CLAUDE.md
```

Expected: 250–350 lines. If over 400, cut prose — not facts.

- [ ] **Step 8: Commit**

```bash
git add CLAUDE.md && git commit -m "docs: add CLAUDE.md agent session briefing"
```

---

### Task 2: `docs/ARCHITECTURE.md` — layers and flows

**Files:**

- Create: `docs/ARCHITECTURE.md`
- Read first: `src/providers/index.tsx`, `src/providers/QueryProvider.tsx`, `src/app/layout.tsx`, `src/contexts/AuthContext.tsx`, `src/contexts/TranslationContext.tsx`, `src/contexts/ThemeContext.tsx`, `src/lib/api/client.ts`, `src/lib/api/queryClient.ts`, `src/redux/index.ts`, `src/app/api/auth/*/route.ts`

**Interfaces:**

- Consumes: the folder map from `CLAUDE.md` (link, do not repeat).
- Produces: the four Mermaid diagrams. `LESSON.md` (Task 8) links to them rather than redrawing.

- [ ] **Step 1: Read the provider and auth files**

```bash
cat src/providers/index.tsx src/providers/QueryProvider.tsx src/redux/index.ts src/contexts/AuthContext.tsx
```

Record the exact provider nesting order and what each context exposes.

- [ ] **Step 2: Read the Next.js auth route handlers**

```bash
cat src/app/api/auth/login/route.ts src/app/api/auth/refresh/route.ts src/app/api/auth/logout/route.ts src/app/api/auth/session/route.ts
```

Record which cookie names are set, their flags, and what each handler returns. **Do not record any value.**

- [ ] **Step 3: Write `docs/ARCHITECTURE.md`**

Sections, target 200–300 lines:

1. **`## Overview`** — three paragraphs: Next.js App Router with route groups splitting public from authenticated areas; a service/hook API layer over a single Axios client; server state in React Query, cross-cutting client state in Redux plus three React contexts.
2. **`## Layers`** — table `Layer | Location | Responsibility | Depends on`, rows for route → page component → feature component → hook → service → `apiClient` → backend.
3. **`## Provider hierarchy`** — Mermaid `graph TD` reproducing the exact nesting in `src/providers/index.tsx`:
   ```mermaid
   graph TD
     A[Redux Provider] --> B[QueryProvider]
     B --> C[ThemeProvider]
     C --> D[TopLoader]
     C --> E[TranslationProvider]
     E --> F[AuthProvider]
     F --> G[ErrorBoundary]
     G --> H[FirebaseNotificationRoot]
     G --> I[DynamicTitle]
     G --> J[children]
   ```
   Follow with a sentence per provider explaining why it sits at that level. Cite `src/providers/index.tsx`.
4. **`## Request flow`** — Mermaid `sequenceDiagram`: Component → hook (`useQuery`) → service → `apiClient` → request interceptor attaches `Authorization` → backend → response interceptor stores `x-anonymous-token` → React Query cache → component.
5. **`## Token refresh flow`** — Mermaid `sequenceDiagram` for the 401 path in `src/lib/api/client.ts`: 401 → `_retry` guard → if `isRefreshing`, queue in `failedQueue`; else `TokenService.refreshFromCookie()` → on success `processQueue` and replay the original request → on failure `clearTokens()` and redirect to `/`. Note explicitly that `/auth/refresh-token` is excluded from this handling.
6. **`## Route groups`** — Mermaid `graph LR` or a tree of `src/app/`, listing every route from Task 1's `find`, and stating what `(public)`, `(profile)`, `(about)` each mean.
7. **`## State management split`** — table `Concern | Where it lives | Why`: server data → React Query (`staleTime` 5 min, `gcTime` 30 min, `retry` 3, `refetchOnWindowFocus` only in production — cite `src/lib/api/queryClient.ts`); auth session → `AuthContext`; language → `TranslationContext`; theme → `ThemeContext`; journal + assign-author working state → Redux (`src/redux/reducers/`).
8. **`## Article workflow`** — Mermaid `graph LR` of `payment-stage → technical-stage → review-stage → final-stage`, plus `plagiarism-check`, each node citing its directory under `src/components/`. If the code does not make the ordering explicit, mark it `❓ NEEDS CONFIRMATION`.
9. **`## Internationalisation`** — how `TranslationContext` loads `src/locales/*.json`, that all three files carry 586 lines and must stay in sync, and that `src/app/layout.tsx` hardcodes `lang="uz"`.
10. **`## Notifications`** — Firebase FCM via `src/lib/api/hooks/firebase/` and `src/components/system/FirebaseNotificationRoot.tsx`, with the service-worker registration hook named.
11. Freshness footer. Trigger: _"a provider is added or reordered, a route group is added, or the auth flow changes."_

- [ ] **Step 4: Verify the Mermaid diagrams parse**

Read the file back and check every ` ```mermaid ` block: node ids are unique, every arrow references a declared node, and no label contains an unescaped `(` `)` `[` `]` or `"`. Fix any that do — Mermaid fails silently on these.

- [ ] **Step 5: Verify paths and secrets**

```bash
grep -oE '`src/[A-Za-z0-9_./()\[\]-]+`' docs/ARCHITECTURE.md | tr -d '`' | sort -u | while read -r p; do [ -e "$p" ] || echo "MISSING: $p"; done
```

Expected: no output. Then confirm by reading that no cookie value, token, or secret appears — cookie **names** are fine.

- [ ] **Step 6: Format and commit**

```bash
npx prettier --write docs/ARCHITECTURE.md && git add docs/ARCHITECTURE.md && git commit -m "docs: add architecture overview with data and auth flow diagrams"
```

---

### Task 3: `docs/API.md` — backend integration reference

**Files:**

- Create: `docs/API.md`
- Read first: all 14 files in `src/lib/api/services/`, `src/lib/api/client.ts`, `src/lib/api/services/index.ts`, `src/app/api/auth/*/route.ts`, `src/constants/envUrl.ts`

**Interfaces:**

- Consumes: the auth-flow description in `docs/ARCHITECTURE.md` (link, do not repeat the sequence diagram).
- Produces: the endpoint inventory. `CLAUDE.md` and `LESSON.md` point here for endpoint questions.

- [ ] **Step 1: Extract every endpoint path**

```bash
grep -rnoE '"(/[A-Za-z0-9_\-/{}$:.]+)"' src/lib/api/services | sort -u
```

This yields path + file + line. Keep the line numbers — they become the citations.

- [ ] **Step 2: Determine the HTTP method for each endpoint**

```bash
grep -rnE 'apiClient\.(get|post|put|patch|delete)' src/lib/api/services
```

Pair each method with the path from Step 1. Where a path is built dynamically (template literal), document the template form, e.g. `/articles/{id}`.

- [ ] **Step 3: Write `docs/API.md`**

Sections, target 200–300 lines:

1. **`## Base URL`** — read from `NEXT_PUBLIC_API_URL` in `src/lib/api/client.ts`, fallback `http://localhost:8080/api`, timeout 30 000 ms, default `Content-Type: application/json`. Note the separate `NEXT_PUBLIC_BILLING_URL` and `NEXT_PUBLIC_FILE_URL`.
2. **`## Authentication`** — three mechanisms, each with a path citation: (a) in-memory access token as `Authorization: Bearer …` via the request interceptor; (b) refresh token in an httpOnly cookie, exchanged through `src/app/api/auth/refresh/route.ts`; (c) `x-anonymous-token` for unauthenticated visitors. Include both exceptions: no auth header for `/journal-config`, and `/user/profile` requests are cancelled without a token. Link to the refresh sequence diagram in `docs/ARCHITECTURE.md`.
3. **`## Next.js route handlers`** — table `Route | Method | Purpose` for `src/app/api/auth/{login,logout,refresh,session}/route.ts`. Explain that these exist so the httpOnly cookie can be read server-side.
4. **`## Endpoints by service`** — one `###` subsection per service file, each with a table `Method | Path | Service function | Source`. The `Source` cell is a path with line number. Cover all 14 services: `auth`, `journal`, `edition`, `news`, `article`, `author`, `studyfield`, `language`, `user`, `fileupload`, `research-metric`, `notification`, `payment`, `organization`. Add an explicit warning in the `organization` subsection that it is missing from `src/lib/api/services/index.ts` and must be imported directly.
5. **`## File uploads`** — the presigned-URL flow via `/upload/presigned/put-url` from `fileupload.service.ts`, and how `src/utils/buildFileUrl.ts` composes display URLs from `NEXT_PUBLIC_FILE_URL`.
6. **`## Error handling`** — what the response interceptor does, what reaches the caller, and the fact that non-401 errors are rejected unchanged. If no central error-code mapping exists in the code, say so plainly rather than inventing a table of codes.
7. **`## Adding an endpoint`** — numbered steps: add the typed request/response in `src/types/<domain>/`; add the function to the service object; export the service from the barrel; wrap it in a hook; export the hook from the hooks barrel; add the query key. Include one real before/after snippet from an existing service.
8. Freshness footer. Trigger: _"a service function is added, removed, or its path changes."_

- [ ] **Step 4: Verify the endpoint count matches the source**

```bash
grep -rcoE 'apiClient\.(get|post|put|patch|delete)' src/lib/api/services | sort
```

Compare the per-file counts to the number of table rows written for that service. They must match. Every discrepancy is either a missing row or an over-count — resolve it by reading the file.

- [ ] **Step 5: Verify no secrets and correct formatting**

```bash
grep -nE '(Bearer [A-Za-z0-9]{6,}|api[_-]?key\s*[:=]\s*["\x27][^"\x27]+|https://[a-z0-9.-]+\.uz/[^ )`]*token)' docs/API.md
```

Expected: no output.

- [ ] **Step 6: Format and commit**

```bash
npx prettier --write docs/API.md && git add docs/API.md && git commit -m "docs: add API integration reference with endpoint inventory"
```

---

### Task 4: `docs/COMPONENTS.md` — reusable component catalog

**Files:**

- Create: `docs/COMPONENTS.md`
- Read first: every file in `src/components/ui/` (18) and `src/components/shared/` (24), plus `src/components/ui/index.ts` and `src/components/shared/index.ts`

**Interfaces:**

- Consumes: the styling rules from `docs/STYLEGUIDE.md` are **not** yet written — do not link forward to specifics; link only to the file.
- Produces: component names and prop tables. `LESSON.md` (Task 8) cites these when teaching component authoring.

- [ ] **Step 1: List the catalog scope**

```bash
ls src/components/ui src/components/shared
```

Expected: 18 files under `ui/` (including `index.ts`) and 24 under `shared/` (including `index.ts` and `Pagination.css`). Exclude `index.ts` and `.css` from the catalog itself.

- [ ] **Step 2: Extract each component's props**

For every component file, read it and record the exported component name and its props interface/type. Where a component spreads native element props (e.g. `React.ComponentProps<"button">`), say so instead of enumerating every HTML attribute.

- [ ] **Step 3: Write `docs/COMPONENTS.md`**

Sections, target 250–350 lines:

1. **`## Scope`** — this catalogs reusable components only. Page-level and feature components under `src/components/(public)/`, `src/components/(profile)/`, `src/components/forms/`, and the stage directories are intentionally excluded; state where they live so a reader can find them.
2. **`## Two component families`** — explain the split honestly: `src/components/ui/` holds shadcn/ui primitives generated per `components.json` (`new-york` style, `neutral` base, CSS variables, Lucide icons) plus a few hand-written additions (`AlertBox`, `CustomInput`, `GradientButton`, `Tag`, `TagField`); `src/components/shared/` holds app-specific reusable pieces. Note that Ant Design components are also used across the app, so both systems coexist — flag `❓ NEEDS CONFIRMATION: which library is preferred for new components?`
3. **`## UI primitives`** — one `###` per component in `src/components/ui/`. For each: location, one-line purpose, prop table (`Prop | Type | Required | Description`), variants if it uses `class-variance-authority`, and a usage snippet taken from a real call site found with `grep -rn "<ComponentName" src`.
4. **`## Shared components`** — same structure for `src/components/shared/`. Prioritise depth on the ones with real logic: `FileUpload`, `FilePreviewModal`, `Pagination`, `ErrorBoundary`, `EmptyState`, `StatusBadge`, `LanguageSwitcher`, `NotificationDropdown`, `ThemeColorPicker`, `DatePicker`. The remainder get name, location, purpose, and props.
5. **`## Import conventions`** — import from the barrel (`import { EmptyState } from "@/components/shared"`), showing a real import line from the codebase.
6. **`## Adding a component`** — checklist: decide `ui/` vs `shared/`; match the existing file naming in that folder; type the props explicitly; use `cn()` for class merging; export from the folder's `index.ts`; add translation keys for any text.
7. Freshness footer. Trigger: _"a component is added to or removed from `src/components/ui/` or `src/components/shared/`."_

- [ ] **Step 4: Verify every catalogued component exists and every existing one is catalogued**

```bash
ls src/components/ui src/components/shared | grep -vE '^(index\.ts|.*\.css)$|:$|^$' | sed 's/\.tsx\?$//' | sort > /tmp/slib-actual.txt
grep -oE '^### [A-Za-z]+' docs/COMPONENTS.md | sed 's/^### //' | sort -u > /tmp/slib-documented.txt
diff /tmp/slib-actual.txt /tmp/slib-documented.txt
```

Expected: no differences. Any line only in `actual` is a missing entry; any line only in `documented` is a component that does not exist — remove it.

- [ ] **Step 5: Format and commit**

```bash
npx prettier --write docs/COMPONENTS.md && git add docs/COMPONENTS.md && git commit -m "docs: add reusable component catalog"
```

---

### Task 5: `docs/STYLEGUIDE.md` — code and visual style rules

**Files:**

- Create: `docs/STYLEGUIDE.md`
- Read first: `.prettierrc`, `.prettierignore`, `eslint.config.mjs`, `tsconfig.json`, `components.json`, `src/app/globals.css`, `postcss.config.mjs`, `src/utils/cn.ts`, `src/app/layout.tsx`

**Interfaces:**

- Consumes: component naming facts from `docs/COMPONENTS.md`.
- Produces: the style rules that `CLAUDE.md` summarises in ~10 lines. If Task 1's summary contradicts what is found here, fix `CLAUDE.md` in this task's commit.

- [ ] **Step 1: Read the design tokens**

```bash
cat src/app/globals.css
```

Record every CSS custom property: colour tokens, radius, and the font variables wired up in `src/app/layout.tsx` (`--font-geist-sans`, `--font-geist-mono`, `--font-ibm-plex-sans`, `--font-ibm-plex-sans-condensed`, `--font-ibm-plex-mono`). Record the dark-mode mechanism actually used.

- [ ] **Step 2: Survey real file-naming practice**

```bash
find src/components -name "*.tsx" | sed 's#.*/##' | grep -cE '^[A-Z]'
find src/components -name "*.tsx" | sed 's#.*/##' | grep -cE '^[a-z]'
```

Report both counts honestly — the codebase mixes PascalCase (`Header.tsx`) and kebab/lowercase (`button.tsx`, shadcn convention). Document the actual split and the rule that follows from it, rather than inventing a single rule the code does not follow.

- [ ] **Step 3: Write `docs/STYLEGUIDE.md`**

Sections, target 150–250 lines:

1. **`## Formatting`** — the exact `.prettierrc` settings in a table, that `prettier-plugin-tailwindcss` sorts class names automatically, and that `npm run format` must be run manually because the pre-commit hook is not executable (see `CLAUDE.md`).
2. **`## Linting`** — `eslint-config-next` core-web-vitals + typescript. Call out the two deliberate relaxations with their consequence: `@typescript-eslint/no-explicit-any: "off"` means `any` is not flagged, and `react-hooks/set-state-in-effect: "off"` permits a pattern React normally warns about. State that `@typescript-eslint/no-unused-vars` is `"error"`.
3. **`## TypeScript rules`** — `strict`, `noUnusedLocals`, `noUnusedParameters`, `isolatedModules`, `moduleResolution: "bundler"`, target ES2017, alias `@/*`. Add the honest note that 81 `any` occurrences exist today and the direction of travel is to type new code properly.
4. **`## File and symbol naming`** — the measured split from Step 2, plus: components PascalCase in `.tsx`; hooks `use<Domain>.ts`; services `<domain>.service.ts`; types grouped by domain folder; every folder carries an `index.ts` barrel.
5. **`## Component template`** — a real component from this repo, unedited, shown as the reference shape, with a short annotation of each part (`"use client"` when needed, typed props, `cn()` usage, barrel export).
6. **`## Styling`** — Tailwind v4 through `@tailwindcss/postcss` with no `tailwind.config.*` file (configuration lives in `src/app/globals.css`); `cn()` from `src/utils/cn.ts` (`clsx` + `tailwind-merge`) for conditional classes; `class-variance-authority` for variants.
7. **`## Design tokens`** — table of the custom properties found in Step 1, with their role. Fonts table: family, CSS variable, weights loaded, from `src/app/layout.tsx`.
8. **`## Ant Design and shadcn/ui together`** — state the observed reality: both are in use. Give the practical guidance that a single screen should not mix a shadcn and an antd version of the same control, and mark `❓ NEEDS CONFIRMATION: is there an agreed migration direction between the two?`
9. **`## Accessibility minimums`** — only what is enforceable and true here: `eslint-plugin-jsx-a11y` ships with `next/core-web-vitals`; images go through `next/image` with the hostnames allowed in `next.config.ts`; interactive elements need accessible names. Do not claim an audit was performed.
10. Freshness footer. Trigger: _"Prettier, ESLint, TypeScript, or Tailwind configuration changes, or a design token is added."_

- [ ] **Step 4: Reconcile with `CLAUDE.md`**

Re-read the `## Conventions` and `## Do not` sections of `CLAUDE.md`. Every rule stated there must agree with this file. Fix `CLAUDE.md` if it drifted.

- [ ] **Step 5: Format and commit**

```bash
npx prettier --write docs/STYLEGUIDE.md CLAUDE.md && git add docs/STYLEGUIDE.md CLAUDE.md && git commit -m "docs: add style guide and reconcile CLAUDE.md conventions"
```

---

### Task 6: `README.md` — human entry point

**Files:**

- Create: `README.md`
- Read first: `package.json`, `Dockerfile`, `docker-compose.yml`, `.gitlab/main.yml.txt`, `.gitlab/.build.yml.txt`, `.gitlab/.deploy.yml.txt`, `next.config.ts`

**Interfaces:**

- Consumes: stack table and commands from `CLAUDE.md`; links to all other docs.
- Produces: nothing other docs depend on.

- [ ] **Step 1: Read the deployment configuration**

```bash
cat Dockerfile docker-compose.yml .gitlab/main.yml.txt .gitlab/.build.yml.txt .gitlab/.deploy.yml.txt
```

Record: Node 20 Alpine, three-stage build (`deps` → `builder` → `runner`), the three build args forwarded, `PORT=3000`, `HOSTNAME=0.0.0.0`, `CMD ["node", "server.js"]`, and what the compose file maps. **Record no credential or registry secret.**

- [ ] **Step 2: Write `README.md`**

Sections, target 120–180 lines:

1. **`# SLIB Journal`** — one-paragraph description of the platform.
2. **`## Features`** — bullet list derived from the actual routes: public article/edition/news/author browsing, an About section (about, author guidelines, editorial board, ethics policy), authenticated article submission with a staged review workflow, ORCID connection, notifications, payment/invoicing, plagiarism and AI-detection results, three-language UI.
3. **`## Screenshots`** — a placeholder heading with an HTML comment explaining where to add images. Do not fabricate image links.
4. **`## Tech stack`** — short bullet summary; link to `CLAUDE.md` for the full versioned table rather than duplicating it.
5. **`## Requirements`** — Node.js 20 (from the Dockerfile base image), npm (a `package-lock.json` is committed).
6. **`## Installation`**
   ```bash
   npm install
   ```
7. **`## Environment setup`** — instruct the reader to create `.env.local`, then give a fenced block of variable **names with empty or placeholder-descriptive right-hand sides only**:
   ```
   NEXT_PUBLIC_API_URL=
   NEXT_PUBLIC_FILE_URL=
   NEXT_PUBLIC_BILLING_URL=
   NEXT_PUBLIC_REDIRECT_URL=
   NEXT_PUBLIC_NOTIFICATION_FCM_SEGMENT=
   ```
   Add a line each on what the variable is for, and state that `.env*` is git-ignored and values must be obtained from the team. Note that no `.env.example` exists in the repository.
8. **`## Running`** — `npm run dev` (with the default port), `npm run build` + `npm start` for production.
9. **`## Scripts`** — table of the six npm scripts.
10. **`## Project structure`** — six-to-ten-line summary tree of `src/`; link to `CLAUDE.md` for the full map.
11. **`## Deployment`** — the Docker build/run commands with `--build-arg` placeholders (names only), the compose command, and a note that `output: "standalone"` in `next.config.ts` is what makes the runner stage work. Mention the GitLab CI files and that they currently carry a `.txt` extension.
12. **`## Contributing`** — Conventional Commits, and that contributors must run `npm run format` and `npm run build` themselves: a Husky pre-commit hook exists but is not executable, so it does not run.
13. **`## Documentation`** — table linking every doc file with a one-line description of who it is for.
14. **`## License`** — `❓ NEEDS CONFIRMATION: no license file is present; `package.json`marks the project`"private": true`.`
15. Freshness footer. Trigger: _"setup steps, scripts, or the deployment process change."_

- [ ] **Step 3: Verify no secrets**

```bash
grep -nE '=[^ \n]+' README.md | grep -E 'NEXT_PUBLIC_[A-Z_]+=.+'
```

Expected: no output — every `NEXT_PUBLIC_*` line must end at the `=`.

- [ ] **Step 4: Verify every documentation link resolves**

```bash
grep -oE '\]\(([A-Za-z0-9_./-]+\.md)\)' README.md | sed -E 's/^\]\((.*)\)$/\1/' | sort -u | while read -r f; do [ -f "$f" ] || echo "MISSING: $f"; done
```

Expected: only `LESSON.md` and `AGENTS.md` may be missing at this point (they are Tasks 7 and 8). Re-run this check in Task 9.

- [ ] **Step 5: Format and commit**

```bash
npx prettier --write README.md && git add README.md && git commit -m "docs: add README with setup, scripts, and deployment"
```

---

### Task 7: `AGENTS.md` — agent working protocol

**Files:**

- Create: `AGENTS.md`
- Read first: `CLAUDE.md` (just written), `.husky/pre-commit`, recent `git log`

**Interfaces:**

- Consumes: conventions and prohibitions from `CLAUDE.md` — reference them, do not restate them.
- Produces: the working protocol. Nothing depends on it.

- [ ] **Step 1: Confirm the commit convention from history**

```bash
git log --oneline -40
```

Record the scopes actually in use (`article-create`, `review-stage`, `technical-stage`, `modals`, `plagiarism-check`, `hooks`, `api`, `types`) and note honestly that a few bare `update` commits exist and are not the standard to follow.

- [ ] **Step 2: Write `AGENTS.md`**

Sections, target 120–180 lines:

1. **`## Read first`** — `CLAUDE.md`, then this file. State that this file covers _how to work_, while `CLAUDE.md` covers _what the project is_.
2. **`## Roles`** — table `Role | Does | Does not`: planner, implementer, reviewer. Note there is no tester role because no test suite exists.
3. **`## Task cycle`** — numbered: read the relevant files → restate the task and the plan → get approval for anything touching more than three files or any file in the restricted list → implement → `npm run lint` → `npm run build` → report what was verified and what was not.
4. **`## Verification without tests`** — the honest substitute: `npm run lint` and `npm run build` are the only automated gates. `npm run build` is the real type-check because `tsconfig.json` sets `noEmit`. Anything else must be verified by reading the code or running the app. Never claim a change works because it compiles.
5. **`## File permissions`** — three tables:
   - _Free to edit_: components, pages, hooks, services, types, locales, utils.
   - _Ask first_: `src/lib/api/client.ts`, `src/providers/index.tsx`, `src/app/layout.tsx`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `.prettierrc`, `Dockerfile`, `docker-compose.yml`, `.gitlab/*`, `.husky/*`, `package.json`.
   - _Never_: `.env*`, `package-lock.json` by hand, `node_modules/`, `.next/`.
6. **`## Splitting large tasks`** — split at the layer boundary (types → service → hook → component → route), one commit per layer, each independently buildable.
7. **`## Commits`** — Conventional Commits with the real scope list from Step 1; imperative mood. State the verified hook situation: `.husky/pre-commit` would run `npm run format` and `npm run build`, but it is committed non-executable and git skips it — **nothing is enforced at commit time**. The agent must therefore run `npm run lint` and `npm run build` itself before every commit. If the hook is ever made executable, commits become slow and fail on any type error; do not use `--no-verify` to get around that without asking.
8. **`## Context economy`** — the barrel files that answer most questions without reading every file: `src/lib/api/services/index.ts`, `src/lib/api/hooks/index.ts`, `src/types/index.ts`, `src/components/*/index.ts`, `src/utils/index.ts`. Skip `package-lock.json`, `src/locales/*.json` (read one key, not the file), `public/`.
9. **`## When to stop and ask`** — bullets: a change would touch a restricted file; the requirement conflicts with a documented convention; a fix requires adding a dependency; a translation key would be added to fewer than three locale files; the task implies deleting user-facing functionality.
10. **`## Reporting`** — state what was changed, what was verified and how, and what was not verified. No success claim without a command and its output.
11. Freshness footer. Trigger: _"the workflow, restricted-file list, or commit convention changes."_

- [ ] **Step 3: Verify the restricted-file list is accurate**

```bash
for f in src/lib/api/client.ts src/providers/index.tsx src/app/layout.tsx next.config.ts tsconfig.json eslint.config.mjs .prettierrc Dockerfile docker-compose.yml .husky/pre-commit package.json; do [ -f "$f" ] || echo "MISSING: $f"; done
```

Expected: no output.

- [ ] **Step 4: Format and commit**

```bash
npx prettier --write AGENTS.md && git add AGENTS.md && git commit -m "docs: add AGENTS.md working protocol"
```

---

### Task 8: `LESSON.md` — eight-lesson onboarding course

**Files:**

- Create: `LESSON.md`
- Read first: `src/app/(public)/articles/page.tsx`, `src/app/(public)/articles/[id]/page.tsx`, `src/lib/api/hooks/useArticle.ts`, `src/lib/api/services/article.service.ts`, `src/types/article-type/`, one component from `src/components/shared/`, `src/contexts/TranslationContext.tsx`

**Interfaces:**

- Consumes: `CLAUDE.md` (stack, commands), `docs/ARCHITECTURE.md` (diagrams), `docs/API.md` (endpoints), `docs/COMPONENTS.md` (props), `docs/STYLEGUIDE.md` (rules). Link to all of them; restate nothing.
- Produces: the onboarding path. Nothing depends on it.

- [ ] **Step 1: Trace one complete vertical slice**

```bash
cat "src/app/(public)/articles/[id]/page.tsx" src/lib/api/hooks/useArticle.ts src/lib/api/services/article.service.ts
```

Follow the chain: route file → hook call → service function → `apiClient` call → response type. Record the real function names and the real type names. This slice is the backbone of Lesson 4.

- [ ] **Step 2: Write `LESSON.md`**

Each lesson uses the same four-part shape: **Goal → Explanation → Real code from this repo (with path) → Exercise**. Target 350–500 lines total.

1. **`## Lesson 1 — What this product does`** — the user journey: a visitor browses articles/editions/news → registers → submits an article → the submission moves through the workflow stages → publication. The stage order is established by the `StageType` enum in `src/types/article-type/userApplicationType.ts`: Submission (0) → TechnicalReview (10) → Review (20) → Payment (30) → Final (40). Use that order — an earlier draft of this plan had it wrong. Map each stage to its directory under `src/components/` and link to the diagram in `docs/ARCHITECTURE.md` rather than redrawing it. Exercise: open the running app and list which routes are reachable without logging in.
2. **`## Lesson 2 — Running it locally`** — clone, `npm install`, create `.env.local` (names only, link to `README.md`), `npm run dev`. Include the two most likely first surprises: a missing `NEXT_PUBLIC_API_URL` silently falls back to `localhost:8080` (so the app loads but every request fails), and nothing checks your code at commit time because the Husky hook is not executable — run `npm run lint` and `npm run build` yourself. Exercise: start the app and load the home page.
3. **`## Lesson 3 — Folder structure and why`** — walk `src/` directory by directory, explaining the responsibility of each. Link to `docs/ARCHITECTURE.md` for the layer diagram. Exercise: given three change requests (change a button colour, add a filter to the article list, add a new API call), name the file each starts in.
4. **`## Lesson 4 — One page end to end`** — the traced slice from Step 1, in order, with a real snippet at each hop and its path: the route file, the hook, the service, `apiClient`, the response type. Explain what React Query does between the hook and the component. Exercise: trace the news detail page (`src/app/(public)/news/[id]/page.tsx`) the same way and write down its five hops.
5. **`## Lesson 5 — Writing a component`** — take one real component from `src/components/shared/` and rebuild it step by step: typed props, `cn()` for classes, translation keys instead of literals, barrel export. Link to `docs/COMPONENTS.md` and `docs/STYLEGUIDE.md`. Exercise: add a variant to an existing `ui/` component using `class-variance-authority` and use it on one page.
6. **`## Lesson 6 — State and data fetching`** — the split: React Query for server data (with the real defaults from `src/lib/api/queryClient.ts`), Redux for the journal and assign-author slices, contexts for auth/theme/language. Show a real `useQuery` and a real `useMutation` from the hooks folder, including how the query key is built and how invalidation is done. Exercise: name which of the three state homes a given piece of data belongs in, for five examples.
7. **`## Lesson 7 — Styling and design tokens`** — Tailwind v4 with configuration in `src/app/globals.css`, the token list, the five loaded font families, `cn()`, and the Ant Design/shadcn coexistence. Link to `docs/STYLEGUIDE.md`. Exercise: restyle one component using only existing tokens — no new hex values.
8. **`## Lesson 8 — Your first task`** — a concrete, small, real task: add a new field to an existing detail page, sourced from an endpoint already present in `docs/API.md`. Spell out the steps against the feature checklist in `CLAUDE.md`. Follow with a completion checklist:
   - [ ] Types added or extended in `src/types/`
   - [ ] Service function added and exported from the barrel
   - [ ] Hook added and exported from the barrel
   - [ ] Component reads data from the hook, not from `axios`
   - [ ] All user-facing text added to `uz.json`, `ru.json`, **and** `en.json`
   - [ ] No new `: any`
   - [ ] `npm run lint` passes
   - [ ] `npm run build` passes
   - [ ] Commit message follows Conventional Commits
9. Freshness footer. Trigger: _"the traced example path changes, or the onboarding steps change."_

- [ ] **Step 3: Verify every snippet matches the current source**

For each code block in `LESSON.md`, open the cited file and confirm the snippet is present and unmodified apart from trimming. A snippet that has drifted from the source is worse than no snippet — fix it.

- [ ] **Step 4: Verify paths and format**

```bash
grep -oE '`src/[A-Za-z0-9_./()\[\]-]+`' LESSON.md | tr -d '`' | sort -u | while read -r p; do [ -e "$p" ] || echo "MISSING: $p"; done
npx prettier --write LESSON.md
```

Expected: no `MISSING:` lines.

- [ ] **Step 5: Commit**

```bash
git add LESSON.md && git commit -m "docs: add LESSON.md onboarding course"
```

---

### Task 9: Cross-document verification

**Files:**

- Modify: any of the eight files that fail a check.

**Interfaces:**

- Consumes: all eight files.
- Produces: the final report.

- [ ] **Step 1: Verify every internal link resolves**

```bash
grep -rhoE '\]\(([A-Za-z0-9_./-]+\.md)\)' CLAUDE.md AGENTS.md README.md LESSON.md docs/*.md | sed -E 's/^\]\((.*)\)$/\1/' | sort -u
```

Check each result exists from the linking file's directory. Links inside `docs/*.md` pointing at root files need a `../` prefix — verify this specifically, it is the most common error.

- [ ] **Step 2: Verify no file leaks a secret**

```bash
grep -rnE '(NEXT_PUBLIC_[A-Z_]+=[^ \n`]+|Bearer [A-Za-z0-9]{8,}|-----BEGIN)' CLAUDE.md AGENTS.md README.md LESSON.md docs/*.md
```

Expected: no output. Any hit must be removed before proceeding.

- [ ] **Step 3: Verify formatting is clean**

```bash
npx prettier --check CLAUDE.md AGENTS.md README.md LESSON.md docs/*.md
```

Expected: all files pass. Run `npx prettier --write` on any that do not, then re-check.

- [ ] **Step 4: Collect every open question**

```bash
grep -rn "NEEDS CONFIRMATION" CLAUDE.md AGENTS.md README.md LESSON.md docs/*.md
```

Consolidate the list into the `## Open questions` section of `CLAUDE.md` so there is one place to answer them, keeping the in-place markers where they are.

- [ ] **Step 5: Verify the single-source-of-truth rule held**

Confirm that the dependency-version table appears only in `CLAUDE.md`, and that the endpoint inventory appears only in `docs/API.md`. If either was duplicated, replace the copy with a link.

- [ ] **Step 6: Commit and report**

```bash
git add -A && git commit -m "docs: cross-document verification and open-question consolidation"
```

Then produce a final report for the user containing:

- A table of the eight created files with line counts (`wc -l`).
- The consolidated `❓ NEEDS CONFIRMATION` list.
- Top five improvement recommendations for the project, drawn only from what was actually observed while reading the code.

---

## Self-Review

**Spec coverage:** All eight deliverables in the spec have a task (Tasks 1–8), and the spec's constraints are enforced as Global Constraints plus per-task verification steps. The single-source-of-truth map is checked in Task 9 Step 5. Every "known rough edge" from the spec is assigned a home: the missing `organization` barrel export (Tasks 1 and 3), 81 `any` occurrences (Tasks 1 and 5), no test suite (Tasks 1 and 7), `.gitlab/*.yml.txt` (Tasks 1 and 6), no `.env.example` (Task 6), hardcoded `lang="uz"` (Tasks 1 and 2).

**Placeholder scan:** No `TBD` or `TODO`. Each verification step names an exact command and its expected output. The `❓ NEEDS CONFIRMATION` markers are deliberate spec-mandated output, not plan placeholders.

**Naming consistency:** File paths, service names, and hook names used across tasks match what was read from the repository: `articleService` / `useArticle` / `article.service.ts`, `src/lib/api/client.ts`, `src/providers/index.tsx`, `src/lib/api/queryClient.ts`.

---

_Last updated: 2026-08-03_
_Update this plan when the documentation scope changes or a task's verification command stops matching the repository._
