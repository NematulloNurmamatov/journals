# Align Application Flow with e-slib.uz — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Bring the `journals` (Next.js 16) article-application flow to parity with `e-slib.uz` — same types, form, resubmission flows, peer-review detail UI, and enums — for its single fixed journal.

**Architecture:** Gap-fill the existing `journals` flow. Types/enums first (contracts), then API service methods, then React Query hooks, then peer-review UI components, then wiring into stages, then AI-detect, then the quick resubmit modal, then create-form alignment, then verification. `journals` auth architecture is untouched.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript (strict), TanStack Query v5, Ant Design v6, react-hook-form + Zod, Tailwind v4.

## Global Constraints

- Source of truth for behavior/shape = `/Users/mymac/Desktop/library/e-slib.uz`. Both apps hit the SAME backend (`https://api-journal.sciencelib.uz/api`).
- **journals is single-journal:** `journalId` comes from Redux (`GLOBAL_JOURNAL_ID = 4`), never a URL `:id`. Do NOT add `/application-create/:id`.
- **Import mapping when porting from e-slib.uz → journals:**
  - `baseApiClient` / API class → `journals` functional `articleService` (`@/lib/api/services/article.service`).
  - e-slib hooks `@/hooks/*` → journals `@/lib/api/hooks/useArticle`.
  - e-slib types `@/types/article-type/applicationDetailType` → journals `@/types/article-type/userApplicationType`.
  - `FileUpload` → `@/components/shared/FileUpload` (exists in journals, same API).
  - antd messages → `import { message } from "antd"` (static), matching existing `ResubmitPeerReviewModal.tsx`.
  - Buttons in modals → `GradientButton` from `@/components/ui` where siblings use it.
- **i18n:** journals stage/body components use **hardcoded Uzbek strings** (e.g. `"Yuborilgan sana"`), NOT i18n keys. New peer-review/AI-detect components MUST follow this sibling convention — use hardcoded Uzbek strings taken from e-slib's `uz` labels. Do NOT introduce `useTranslation` into these components.
- Every task ends with `npm run build` passing (there is no test suite) and a commit. The pre-commit hook runs `prettier --write .` + `next build` automatically.
- All new files must be exported from the relevant `index.ts` barrel.

---

## Task 1: Types & enums foundation

**Files:**

- Create: `src/types/article-type/peerReviewType.ts`
- Modify: `src/types/article-type/userApplicationType.ts`
- Modify: `src/types/article-type/articleCreateType.ts`
- Modify: `src/types/article-type/index.ts` (add peerReviewType barrel export)

**Interfaces produced (consumed by later tasks):**

- `GetReviewersListResponse`, `ReviewerResult`, `Reviewer`, `Subject`, `GetPeerReviewerResultsResponse`, `PeerReviewerResultsReview`, `Review2` (peerReviewType.ts)
- `PeerReviewStatus`, `ReviewMethod`, `Requirement` enums (userApplicationType.ts)
- `AiDetectResult` type + `ai_detect_result?` on `ReviewStage`
- Fixed `StageType` enum (10/20/30/40)
- Updated `ResubmitApplicationType` with `article_author_affiliation_ids?`

- [ ] **Step 1: Create `peerReviewType.ts`** with exactly these shapes (ported from `e-slib.uz/src/types/article-type/peerReviewType.ts`):

