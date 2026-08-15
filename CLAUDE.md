# CLAUDE.md

This is the first file to read at the start of every agent session on this repository. It is
the canonical home for the tech-stack table, the command table, and the folder map — the other
documentation files (`README.md`, `AGENTS.md`, `LESSON.md`, `docs/*.md`) link back here instead
of repeating these facts.

## What this project is

`slib-journal` is a scientific-journal platform for submitting, reviewing, and publishing
academic articles. It serves two audiences: anonymous public readers browsing journals/articles,
and authenticated authors and staff moving articles through a multi-stage submission pipeline
(submission, technical review, review, payment, final — see
[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the authoritative order). The project is in
active development and currently has no automated test suite.

## Tech stack

| Layer                      | Technology              | Version  | Used for                                          |
| -------------------------- | ----------------------- | -------- | ------------------------------------------------- |
| Framework                  | Next.js                 | 16.1.6   | App Router, SSR/SSG, API routes, standalone build |
| UI library                 | React                   | 19.2.3   | Component rendering                               |
| Language                   | TypeScript              | ^5       | Static typing across `src/`                       |
| Server state               | `@tanstack/react-query` | ^5.100.9 | Data fetching, caching, mutations                 |
| Client state               | `@reduxjs/toolkit`      | ^2.11.2  | Global client-side state (`src/redux`)            |
| HTTP client                | `axios`                 | ^1.13.4  | All backend calls, via `apiClient`                |
| Component library          | `antd`                  | ^6.3.0   | Complex UI widgets (tables, forms, uploads)       |
| Component primitives       | `radix-ui`              | ^1.4.3   | shadcn/ui component primitives                    |
| Styling                    | `tailwindcss`           | ^4       | Utility-first CSS, design tokens                  |
| Forms                      | `react-hook-form`       | ^7.71.1  | Form state and validation wiring                  |
| Schema validation          | `zod`                   | ^4.3.6   | Form/schema validation with `react-hook-form`     |
| Notifications/auth support | `firebase`              | ^11.10.0 | Push notifications (FCM)                          |
| Tests                      | none                    | —        | No test tooling is installed                      |

Source: `package.json`.

## Quick start

```bash
npm install
```

```bash
npm run dev
```

A `.env.local` file with `NEXT_PUBLIC_API_URL` is required for the app to talk to a real backend,
and `NEXT_PUBLIC_JOURNAL_ID` picks which journal to load while developing locally.
Without it, `src/lib/api/client.ts` falls back to `http://localhost:8080/api`.

## Commands

| Command                | What it does                      | When to use                               |
| ---------------------- | --------------------------------- | ----------------------------------------- |
| `npm run dev`          | Starts the Next.js dev server     | Local development                         |
| `npm run build`        | Production build (`next build`)   | Before shipping; also type-checks the app |
| `npm start`            | Runs the built app (`next start`) | Serving a production build locally        |
| `npm run lint`         | Runs ESLint (`eslint`)            | Before committing                         |
| `npm run format`       | Formats all files with Prettier   | Before committing                         |
| `npm run format:check` | Checks formatting without writing | CI-style verification                     |
| `prepare`              | Runs `husky` (installs git hooks) | Automatic, via `npm install`              |

**The pre-commit hook is active.** `package.json` has `"prepare": "husky"`, so `npm install` runs
husky 9's install step, which points `core.hooksPath` at a generated `.husky/_/` directory and
writes an executable shim there for every hook name. That shim (`.husky/_/pre-commit`) only checks
that the tracked `.husky/pre-commit` file **exists**, then runs it with `sh -e` — the tracked
file's own permission bits are never consulted, so its mode `100644` (verified with
`git ls-files -s .husky/pre-commit`) does not disable it. Consequence: on any ordinary clone where
`npm install` has completed, **every commit runs `npm run format` then a full `npm run build`** —
formatting and the type-check ARE enforced automatically, and commits are correspondingly slow and
will fail on any type error.

❓ NEEDS CONFIRMATION: is running a full production build on every commit the intended tradeoff, or
should the hook be scoped down (e.g. lint/format only, build left to CI)?

