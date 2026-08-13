import { LocalizedString } from "@/types/common-type/commonType";
import { Article, ArticleJournal } from "./articleType";
import { ArticleTagsType } from "@/utils/articleTags";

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

export interface ApplicationDetailType {
  id: number;
  number: string;
  article_id: number;
  article: Article;
  journal_id: number;
  journal: ArticleJournal;
  user_id: number;
  user: any;
  review_stages: ReviewStage[];
  created_at: string;
  updated_at: string;
  invoices: Invoices;
}

export interface ArticleData {
  id: number;
  name: LocalizedString;
  publication_date: string;
  co_authors_count: number;
  co_authors: CoAuthor[];
  access_type: number;
  study_fields: ApplicationStudyField[];
  language_id: number;
  language: Language;
  annotation: LocalizedString;
  content_file: string;
  tags: ArticleTagsType | null;
  doi: any;
  roi: any;
  journal_id: number;
  journal: any;
  expert_conclusion_file: string;
  views_count: number;
  rating_count: number;
  rating_sum: number;
  rating_avg: number;
  references: ApplicationReference[];
}

export interface ApplicationReference {
  id: number;
  name: string;
  article_id: number;
  article: any;
}

export interface CoAuthor {
  id: number;
  full_name: string;
  science_id: string;
  job: CoAuthorJob;
  user: CoAuthorUser;
}

export interface CoAuthorJob {
  id: number;
  organization_tin: string;
  organization_id: number;
  organization_name: string;
  user_id: number;
  position_name: string;
}

export interface CoAuthorUser {
  id: number;
  science_id: string;
  full_name: string;
  academic_title: string;
  academic_degree: string;
}

export interface ApplicationStudyField {
  id: number;
  name: LocalizedString;
  parent_id: number;
  children: any;
}

export interface Language {
  id: number;
  name: LocalizedString;
  code: string;
}

export interface ReviewStage {
  id: number;
  application_id: number;
  application: any;
  stage: number;
  status: number;
  reason?: string;
  reviewer_id?: number;
  reviewer: any;
  reviewed_at?: string;
  created_at: string;
  previous_id: any;
  previous: any;
  anti_plag_result?: AntiPlagResult;
  ai_detect_result?: AiDetectResult;
  spell_check_result?: SpellCheckResult;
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