```ts
export interface MultilingualText {
  en: string;
  ru: string;
  uz: string;
}

export interface Subject {
  code: string;
  name: MultilingualText;
}

export interface Reviewer {
  ID: number;
  id: number;
  science_id: string;
  full_name: string;
  mob_phone_no: string;
  subjects: Subject[];
  evaluation?: any;
}

export interface ExtraData {
  application_id: number;
}

export interface ReviewerResult {
  id: number;
  external_idempotency_key: string;
  external_id: number;
  application_id: number;
  application: any;
  reviewer_internal_id: number;
  reviewer: Reviewer;
  reviewer_external_id: number;
  sender_title: string;
  title: string;
  extra_data: ExtraData;
  old_deadline: any;
  deadline: string;
  status: number;
  review_method: number;
  sender_id: number;
  sender: any;
  created_at: string;
  reviews: any;
  version: number;
}

export interface GetReviewersListResponse {
  status: number;
  code: any;
  _code: any;
  message: any;
  data: ReviewerResult[];
}

export interface Review2 {
  author_suggestions: string;
  conclusion: string;
  editorial_suggestions: string;
  experimental_part: string;
  originality: string;
  purpose: string;
  quality: string;
  result: string;
  topic_coverage: string;
}

export interface PeerReviewerResultsReview {
  id: number;
  submission_id: number;
  status: number;
  review: Review2;
  comment: string;
  report_file_link: string;
  submission_file_link: string;
  created_at: string;
}

export interface GetPeerReviewerResultsResponse {
  id: number;
  external_idempotency_key: string;
  external_id: number;
  application_id: number;
  application: any;
  reviewer_internal_id: number;
  reviewer: Reviewer;
  reviewer_external_id: number;
  sender_title: string;
  title: string;
  extra_data: ExtraData;
  old_deadline: any;
  deadline: string;
  status: number;
  review_method: number;
  sender_id: number;
  sender: any;
  created_at: string;
  reviews: PeerReviewerResultsReview[];
  version: number;
}
```

- [ ] **Step 2: In `userApplicationType.ts`, fix `StageType` enum** (was 10/30/40/50):

```ts
export enum StageType {
  Submission = 0,
  TechnicalReview = 10,
  Review = 20,
  Payment = 30,
  Final = 40,
}
```

- [ ] **Step 3: In `userApplicationType.ts`, add `AiDetectResult` type** (after `AntiPlagResult`):

```ts
export interface AiDetectResult {
  ID: number;
  id: number;
  review_stage_id: number;
  review_stage: any;
  application_id: number;
  application: any;
  article_id: number;
  article: any;
  journal_id: number;
  journal: any;
  words_count: number;
  status: number;
  status_display: string;
  human_percent: number;
  warn_percent: number;
  ai_percent: number;
  report_url: string;
  created_at: any;
  _created_at: string;
}
```

- [ ] **Step 4: In `userApplicationType.ts`, add `ai_detect_result?` to the `ReviewStage` interface** (next to `anti_plag_result?`):

```ts
  anti_plag_result?: AntiPlagResult;
  ai_detect_result?: AiDetectResult;
  spell_check_result?: SpellCheckResult;
```

- [ ] **Step 5: In `userApplicationType.ts`, add the three workflow enums** (ported from `e-slib.uz/src/constants/enum.ts`) at the end of the file:

```ts
export enum PeerReviewStatus {
  StatusPending = 1,
  StatusAccepted = 2,
  StatusResubmitted = 3,
  StatusRejected = -2,
  StatusDeadlineMissed = -1,
  StatusReviewDeadlineExpired = -3,
  StatusMinorRevision = 10,
  StatusMajorRevision = 20,
  StatusRecommended = 30,
  StatusNotRecommended = -30,
}

export enum ReviewMethod {
  BirTomonlamaAnonim = 1,
  IkkiTomonlamaAnonim = 2,
  UchTomonlamaAnonim = 3,
  OchiqTaqriz = 4,
}

export enum Requirement {
  LITERACY = "LITERACY",
  ANTI_PLAGIARISM = "ANTI_PLAGIARISM",
  EXPERT_CONCLUSION = "EXPERT_CONCLUSION",
  PAYMENT = "PAYMENT",
  DOI = "DOI",
}
```

- [ ] **Step 6: In `articleCreateType.ts`, update `ResubmitApplicationType`** to add optional affiliation ids:

```ts
export interface ResubmitApplicationType {
  annotation: LocalizedString;
  co_authors_count: number;
  co_authors_ids: number[];
  article_author_affiliation_ids?: number[];
  doi: string | null;
  doi_clear: boolean;
  expert_conclusion_file: string | null;
  expert_conclusion_file_clear: boolean;
  file: string;
  language_id: number;
  name: LocalizedString;
  study_fields_ids: number[];
}
```

