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
