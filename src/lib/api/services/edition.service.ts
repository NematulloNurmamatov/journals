import { apiClient } from "../client";
import {
  ArticleListResponse,
  EditionArticlesParams,
  EditionDetailResponse,
  EditionListParams,
  EditionListResponse,
} from "@/types";

const url = {
  list: (journalId: number) => `/edition/${journalId}/list`,
  detail: (id: number) => `/edition/${id}/detail`,
  articles: "/edition/articles",
};

export const editionService = {
  getEditions: async (
    journalId: number,
    params?: EditionListParams,
  ): Promise<EditionListResponse> => {
    const response = await apiClient.get<EditionListResponse>(url.list(journalId), {
      params,
    });
    return response.data;
  },
  getEditionDetail: async (id: number): Promise<EditionDetailResponse> => {
    const response = await apiClient.get<EditionDetailResponse>(url.detail(id));
    return response.data;
  },
  getEditionArticles: async (params: EditionArticlesParams): Promise<ArticleListResponse> => {
    const response = await apiClient.get<ArticleListResponse>(url.articles, { params });
    return response.data;
  },
};