- [ ] **Step 7: In `src/types/article-type/index.ts`, add** `export * from "./peerReviewType";`

- [ ] **Step 8: Verify build & commit**

```bash
cd /Users/mymac/Desktop/journals && npm run build
```

Expected: `Compiled successfully`, TypeScript passes.

```bash
git add src/types/article-type/ && git commit -m "feat(types): peer-review + ai-detect types, workflow enums, fix StageType"
```

---

## Task 2: API service methods (reviewers list + peer-review results)

**Files:**

- Modify: `src/lib/api/services/article.service.ts`

**Interfaces:**

- Consumes: `GetReviewersListResponse`, `GetPeerReviewerResultsResponse` (Task 1)
- Produces: `articleService.getReviewersList(applicationId)`, `articleService.getPeerReviewerResults(external_id)`

- [ ] **Step 1: Add URL entries** to the `url` object:

```ts
  getReviewersList: (applicationId: number) =>
    `/article-application/${applicationId}/peer-review/submissions/list`,
  getPeerReviewerResults: (external_id: number) =>
    `/article-application/peer-review/reviews/${external_id}`,
```

- [ ] **Step 2: Add the two service methods** (inside the `articleService` object) and import the two response types at top:

```ts
  getReviewersList: async (applicationId: number): Promise<GetReviewersListResponse> => {
    const response = await apiClient.get<GetReviewersListResponse>(
      url.getReviewersList(applicationId),
    );
    return response.data;
  },

  getPeerReviewerResults: async (
    external_id: number,
  ): Promise<GetPeerReviewerResultsResponse> => {
    const response = await apiClient.get<GetPeerReviewerResultsResponse>(
      url.getPeerReviewerResults(external_id),
    );
    return response.data;
  },
```

Add to the import block from `@/types`: `GetReviewersListResponse, GetPeerReviewerResultsResponse`.

- [ ] **Step 3: Verify build & commit**

```bash
cd /Users/mymac/Desktop/journals && npm run build
```

Expected: passes.

```bash
git add src/lib/api/services/article.service.ts && git commit -m "feat(api): getReviewersList + getPeerReviewerResults service methods"
```

---

## Task 3: React Query hooks + query keys

**Files:**

- Modify: `src/lib/api/hooks/useArticle.ts`

**Interfaces:**

- Consumes: `articleService.getReviewersList`, `getPeerReviewerResults` (Task 2)
- Produces: `articleKeys.reviewersList(id)`, `articleKeys.peerReviewerResults(id)`, `useArticleReviewersList(applicationId)`, `useArticlePeerReviewerResults(external_id)`

- [ ] **Step 1: Add query-key factory entries** to `articleKeys`:

```ts
  reviewersList: (applicationId: number) =>
    [...articleKeys.all, "reviewersList", applicationId] as const,
  peerReviewerResults: (externalId: number) =>
    [...articleKeys.all, "peerReviewerResults", externalId] as const,
```

- [ ] **Step 2: Add the two query hooks** (follow the `useMyApplicationDetail` pattern in the same file):

```ts
export const useArticleReviewersList = (applicationId: number) => {
  return useQuery({
    queryKey: articleKeys.reviewersList(applicationId),
    queryFn: () => articleService.getReviewersList(applicationId),
    enabled: !!applicationId && applicationId > 0,
  });
};

export const useArticlePeerReviewerResults = (externalId: number) => {
  return useQuery({
    queryKey: articleKeys.peerReviewerResults(externalId),
    queryFn: () => articleService.getPeerReviewerResults(externalId),
    enabled: !!externalId && externalId > 0,
  });
};
```

- [ ] **Step 3: Verify build & commit**

```bash
cd /Users/mymac/Desktop/journals && npm run build
```

```bash
git add src/lib/api/hooks/useArticle.ts && git commit -m "feat(hooks): reviewers list + peer-reviewer results query hooks"
```

---

## Task 4: Peer-review presentational components

**Files:**

