# Architecture

For the tech-stack table, the command table, and the folder map, see [CLAUDE.md](../CLAUDE.md).
This file covers how the pieces fit together: layering, provider composition, request and
auth-refresh flows, route groups, state placement, the article workflow, i18n, and notifications.

## Overview

`slib-journal` is a Next.js App Router application. Routes are split into two top-level groups
under `src/app/`: `(public)` for anonymous readers browsing journals, articles, editions, and news,
and `(profile)` for authenticated authors and staff managing submissions. A third top-level folder,
`src/app/api/auth/`, holds Next.js Route Handlers that proxy login, refresh, logout, and session
checks to the backend and manage httpOnly cookies. The other piece of server-side code in the app
is `src/proxy.ts` (Next.js 16's renamed middleware — there is no `middleware.ts`), which gates
`/profile`, `/article-create`, `/my-applications`, and `/notifications`; see
[Route protection](#route-protection) below.

Data access is layered: components call hooks (mostly `@tanstack/react-query`'s `useQuery` /
`useMutation`), hooks call service functions under `src/lib/api/services/`, and every service call
goes through a single shared Axios instance (`apiClient`, `src/lib/api/client.ts`), which
centralizes the `Authorization` header, the anonymous-token header, and 401-driven token refresh.
No component calls the backend API directly — the one exception is a raw `fetch` in
`src/components/shared/FilePreviewModal.tsx:156` that streams a `.docx` blob for in-browser
preview, not a backend call, so it has no reason to go through `apiClient`.

Client-side state is split by concern rather than centralized in one store. Server-derived data
(journal lists, article details, applications) lives in the React Query cache. Cross-cutting UI/
session state that many unrelated components need — auth session, active language, brand color —
lives in three React contexts (`AuthContext`, `TranslationContext`, `ThemeContext`). Redux
(`@reduxjs/toolkit`) is reserved for a narrower slice: multi-step, in-progress form state for the
journal config and the "assign author" flow (`src/redux/reducers/`). See
[State management split](#state-management-split) for the full breakdown.

## Layers

| Layer             | Location                                                                             | Responsibility                                                              | Depends on           |
| ----------------- | ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------- | -------------------- |
| Route             | `src/app/(public)/…`, `src/app/(profile)/…`                                          | URL segment, layout, metadata, server/client boundary                       | Page component       |
| Page component    | `src/app/**/page.tsx`                                                                | Composes feature components for one URL                                     | Feature component(s) |
| Feature component | `src/components/(public)/…`, `src/components/(profile)/…`, `src/components/*-stage/` | Domain-specific UI (a form, a table, a stage screen)                        | Hook(s)              |
| Hook              | `src/lib/api/hooks/`                                                                 | Wraps a service call in `useQuery`/`useMutation`, exposes cache-aware state | Service              |
| Service           | `src/lib/api/services/` (per-domain files)                                           | Builds the request shape, calls `apiClient`, types the response             | `apiClient`          |
| `apiClient`       | `src/lib/api/client.ts`                                                              | Single Axios instance: base URL, headers, token attach, 401 refresh         | Backend              |
| Backend           | external, `NEXT_PUBLIC_API_URL`                                                      | REST API                                                                    | —                    |

Endpoint-by-endpoint detail lives in `docs/API.md`; component-by-component detail lives in
`docs/COMPONENTS.md`. This table only fixes the call direction between layers.

## Provider hierarchy

The nesting below is the literal structure of `Providers` in `src/providers/index.tsx:19-38`.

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

- **Redux `Provider`** sits outermost because the store (defined in `src/redux/reduxStorage.ts:7-13`,
  re-exported via `src/redux/index.ts`) has no dependency on React Query, auth, or translation state.
- **`QueryProvider`** (`src/providers/QueryProvider.tsx:12-22`) wraps the shared `queryClient`
  singleton from `src/lib/api/queryClient.ts` in `useState` so it survives re-renders but is
  created once per client.
- **`ThemeProvider`** (`src/contexts/ThemeContext.tsx:12-36`) sits above `TranslationProvider`
  because it only manages a CSS custom property (`--primary`) via `localStorage` and has no
  dependency on locale or auth. **`TopLoader`** is its sibling, not a wrapper — a route-change
  progress bar (`src/components/shared`) that needs no children passed through it.
- **`TranslationProvider`** (`src/contexts/TranslationContext.tsx:72-126`) wraps `AuthProvider`
  because auth UI (e.g. the login modal title) reads translated strings.
- **`AuthProvider`** (`src/contexts/AuthContext.tsx:26-94`) wraps `ErrorBoundary` and everything
  below it because `FirebaseNotificationRoot` needs `isAuthenticated` to decide whether to
  register for push notifications.
- **`ErrorBoundary`** (`src/components/shared`) is the innermost wrapper around the app body so a
  render error in `children` doesn't take down the providers above it.
- **`FirebaseNotificationRoot`** and **`DynamicTitle`** are renderless singletons placed as
  siblings of `children` — they mount once per app, not per route.

## Error handling and loading states

`ErrorBoundary` (above) is the component-level story — it catches render errors thrown by React
components in the tree below it. The App Router also has its own, separate, file-based convention
for the same problem, layered on top rather than replacing it:

- **`src/app/loading.tsx`** — a route-level loading UI shown automatically while a route segment
  (and any async work it triggers) is still resolving; no props, no error handling, purely a
  loading state.
- **`src/app/error.tsx`**, **`src/app/(public)/error.tsx`**, **`src/app/(profile)/error.tsx`** —
  Next.js error boundaries scoped to a segment. Each is a client component receiving `error` and a
  `reset()` callback, logs the error via `console.error`, and renders a localized retry/home UI
  through `useTranslation()`. The `(public)` and `(profile)` variants are near-identical in markup
  but scope their fallback to that route group rather than the whole app; `(profile)/error.tsx`'s
  "go back" link points at `/profile` instead of `/`.
- **`src/app/global-error.tsx`** — the outermost fallback, used only when an error escapes the root
  layout itself. Per the Next.js convention it must render its own `<html>`/`<body>` (it does,
  hardcoding `lang="uz"`) and cannot use the app's providers or `useTranslation()` — its copy is
  inline, untranslated Uzbek strings, not translation keys.

These file-based boundaries and the component-level `ErrorBoundary` are complementary, not
redundant: `ErrorBoundary` catches errors during a route's own render (e.g. a bug in a nested
component), while `error.tsx`/`global-error.tsx` are Next.js's mechanism for catching errors in
the route's data-loading and rendering lifecycle that React's own boundary model doesn't cover
(e.g. errors during streaming or in Server Components), and `global-error.tsx` is the only one of
the two mechanisms that survives a crash in the root layout.

## Request flow

Sequence for a typical read, e.g. a `useQuery` call against a service in `src/lib/api/`:

```mermaid
sequenceDiagram
  participant Component
  participant Hook as Query hook
  participant Service
  participant ApiClient as apiClient
  participant Backend

  Component->>Hook: render, call useSomeQuery
  Hook->>Service: invoke service function
  Service->>ApiClient: apiClient get or post
  ApiClient->>ApiClient: request interceptor attaches Authorization or x-anonymous-token
  ApiClient->>Backend: HTTP request
  Backend-->>ApiClient: HTTP response
  ApiClient->>ApiClient: response interceptor stores x-anonymous-token header
  ApiClient-->>Service: resolved data
  Service-->>Hook: typed response
  Hook-->>Component: data, isPending, isError from React Query cache
```

The request interceptor (`src/lib/api/client.ts:22-47`) reads the access token from memory via
`TokenService.getToken()`, skips attaching it for `/journal-config` requests, and cancels any
`/user/profile` request outright when no token exists. When there is no token it attaches
`x-anonymous-token` instead, read via `TokenService.getAnonymousToken()`. The response interceptor
(`src/lib/api/client.ts:65-72`) reads `x-anonymous-token` off successful responses and persists it
with `TokenService.setAnonymousToken()` so anonymous browsing sessions stay identified across
requests.

## Token refresh flow

The 401 branch of the response interceptor in `src/lib/api/client.ts:73-135`:

```mermaid
sequenceDiagram
  participant ApiClient as apiClient
  participant Interceptor as Response interceptor
  participant TokenService
  participant Route as /api/auth/refresh
  participant Backend

  ApiClient->>Interceptor: response 401
  Interceptor->>Interceptor: skip handling if request url includes auth refresh-token
  Interceptor->>Interceptor: check originalRequest._retry guard
  alt isRefreshing already true
    Interceptor->>Interceptor: push request onto failedQueue
    Interceptor--)Interceptor: wait for processQueue to resolve
  else start refresh
    Interceptor->>TokenService: call refreshFromCookie
    TokenService->>Route: GET request, credentials include
    Route->>Backend: refresh using httpOnly refresh_token cookie
    Backend-->>Route: new access and refresh tokens
    Route-->>TokenService: access_token
    TokenService-->>Interceptor: new access token
    alt refresh succeeded
      Interceptor->>Interceptor: processQueue with token, replay queued requests
      Interceptor->>ApiClient: retry originalRequest with new Authorization
    else refresh failed
      Interceptor->>TokenService: call clearTokens
      Interceptor->>Interceptor: processQueue with error
      Interceptor->>Interceptor: redirect to slash if not already there
    end
  end
```

Key details, all from `src/lib/api/client.ts`:

- Requests to `/auth/refresh-token` are excluded from this handling entirely (line 77), and
  `originalRequest._retry` (line 82, 98) prevents retrying the same request more than once — both
  guard against an infinite refresh loop.
- While a refresh is in flight, concurrent 401s are queued in `failedQueue` (lines 49-61, 83-96)
  and resolved together once `processQueue` runs — a single-flight guard keyed on the module-level
  `isRefreshing` boolean, not one refresh call per failed request.
- `TokenService.refreshFromCookie()` (`src/utils/storage.ts:70-135`) first tries the Next.js proxy
  route `/api/auth/refresh` (httpOnly `refresh_token` cookie, server-side), then falls back to the
  backend refresh endpoint directly with the in-memory refresh token.
- On failure, `TokenService.clearTokens()` clears in-memory tokens and calls `/api/auth/logout` to
  clear the httpOnly cookies (`src/utils/storage.ts:53-60`); the browser is redirected to `/`
  (`src/lib/api/client.ts:117-119`, `126-128`) unless already there.

## Route groups

```
src/app/
├── (public)/                 # No auth required
│   ├── (about)/              # Static informational pages, nested under (public)
│   │   ├── about/
│   │   ├── author-guidelines/
│   │   ├── editorial-board/
│   │   └── ethics-policy/
│   ├── articles/
│   │   └── [id]/
│   ├── authors/
│   ├── editions/
│   │   └── [id]/
│   └── news/
│       └── [id]/
├── (profile)/                 # Requires an authenticated session
│   ├── article-create/
│   ├── my-applications/
│   │   └── [id]/
│   │       └── edit/
│   ├── notifications/
│   └── profile/
│       ├── my-applications/
│       ├── personal-info/
│       └── published/
├── api/
│   └── auth/                  # login, logout, refresh, session route handlers
└── auth/
    └── callback/
```

- **`(public)`** is a route group (no URL segment added) for anonymous, read-only content:
  article/edition/news listings and detail pages, and the authors directory.
- **`(about)`** is a route group nested inside `(public)` purely to share a layout/section for
  static informational pages — `about`, `author-guidelines`, `editorial-board`, `ethics-policy` —
  without adding an `/about/` URL prefix.
- **`(profile)`** is a route group for pages that require an authenticated session:
  submitting an article, tracking applications, notifications, and the profile section. The gate
  is `TokenService.isAuthenticated()`, checked directly in both `(profile)/layout.tsx:12` and
  `(profile)/profile/layout.tsx:12` — `AuthContext` is also read in both layouts, but only for its
  `isLoading` flag (to avoid a false redirect before the auth check resolves), not for
  `isAuthenticated`. `AuthContext.isAuthenticated` itself has six consumers elsewhere in `src/`
  (`grep -rn "isAuthenticated" src`): `FirebaseNotificationRoot` (gates FCM registration, see
  [Notifications](#notifications)), `SubmitArticleButton`, `HeaderTopBar`, `HeaderMainNav`,
  `ReviewsSection`, and `ArticleReviewsSection` (the last four gate nav/review UI, prompting login
  rather than redirecting).
- **`auth/callback`** (`src/app/auth/callback/page.tsx:14-46`) is a leftover OAuth callback route:
  it reads a `code` query param, and the OAuth login call is commented out. When `code` is absent,
  the effect returns early (line 19) — its own fallback redirect is itself commented out (line 17)
  — so nothing navigates and the user is left on the loading spinner. Only when `code` is present
  does the handler run and unconditionally `router.push("/")` (line 42); its own comment says the
  app moved to phone+OTP login and the OAuth callback is no longer used.

## Route protection

`src/proxy.ts` is Next.js 16's renamed middleware convention (there is no `middleware.ts` in this
codebase). It runs before `/profile/:path*`, `/article-create/:path*`, `/my-applications/:path*`,
and `/notifications/:path*` (its `config.matcher`), reads the `access_token` and `refresh_token`
cookies directly off the request, and redirects to `/` when **both** are absent. If either cookie
is present, the request proceeds. Despite the "middleware" naming convention, this does **not**
run on the Edge runtime: Next.js 16 forces `runtime: 'nodejs'` for any file matching the Proxy
convention (`node_modules/next/dist/build/index.js:1531`; the framework's own message, in
`node_modules/next/dist/build/analysis/get-page-static-info.js:552`, is "Proxy always runs on
Node.js runtime") — `src/proxy.ts` exports no `runtime` and `next.config.ts` sets none, so it gets
that default.

Neither this proxy nor the `(profile)` layouts' `TokenService.isAuthenticated()` check (see
[Route groups](#route-groups) above) validates the token itself — `isAuthenticated()` is
`return !!memoryAccessToken` (`src/utils/storage.ts:62-64`), a presence check on an in-memory
variable, with no expiry or signature check, same as the proxy's cookie-presence check. The two
checks also read different stores: the proxy reads request cookies directly; the layouts read an
in-module variable that starts `null` on every fresh page load. They're kept in sync by
`AuthProvider`'s mount-time effect (`src/contexts/AuthContext.tsx:33-54`), which calls
`GET /api/auth/session` — the same httpOnly cookies the proxy checks, read server-side — and
populates the in-memory token via `TokenService.setTokens()` before the layouts stop showing their
loading state (that's the reason for the `AuthContext.isLoading` wait mentioned above: without it,
a real session would show a false-negative redirect during the brief window before this restore
completes).

## State management split

| Concern                                              | Where it lives                                                     | Why                                                                                                                                                                                                                         |
| ---------------------------------------------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Server data (journals, articles, applications, etc.) | React Query cache (`src/lib/api/queryClient.ts`)                   | Caching, dedupe, and background refetch are React Query's job. Queries: `staleTime` 5 min, `gcTime` 30 min, `retry` 3, `refetchOnWindowFocus` only in production; mutations: `retry` 1 (`src/lib/api/queryClient.ts:3-20`). |
| Auth session (`isAuthenticated`, login modal)        | `AuthContext` (`src/contexts/AuthContext.tsx`)                     | Needed by many unrelated components (nav, guards, `FirebaseNotificationRoot`) without prop drilling.                                                                                                                        |
| Active language and translation strings              | `TranslationContext` (`src/contexts/TranslationContext.tsx`)       | Read by nearly every component tree; persisted to `localStorage` and a `locale` cookie.                                                                                                                                     |
| Brand primary color                                  | `ThemeContext` (`src/contexts/ThemeContext.tsx`)                   | A single CSS custom property (`--primary`), applied on mount and on change; persisted to `localStorage`.                                                                                                                    |
| Journal config working state                         | Redux `journalReducer` (`src/redux/reducers/journal.ts`)           | Holds a `JournalConfig` plus `journalId` set once and read across the journal-scoped flows.                                                                                                                                 |
| Assign-author working state                          | Redux `assignAuthorReducer` (`src/redux/reducers/assignAuthor.ts`) | Multi-step author-selection UI needs an array of selected authors shared across steps.                                                                                                                                      |

## Article workflow

The article submission pipeline is defined by the `StageType` enum in
`src/types/article-type/userApplicationType.ts:4-10`:

```ts
export enum StageType {
  Submission = 0,
  TechnicalReview = 10,
  Review = 20,
  Payment = 30,
  Final = 40,
}
```

The UI order follows the same numbering. `ApplicationStages`
(`src/components/(profile)/profile/my-applications/components/ApplicationStages.tsx:30-67`)
defines its `STAGES` list in this order, and `MyApplicationDetail`
(`src/components/(profile)/profile/my-applications/MyApplicationDetail.tsx:21-54`) switches on the
same stage ids to render the matching stage component:

```mermaid
graph LR
  A[application-info] --> B[technical-review]
  B --> C[review-stage]
  C --> D[payment-stage]
  D --> E[final-stage]
```

- `technical-review` renders `TechnicalExpertStage`
  (`src/components/(profile)/profile/my-applications/components/stages/TechnicalExpertStage.tsx:5-12`),
  which embeds `PlagiarismResults` from `src/components/plagiarism-check/` alongside `Waiting`,
  `Accepted`, `Rejected` from `src/components/technical-stage/` — plagiarism checking is part of
  the technical-review stage, not a separate pipeline step.
- `review-stage` renders components from `src/components/review-stage/`.
- `payment-stage` renders components from `src/components/payment-stage/`.
- `final-stage` renders components from `src/components/final-stage/`.

This directly supersedes the `payment → technical → review → final` ordering assumed going into
this task: the code (`StageType` enum plus the two files above) establishes
`technical-review → review → payment → final`, preceded by `application-info` (`Submission`).
Per-stage status is a separate numeric field (`StageStatus`: `Pending = 0`, `Completed = 1`,
`Rejected = -1`) computed per stage row, not part of the ordering itself.

## Internationalisation

`TranslationProvider` (`src/contexts/TranslationContext.tsx:72-126`) statically imports all three
locale files — `src/locales/uz.json`, `src/locales/ru.json`, `src/locales/en.json` — into a single
`translations` record keyed by `Locale` (line 19-23), rather than lazy-loading per locale. The
active locale defaults to `defaultLocale` on first render to match server output, then syncs from
`localStorage` after hydration and persists to both `localStorage` and a `locale` cookie on change
(line 102). Lookups go through `getNestedValue`, which walks a dotted key path and falls back to
returning the key itself if nothing matches (lines 38-51).

All three locale files are 586 lines and must stay in sync — the `translations` record assumes all
three carry the same key shape, and `getNestedValue`'s per-key fallback (returning the raw key)
will silently mask a missing translation instead of raising an error.

`src/app/layout.tsx:53` hardcodes `<html lang="uz" …>` regardless of the active locale.
`TranslationProvider` updates `document.documentElement.lang` on the client after hydration
(`src/contexts/TranslationContext.tsx:87-91`), so the server-rendered HTML's `lang` attribute does
not reflect the user's chosen language until that effect runs.

## Notifications

Push notifications use Firebase Cloud Messaging. `FirebaseNotificationRoot`
(`src/components/system/FirebaseNotificationRoot.tsx`) is mounted once inside the provider tree
(inside `ErrorBoundary`, see [Provider hierarchy](#provider-hierarchy)) and calls
`useFirebaseNotification(isAuthenticated)` from `src/lib/api/hooks/useNotification.ts:76`, gating
FCM registration on `AuthContext.isAuthenticated`.

The FCM hooks live under `src/lib/api/hooks/firebase/` and are re-exported from its `index.ts`:
`useServiceWorkerRegistration.ts` exports `registerAndWaitForServiceWorker`, the hook that
registers `/firebase-messaging-sw.js` and waits for it to install and activate; `useFcmToken.ts`
and `useFirebaseMessaging.ts` build on that registration to obtain and manage the FCM token.

---

_Last updated: 2026-08-03_
_Update this file when: a provider is added or reordered, a route group is added, or the auth flow changes._
