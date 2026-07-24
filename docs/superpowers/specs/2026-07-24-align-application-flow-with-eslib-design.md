# Design: Align `journals` article-application flow with `e-slib.uz`

**Date:** 2026-07-24
**Branch:** `feature/align-application-flow-with-eslib`
**Author:** shoxrux (with Claude)

## 1. Goal

Make the article-application ("ariza topshirish") lifecycle in `journals`
behave and be structured **identically** to `e-slib.uz`: the same TypeScript
types, the same application-create form, the same resubmission flows, the same
peer-review detail UI, the same enums — end to end.

`journals` already implements ~80% of this flow against the **same backend**
(`https://api-journal.sciencelib.uz/api`) with the same endpoints and stage
codes. This is a **gap-filling / alignment** effort, not a rewrite. The clean
auth architecture of `journals` (in-memory access token + httpOnly-cookie
refresh + refresh queue) is preserved.

## 2. The one intentional difference: single-journal vs multi-journal

- **`journals` = ONE journal.** The journal is fixed. `journalId` comes from
  Redux (`GLOBAL_JOURNAL_ID = 4`), NOT from the URL.
- **`e-slib.uz` = ALL journals.** `journalId` comes from the URL
  (`/application-create/:id`).

Therefore we **do NOT** add a `/application-create/:id` route to `journals`.
The existing `/article-create` page (Redux journalId) stays. Everything else
inside the flow — types, form fields, validation, payloads, affiliation logic,
resubmit flows, stages, enums — mirrors `e-slib.uz` 1:1.

## 3. Guiding principles

1. Behavior/API/types/structure identical to `e-slib.uz`; code adapted to
   Next.js App Router conventions (no react-router code copied verbatim).
2. API endpoints, payloads, and type shapes match `e-slib.uz` exactly (same
   backend — safe).
3. New tables/drawers/modals use **Ant Design** (both projects already use it).
4. Do NOT touch `journals` token/auth architecture.
5. Keep existing file layout: stage orchestration in
   `src/components/(profile)/profile/my-applications/components/stages/`;
   status-body components in top-level `src/components/{technical,review,payment,final}-stage/`.

## 4. Work items

### 4.1 Peer-review (review-stage) detail — biggest gap

**API** (`src/lib/api/services/article.service.ts`):

- `getReviewersList(applicationId)` → `GET /article-application/{applicationId}/peer-review/submissions/list`
- `getPeerReviewerResults(external_id)` → `GET /article-application/peer-review/reviews/{external_id}`

**Hooks** (`src/lib/api/hooks/useArticle.ts`):

- `useArticleReviewersList(applicationId)` → key `articleKeys.reviewersList(id)`
- `useArticlePeerReviewerResults(external_id)` → key `articleKeys.peerReviewerResults(id)`

**Types** — new file `src/types/article-type/peerReviewType.ts`:
`GetReviewersListResponse`, `ReviewerResult`, `Reviewer`, `Subject`,
`GetPeerReviewerResultsResponse`, `PeerReviewerResultsReview`, `Review2`
(9 review dimensions) — shapes copied from
`e-slib.uz/src/types/article-type/peerReviewType.ts`.

**Enums:**

- `PeerReviewStatus` = Pending=1, Accepted=2, Resubmitted=3, Rejected=-2,
  DeadlineMissed=-1, ReviewDeadlineExpired=-3, MinorRevision=10,
  MajorRevision=20, Recommended=30, NotRecommended=-30
- `ReviewMethod` = 1 one-sided / 2 two-sided / 3 three-sided / 4 open

**Components** — add to `src/components/review-stage/`:

- `ReviewersTable.tsx` (antd Table: reviewer, sent date, deadline,
  `PeerReviewStatus` badge, "view" → drawer)
- `ReviewerDrawer.tsx` (antd Drawer: method, reviewer, specialization, dates,
  live `TimerDisplay` while Pending, `ReviewResponse` list, `StatusAlert`)
- `ReviewResponse.tsx` (verdict timeline + downloadable report file)
- `PeerReviewStatus.tsx` (colored badge)
- `StatusAlert.tsx`, `TimerDisplay.tsx`

`ReviewStage.tsx` keeps existing `ReviewPending/Success/Rejected` and always
renders `ReviewersTable` below (as in `e-slib.uz`).

### 4.2 Application-create form alignment

