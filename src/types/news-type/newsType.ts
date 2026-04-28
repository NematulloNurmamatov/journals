import { LocalizedString } from "../common-type";

export interface News {
  id: number;
  journal_id: number;
  title: LocalizedString;
  body: LocalizedString;
  image: string;
  created_at: string;
}

export interface NewsListParams {
  page?: number;
  page_size?: number;
  search?: string;
}

export interface NewsListResponse {
  status: number;
  data: {
    page: number;
    size: number;
    total: number;
    items: News[];
  };
}

export interface NewsDetailResponse {
  status: number;
  data: News;
}
