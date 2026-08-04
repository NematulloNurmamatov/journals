# LESSON.md

An eight-lesson course for a developer who just cloned `slib-journal` and has never seen the
codebase. Every other file in this documentation set (`CLAUDE.md`, `README.md`, `AGENTS.md`,
`docs/ARCHITECTURE.md`, `docs/API.md`, `docs/COMPONENTS.md`, `docs/STYLEGUIDE.md`) answers "what
is X?" — this file answers "how do I get from zero to shipping my first real change?" It links to
those files constantly instead of repeating them; read this file with them open in another tab.

Each lesson has the same shape: **Goal → Explanation → Real code from this repo → Exercise**.
Every code block below is copied from the file it cites — open the file at the given path (and
line numbers, where given) to see it in context.

---

## Lesson 1 — What this product does

**Goal:** understand the product from a user's point of view before touching any code.

**Explanation**

`slib-journal` is a scientific-journal platform. Two kinds of people use it:

- **Anonymous readers** browse journals, articles, editions, and news without logging in.
- **Authenticated authors** register, submit an article to a journal, and watch it move through a
  fixed sequence of review stages until it is published.

The stage sequence is not a guess — it is defined by the `StageType` enum, and the UI order
follows the same numbering:

```ts
// src/types/article-type/userApplicationType.ts:4-10
export enum StageType {
  Submission = 0,
  TechnicalReview = 10,
  Review = 20,
  Payment = 30,
  Final = 40,
}
```

So the real order is: **Submission → Technical review → Review → Payment → Final.** All five are
switch cases in `MyApplicationDetail`
(`src/components/(profile)/profile/my-applications/MyApplicationDetail.tsx:21-54`); four of the
five then delegate to a dedicated top-level directory under `src/components/`, but Submission does
not — its stage component lives next to the other four, one level down:

| Stage            | Renders from                                                                                                                                                                                                                    |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Submission       | `ApplicationInfoStage`, `src/components/(profile)/profile/my-applications/components/stages/ApplicationInfoStage.tsx` (composes sibling components from `.../my-applications/components/`, not a dedicated top-level directory) |
| Technical review | `src/components/technical-stage/` (plus plagiarism results from `src/components/plagiarism-check/`)                                                                                                                             |
| Review           | `src/components/review-stage/`                                                                                                                                                                                                  |
| Payment          | `src/components/payment-stage/`                                                                                                                                                                                                 |
| Final            | `src/components/final-stage/`                                                                                                                                                                                                   |

Do not redraw this — the full flow, including the `MyApplicationDetail` switch statement that
picks which stage component to render, is already diagrammed in
[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) under "Article workflow." Read that section now.

**Exercise:** run the app (see Lesson 2) and, without logging in, click around. Write down every
route you can reach — you should land on the `(public)` route group described in
[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) under "Route groups." Confirm your list against that
section.

---

## Lesson 2 — Running it locally

**Goal:** get the dev server running and know the two mistakes that trip up almost everyone on day
one.

**Explanation**

```bash
git clone <repo-url>
cd journals
npm install
```

You need a `.env.local` file at the repo root. [README.md](README.md)'s "Environment setup"
section lists every variable name — copy the block from there, it is not repeated here, and no
value is ever written down in any of these documents.

```bash
npm run dev
```

Two surprises to expect:

1. **A missing `NEXT_PUBLIC_API_URL` does not crash the app — it fails silently.** The app boots,
   pages render, and every network call quietly points at a local backend that probably isn't
   running:

   ```ts
   // src/lib/api/client.ts:9-10
   // Next.js environment variables
   const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api";
   ```

   If the home page loads but every list stays empty or every request errors, this is the first
   thing to check.

2. **Every commit already runs `npm run format` and a full `npm run build` for you.**
   `package.json`'s `"prepare": "husky"` script installs a git hook on `npm install`; the tracked
   `.husky/pre-commit` file's mode `100644` (verified with `git ls-files -s .husky/pre-commit`)
   does not disable it — husky invokes the file with `sh -e` regardless of its permission bits. The
   surprise is the opposite of what you might expect: commits are slow, and any type error blocks
   the commit outright. You can still run the checks yourself for a faster feedback loop while
   iterating:

   ```bash
   npm run lint
   npm run build
   ```

   `npm run build` is not just a build — `tsconfig.json` sets `"noEmit": true`, so `next build` is
   also the only type-check this project has. There is no test suite to fall back on either.