## Folder map

```
src/
├── app/                # Next.js App Router: routes, layouts, API routes
│   ├── (profile)/      # Authenticated author/staff route group
│   ├── (public)/       # Public-facing route group
│   ├── api/            # Next.js API routes (e.g. auth cookie handling)
│   └── auth/           # Auth-related pages
├── assets/             # Static images and icons bundled into the app
│   ├── connected-systems/
│   └── image/
├── components/         # React components
│   ├── (profile)/      # Components scoped to the profile route group
│   ├── (public)/       # Components scoped to the public route group
│   ├── alert-component/
│   ├── auth/
│   ├── final-stage/    # Final article-stage UI
│   ├── forms/
│   ├── layouts/
│   ├── modals/
│   ├── payment-stage/  # Payment article-stage UI
│   ├── plagiarism-check/
│   ├── profile/
│   ├── review-stage/   # Review article-stage UI
│   ├── shared/         # Reusable, cross-feature components
│   ├── system/         # App-wide singletons (notifications, title, etc.)
│   ├── table/
│   ├── technical-stage/ # Technical article-stage UI
│   └── ui/              # shadcn/ui primitives
├── constants/           # App-wide constants (env URLs, etc.)
├── contexts/             # React Context providers (Auth, Translation, Theme)
├── lib/                  # Core application logic
│   ├── api/               # apiClient, services, hooks, queryClient
│   ├── firebase/          # Firebase/FCM setup
│   ├── notification/      # Notification helpers
│   └── validations/       # Zod schemas
├── locales/              # Translation JSON files (uz, ru, en)
├── providers/             # App-wide provider composition (`Providers`)
├── redux/                 # Redux Toolkit store
│   ├── reducers/
│   └── selectors/
├── types/                 # Shared TypeScript types, one folder per domain (see exception below)
│   ├── article-type/
│   ├── auth-type/
│   ├── author-type/
│   ├── common-type/
│   ├── edition-type/
│   ├── file-upload/
│   ├── journal-type/
│   ├── news-type/
│   ├── organization/
│   ├── user-type/
│   ├── notification-api.ts   # loose files, not a domain folder — see exception below
│   ├── notification-type.ts
│   └── notification-ui.ts
├── utils/                 # Utility functions (cn, storage, TokenService, ...)
└── proxy.ts               # Route guard (Next.js 16's renamed middleware; no middleware.ts
                            # exists) — redirects unauthenticated visitors away from
                            # /profile, /article-create, /my-applications, /notifications
```

**Exception to "one folder per domain":** `notification-api.ts`, `notification-type.ts`, and
`notification-ui.ts` live directly under `src/types/` as loose files, not inside a
`notification-type/` domain folder, and are imported by direct path (e.g.
`@/types/notification-ui`), not through a barrel.

## Where to change what

| I want to change…                        | Go to…                                                  |
| ---------------------------------------- | ------------------------------------------------------- |
| A backend call                           | `src/lib/api/services/<domain>.service.ts`              |
| How a call is cached/refetched           | `src/lib/api/hooks/use<Domain>.ts`                      |
| Global request/response behaviour        | `src/lib/api/client.ts`                                 |
| React Query defaults                     | `src/lib/api/queryClient.ts`                            |
| A URL/route                              | `src/app/(public)/…` or `src/app/(profile)/…`           |
| Provider order                           | `src/providers/index.tsx`                               |
| Any user-facing text                     | `src/locales/uz.json`, `ru.json`, `en.json` (all three) |
| A reusable component                     | `src/components/ui/` or `src/components/shared/`        |
| Design tokens                            | `src/app/globals.css`                                   |
| Shared types                             | `src/types/<domain>/`                                   |
| Which component a design variant renders | `src/components/(public)/variants/registry.ts`          |

## Design variants (`classic` / `pro`)

One build serves every journal: `journal.service.ts` resolves the config from the request's
hostname, so `conf.type` is a **runtime** value and a variant can never be a separate app or
build. The public site therefore picks its components at render time:

- `JournalType` (`src/types/journal-type/journalType.ts`) lists the variants; `conf.type`
  itself stays a plain `string`, because the backend may send anything.