`src/components/(profile)/article-create/ArticleSubmissionForm.tsx` +
`ArticleCreate.tsx` + `src/lib/validations/articleCreate.ts`:

- Annotation `maxLength` 1500 → **1800**.
- **Affiliation logic** → adopt `e-slib.uz` `buildAffiliationIds`: for the main
  author **and** every co-author, reuse an existing affiliation id when
  org+position unchanged, otherwise create one via
  `POST /article-author-affiliation/create`; pass all ids as
  `article_author_affiliation_ids`. (Today `journals` only creates for
  co-authors with `organization_entered_manually === true`.)
- Add `submission_access` guard: before create, require
  `journal.submission_access === 10` (read from the fixed journal's detail).
- Align Zod field/message structure to `e-slib.uz`.

### 4.3 Resubmission flows (three paths)

- **A) Technical resubmit → full edit route** (`/my-applications/[id]/edit`,
  exists): add `article_author_affiliation_ids` to the payload (+
  `doi_clear`, `expert_conclusion_file_clear`). Endpoint unchanged:
  `POST /my-application/resubmit-for-technical-review/{applicationId}`.
- **B) Technical quick resubmit modal (file-only)** — NEW
  `src/components/modals/ResubmitApplicationModal.tsx`: upload one new `.docx`,
  rebuild a `ResubmitApplicationType` from existing `article`, same
  `resubmit-for-technical-review/{id}` endpoint.
- **C) Peer-review resubmit modal (file-only)** — exists
  (`ResubmitPeerReviewModal`), `POST /my-application/resubmit-for-peer-review`.

`ResubmitApplicationType` (`src/types/article-type/articleCreateType.ts`)
updated to match `e-slib.uz` (adds optional `article_author_affiliation_ids`,
`doi_clear`, `expert_conclusion_file_clear`).

### 4.4 Technical stage + AI-detect

- Add `AiDetectResults.tsx` to `src/components/plagiarism-check/` (human/AI
  percentages, `report_url`), rendered by `TechnicalExpertStage.tsx` from
  `ai_detect_result`.
- Add `ai_detect_result: AiDetectResult` to the `ReviewStage` type in
  `src/types/article-type/userApplicationType.ts` (+ `AiDetectResult` type).

### 4.5 Enum / type fixes

- Fix `StageType` in `userApplicationType.ts`: `10/30/40/50` → **`10/20/30/40`**
  (technical/review/payment/final); move runtime literals onto the enum.
- Add `Requirement` enum (`LITERACY | ANTI_PLAGIARISM | EXPERT_CONCLUSION |
PAYMENT | DOI`) used to gate the expert-conclusion file requirement on edit.

### 4.6 Payment / final stages

Already aligned (Payme, invoice, ROI, `PaymentReceipt`). Change is **minimal**:
reconcile type/field names only where they diverge from `e-slib.uz`.

### 4.7 i18n

Add `uz.json` / `ru.json` / `en.json` keys for the new components (reviewers
table, reviewer drawer, AI-detect, resubmit modal).

## 5. Out of scope

- Routing prefix inconsistency (`/profile/my-applications` list vs
  `/my-applications/[id]` detail) — left as-is unless the user asks.
- Auth/token architecture — untouched.
- Multi-journal support / `/application-create/:id` route — deliberately NOT
  added (journals is single-journal).

## 6. Verification

No test suite exists in either project. Verification via:

- `npm run build` (TypeScript + Next build passes)
- `npm run lint`
- Manual dev-server walkthrough: article-create → my-application detail → each
  stage → all three resubmit flows.

## 7. Reference file map (source of truth = e-slib.uz)

- Form: `e-slib.uz/src/pages/application-create/sections/ArticleSubmission.tsx`
- Validation: `e-slib.uz/src/lib/validations/createArticle.ts`
- API: `e-slib.uz/src/api/requests/articleApplicationApi.ts`,
  `authorApi.ts`, `uploadFileApi.ts`, `paymentApi.ts`
- Stages: `e-slib.uz/src/pages/my-application/sections/*`
- Peer-review: `e-slib.uz/src/components/review-stage/*`,
  `types/article-type/peerReviewType.ts`
- Resubmit modals: `e-slib.uz/src/components/modals/ResubmitApplicationModal.tsx`,
  `ResubmitPeerReviewModal.tsx`
- Enums: `e-slib.uz/src/constants/enum.ts`
