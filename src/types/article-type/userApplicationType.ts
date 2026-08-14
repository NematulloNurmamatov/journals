import { LocalizedString } from "@/types/common-type/commonType";
import { Article, ArticleJournal } from "./articleType";
import { ArticleTagsType } from "@/utils/articleTags";

/**
 * Bosqich raqamlari. `/my-application/detail` javobidagi haqiqiy qiymatlar
 * bilan tekshirilgan: 10, 20, 30, 40.
 *
 * Diqqat: `slib-ui` dagi shu nomli enum boshqacha yozilgan
 * (`Review = 30, Payment = 40, Publish = 50`) va u **noto'g'ri** — o'sha
 * loyihaning o'z komponentlari ham taqriz uchun `stage === 20` ni tekshiradi.
 * Shuning uchun bu yerdagi qiymatlar saqlab qolindi.
 */
export enum StageType {
  Submission = 0,
  TechnicalReview = 10,
  Review = 20,
  Payment = 30,
  Final = 40,
}

export enum StageStatus {
  Pending = 0,
  Completed = 1,
  Rejected = -1,
}

export enum StageLabel {
  Submission = "myApplications.stages.submission",
  TechnicalReview = "myApplications.stages.technicalReview",
  PlagiarismCheck = "myApplications.stages.plagiarismCheck",
  Review = "myApplications.stages.review",
  Payment = "myApplications.stages.payment",
  Final = "myApplications.stages.final",
  Unknown = "myApplications.stages.unknown",
}

export enum StatusLabel {
  Pending = "myApplications.statuses.pending",
  Completed = "myApplications.statuses.completed",
  Rejected = "myApplications.statuses.rejected",
}

export interface CurrentStage {
  id: number;
  application_id: number;
  stage: number;
  status: number;
  reason: string | null;
  reviewer_id: number | null;
  reviewed_at: string | null;
  created_at: string;
  deadline: string;
}

export interface UserApplication {
  id: number;
  number: string;
  article_id: number;
  article: Article;
  journal_id: number;
  journal: ArticleJournal;
  user_id: number;
  current_stage: CurrentStage;
}

export interface MyApplicationsResponse {
  status: number;
  data: {
    page: number;
    size: number;
    total: number;
    items: UserApplication[];
  };
}

export interface MyApplicationDetailResponse {
  status: number;
  code: any;
  _code: any;
  message: any;
  data: ApplicationDetailType;
}

/**
 * `GET /my-application/detail/{id}` javobi.
 *
 * Shakl `/my-application/detail` ning 9 ta arizasidagi haqiqiy javobdan
 * olingan — public maqola javobidan (`Article`) farq qiladi, shuning uchun
 * `article` bu yerda `ArticleData`.
 */
export interface ApplicationDetailType {
  id: number;
  number: string;
  article_id: number;
  article: ArticleData;
  journal_id: number;
  journal: ArticleJournal;
  user_id: number;
  /** Kuzatilgan javoblarda doim `null` (9/9) — shakli noma'lum. */
  user: unknown;
  review_stages: ReviewStage[];
  created_at: string;
  updated_at: string;
  /**
   * Bu endpoint invoice qaytarmaydi — 9 ta arizaning hech birida maydon
   * mavjud emas. `PaymentStage` uni optional chaining bilan o'qiydi, ya'ni
   * kvitansiya bloki hech qachon chizilmaydi. To'lov ma'lumoti kerak bo'lsa
   * alohida billing endpoint'idan olinishi kerak.
   */
  invoices?: Invoices;
}

export interface ArticleData {
  id: number;
  name: LocalizedString;
  publication_date: string;
  co_authors_count: number;
  co_authors: CoAuthor[];
  /**
   * Hammualliflarning tashkilot va lavozimi **shu yerda** keladi — `co_authors`
   * elementlarida `job` yo'q. Ro'yxatni `author_id` bo'yicha `co_authors` bilan
   * bog'lash kerak.
   */
  co_authors_with_affiliation: CoAuthorWithAffiliation[];
  access_type: number;
  study_fields: ApplicationStudyField[];
  language_id: number;
  language: Language;
  annotation: LocalizedString;
  content_file: string;
  tags: ArticleTagsType | null;
  doi: string | null;
  roi: string | null;
  journal_id: number;
  /** Ariza javobida doim `null` — jurnal ma'lumoti yuqoridagi `journal` da. */
  journal: null;
  expert_conclusion_file: string | null;
  views_count: number;
  rating_count: number;
  rating_sum: number;
  rating_avg: number;
  references: ApplicationReference[];
  /** Tizimda ro'yxatdan o'tmagan mualliflar; ko'pincha `null` yoki bo'sh. */
  unconfirmed_authors: UnconfirmedAuthor[] | null;
}