- `resolveJournalType()` (`src/lib/journal-variant.ts`) narrows it, honours the dev-only
  `NEXT_PUBLIC_JOURNAL_TYPE` override, and falls back to `classic`.
- `variantRegistry` (`src/components/(public)/variants/registry.ts`) maps each variant to its
  components; routes render `VariantHeader` / `VariantFooter` / `VariantHome` instead of
  importing a design directly.
- Data stays out of variant components — shared hooks (`useHomeData`) and shared sections are
  used by both designs, so a fix lands once. Only markup lives under `src/components/(public)/pro/`.
- Token-level differences go through `<html data-journal-type>` (`globals.css`, or Tailwind's
  `data-[journal-type=pro]:` variant) rather than a second component.

Known gap: the variant resolves client-side, so a pro domain paints the classic shell briefly on
a cold load. Resolve the config server-side from the request Host before pro ships on its own
domain.

## Conventions

- **Import alias `@/*`** resolves to `./src/*` (`tsconfig.json`):

  ```ts
  import { TokenService } from "@/utils";
  ```

- **Barrel exports at every layer.** Example, `src/lib/api/services/index.ts`:

  ```ts
  export { authService } from "./auth.service";
  export { journalService } from "./journal.service";
  export { editionService } from "./edition.service";
  ```

- **Service naming:** camelCase object exports, e.g. `articleService`, `authService` (see
  `src/lib/api/services/index.ts`).

- **Hook naming:** `use<Domain>`, re-exported with `export *` from `src/lib/api/hooks/index.ts`:

  ```ts
  export * from "./useAuth";
  export * from "./useJournal";
  export * from "./useArticle";
  ```

- **Class merging via `cn()`** from `src/utils/cn.ts`:

  ```ts
  import { clsx, type ClassValue } from "clsx";
  import { twMerge } from "tailwind-merge";

  export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
  }
  ```

- **Conventional Commits**, confirmed from `git log --oneline`:
  `feat(review-stage): render reviewers table in review stage`,
  `fix(modals): guard null name/annotation in resubmit modal instead of casting`,
  `docs: correct pre-commit hook claims — hook is tracked non-executable`.

## Adding a feature

1. Add or extend types in `src/types/<domain>/`, export from that folder's `index.ts` (notification
   types are the one exception — add to the relevant loose `src/types/notification-*.ts` file and
   import it by direct path instead).
2. Add the call to `src/lib/api/services/<domain>.service.ts` using `apiClient`.
3. Export the service from `src/lib/api/services/index.ts`.
4. Add a `useQuery`/`useMutation` hook in `src/lib/api/hooks/use<Domain>.ts`.
5. Export the hook from `src/lib/api/hooks/index.ts`.
6. Build the component under the matching `src/components/` group.
7. Add the route under the correct `src/app/` route group.
8. Add translation keys to **all three** files in `src/locales/`.
9. Run `npm run lint` and `npm run build`.

## Do not

- **Do not call `axios` or `fetch` directly** — always use `apiClient` from `src/lib/api`, or the
  refresh/anonymous-token logic in `src/lib/api/client.ts` is bypassed.
- **Do not hardcode user-facing strings** — use the translation context; missing keys in one
  locale cause silent gaps for that language.
- **Do not add new `: any` type annotations or `as any` casts.** `grep -rn ": any" src | wc -l` →
  60 and `grep -rn "as any" src | wc -l` → 21 already exist in `src/` — 81 matching _lines_ (some
  lines carry more than one occurrence: `grep -rno ": any" src | wc -l` → 63 actual occurrences,
  plus 21 for `as any` since none of those lines repeat it, for 84 explicit-any escapes in total).
  `@typescript-eslint/no-explicit-any` is set to `"off"` in `eslint.config.mjs`, so the linter
  will **not** catch new ones of either form. `as any` is the more dangerous of the two, since it
  overrides an existing type instead of merely annotating an untyped value.
