import { LocalizedString } from "@/types/common-type";

export interface ArticleCreateRequest {
    annotation: LocalizedString;
    co_authors_count: number;
    article_author_affiliation_ids: number[];
    co_authors_ids: number[];
    doi: string | null;
    expert_conclusion_file: string | null;
    file: string;
    language_id: number;
    name: LocalizedString;
    study_fields_ids: number[];
    tags: string[];
    references: string[];
}