export interface EditionJournal {
  id: number;
  name?: { uz?: string };
  short_name?: { uz?: string };
  issn?: string;
  issn_online?: string;
  description?: { uz?: string };
  date_of_established?: string;
  website?: string;
  cover_image_url?: string;
  [key: string]: unknown;
}

export interface Edition {
  id: number;
  journal_id: number;
  journal?: EditionJournal | null;
  file: string;
  cover_image: string;
  name: string;
  number?: string;
  issue?: string;
  volume: string;
  published_at: string;
}

export interface EditionDetailResponse {
  status: number;
  data: Edition;
}

export interface EditionListParams {
  page?: number;
  page_size?: number;
  search?: string;
}

export interface EditionArticlesParams {
  journal_id: number;
  edition_id?: number;
  unassigned?: boolean;
  page?: number;
  page_size?: number;
}

export interface EditionListResponse {
  status: number;
  data: {
    page: number;
    size: number;
    total: number;
    items: Edition[];
  };
}

export interface EditionYearGroup {
  year: number;
  editions: Edition[];
}

export interface EditionListByYearResponse {
  status: number;
  data: {
    years: EditionYearGroup[];
    total: number;
    page: number;
    per_page: number;
  };
}
