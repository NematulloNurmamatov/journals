import { LocalizedString } from "../common-type";

export interface JournalIndexing {
  id: number;
  indexing: string;
  url: string;
  journal_id: number;
}

export interface JournalPublisher {
  id: number;
  tin: string;
  name: string;
  short_name: string;
  logo: string;
  phone_number: string;
  fax_number: string;
  email: string;
  website: string;
  address: string;
  description: string;
  is_active: boolean;
}

export interface StudyField {
  id: number;
  name: LocalizedString;
  parent_id: number | null;
  code: number | null;
  parent: StudyField | null;
  children: StudyField[] | null;
}

export interface JournalAddress {
  address: string;
  latitude: string;
  longitude: string;
}

export interface JournalSocialNetworks {
  facebook: string | null;
  instagram: string | null;
  telegram: string | null;
  youtube: string | null;
}

export interface JournalDetail {
  id: number;
  name: LocalizedString;
  short_name: LocalizedString;
  issn: string;
  issn_online: string;
  description: LocalizedString;
  rule: LocalizedString;
  article_publish_conditions: LocalizedString;
  date_of_established: string;
  website: string;
  indexing: JournalIndexing[];
  certificate_url: string;
  email: string;
  address: JournalAddress;
  social_networks: JournalSocialNetworks | null;
  phone_number: string;
  cover_image_url: string;
  publisher_id: number;
  publisher: JournalPublisher;
  study_fields: StudyField[];
  publishing_price: number;
  selling_price: number | null;
  access_type: number;
  submission_access: number;
  comment_access: number;
  oak_certificate_url: string;
  peer_review_method: number;
  is_active: boolean;
  is_accepted: boolean;
  rating_count: number;
  rating_sum: number;
  rating_avg: number;
  views_count: number;
  language_id: number;
  language: {
    id: number;
    name: LocalizedString;
    code: string;
  };
  languages: {
    id: number;
    name: LocalizedString;
    code: string;
  }[];
  application_id: number;
}

/**
 * Public design variant a journal is served with.
 *
 * The backend sends this as a free-form string in `JournalConfig.conf.type`, so never
 * cast a raw config value to this type — narrow it with `resolveJournalType()` from
 * `src/lib/journal-variant.ts`, which falls back to the default variant for values this
 * frontend does not know about.
 */
export type JournalType = "classic" | "pro";

export interface JournalConfig {
  id: number;
  journal_id: number;
  journal: JournalDetail;
  website_url: string;
  conf: {
    type: string;
    journal_language_id?: number;
    [key: string]: any;
  };
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface JournalDetailResponse {
  status: number;
  code: string | null;
  message: string | null;
  data: JournalConfig;
}

export interface JournalConfigNotFoundResponse {
  status: number;
  code: 4004;
  _code: "NOT_FOUND";
  message: string;
}

export interface StudyFieldListResponse {
  status: number;
  code: string | null;
  message: string | null;
  data: StudyField[];
}

export interface ChiefEditor {
  id: number;
  full_name: string;
  science_id: string;
  photo?: string;
}

export interface ChiefEditorResponse {
  status: number;
  code: string | null;
  message: string | null;
  data: ChiefEditor[];
}

export interface JournalRatingUser {
  id: number;
  full_name: string;
  science_id: string;
  photo?: string;
}

export interface JournalRating {
  id: number;
  user_id: number;
  user: JournalRatingUser;
  journal_id: number;
  stars: number;
  review: string;
  created_at: string;
}

export interface JournalRatingCreatePayload {
  journal_id: number;
  review: string;
  stars: number;
}

export interface JournalRatingListResponse {
  status: number;
  code: string | null;
  _code: string | null;
  message: string | null;
  data: {
    page: number;
    size: number;
    total: number;
    items: JournalRating[];
  };
}

export interface JournalRatingStatsResponse {
  status: number;
  data: {
    total: number;
    rating1: number;
    rating2: number;
    rating3: number;
    rating4: number;
    rating5: number;
  };
}

export interface ReviewerSubject {
  code: string;
  id: number;
  name: LocalizedString;
}

export interface Reviewer {
  ID: number;
  id: number;
  science_id: string;
  full_name: string;
  phone_number: string;
  subjects: ReviewerSubject[];
  photo?: string;
}

export interface ReviewerResponse {
  status: number;
  code: string | null;
  message: string | null;
  data: Reviewer[];
}

export interface EditorialBoardMember {
  id: number;
  journal_id: number;
  full_name: string;
  role_title: string;
  photo?: string;
  science_id?: string;
  workplace?: string;
  position?: string;
}

export interface EditorialBoardListResponse {
  status: number;
  data: {
    page: number;
    size: number;
    total: number;
    items: EditorialBoardMember[];
  };
}