**Exercise:** start the dev server and load the home page in a browser. If it loads but looks
empty or every request fails, check whether `NEXT_PUBLIC_API_URL` is set in your `.env.local` —
that is the fallback from point 1 above, in action.

---

## Lesson 3 — Folder structure and why

**Goal:** know which directory owns which responsibility, so you stop guessing where to look.

**Explanation**

`src/` is organized by architectural layer, not by feature. Walking it top to bottom:

- **`app/`** — Next.js App Router. Route files only (`page.tsx`, `layout.tsx`, route handlers under
  `app/api/`). Route files in this codebase are thin: they import a component and render it, they
  do not fetch data themselves (see Lesson 4).
- **`components/`** — all React components, split into route-scoped groups
  (`(public)/`, `(profile)/`), per-workflow-stage groups (`technical-stage/`, `review-stage/`,
  `payment-stage/`, `final-stage/`), and two reusable tiers: `ui/` (shadcn/Radix primitives) and
  `shared/` (composed, cross-feature components).
- **`lib/api/`** — everything network-related: `client.ts` (the one Axios instance, `apiClient`),
  `services/` (one file per backend domain, raw `apiClient` calls), `hooks/` (React Query wrappers
  around the services), and `queryClient.ts` (cache defaults).
- **`types/`** — one folder per domain (`article-type/`, `journal-type/`, …), each with an
  `index.ts` barrel. Exception: `notification-api.ts`, `notification-type.ts`, and
  `notification-ui.ts` are loose files directly under `src/types/`, imported by direct path
  (e.g. `@/types/notification-ui`) rather than through a domain folder.
- **`contexts/`** — three React Contexts: `AuthContext`, `ThemeContext`, `TranslationContext`.
- **`redux/`** — two Redux Toolkit slices (`reducers/journal.ts`, `reducers/assignAuthor.ts`), the
  store in `reduxStorage.ts`, both re-exported from `index.ts`.
- **`locales/`** — `uz.json`, `ru.json`, `en.json`. All user-facing text lives here, never inline.
- **`providers/`** — composes every context/provider/query-client into one tree, mounted once in
  `app/layout.tsx`.
- **`utils/`** — small helpers: `cn()` for class merging, `TokenService`, formatters.

This is a summary to get you moving — the annotated version with every subdirectory is
[CLAUDE.md](CLAUDE.md)'s "Folder map," and the layer diagram (how these pieces call each other) is
in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) under "Layers." Read both before Lesson 4.

**Exercise:** for each change request below, name the one file you would open _first_:

1. Change the color of a button.
2. Add a filter to the article list.
3. Add a new API call for a domain that doesn't have one yet.

Check your answers against the "Where to change what" table in [CLAUDE.md](CLAUDE.md) — it covers
all three.

---

## Lesson 4 — One page end to end

**Goal:** trace one real request from URL to rendered pixels, so "how does data get here" stops
being a mystery.

**Explanation**

We'll trace the article detail page, `/articles/[id]`. It has six hops: route file → client
component → hook → service → `apiClient` → response type.

**Hop 1 — the route file.** In this codebase, route files under `app/` are thin wrappers; the
async page component exists only to satisfy the App Router and immediately delegates to a
`"use client"` component:

```tsx
// src/app/(public)/articles/[id]/page.tsx
import ArticleDetail from "@/components/(public)/articles/ArticleDetail";

export default async function ArticlePage() {
  return <ArticleDetail />;
}
```

**Hop 2 — the client component calls the hook.** `ArticleDetail` reads the `id` from the URL with
Next's `useParams`, then hands it straight to a hook:

```text
// src/components/(public)/articles/ArticleDetail.tsx:25-28 (original 2-space indentation kept —
// this is inside the ArticleDetail component's function body, not top-level; fenced as text so
// the formatter doesn't re-indent it to look like a top-level statement)
  const { id } = useParams();
  const { locale, t } = useTranslation();
  const { data: response, isLoading, error } = useArticleDetail(id as string);
  const article = response?.data;
```

