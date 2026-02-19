import { apiClient } from "../client";
import {
    ArticleListParams,
    ArticleListResponse,
    ArticleDetailResponse,
    ArticleCreateRequest,
} from "@/types";

const url = {
    list: "/articles/list",
    detail: (id: string | number) => `/articles/detail/${id}`,
    create: (journalId: number) => `/article-application/submit/${journalId}`,
};

export const articleService = {
    getArticles: async (params?: ArticleListParams): Promise<ArticleListResponse> => {
        const response = await apiClient.get<ArticleListResponse>(url.list, {
            params,
        });
        return response.data;
    },

    getArticleDetail: async (id: string | number): Promise<ArticleDetailResponse> => {
        const response = await apiClient.get<ArticleDetailResponse>(url.detail(id));
        return response.data;
    },

    articleCreate: async (body: ArticleCreateRequest, journalId: number) => {
        const response = await apiClient.post<any>(url.create(journalId), body);
        return response.data;
    }
};