- Create: `src/components/review-stage/PeerReviewStatus.tsx`
- Create: `src/components/review-stage/TimerDisplay.tsx`
- Create: `src/components/review-stage/StatusAlert.tsx`
- Create: `src/components/review-stage/ReviewResponse.tsx`
- Create: `src/components/review-stage/ReviewerDrawer.tsx`
- Create: `src/components/review-stage/ReviewersTable.tsx`
- Modify: `src/components/review-stage/index.ts`

**Interfaces:**

- Consumes: Task 1 types + enums, Task 3 hook `useArticlePeerReviewerResults`.
- Produces: `ReviewersTable` (props `{ applicationId: number }`), and the supporting components it composes.

Port each component from its `e-slib.uz/src/components/review-stage/<same-name>.tsx` counterpart, applying the Global-Constraints import mapping and replacing `useTranslation`/`t("...")` calls with the corresponding hardcoded Uzbek string (use the `uz` value from e-slib's `public/locales/uz/translation.json` for that key). Each file starts with `"use client";`.

- [ ] **Step 1: `PeerReviewStatus.tsx`** — port e-slib `PeerReviewStatus.tsx`. It maps the `PeerReviewStatus` enum → antd `Tag`/badge with color + Uzbek label (labels from the enum comments in Task 1 Step 5). Export `default` and named.

- [ ] **Step 2: `TimerDisplay.tsx`** — port e-slib `TimerDisplay.tsx` (live countdown to `deadline`, `useEffect` + `setInterval`, cleared on unmount). Pure presentational.

- [ ] **Step 3: `StatusAlert.tsx`** — port e-slib `StatusAlert.tsx` (antd `Alert` variant chosen by peer-review status).

- [ ] **Step 4: `ReviewResponse.tsx`** — port e-slib `ReviewResponse.tsx` (timeline of `PeerReviewerResultsReview[]`: status label+color+icon, 9 `Review2` dimensions, download `report_file_link`). Takes the reviews array as a prop.

- [ ] **Step 5: `ReviewerDrawer.tsx`** — port e-slib `ReviewerDrawer.tsx` (antd `Drawer`: review method via `ReviewMethod`, reviewer, specialization from `subjects`, dates, `TimerDisplay` while `StatusPending`, `ReviewResponse` list from `useArticlePeerReviewerResults(external_id)`, `StatusAlert`). Props: `{ open, onClose, reviewer: ReviewerResult }`.

- [ ] **Step 6: `ReviewersTable.tsx`** — port e-slib `ReviewersTable.tsx` (antd `Table`: columns reviewer full_name, sent date, deadline, `PeerReviewStatus` badge, "view" action → opens `ReviewerDrawer`). Props: `{ applicationId: number }`. Uses `useArticleReviewersList(applicationId)`; holds selected-reviewer + drawer-open state.

- [ ] **Step 7: Update `src/components/review-stage/index.ts`** to re-export all new components alongside the existing `ReviewPending/ReviewSuccess/ReviewRejected`.

- [ ] **Step 8: Verify build & commit**

```bash
cd /Users/mymac/Desktop/journals && npm run build
```

Expected: passes (components compile even though not yet rendered).

```bash
git add src/components/review-stage/ && git commit -m "feat(review-stage): reviewers table, reviewer drawer, review response, status, timer"
```

---

## Task 5: Wire `ReviewersTable` into `ReviewStage`

**Files:**

- Modify: `src/components/(profile)/profile/my-applications/components/stages/ReviewStage.tsx`

**Interfaces:**

- Consumes: `ReviewersTable` (Task 4), existing `applicationDetail.id`.

- [ ] **Step 1: Import `ReviewersTable`** from `@/components/review-stage` and render it always (below the existing status bodies, matching e-slib's `ReviewStage`):

```tsx
{
  reviewStage?.status === StageStatus.Pending && <ReviewPending />;
}
{
  reviewStage?.status === StageStatus.Completed && <ReviewSuccess />;
}
{
  reviewStage?.status === StageStatus.Rejected && <ReviewRejected />;
}

<ReviewersTable applicationId={applicationDetail.id} />;
```

- [ ] **Step 2: Verify build & commit**

```bash
cd /Users/mymac/Desktop/journals && npm run build
```

```bash
git add "src/components/(profile)/profile/my-applications/components/stages/ReviewStage.tsx" && git commit -m "feat(review-stage): render reviewers table in review stage"
```

---

## Task 6: AI-detect results component + wire into technical stage

**Files:**

- Create: `src/components/plagiarism-check/AiDetectResults.tsx`
- Modify: `src/components/plagiarism-check/index.ts`
- Modify: `src/components/(profile)/profile/my-applications/components/stages/TechnicalExpertStage.tsx`

**Interfaces:**

- Consumes: `AiDetectResult` (Task 1).
- Produces: `AiDetectResults` (props `{ aiDetectResult: AiDetectResult }`).

- [ ] **Step 1: Create `AiDetectResults.tsx`** — port e-slib `plagiarism-check/AiDetectResults.tsx` (human/warn/AI percent cards, gate on `status`, open `report_url`), hardcoded Uzbek strings, `"use client";`, matching `PlagiarismResults.tsx` styling in journals.

- [ ] **Step 2: Export it** from `src/components/plagiarism-check/index.ts`.

- [ ] **Step 3: In `TechnicalExpertStage.tsx`**, derive and render it:

```tsx
const aiDetectResult = technicalStage?.ai_detect_result;
```

and after the `PlagiarismResults` block:

```tsx
{
  aiDetectResult && (
    <div className="space-y-4">
      <AiDetectResults aiDetectResult={aiDetectResult} />
    </div>
  );
}
```

Add `AiDetectResults` to the `@/components/plagiarism-check` import.

- [ ] **Step 4: Verify build & commit**

```bash
cd /Users/mymac/Desktop/journals && npm run build
```

```bash
git add src/components/plagiarism-check/ "src/components/(profile)/profile/my-applications/components/stages/TechnicalExpertStage.tsx" && git commit -m "feat(technical-stage): AI-detect results"
```

---

## Task 7: Quick technical resubmit modal (file-only)

**Files:**

- Create: `src/components/modals/ResubmitApplicationModal.tsx`
- Modify: `src/components/modals/index.ts`

**Interfaces:**

- Consumes: `useArticleUpdate` (existing, `@/lib/api/hooks/useArticle`), `ApplicationDetailType`, `ResubmitApplicationType` (Task 1).
- Produces: `ResubmitApplicationModal` (props `{ open, onClose, applicationDetail, onSuccess? }`).

- [ ] **Step 1: Create `ResubmitApplicationModal.tsx`** — port e-slib `modals/ResubmitApplicationModal.tsx`, adapted: use journals' `useArticleUpdate()` mutation (it already targets `resubmit-for-technical-review/{id}` and invalidates caches) instead of e-slib's `useArticleApplicationResubmitMutate`; call it as `updateArticle({ applicationId: applicationDetail.id, body: resubmitData })` matching journals' `useArticleUpdate` signature; use `import { message } from "antd"` static; hardcoded Uzbek strings; `"use client";`. Build `resubmitData: ResubmitApplicationType` from `applicationDetail.article` exactly as in e-slib (annotation, co_authors_count, co_authors_ids from `article.co_authors.map(a => a.id)`, doi/doi_clear, expert_conclusion_file/\_clear, file = new upload, language_id, name, study_fields_ids). Omit `article_author_affiliation_ids` (leave affiliations untouched).

  > Verify `useArticleUpdate`'s exact call signature in `useArticle.ts` before wiring and match it.

- [ ] **Step 2: Export** from `src/components/modals/index.ts`.

- [ ] **Step 3: Verify build & commit**

```bash
cd /Users/mymac/Desktop/journals && npm run build
```

```bash
git add src/components/modals/ && git commit -m "feat(modals): quick file-only technical resubmit modal"
```

---

## Task 8: Application-create form alignment

**Files:**

- Modify: `src/components/(profile)/article-create/ArticleSubmissionForm.tsx` (annotation maxLength)
- Modify: `src/components/(profile)/article-create/ArticleCreate.tsx` (affiliation logic + submission_access guard)
- Modify: `src/components/(profile)/article-create/ArticleEdit.tsx` (affiliation ids in resubmit payload)
- Modify: `src/lib/validations/articleCreate.ts` (annotation max 1800)

**Interfaces:**

- Consumes: existing `useAuthor` affiliation-create hook/service, `useJournalById`.

- [ ] **Step 1: Annotation maxLength 1500 → 1800** in `ArticleSubmissionForm.tsx` (FormTextarea `maxLength` for the three annotation fields) and in `articleCreate.ts` Zod schema if a max is enforced there.

- [ ] **Step 2: In `ArticleCreate.tsx`, replace the affiliation logic** with e-slib's `buildAffiliationIds` behavior: for the main author AND every co-author, reuse an existing `article-author-affiliation` id when org+position unchanged, else create via the affiliation-create mutation (`POST /article-author-affiliation/create`); collect all returned ids into `article_author_affiliation_ids`. Reference: `e-slib.uz/src/pages/application-create/sections/ArticleSubmission.tsx` `buildAffiliationIds` + `onSubmit`.

  > First read `journals` `ArticleCreate.tsx` and the author affiliation hook (`src/lib/api/hooks/useAuthor.ts` / `author.service.ts`) to find the exact create-affiliation call and the co-author org fields available.

- [ ] **Step 3: In `ArticleCreate.tsx`, add the `submission_access` guard** before submit: if `journalDetail.data.submission_access !== 10`, show an antd warning message and return (do not submit). journalDetail already loaded via `useJournalById`.

- [ ] **Step 4: In `ArticleEdit.tsx`, add `article_author_affiliation_ids`** to the `ResubmitApplicationType` payload, built with the same `buildAffiliationIds` logic as create (so affiliations persist on technical resubmit), matching e-slib's edit-mode `onSubmit`.

- [ ] **Step 5: Verify build & commit**

```bash
cd /Users/mymac/Desktop/journals && npm run build
```

```bash
git add "src/components/(profile)/article-create/" src/lib/validations/articleCreate.ts && git commit -m "feat(article-create): align annotation length, affiliation logic, submission_access guard, resubmit affiliations"
```

---

## Task 9: Final verification

**Files:** none (verification only)

- [ ] **Step 1: Full build**

```bash
cd /Users/mymac/Desktop/journals && npm run build
```

Expected: `Compiled successfully`, TypeScript passes, all routes listed.

- [ ] **Step 2: Lint**

```bash
cd /Users/mymac/Desktop/journals && npm run lint
```

Expected: no errors (warnings acceptable if pre-existing).

- [ ] **Step 3: Manual dev-server walkthrough** (report results, do not auto-pass):

```bash
cd /Users/mymac/Desktop/journals && npm run dev
```

Check: article-create submits (affiliations created, submission_access respected) → my-application detail → technical stage shows plagiarism + AI-detect → review stage shows reviewers table + drawer + reviewer results → payment/final stages render → all three resubmit flows (technical edit route, technical quick modal, peer-review modal) open and submit.

- [ ] **Step 4: Final commit if any fixups** and report done.

---

## Self-Review notes

- **Spec coverage:** 4.1→Tasks 1-5; 4.2→Task 8; 4.3→Tasks 1(type),7,8; 4.4→Task 6; 4.5→Task 1; 4.6→(minimal, folded into Task 1 types); 4.7→handled via hardcoded-Uzbek convention (no separate i18n task — see Global Constraints).
- **Type consistency:** `ResubmitApplicationType.article_author_affiliation_ids?` (Task 1) is consumed in Tasks 7 (omitted) & 8 (included) — consistent. `useArticleUpdate` signature must be confirmed at Task 7 Step 1.
- **Payment/final (4.6):** no code task — already aligned; only type reconciliation, covered by Task 1. If Task 9 surfaces a field mismatch, fix inline.
