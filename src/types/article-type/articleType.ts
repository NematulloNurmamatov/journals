import { LocalizedString } from "../common-type";
import { StudyField } from "../journal-type";
import { ArticleTagsType } from "@/utils/articleTags";

export interface Author {
  id: number;
  full_name: string;
  photo?: string;
  affiliation?: string;
  science_id: string;
}

export interface Reference {
  id: number;
  name: string;
}

export interface ArticleJournal {
  id: number;
  name: LocalizedString;
  short_name?: LocalizedString;
  issn?: string;
  issn_online?: string;
  description?: LocalizedString;
  rule?: LocalizedString;
  article_publish_conditions?: LocalizedString;
  date_of_established?: string;
  website?: string;
  email?: string;
  phone_number?: string;
  cover_image_url?: string;
  publisher_id?: number;
  publisher?: {
    id: number;
    name: string;
    short_name: string;
    logo?: string;
    phone_number?: string;
    email?: string;
    website?: string;
    address?: string;
    description?: string;
    is_active?: boolean;
  };
  access_type?: number;
  submission_access?: number;
  comment_access?: number;
  publishing_price?: number;
  selling_price?: number;
  is_active?: boolean;
  is_accepted?: boolean;
  rating_count?: number;
  rating_sum?: number;
  rating_avg?: number;
  views_count?: number;
  language_id?: number;
  application_id?: number;
}

export interface Article {
  id: number;
  name: LocalizedString;
  publication_date: string;
  co_authors_count: number;
  co_authors: Author[];
  access_type: number;
  study_fields: StudyField[] | null;
  language_id: number;
  language: {
    id: number;
    name: LocalizedString;
    code: string;
  } | null;
  annotation: LocalizedString | null;
  content_file: string | null;
  tags: ArticleTagsType | null;
  doi: string | null;
  roi: string | null;
  journal_id: number;
  journal: ArticleJournal;
  expert_conclusion_file: string | null;
  views_count: number;
  rating_count: number;
  rating_sum: number;
  rating_avg: number;
  article_author_affiliation: any | null;
  references: Reference[] | null;
}

export type ArticleSortField = "-views_count" | "-rating_sum" | "-publication_date";

export interface ArticleListParams {
  journal?: number;
  language?: string;
  studyfields?: string;
  tags?: string;
  article_title?: string;
  author_name?: string;
  journal_name?: string;
  issn_paper?: string;
  issn_online?: string;
  access_type?: number;
  sort?: ArticleSortField;
  page?: number;
  page_size?: number;
  from_year?: number;
  to_year?: number;
}

export interface ArticleListResponse {
  status: number;
  data: {
    page: number;
    size: number;
    total: number;
    items: Article[];
  };
}

export interface ArticleDetailResponse {
  status: number;
  data: Article;
}

export interface ArticleCommentUser {
  id: number;
  science_id: string;
  full_name: string;
  photo?: string;
}

export interface ArticleComment {
  id: number;
  article_id: number;
  article: unknown | null;
  user_id: number;
  user: ArticleCommentUser;
  content: string;
  rating: number;
  created_at: string;
}

export interface ArticleCommentListResponse {
  status: number;
  data: {
    page: number;
    size: number;
    total: number;
    items: ArticleComment[];
  };
}

export interface ArticleCommentCreatePayload {
  article_id: number;
  content: string;
  rating: number;
}

export interface ArticleCommentStatsResponse {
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