- **Do not commit `.env*`** — ignored by `.gitignore` (`.env*` entry).
- **Do not edit the interceptor logic in `src/lib/api/client.ts`** without explicit approval.
- **Do not leave unused variables or parameters** — `noUnusedLocals`/`noUnusedParameters` in
  `tsconfig.json` plus `"@typescript-eslint/no-unused-vars": "error"` in `eslint.config.mjs` will
  fail the build, and `npm run build` type-checks the whole app.

## Pitfalls

- `src/lib/api/client.ts` skips the `Authorization` header for requests whose URL includes
  `/journal-config`.
- The same file (`src/lib/api/client.ts`) cancels `/user/profile` requests when no token is
  present, via `axios.Cancel`.
- Anonymous users are tracked with the `x-anonymous-token` header, read from responses and
  replayed on subsequent requests (`src/lib/api/client.ts`).
- 401 refresh is single-flight, guarded by `isRefreshing` and a `failedQueue` array
  (`src/lib/api/client.ts`); a failed refresh clears tokens and hard-redirects to `/`.
- `next.config.ts` allows images only from four hostnames (`api-journal.sciencelib.uz`,
  `journal.sciencelib.uz`, `dev-s3.ilmiy1.uz`, `storage.slib.uz`); a new image host must be added
  there.
- `output: "standalone"` in `next.config.ts` is required by `Dockerfile` (it copies
  `.next/standalone`) — do not remove it.
- `src/app/layout.tsx` hardcodes `lang="uz"` on the `<html>` element even though the app supports
  uz/ru/en via `src/locales/`.
- GitLab CI files are stored as `.gitlab/main.yml.txt`, `.gitlab/.build.yml.txt`,
  `.gitlab/.deploy.yml.txt`. ❓ NEEDS CONFIRMATION: is the `.txt` extension intentional (pipeline
  disabled) or an accident?

## Environment variables

| Name                                       | Purpose                                                   | Where read                                                                                                 |
| ------------------------------------------ | --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_JOURNAL_ID`                   | Journal to load outside production; falls back to `115`   | `src/constants/common.ts` (exported as `GLOBAL_JOURNAL_ID`)                                                |
| `NEXT_PUBLIC_JOURNAL_TYPE`                 | Design variant override (`classic`/`pro`), dev-only       | `src/lib/journal-variant.ts` (exported as `JOURNAL_TYPE_OVERRIDE`)                                         |
| `NEXT_PUBLIC_API_URL`                      | Base URL for backend API calls                            | `src/lib/api/client.ts`, `src/constants/envUrl.ts`, and others                                             |
| `NEXT_PUBLIC_BILLING_URL`                  | Base URL for the payment/billing service                  | `src/lib/api/services/payment.service.ts`                                                                  |
| `NEXT_PUBLIC_FILE_URL`                     | Base URL for file/asset storage                           | `src/constants/envUrl.ts`                                                                                  |
| `NEXT_PUBLIC_FIREBASE_API_KEY`             | Firebase web config: `apiKey`                             | `src/lib/firebase/config.ts` (`getFirebaseWebConfig()`)                                                    |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`         | Firebase web config: `authDomain`                         | `src/lib/firebase/config.ts` (`getFirebaseWebConfig()`)                                                    |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID`          | Firebase web config: `projectId`                          | `src/lib/firebase/config.ts` (`getFirebaseWebConfig()`)                                                    |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`      | Firebase web config: `storageBucket`                      | `src/lib/firebase/config.ts` (`getFirebaseWebConfig()`)                                                    |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Firebase web config: `messagingSenderId`                  | `src/lib/firebase/config.ts` (`getFirebaseWebConfig()`)                                                    |
| `NEXT_PUBLIC_FIREBASE_APP_ID`              | Firebase web config: `appId`                              | `src/lib/firebase/config.ts` (`getFirebaseWebConfig()`)                                                    |
| `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID`      | Firebase web config: `measurementId`                      | `src/lib/firebase/config.ts` (`getFirebaseWebConfig()`)                                                    |
| `NEXT_PUBLIC_FIREBASE_VAPID_KEY`           | Firebase Cloud Messaging VAPID key for push notifications | `src/lib/firebase/config.ts` (`getFirebaseVapidKey()`)                                                     |
| `NEXT_PUBLIC_NOTIFICATION_FCM_SEGMENT`     | Firebase Cloud Messaging segment identifier               | `src/lib/firebase/config.ts` (`getNotificationFcmSegment()`)                                               |
| `NEXT_PUBLIC_REDIRECT_URL`                 | Redirect target URL used by the journal flow              | `src/constants/envUrl.ts` (exported as `REDIRECT_URL_JOURNAL`; no consumers found elsewhere in `src/`)     |
| `NEXT_PUBLIC_ROI_URI`                      | ROI resolver base URL, used to link a bare ROI code       | `src/constants/envUrl.ts` (as `ROI_URI`), consumed by `src/utils/identifierUrl.ts`                         |
| `NEXT_PUBLIC_DOI_URI`                      | DOI resolver base URL; falls back to `https://doi.org/`   | `src/constants/envUrl.ts` (as `DOI_URI`), consumed by `src/utils/identifierUrl.ts`                         |
| `NODE_ENV`                                 | Standard Node environment flag (dev/production checks)    | `src/app/api/auth/cookies.ts`, `src/providers/QueryProvider.tsx`, `src/lib/api/queryClient.ts`, and others |

