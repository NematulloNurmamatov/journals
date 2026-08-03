# API Integration Reference

For the tech-stack table, the command table, and the folder map, see
[CLAUDE.md](../CLAUDE.md). For the layer model and the request/token-refresh sequence diagrams,
see [ARCHITECTURE.md](ARCHITECTURE.md). This file is the endpoint inventory: every backend call
made from `src/lib/api/services/`, the Next.js route handlers that front the httpOnly-cookie
flow, and the conventions for adding a new endpoint.

## Base URL

The shared Axios instance is created in `src/lib/api/client.ts:13-19`:

- Base URL: `NEXT_PUBLIC_API_URL`, falling back to `http://localhost:8080/api`
  (`src/lib/api/client.ts:10`).
- Timeout: `30000` ms (`src/lib/api/client.ts:18`).
- Default header: `Content-Type: application/json` (`src/lib/api/client.ts:15-17`).

Two other base URLs exist outside `apiClient`'s default:

- `NEXT_PUBLIC_BILLING_URL` — a dedicated billing host used by `payment.service.ts`. See
  [`payment`](#payment) below for how it falls back to `NEXT_PUBLIC_API_URL` when unset.
- `NEXT_PUBLIC_FILE_URL` — not an API base at all; it prefixes stored file paths into displayable
  URLs. See [File uploads](#file-uploads).

Both are read in `src/constants/envUrl.ts:1-8` alongside `NEXT_PUBLIC_API_URL`.

## Authentication

Three mechanisms cooperate, all implemented in `src/lib/api/client.ts`:

1. **In-memory access token** — the request interceptor (`src/lib/api/client.ts:22-47`) reads the
   token from `TokenService.getToken()` and, if present, sets `Authorization: Bearer <token>`
   (`src/lib/api/client.ts:33-35`). One exception: requests to `/journal-config` never get this
   header, so anonymous visitors can always fetch journal config (`src/lib/api/client.ts:33`,
   comment at line 32).
2. **Refresh token in an httpOnly cookie** — never touched by client JS directly. On a `401`, the
   response interceptor (`src/lib/api/client.ts:73-135`) calls `TokenService.refreshFromCookie()`
   (`src/utils/storage.ts:70-135`), which hits the Next.js route handler
   `src/app/api/auth/refresh/route.ts` to exchange the cookie for a new access token server-side.
   The full single-flight/queueing sequence is diagrammed in
   [ARCHITECTURE.md § Token refresh flow](ARCHITECTURE.md#token-refresh-flow) — this file does not
   repeat it.
3. **`x-anonymous-token`** — for unauthenticated visitors. When there is no access token, the
   request interceptor attaches a previously-issued anonymous token from
   `TokenService.getAnonymousToken()` as `x-anonymous-token` (`src/lib/api/client.ts:37-42`). The
   response interceptor reads the same header back from any response and persists it via
   `TokenService.setAnonymousToken()` (`src/lib/api/client.ts:66-72`), so the token round-trips
   without a login.

One more exception guards a specific route: requests to `/user/profile` are cancelled outright
(via `axios.Cancel`) when no access token is present, rather than being sent anonymously
(`src/lib/api/client.ts:26-29`).

## Next.js route handlers

`src/app/api/auth/` holds four Route Handlers. They exist because the refresh and access tokens
live in httpOnly cookies, which only server-side code (a Route Handler, not client JS) can read or
write — see `src/app/api/auth/cookies.ts` for the shared `setAuthCookies` / `getAuthCookies` /
`clearAuthCookies` helpers used by all four.

| Route               | Method | Purpose                                                                                                                                             |
| ------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/api/auth/login`   | POST   | Proxies to backend `/auth-v2/login`; on success, sets access + refresh httpOnly cookies (`src/app/api/auth/login/route.ts:7-33`).                   |
| `/api/auth/logout`  | POST   | Clears the httpOnly auth cookies (`src/app/api/auth/logout/route.ts:4-7`).                                                                          |
| `/api/auth/refresh` | GET    | Reads the refresh cookie, calls backend `/auth/refresh-token`, and re-sets cookies with the new tokens (`src/app/api/auth/refresh/route.ts:20-46`). |
| `/api/auth/session` | GET    | Returns whether the httpOnly cookies indicate an authenticated session, plus their raw values (`src/app/api/auth/session/route.ts:4-11`).           |

## Endpoints by service

Every table row below has a one-to-one correspondence with an `apiClient.<method>(...)` call site
in the cited service file — see [Adding an endpoint](#adding-an-endpoint) for the convention new
calls should follow. Dynamic segments built from a template literal are written as `{param}`.

### auth

Source: `src/lib/api/services/auth.service.ts`.

| Method | Path                          | Service function       | Source               |
| ------ | ----------------------------- | ---------------------- | -------------------- |
| GET    | `/auth-v2/check-phone-number` | `checkPhoneNumber`     | `auth.service.ts:21` |
| POST   | `/auth-v2/send-otp`           | `sendOtp`              | `auth.service.ts:31` |
| GET    | `/auth/orcid/authorize/url`   | `getOrcidAuthorizeUrl` | `auth.service.ts:53` |
| POST   | `/auth/orcid/connect`         | `connectOrcid`         | `auth.service.ts:60` |

`authService.loginByPhone` (`auth.service.ts:36-50`) is not in this table: it calls `fetch("/api/auth/login")`
directly instead of `apiClient`, so the request never reaches this file's endpoint grep. It is
already covered by the `/api/auth/login` row in [Next.js route handlers](#nextjs-route-handlers).

### journal

Source: `src/lib/api/services/journal.service.ts`.

| Method | Path                                | Service function                 | Source                   |
| ------ | ----------------------------------- | -------------------------------- | ------------------------ |
| GET    | `/journal-config`                   | `getJournalDetail` (config step) | `journal.service.ts:60`  |
| GET    | `/journal/detail/{id}`              | `getJournalDetail` (detail step) | `journal.service.ts:76`  |
| GET    | `/chief-editor/{id}`                | `getChiefEditor`                 | `journal.service.ts:102` |
| GET    | `/secretary/{id}`                   | `getSecretary`                   | `journal.service.ts:106` |
| GET    | `/journal-rating/list/{journalId}`  | `getJournalRatings`              | `journal.service.ts:113` |
| GET    | `/journal-rating/stats/{journalId}` | `getJournalRatingStats`          | `journal.service.ts:122` |
| POST   | `/journal-rating/create`            | `createJournalRating`            | `journal.service.ts:128` |
| DELETE | `/journal-rating/{id}`              | `deleteJournalRating`            | `journal.service.ts:132` |
| GET    | `/journal/{id}/reviewers`           | `getReviewers`                   | `journal.service.ts:136` |
| GET    | `/journal/detail/{id}`              | `getJournalById`                 | `journal.service.ts:141` |
| GET    | `/journal-editorial/{id}/list`      | `getEditorialBoard`              | `journal.service.ts:149` |

`getJournalDetail` makes two separate `apiClient.get` calls in sequence (config, then detail by
the returned `journal_id`), so it contributes two rows above, not one. `getJournalById` hits the
same `/journal/detail/{id}` path as `getJournalDetail`'s second call but is a distinct exported
function used elsewhere.

### edition

Source: `src/lib/api/services/edition.service.ts`.

| Method | Path                                | Service function     | Source                  |
| ------ | ----------------------------------- | -------------------- | ----------------------- |
| GET    | `/edition/{journalId}/list`         | `getEditions`        | `edition.service.ts:23` |
| GET    | `/edition/{journalId}/list-by-year` | `getEditionsByYear`  | `edition.service.ts:32` |
| GET    | `/edition/{id}/detail`              | `getEditionDetail`   | `edition.service.ts:38` |
| GET    | `/edition/articles`                 | `getEditionArticles` | `edition.service.ts:42` |

### news

Source: `src/lib/api/services/news.service.ts`.

| Method | Path                             | Service function | Source               |
| ------ | -------------------------------- | ---------------- | -------------------- |
| GET    | `/journal-news/{journalId}/list` | `getNewsList`    | `news.service.ts:11` |
| GET    | `/journal-news/{id}/detail`      | `getNewsDetail`  | `news.service.ts:17` |

### article

Source: `src/lib/api/services/article.service.ts`. The largest service file — 20 endpoints.

| Method | Path                                                                | Service function                 | Source                   |
| ------ | ------------------------------------------------------------------- | -------------------------------- | ------------------------ |
| GET    | `/articles/list`                                                    | `getArticles`                    | `article.service.ts:51`  |
| GET    | `/my-application/list`                                              | `getMyApplications`              | `article.service.ts:62`  |
| GET    | `/my-application/detail/{applicationId}`                            | `getMyApplicationDetail`         | `article.service.ts:69`  |
| GET    | `/articles/detail/{id}`                                             | `getArticleDetail`               | `article.service.ts:76`  |
| POST   | `/article-application/submit/{journalId}`                           | `articleCreate`                  | `article.service.ts:81`  |
| POST   | `/my-application/resubmit-for-technical-review/{applicationId}`     | `articleUpdate`                  | `article.service.ts:86`  |
| GET    | `/upload/presigned-url/article/{articleId}`                         | `articleViewUrl`                 | `article.service.ts:91`  |
| POST   | `/my-application/resubmit-for-peer-review`                          | `resubmitArticlePeerReview`      | `article.service.ts:96`  |
| POST   | `/invoice/create`                                                   | `invoiceCreate`                  | `article.service.ts:101` |
| GET    | `/roi/article/search/{app_id}`                                      | `getRoiResult`                   | `article.service.ts:106` |
| GET    | `/articles/list-only-name`                                          | `getArticleOnlyName`             | `article.service.ts:111` |
| GET    | `/comment/article/{articleId}/list`                                 | `getArticleComments`             | `article.service.ts:119` |
| GET    | `/comment/article/{articleId}/stats`                                | `getArticleCommentStats`         | `article.service.ts:127` |
| POST   | `/comment/create`                                                   | `createArticleComment`           | `article.service.ts:134` |
| DELETE | `/comment/{id}`                                                     | `deleteArticleComment`           | `article.service.ts:139` |
| GET    | `/articles/author/{scienceId}`                                      | `getAuthorArticles`              | `article.service.ts:154` |
| GET    | `/user/article/statistic/by-year/{year}`                            | `getArticleStatisticByYear`      | `article.service.ts:160` |
| GET    | `/user/article/statistic/by-year-range`                             | `getArticleStatisticByYearRange` | `article.service.ts:169` |
| GET    | `/article-application/{applicationId}/peer-review/submissions/list` | `getReviewersList`               | `article.service.ts:177` |
| GET    | `/article-application/peer-review/reviews/{external_id}`            | `getPeerReviewerResults`         | `article.service.ts:184` |

### author

Source: `src/lib/api/services/author.service.ts`.

| Method | Path                                 | Service function          | Source                 |
| ------ | ------------------------------------ | ------------------------- | ---------------------- |
| GET    | `/author/list`                       | `getAuthors`              | `author.service.ts:18` |
| POST   | `/article-author-affiliation/create` | `createAuthorAffiliation` | `author.service.ts:29` |
| GET    | `/author/find-by-id/{science_id}`    | `searchAuthor`            | `author.service.ts:37` |

### studyfield

Source: `src/lib/api/services/studyfield.service.ts`.

| Method | Path               | Service function | Source                     |
| ------ | ------------------ | ---------------- | -------------------------- |
| GET    | `/studyfield/list` | `getStudyFields` | `studyfield.service.ts:10` |

### language

Source: `src/lib/api/services/language.service.ts`.

| Method | Path             | Service function | Source                   |
| ------ | ---------------- | ---------------- | ------------------------ |
| GET    | `/language/list` | `getLanguages`   | `language.service.ts:10` |

### user

Source: `src/lib/api/services/user.service.ts`.

| Method | Path                   | Service function | Source               |
| ------ | ---------------------- | ---------------- | -------------------- |
| GET    | `/user/profile`        | `getProfile`     | `user.service.ts:11` |
| PATCH  | `/user/profile/update` | `updateProfile`  | `user.service.ts:16` |

### fileupload

Source: `src/lib/api/services/fileupload.service.ts`. See [File uploads](#file-uploads) for the
full presigned-URL flow.

| Method | Path                        | Service function | Source                     |
| ------ | --------------------------- | ---------------- | -------------------------- |
| POST   | `/upload/presigned/put-url` | `uploadFile`     | `fileupload.service.ts:11` |

`uploadFileSubmit` (`fileupload.service.ts:15-21`) is deliberately not a row here: it calls
`axios.put(uploadUrl, ...)` directly against the presigned URL returned by `uploadFile`, bypassing
`apiClient` entirely (no base URL, no `Authorization`/`x-anonymous-token` headers — the presigned
URL itself carries the authorization).

### research-metric

Source: `src/lib/api/services/research-metric.service.ts`.

| Method | Path                                | Service function | Source                          |
| ------ | ----------------------------------- | ---------------- | ------------------------------- |
| POST   | `/research-metric/create-or-update` | `createOrUpdate` | `research-metric.service.ts:13` |

### notification

Source: `src/lib/api/services/notification.service.ts`.

| Method | Path                                 | Service function | Source                       |
| ------ | ------------------------------------ | ---------------- | ---------------------------- |
| POST   | `/notification/register-token`       | `registerToken`  | `notification.service.ts:19` |
| DELETE | `/notification/remove-token/{token}` | `deleteToken`    | `notification.service.ts:23` |
| GET    | `/notification/unread-count`         | `getUnreadCount` | `notification.service.ts:27` |
| GET    | `/notification/my/list`              | `getList`        | `notification.service.ts:32` |
| GET    | `/notification/my/detail/{id}`       | `getDetail`      | `notification.service.ts:50` |

### payment

Source: `src/lib/api/services/payment.service.ts`. Uses the same `apiClient` instance as every
other service (imported from `../client`, `payment.service.ts:1`) — there is no separate Axios
instance — but each call passes an **absolute URL** built by `getBillingBaseUri()`
(`payment.service.ts:9-17`), so Axios ignores `apiClient`'s configured `baseURL` for these three
requests while the request interceptor (token attach) still runs.

`getBillingBaseUri()` resolves to, in order: `NEXT_PUBLIC_BILLING_URL` if set; otherwise
`NEXT_PUBLIC_API_URL` with any trailing `/api` stripped and `/billing/api/v1` appended.

| Method | Path (relative to billing base) | Service function | Source                  |
| ------ | ------------------------------- | ---------------- | ----------------------- |
| GET    | `/users/account`                | `getUserAccount` | `payment.service.ts:27` |
| POST   | `/invoice/create`               | `invoiceCreate`  | `payment.service.ts:32` |
| POST   | `/payments/publish-article`     | `publishArticle` | `payment.service.ts:37` |

`publishArticle` sends an `Idempotency-Key` header alongside the body (`payment.service.ts:38-40`).

### organization

Source: `src/lib/api/services/organization.service.ts`.

⚠️ **`organizationService` is not exported from `src/lib/api/services/index.ts`.** All 13 other
services are re-exported from that barrel; `organization.service.ts` is missing from it. Code that
needs this service must import it directly:
`import { organizationService } from "@/lib/api/services/organization.service"`.

| Method | Path                 | Service function      | Source                       |
| ------ | -------------------- | --------------------- | ---------------------------- |
| GET    | `/organization/list` | `getOrganizationList` | `organization.service.ts:17` |
| POST   | `/user/job`          | `createOrganization`  | `organization.service.ts:27` |
| DELETE | `/user/job`          | `deleteOrganization`  | `organization.service.ts:32` |

## File uploads

Uploading a file is a two-step, presigned-URL flow:

1. **Request a presigned URL.** `fileUploadService.uploadFile` (`fileupload.service.ts:10-13`)
   calls `POST /upload/presigned/put-url` through `apiClient`, sending an `UploadRequest` body and
   getting back an `UploadResponse` (both types from `@/types`) — the response includes a
   short-lived, pre-authorized URL to upload directly to.
2. **Upload the bytes.** `fileUploadService.uploadFileSubmit` (`fileupload.service.ts:15-21`) then
   `PUT`s the raw `File` straight to that presigned URL with `axios.put`, setting
   `Content-Type` from `body.type` (falling back to `application/octet-stream`). This call does not
   go through `apiClient` — it targets object storage, not the backend API, so no `Authorization`
   or `x-anonymous-token` header is attached.

Once a file is stored, `src/utils/buildFileUrl.ts:3-7` turns the stored path into a displayable
URL: if the path is already an absolute `http(s)://` or `blob:` URL it is returned unchanged;
otherwise it is prefixed with `NEXT_PUBLIC_FILE_URL` (`FILE_URL` from `src/constants/envUrl.ts:5`).

## Error handling

The response interceptor in `src/lib/api/client.ts:65-135` only special-cases one thing: a `401`
response, which it routes into the token-refresh logic described in
[Authentication](#authentication) and [ARCHITECTURE.md § Token refresh flow](ARCHITECTURE.md#token-refresh-flow).
Every other error — any non-`401` status, and a `401` on a request already retried once
(`originalRequest._retry`) or on `/auth/refresh-token` itself — is rejected unchanged via
`Promise.reject(error)` (`src/lib/api/client.ts:133`, `77-79`), so callers receive the raw
`AxiosError` exactly as Axios produced it.

There is no central error-code mapping in this codebase — no table translating backend error codes
or HTTP statuses into user-facing messages lives in `src/lib/api/`. `authService.checkPhoneNumber`
is the one place that inspects a specific application code (`response.data._code === "ALREADY_EXISTS"`,
`auth.service.ts:26`) to derive an `isRegistered` flag; every other service function returns
`response.data` as-is and leaves error interpretation to the caller.

## Adding an endpoint

Following the pattern used throughout `src/lib/api/services/` and `src/lib/api/hooks/`:

1. Add the typed request/response shape under `src/types/<domain>/` (or extend an existing file
   there) and export it from `src/types/index.ts`.
2. Add the function to the relevant service object in `src/lib/api/services/<domain>.service.ts`,
   calling `apiClient.<method>(url, ...)` and returning `response.data`.
3. Export the service from `src/lib/api/services/index.ts` (unless it's `organization.service.ts`
   — see the warning above).
4. Wrap the service call in a hook in `src/lib/api/hooks/use<Domain>.ts`, using `useQuery` for
   reads or `useMutation` for writes.
5. Export the hook from `src/lib/api/hooks/index.ts`.
6. Add a query key to the domain's key factory so cache invalidation stays scoped.

Before/after example, using the `studyfield` service and hook end to end:

`src/lib/api/services/studyfield.service.ts` (service function, `:8-17`):

```ts
export const studyFieldService = {
  getStudyFields: async (journalId?: number, search?: string): Promise<StudyFieldListResponse> => {
    const response = await apiClient.get<StudyFieldListResponse>(urls.list, {
      params: { journal_id: journalId, search },
    });
    return response.data;
  },
};
```

`src/lib/api/hooks/useStudyField.ts` (query key + hook, full file):

```ts
export const studyFieldKeys = {
  all: ["studyfield"] as const,
  lists: () => [...studyFieldKeys.all, "list"] as const,
  list: (journalId?: number, search?: string) =>
    [...studyFieldKeys.lists(), { journalId, search }] as const,
};

export function useStudyFields(journalId?: number, search?: string) {
  return useQuery({
    queryKey: studyFieldKeys.list(journalId, search),
    queryFn: () => studyFieldService.getStudyFields(journalId, search),
    enabled: !!journalId,
  });
}
```

`src/lib/api/hooks/index.ts` re-exports it with `export * from "./useStudyField"` alongside the
other 13 domain hook files.

---

_Last updated: 2026-08-03_
_Update this file when: a service function is added, removed, or its path changes._