**Hop 3 — the hook wraps `useQuery`.** `useArticleDetail` builds a query key and points React
Query at the service function:

```ts
// src/lib/api/hooks/useArticle.ts:72-78
export const useArticleDetail = (id: string | number) => {
  return useQuery({
    queryKey: articleKeys.detail(id),
    queryFn: () => articleService.getArticleDetail(id),
    enabled: !!id,
  });
};
```

The query key comes from a shared key-builder object at the top of the same file:

```ts
// src/lib/api/hooks/useArticle.ts:10-15,43 (trimmed — myApplications through
// peerReviewerResults, lines 16-42, eleven more key-builders, omitted; the real object closes
// at line 43)
export const articleKeys = {
  all: ["articles"] as const,
  lists: () => [...articleKeys.all, "list"] as const,
  list: (params?: ArticleListParams) => [...articleKeys.lists(), params] as const,
  details: () => [...articleKeys.all, "detail"] as const,
  detail: (id: string | number) => [...articleKeys.details(), id] as const,
  // ...
};
```

**Hop 4 — the service makes the actual HTTP call.** `getArticleDetail` is a thin wrapper around
`apiClient`:

```ts
// src/lib/api/services/article.service.ts:75-78 (original 2-space indentation kept — this is a
// member of the `articleService` object literal, not a top-level statement)
  getArticleDetail: async (id: string | number): Promise<ArticleDetailResponse> => {
    const response = await apiClient.get<ArticleDetailResponse>(url.detail(id));
    return response.data;
  },
```

**Hop 5 — `apiClient` is one shared Axios instance**, created once with the base URL from Lesson 2
and request/response interceptors for auth tokens and refresh:

```ts
// src/lib/api/client.ts:13-19
const apiClient: AxiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 30000,
});
```

Every service in `src/lib/api/services/` calls through this same instance — see
[docs/API.md](docs/API.md) for the full endpoint inventory and the interceptor behaviour, and
[CLAUDE.md](CLAUDE.md)'s "Do not" section for why you should never call `axios` or `fetch`
directly.

**Hop 6 — the response type** shapes what the component gets back:

```ts
// src/types/article-type/articleType.ts:119-122
export interface ArticleDetailResponse {
  status: number;
  data: Article;
}
```

That's why Hop 2 reads `response?.data` — `response` is the whole `ArticleDetailResponse`, and the
article itself is `response.data`.

**What React Query does in between:** the hook doesn't fetch on every render. `useQuery` caches
the result under the key from Hop 3, dedupes concurrent calls to the same key, and, per the
defaults in `src/lib/api/queryClient.ts` (see Lesson 6), keeps that cached result "fresh" for 5
minutes before it will fetch again in the background. `isLoading`, `error`, and `data` in Hop 2 are
all read straight from that cache entry — the component never touches `apiClient` itself.

**Exercise:** trace the news detail page, `/news/[id]`, the same way, and write down its five
hops (route file, hook, service, `apiClient` call, response type — the component hop and the hook
hop happen to collapse into fewer files here, so you may end up with five instead of six). Start
from `src/app/(public)/news/[id]/page.tsx`.

---

## Lesson 5 — Writing a component

**Goal:** learn the shape a component in this codebase is expected to have, by rebuilding a real
one.

**Explanation**

Take `StatusBadge`, a small component from `src/components/shared/` that renders a workflow stage
name next to a colored status dot:

```tsx
// src/components/shared/StatusBadge.tsx:6-10
interface StatusBadgeProps {
  stage: number;
  status: number;
  className?: string;
}
```

```tsx
// src/components/shared/StatusBadge.tsx:68,73-76
export const StatusBadge: React.FC<StatusBadgeProps> = ({ stage, status, className = "" }) => {
  // ...
  return (
    <div
      className={`flex items-center justify-between gap-2 rounded-md border px-2 py-1 ${stageInfo.colors.bg} ${stageInfo.colors.text} ${stageInfo.colors.border} ${className}`}
    >
```