Names only — no values are recorded here or should ever be committed. `Dockerfile` forwards all 16
`NEXT_PUBLIC_*` variables as build args, and `docker-compose.yml` passes the same 16 through from
the host (`Dockerfile`, `docker-compose.yml`). Verified by counting `^ARG NEXT_PUBLIC` /
`^ENV NEXT_PUBLIC` in `Dockerfile` and the `args:` entries in `docker-compose.yml` — the previous
count of 13 recorded here was already understated before `ROI`/`DOI` were added.

## Open questions

Consolidated from every `❓ NEEDS CONFIRMATION` marker across the eight-file documentation set;
the in-place markers remain where they were found.

- ❓ NEEDS CONFIRMATION: is running a full production build on every commit (what the active
  pre-commit hook actually does — see "Commands" above) the intended tradeoff, or should the hook
  be scoped down? (`CLAUDE.md`)
- ❓ NEEDS CONFIRMATION: is the `.txt` extension on `.gitlab/main.yml.txt`,
  `.gitlab/.build.yml.txt`, and `.gitlab/.deploy.yml.txt` intentional (pipeline disabled) or an
  accident? (`CLAUDE.md`)
- ❓ NEEDS CONFIRMATION: no license file is present; `package.json` marks the project
  `"private": true` — is that intentional, or is a license missing? (`README.md`)
- ❓ NEEDS CONFIRMATION: `antd` and shadcn/ui (`@/components/ui`) coexist at comparable scale (45
  vs. 57 files) with no sign either is being phased out — is there an agreed migration direction
  between the two, and which library is preferred for new components going forward? (same
  question, asked in both `docs/STYLEGUIDE.md` and `docs/COMPONENTS.md`)
- ❗ BACKEND WORK NEEDED: an expired journal is blocked in the UI only. `/journal-config` reports
  `is_active: false` (or `code: 4004`) and `SubscriptionGate` swaps the site for
  `SubscriptionExpiredPage`, but the content endpoints — article list/detail, editions, authors —
  still serve that journal's data. Anyone calling the API directly, or clearing the client state,
  gets the content of a journal that has not paid. The durable fix belongs in the backend: refuse
  content for a journal whose config is inactive. (`src/lib/api/services/journal.service.ts`)

## More documentation

- [README.md](README.md) — project overview and setup for humans
- [AGENTS.md](AGENTS.md) — agent-specific operating rules
- [LESSON.md](LESSON.md) — lessons learned during development
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — system architecture, article workflow
- [docs/API.md](docs/API.md) — backend endpoint inventory
- [docs/COMPONENTS.md](docs/COMPONENTS.md) — component catalog
- [docs/STYLEGUIDE.md](docs/STYLEGUIDE.md) — styling and design-token conventions

---

_Last updated: 2026-08-03_
_Update this file when: the stack, folder layout, or feature workflow changes._
