import { LocalizedString } from "../common-type";
import { JournalDetail, StudyField } from "../journal-type";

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
    annotation: LocalizedString;
    content_file: string;
    tags: string[] | null;
    doi: string | null;
    roi: string | null;
    journal_id: number;
    journal: JournalDetail;
    expert_conclusion_file: string | null;
    views_count: number;
    rating_count: number;
    rating_sum: number;
    rating_avg: number;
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
