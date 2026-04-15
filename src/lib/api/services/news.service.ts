import { apiClient } from "../client";
import { NewsDetailResponse, NewsListParams, NewsListResponse } from "@/types";

const url = {
  list: (journalId: number) => `/journal-news/${journalId}/list`,
  detail: (id: number) => `/journal-news/${id}/detail`,
};

export const newsService = {
  getNewsList: async (journalId: number, params?: NewsListParams): Promise<NewsListResponse> => {
    const response = await apiClient.get<NewsListResponse>(url.list(journalId), {
      params,
    });
    return response.data;
  },
  getNewsDetail: async (id: number): Promise<NewsDetailResponse> => {
    const response = await apiClient.get<NewsDetailResponse>(url.detail(id));
    return response.data;
  },
};
