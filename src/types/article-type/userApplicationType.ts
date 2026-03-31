import { Article, ArticleJournal } from "./articleType";

export enum StageType {
  Submission = 10,
  TechnicalReview = 20,
  PlagiarismCheck = 30,
  Review = 40,
  Payment = 50,
  Final = 60,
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