This already has the first ingredient: **typed props** via a named interface, not inline object
types. It is missing two things this codebase's conventions ask for, and it's worth seeing exactly
where, since [CLAUDE.md](CLAUDE.md) calls both out as rules ("Do not hardcode user-facing strings"
and — for classes — see [docs/STYLEGUIDE.md](docs/STYLEGUIDE.md)'s `cn()` guidance):

1. **No `cn()`.** The class string above is built with a raw template literal, not
   `cn(...)` from `src/utils/cn.ts`. `cn()` exists specifically so a caller-supplied `className`
   safely overrides internal classes (via `tailwind-merge`) instead of just concatenating; here a
   caller's `className` is appended, not merged, so it can't override a conflicting utility already
   in `stageInfo.colors`.

2. **Hardcoded literals instead of translation keys.** Look one level deeper — `getStageInfo`
   returns strings like `"Texnik ekspertiza"` and `"To'lov bosqichi"` directly, in Uzbek only, with
   no `useTranslation()` call anywhere in the file. That matters here specifically because the
   type file this component's own props come from already defines the labels this component
   should be using:

   ```ts
   // src/types/article-type/userApplicationType.ts:18-26
   export enum StageLabel {
     Submission = "myApplications.stages.submission",
     TechnicalReview = "myApplications.stages.technicalReview",
     PlagiarismCheck = "myApplications.stages.plagiarismCheck",
     Review = "myApplications.stages.review",
     Payment = "myApplications.stages.payment",
     Final = "myApplications.stages.final",
     Unknown = "myApplications.stages.unknown",
   }
   ```

   Those keys already resolve in all three locale files (`myApplications.stages.technicalReview` is
   `"Texnik ekspertiza"` in `uz.json`, `"Техническая экспертиза"` in `ru.json`, `"Technical review"`
   in `en.json`) — but nothing in `src/` imports `StageLabel` outside its own type file. It's dead
   code standing next to a component that reinvents what it already provides.

**Rebuilding it properly** means: keep the typed props, replace the template literal with `cn()`,
and replace `getStageInfo`'s hardcoded strings with `t(StageLabel.TechnicalReview)` (etc.) using
the enum above instead of new literals. That's the shape every component in `src/components/shared/`
and `src/components/ui/` is expected to have. For the full prop table this component is documented
with, see [docs/COMPONENTS.md](docs/COMPONENTS.md) under "StatusBadge"; for the formatting and
naming rules, see [docs/STYLEGUIDE.md](docs/STYLEGUIDE.md).

The last ingredient — **barrel export** — is already correct here; every `shared/` component is
re-exported from one file:

```ts
// src/components/shared/index.ts:23
export * from "./StatusBadge";
```

**Exercise:** open `src/components/ui/button.tsx`, find the `cva(...)` call that defines
`buttonVariants`, and add a new entry to its `variant` object (for example a `"success"` variant).
Use it on one page by passing `variant="success"` to a `<Button>`. Confirm
`export { Button, buttonVariants };` at the bottom of the file still exports what you touched.

---

## Lesson 6 — State and data fetching

**Goal:** know which of three state systems a given piece of data belongs in, and see one real
`useQuery` and one real `useMutation`.

**Explanation**

This codebase splits state three ways:

| Kind of state                                                                       | Lives in                                        | Why                                                     |
| ----------------------------------------------------------------------------------- | ----------------------------------------------- | ------------------------------------------------------- |
| Server data (articles, journals, applications…)                                     | React Query cache                               | Caching, dedupe, background refetch                     |
| Small, cross-cutting client state (auth session, theme color, active language)      | React Context                                   | Read by many unrelated components without prop drilling |
| Multi-step working state for one feature (journal config, assign-author selections) | Redux (`journalReducer`, `assignAuthorReducer`) | Needs to survive across steps of one flow               |

The full reasoning for each row is in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) under "State
management split" — read it once, it explains why each choice was made, not just what it is.

**React Query defaults**, applied to every query and mutation in the app:

