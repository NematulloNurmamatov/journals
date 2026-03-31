import { apiClient } from "../client";
import {
  ArticleListParams,
  ArticleListResponse,
  ArticleDetailResponse,
  ArticleCreateRequest,
  MyApplicationsResponse,
} from "@/types";

const url = {
  list: "/articles/list",
  detail: (id: string | number) => `/articles/detail/${id}`,
  create: (journalId: number) => `/article-application/submit/${journalId}`,
  myApplications: "/my-application/list",
};

export const articleService = {
  getArticles: async (params?: ArticleListParams): Promise<ArticleListResponse> => {
    const response = await apiClient.get<ArticleListResponse>(url.list, {
      params,
    });
    return response.data;
  },

  getMyApplications: async (params?: {
    page?: number;
    page_size?: number;
  }): Promise<MyApplicationsResponse> => {
    const response = await apiClient.get<MyApplicationsResponse>(url.myApplications, {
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
  },
};