export interface ApplicationReference {
  id: number;
  name: string;
  article_id: number;
  article: null;
}

/**
 * `co_authors` elementi. Bu endpoint faqat shaxsni qaytaradi — tashkilot,
 * lavozim va ilmiy daraja bu yerda **yo'q**, ular
 * `co_authors_with_affiliation` da.
 */
export interface CoAuthor {
  id: number;
  full_name: string;
  science_id: string;
  orcid_id?: string | null;
}

/** `article-author-affiliation` yozuvi: kim, qaysi tashkilotda, qanday lavozimda. */
export interface CoAuthorWithAffiliation {
  /** affiliation yozuvining id si — resubmit'da qayta yuborilsa yangisi yaratilmaydi. */
  id: number;
  article_id: number;
  author_id: number;
  science_id: string;
  /** Muallifning o'zi — yuqori darajada `full_name` yo'q, u shu ichida. */
  author: CoAuthor;
  organization_id: number;
  organization_name: string;
  organization_tin: string;
  position_name: string;
}

export interface UnconfirmedAuthor {
  position: string;
  last_name: string;
  first_name: string;
  organization_name: string;
}

export interface ApplicationStudyField {
  id: number;
  name: LocalizedString;
  parent_id: number;
  code: number;
  parent: ApplicationStudyField | null;
  children: ApplicationStudyField[] | null;
}

export interface Language {
  id: number;
  name: LocalizedString;
  code: string;
}

/**
 * Bosqich yozuvi. Bo'sh maydonlar `undefined` emas, **`null`** bo'lib keladi —
 * shuning uchun ular `| null`. Ilgari `?:` deb yozilgani sababli TypeScript
 * `null` holatini ko'rmasdi.
 */
export interface ReviewStage {
  id: number;
  application_id: number;
  application: null;
  /** 10 texnik, 20 taqriz, 30 to'lov, 40 yakuniy — `StageType` ga qarang. */
  stage: number;
  status: number;
  reason: string | null;
  reviewer_id: number | null;
  reviewer: null;
  reviewed_at: string | null;
  created_at: string;
  previous_id: number | null;
  previous: null;
  anti_plag_result: AntiPlagResult | null;
  ai_detect_result: AiDetectResult | null;
  spell_check_result: SpellCheckResult | null;
  is_old: boolean;
  deadline: string;
}

export interface AntiPlagResult {
  ID: number;
  review_stage_id: number;
  review_stage: any;
  application_id: number;
  application: any;
  article_id: number;
  article: any;
  journal_id: number;
  journal: any;
  id: number;
  status: number;
  status_display: string;
  plagiarism_percent: number;
  legal_percent: number;
  self_cite_percent: number;
  unknown_percent: number;
  short_report_url: string;
  full_report_url: string;
  created_at: any;
  _created_at: string;
  certificate: string;
}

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

export interface SpellCheckResult {
  id: number;
  review_stage_id: number;
  review_stage: any;
  application_id: number;
  application: any;
  journal_id: number;
  journal: any;
  file: string;
  result_file: string;
  status: number;
  submitter_id: number;
  submitter: any;
  result_time: string;
}

export interface Invoices {
  id: number;
  amount: number;
  payment_provider: string;
  is_paid: boolean;
  payment_category: string;
  article_id: number;
  article: any;
  application_id: number;
  application: any;
  journal_id: number;
  journal: any;
  user_id: number;
  user: any;
  ticket_file: string;
  ticket_data: TicketData;
}

export interface TicketData {
  article_name: string;
  invoice_amount: string;
  invoice_date: string;
  invoice_id: string;
  issn: string;
  publisher_name: string;
  publisher_year: string;
  qr_data: string;
  user_full_name: string;
}

export enum AntiPlagStatus {
  Loading = 0, // Uploading
  Loaded = 1, // Uploaded
  Checking = 2, // Checking
  Failed = 3, // Failed
  Success = 4, // Success
  ShortReportPreparing = 5, // Short report preparing
  FullReportPreparing = 6, // Full report preparing
  Ready = 7, // Ready
}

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