```ts
// src/lib/api/queryClient.ts:3-20
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Data will be considered stale after 5 minutes
      staleTime: 5 * 60 * 1000,
      // Cache will be garbage collected after 30 minutes
      gcTime: 30 * 60 * 1000,
      // Retry failed requests 3 times
      retry: 3,
      // Don't refetch on window focus in development
      refetchOnWindowFocus: process.env.NODE_ENV === "production",
    },
    mutations: {
      // Retry mutations once
      retry: 1,
    },
  },
});
```

You already saw a real `useQuery` in Lesson 4 (`useArticleDetail`). Here is a real `useMutation`,
from the same file, showing how a mutation invalidates the query cache it just made stale:

```ts
// src/lib/api/hooks/useArticle.ts:153-168
export const useArticleUpdate = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      body,
      applicationId,
    }: {
      body: ResubmitApplicationType;
      applicationId: number;
    }) => articleService.articleUpdate(applicationId, body),
    onSuccess: (_, { applicationId }) => {
      queryClient.invalidateQueries({ queryKey: articleKeys.myApplicationDetail(applicationId) });
      queryClient.invalidateQueries({ queryKey: [...articleKeys.all, "myApplications"] });
    },
  });
};
```

After a successful update, `onSuccess` invalidates two query keys built from the same
`articleKeys` object you saw in Lesson 4 — one for the single application that changed, one for
the list it appears in — so the next read of either refetches instead of serving stale data.

The two Redux slices are small and worth reading directly rather than summarizing further:
`src/redux/reducers/journal.ts` and `src/redux/reducers/assignAuthor.ts`, both re-exported from
`src/redux/index.ts`; the store itself is `src/redux/reduxStorage.ts`. The three contexts are
`src/contexts/AuthContext.tsx`, `ThemeContext.tsx`, and `TranslationContext.tsx` — you already saw
`useTranslation()` from the last one, in Lessons 4 and 5.

**Exercise:** for each of these five pieces of data, name which of the three homes it belongs in —
React Query, Context, or Redux — and why:

1. The list of articles in a journal.
2. Whether the current user is logged in.
3. The set of co-authors selected so far in a multi-step "assign author" form.
4. The user's chosen UI language.
5. A single article's detail data, once fetched.

---

## Lesson 7 — Styling and design tokens

**Goal:** style a component the way this codebase does, without inventing new colors.

**Explanation**

Tailwind here is v4 — there is **no `tailwind.config.*` file**. All configuration (design tokens,
the dark-mode variant) lives directly in CSS:

```text
/* src/app/globals.css:1,4,20-21 (non-contiguous lines, quoted with original indentation;
   fenced as text so the formatter doesn't rewrite indentation that only makes sense inside
   the surrounding @theme inline { } block) */
@import "tailwindcss";
@custom-variant dark (&:is(.dark *));
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
```

Every design token (`--brand`, `--primary`, `--background`, `--border`, the `--chart-*` series,
the `--sidebar-*` series, and more) is declared once in `:root` and redefined inside a `.dark { }`
block for dark mode — dark mode here is a class toggle, not a media query. The full token table,
with what each one is for, is in [docs/STYLEGUIDE.md](docs/STYLEGUIDE.md) under "Design tokens" —
do not add a new hex value; find the closest existing token first.

Five font families load in the root layout, each via `next/font/google`:

```tsx
// src/app/layout.tsx:7-21 (trimmed — three of five next/font/google calls; Sans Condensed and
// Plex Mono, lines 23-32, follow the same pattern)
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600"],
});
```

Geist/Geist Mono are the Tailwind defaults (`--font-sans`/`--font-mono` above); IBM Plex is opt-in
via `.font-ibm-sans` / `.font-ibm-sans-condensed` / `.font-ibm-mono` utility classes.

For merging conditional classes, use `cn()` — you already used it (or its absence) as a teaching
point in Lesson 5:

