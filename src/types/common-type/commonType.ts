export interface LocalizedString {
    en: string;
    ru: string;
    uz: string;
}


export interface PaginationMeta {
    current_page: number;
    per_page: number;
    total: number;
    total_pages: number;
    has_next: boolean;
    has_prev: boolean;
}

export interface PaginationParams {
    page?: number;
    limit?: number;
    sort_by?: string;
    sort_order?: 'asc' | 'desc';
}

export interface ApiError {
    status: number;
    message: string;
    errors?: Record<string, string[]>;
}

export interface ApiResponse<T> {
    status: number;
    data: T;
    message?: string;
}

export interface LanguageItem {
    id: number;
    name: LocalizedString;
    code: string;
}

export interface LanguageListResponse {
    status: number;
    code: string | null;
    message: string | null;
    data: LanguageItem[];
}

export interface Job {
    id: number;
    organization_tin: string;
    organization_id: number | null;
    organization_name: string;
    user_id: number;
    position_name: string;
}

export interface ResearchMetric {
    id: number;
    user_id: number;
    profile_url: string;
    h_index: number;
    source: string;
}
