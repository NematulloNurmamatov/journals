import { apiClient } from "../client";
import {
  ArticleListParams,
  ArticleListResponse,
  ArticleDetailResponse,
  ArticleCreateRequest,
  MyApplicationsResponse,
  MyApplicationDetailResponse,
  ResubmitApplicationType,
  InvoiceCreateBody,
  InvoiceCreateResponse,
  GetRoiResultResponseType,
  ArticleListOnlyNameResponse,
  ArticleCommentListResponse,
  ArticleCommentStatsResponse,
  ArticleCommentCreatePayload,
  ArticleStatisticByYearResponse,
  ArticleStatisticByYearRangeResponse,
  GetReviewersListResponse,
  GetPeerReviewerResultsResponse,
} from "@/types";

const url = {
  list: "/articles/list",
  detail: (id: string | number) => `/articles/detail/${id}`,
  create: (journalId: number) => `/article-application/submit/${journalId}`,
  myApplications: "/my-application/list",
  getMyApplicationDetail: (applicationId: number) => `/my-application/detail/${applicationId}`,
  articleViewUrl: (articleId: number) => `/upload/presigned-url/article/${articleId}`,
  resubmitApplication: (applicationId: number) =>
    `/my-application/resubmit-for-technical-review/${applicationId}`,
  resubmitArticlePeerReview: "/my-application/resubmit-for-peer-review",
  invoiceCreate: "/invoice/create",
  getRoiResult: (app_id: number) => `/roi/article/search/${app_id}`,
  getArticleOnlyName: "/articles/list-only-name",
  articleComments: (articleId: number) => `/comment/article/${articleId}/list`,
  articleCommentStats: (articleId: number) => `/comment/article/${articleId}/stats`,
  createArticleComment: "/comment/create",
  deleteArticleComment: (id: number) => `/comment/${id}`,
  authorArticles: (scienceId: string) => `/articles/author/${scienceId}`,
  articleStatisticByYear: (year: number) => `/user/article/statistic/by-year/${year}`,
  articleStatisticByYearRange: "/user/article/statistic/by-year-range",
  getReviewersList: (applicationId: number) =>
    `/article-application/${applicationId}/peer-review/submissions/list`,
  getPeerReviewerResults: (external_id: number) =>
    `/article-application/peer-review/reviews/${external_id}`,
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
    journal_id?: number;
  }): Promise<MyApplicationsResponse> => {
    const response = await apiClient.get<MyApplicationsResponse>(url.myApplications, {
      params,
    });
    return response.data;
  },

  getMyApplicationDetail: async (applicationId: number): Promise<MyApplicationDetailResponse> => {
    const response = await apiClient.get<MyApplicationDetailResponse>(
      url.getMyApplicationDetail(applicationId),
    );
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

  articleUpdate: async (applicationId: number, body: ResubmitApplicationType) => {
    const response = await apiClient.post<any>(url.resubmitApplication(applicationId), body);
    return response.data;
  },

  articleViewUrl: async (articleId: number) => {
    const response = await apiClient.get<any>(url.articleViewUrl(articleId));
    return response.data;
  },

  resubmitArticlePeerReview: async (body: { file: string; submission_id: number }) => {
    const response = await apiClient.post<any>(url.resubmitArticlePeerReview, body);
    return response.data;
  },

  invoiceCreate: async (body: InvoiceCreateBody): Promise<InvoiceCreateResponse> => {
    const response = await apiClient.post<InvoiceCreateResponse>(url.invoiceCreate, body);
    return response.data;
  },

  getRoiResult: async (app_id: number): Promise<GetRoiResultResponseType> => {
    const response = await apiClient.get<GetRoiResultResponseType>(url.getRoiResult(app_id));
    return response.data;
  },

  getArticleOnlyName: async (): Promise<ArticleListOnlyNameResponse> => {
    const response = await apiClient.get<ArticleListOnlyNameResponse>(url.getArticleOnlyName);
    return response.data;
  },

  getArticleComments: async (
    articleId: number,
    params?: { page?: number; page_size?: number },
  ): Promise<ArticleCommentListResponse> => {
    const response = await apiClient.get<ArticleCommentListResponse>(
      url.articleComments(articleId),
      { params },
    );
    return response.data;
  },

  getArticleCommentStats: async (articleId: number): Promise<ArticleCommentStatsResponse> => {
    const response = await apiClient.get<ArticleCommentStatsResponse>(
      url.articleCommentStats(articleId),
    );
    return response.data;
  },

  createArticleComment: async (payload: ArticleCommentCreatePayload) => {
    const response = await apiClient.post(url.createArticleComment, payload);
    return response.data;
  },

  deleteArticleComment: async (id: number) => {
    const response = await apiClient.delete(url.deleteArticleComment(id));
    return response.data;
  },

  getAuthorArticles: async (
    scienceId: string,
    params?: {
      page?: number;
      page_size?: number;
      search?: string;
      study_field?: string;
      year?: string;
      journal_id?: number;
    },
  ): Promise<ArticleListResponse> => {
    const response = await apiClient.get<ArticleListResponse>(url.authorArticles(scienceId), {
      params,
    });
    return response.data;
  },
  getArticleStatisticByYear: async (year: number): Promise<ArticleStatisticByYearResponse> => {
    const response = await apiClient.get<ArticleStatisticByYearResponse>(
      url.articleStatisticByYear(year),
    );
    return response.data;
  },
  getArticleStatisticByYearRange: async (params: {
    from: number;
    to: number;
  }): Promise<ArticleStatisticByYearRangeResponse> => {
    const response = await apiClient.get<ArticleStatisticByYearRangeResponse>(
      url.articleStatisticByYearRange,
      { params },
    );
    return response.data;
  },

  getReviewersList: async (applicationId: number): Promise<GetReviewersListResponse> => {
    const response = await apiClient.get<GetReviewersListResponse>(
      url.getReviewersList(applicationId),
    );
    return response.data;
  },

  getPeerReviewerResults: async (
    external_id: number,
  ): Promise<GetPeerReviewerResultsResponse> => {
    const response = await apiClient.get<GetPeerReviewerResultsResponse>(
      url.getPeerReviewerResults(external_id),
    );
    return response.data;
  },
};
