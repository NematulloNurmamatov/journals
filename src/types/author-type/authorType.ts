import { Job, ResearchMetric } from "../common-type";

export interface AuthorDetail {
  id: number;
  full_name: string;
  science_id: string;
  article_count: number;
  photo?: string;
  academic_title?: string;
  academic_degree?: string;
  orcid_id?: string;
  job?: Job;
  research_metrics?: ResearchMetric[];
}

export interface AuthorListParams {
  name?: string;
  science_id?: string;
  page?: number;
  page_size?: number;
  journal_id?: number;
}

export interface AuthorListResponse {
  status: number;
  data: {
    page: number;
    size: number;
    total: number;
    items: AuthorDetail[];
  };
}

export interface CreateAuthorAffiliationResponseType {
  status: number;
  code: string | number | null;
  _code: string | number | null;
  message: string | null;
  data: AuthorAffiliationType;
}

export interface AuthorAffiliationType {
  id: number;
  article_id: number;
  author_id: number;
  organization_id: number;
  organization_name: string;
  organization_tin: string;
  position_name: string;
}

export interface SearchAuthorResponseType {
  status: number;
  code: string | number | null;
  _code: string | number | null;
  message: string | null;
  data: SearchAuthorType;
}

export interface SearchAuthorType {
  id: number;
  full_name: string;
  science_id: string;
  photo: string;
  academic_title: string;
  academic_degree: string;
  job?: Job;
  research_metrics?: ResearchMetric[];
}