```ts
// src/utils/cn.ts:4-6
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

**Ant Design and shadcn/ui coexist deliberately** — neither is being phased out. Some components
(`DatePicker`, `Pagination` in `src/components/shared/`) wrap Ant Design directly; others
(`src/components/ui/`) are shadcn/Radix primitives. The one hard rule: don't mix both versions of
the same control on one screen (a shadcn `Select` next to an Ant `Select`) — match whatever the
surrounding screen already uses. Full detail in
[docs/STYLEGUIDE.md](docs/STYLEGUIDE.md) under "Ant Design and shadcn/ui together."

**Exercise:** pick one component and restyle it using only tokens that already exist in
`src/app/globals.css` (`bg-brand`, `text-muted-foreground`, `border-border`, etc.) — no new hex
values anywhere in your diff.

---

## Lesson 8 — Your first task

**Goal:** ship one small, real change using everything from Lessons 1–7.

**The task:** the article detail page shows `rating_avg` (the average rating) but not
`rating_count` (how many ratings make up that average) — even though `Article` already carries
both fields and the page already fetches the full `Article` object. Add the rating count next to
the existing star rating.

```text
// src/types/article-type/articleType.ts:82-84 (original 2-space indentation kept — this is
// inside the Article interface, not top-level; fenced as text so the formatter doesn't
// re-indent it to look like top-level statements)
  rating_count: number;
  rating_sum: number;
  rating_avg: number;
```

The data is already there — `GET /articles/detail/{id}` (documented in
[docs/API.md](docs/API.md) under "article," calling `getArticleDetail`) already returns it, and
`useArticleDetail` (Lesson 4) already exposes it. This task lives almost entirely in the component
and the locale files, which is a realistic shape for a first task: not every change touches every
layer.

Work it against [CLAUDE.md](CLAUDE.md)'s "Adding a feature" checklist:

1. **Types** — already covers this field (`Article.rating_count`); nothing to add.
2. **Service** — `getArticleDetail` already returns the full article; nothing to add.
3. **Hook** — `useArticleDetail` already exposes it; nothing to add.
4. **Component** — edit
   `src/components/(public)/articles/detail-components/DetailHeader.tsx`. The rating block is
   here:

   ```tsx
   // src/components/(public)/articles/detail-components/DetailHeader.tsx:53-59
   <div className="flex flex-col items-center gap-1 sm:gap-2">
     <div className="flex items-center justify-center gap-1.5 sm:gap-2">
       <Star className={iconClass} />
       <span className={valueClass}>{article.rating_avg.toFixed(1)}</span>
     </div>
     <span className={labelClass}>{t("articles.detail.rating")}</span>
   </div>
   ```

   Add `article.rating_count` next to it — for example append a small
   `({article.rating_count})` inside the existing `<span className={valueClass}>`, or add a second
   `<span>` styled with the existing `labelClass`. Reuse the classes already defined at the top of
   the file (`iconClass`, `valueClass`, `labelClass`) — don't invent new ones (Lesson 7).

5. **Translation keys** — the existing key is `articles.detail.rating`
   (`"Rating"` / `"Reyting"` / `"Рейтинг"` depending on locale). Add a new key, e.g.
   `articles.detail.ratingCount`, to **all three** files: `src/locales/uz.json`,
   `src/locales/ru.json`, and `src/locales/en.json`, inside the existing `articles.detail` object.
   A key added to only one or two files is a silent gap for whichever language you skipped — the
   app doesn't error, it just falls back to showing the raw key string in that language.
6. **No new `: any`** — none is needed for this change; if your edit needs one, stop and type it
   properly instead.
7. Run `npm run lint`.
8. Run `npm run build` (this is also your type-check — Lesson 2).
9. Commit with a Conventional Commits message, e.g.
   `feat(articles): show rating count on article detail page`.

**Completion checklist:**

- [ ] Types added or extended in `src/types/`
- [ ] Service function added and exported from the barrel
- [ ] Hook added and exported from the barrel
- [ ] Component reads data from the hook, not from `axios`
- [ ] All user-facing text added to `uz.json`, `ru.json`, **and** `en.json`
- [ ] No new `: any`
- [ ] `npm run lint` passes
- [ ] `npm run build` passes
- [ ] Commit message follows Conventional Commits

For this specific task, items 1–3 are "already true, verified" rather than "changed" — that's a
legitimate outcome of running the checklist, not a shortcut. On a task that touches an endpoint
with no existing hook, all nine items would require real changes; the checklist stays the same
either way.

---

_Last updated: 2026-08-03_
_Update this file when: the traced example path changes, or the onboarding steps change._
