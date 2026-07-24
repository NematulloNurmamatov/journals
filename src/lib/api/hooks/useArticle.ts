import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { articleService } from "../services/article.service";
import {
  ArticleCreateRequest,
  ArticleListParams,
  ResubmitApplicationType,
  InvoiceCreateBody,
} from "@/types";

export const articleKeys = {
  all: ["articles"] as const,
  lists: () => [...articleKeys.all, "list"] as const,
  list: (params?: ArticleListParams) => [...articleKeys.lists(), params] as const,
  details: () => [...articleKeys.all, "detail"] as const,
  detail: (id: string | number) => [...articleKeys.details(), id] as const,
  myApplications: (params?: { page?: number; page_size?: number; journal_id?: number }) =>
    [...articleKeys.all, "myApplications", params] as const,
  myApplicationDetail: (applicationId: number) =>
    [...articleKeys.all, "myApplicationDetail", applicationId] as const,
  roiResult: (applicationId: number) => [...articleKeys.all, "roiResult", applicationId] as const,
  articleListOnlyName: () => [...articleKeys.all, "listOnlyName"] as const,
  comments: (articleId: number, params?: { page?: number; page_size?: number }) =>
    [...articleKeys.all, "comments", articleId, params] as const,
  commentStats: (articleId: number) => [...articleKeys.all, "commentStats", articleId] as const,
  authorArticles: (
    scienceId: string,
    params?: {
      page?: number;
      page_size?: number;
      search?: string;
      study_field?: string;
      year?: string;
      journal_id?: number;
    },
  ) => [...articleKeys.all, "authorArticles", scienceId, params] as const,
  statisticByYear: (year: number) => [...articleKeys.all, "statisticByYear", year] as const,
  statisticByYearRange: (from: number, to: number) =>
    [...articleKeys.all, "statisticByYearRange", from, to] as const,
  reviewersList: (applicationId: number) =>
    [...articleKeys.all, "reviewersList", applicationId] as const,
  peerReviewerResults: (externalId: number) =>
    [...articleKeys.all, "peerReviewerResults", externalId] as const,
};

export const useMyApplications = (params?: {
  page?: number;
  page_size?: number;
  journal_id?: number;
}) => {
  return useQuery({
    queryKey: articleKeys.myApplications(params),
    queryFn: () => articleService.getMyApplications(params),
  });
};

export const useMyApplicationDetail = (applicationId: number) => {
  return useQuery({
    queryKey: articleKeys.myApplicationDetail(applicationId),
    queryFn: () => articleService.getMyApplicationDetail(applicationId),
    enabled: !!applicationId,
  });
};

export const useArticles = (params?: ArticleListParams) => {
  return useQuery({
    queryKey: articleKeys.list(params),
    queryFn: () => articleService.getArticles(params),
    enabled: !!params?.journal,
  });
};

export const useArticleDetail = (id: string | number) => {
  return useQuery({
    queryKey: articleKeys.detail(id),
    queryFn: () => articleService.getArticleDetail(id),
    enabled: !!id,
  });
};

export const useArticleRoiResultQuery = (applicationId: number) => {
  return useQuery({
    queryKey: articleKeys.roiResult(applicationId),
    queryFn: () => articleService.getRoiResult(applicationId),
    enabled: !!applicationId,
  });
};

export const useArticleListOnlyName = () => {
  return useQuery({
    queryKey: articleKeys.articleListOnlyName(),
    queryFn: () => articleService.getArticleOnlyName(),
  });
};

export const useArticleComments = (
  articleId?: number,
  params?: { page?: number; page_size?: number },
) => {
  return useQuery({
    queryKey: articleKeys.comments(articleId as number, params),
    queryFn: () => articleService.getArticleComments(articleId as number, params),
    enabled: !!articleId,
  });
};

export const useArticleCommentStats = (articleId?: number) => {
  return useQuery({
    queryKey: articleKeys.commentStats(articleId as number),
    queryFn: () => articleService.getArticleCommentStats(articleId as number),
    enabled: !!articleId,
  });
};

export const useCreateArticleComment = () => {
  return useMutation({
    mutationFn: articleService.createArticleComment,
  });
};

export const useDeleteArticleComment = () => {
  return useMutation({
    mutationFn: (id: number) => articleService.deleteArticleComment(id),
  });
};

export const useAuthorArticles = (
  scienceId?: string,
  params?: {
    page?: number;
    page_size?: number;
    search?: string;
    study_field?: string;
    year?: string;
    journal_id?: number;
  },
) => {
  return useQuery({
    queryKey: articleKeys.authorArticles(scienceId as string, params),
    queryFn: () => articleService.getAuthorArticles(scienceId as string, params),
    enabled: !!scienceId,
  });
};

export const useArticleCreate = () => {
  const mutate = useMutation({
    mutationFn: ({ body, journalId }: { body: ArticleCreateRequest; journalId: number }) => {
      return articleService.articleCreate(body, journalId);
    },
  });
  return mutate;
};

export const useArticleUpdate = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      body,
      applicationId,
    }: {
      body: ResubmitApplicationType;
      applicationId: number;
    }) => articleService.articleUpdate(applicationId, body),
    onSuccess: (_, { applicationId }) => {
      queryClient.invalidateQueries({ queryKey: articleKeys.myApplicationDetail(applicationId) });
      queryClient.invalidateQueries({ queryKey: [...articleKeys.all, "myApplications"] });
    },
  });
};

export const useArticleViewUrl = () => {
  const mutate = useMutation({
    mutationFn: (articleId: number) => {
      return articleService.articleViewUrl(articleId);
    },
  });
  return mutate;
};

export const useArticleResubmitPeerReview = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: { file: string; submission_id: number }) => {
      return articleService.resubmitArticlePeerReview(body);
    },
    onSuccess: (_, { submission_id }) => {
      queryClient.invalidateQueries({ queryKey: articleKeys.myApplicationDetail(submission_id) });
      queryClient.invalidateQueries({ queryKey: [...articleKeys.all, "myApplications"] });
    },
  });
};

export const useInvoiceCreate = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: InvoiceCreateBody) => articleService.invoiceCreate(body),
    onSuccess: (_, { application_id }) => {
      queryClient.invalidateQueries({ queryKey: articleKeys.myApplicationDetail(application_id) });
      queryClient.invalidateQueries({ queryKey: [...articleKeys.all, "myApplications"] });
    },
  });
};

export const useArticleStatisticByYear = (year: number) => {
  return useQuery({
    queryKey: articleKeys.statisticByYear(year),
    queryFn: () => articleService.getArticleStatisticByYear(year),
    enabled: !!year,
  });
};

export const useArticleStatisticByYearRange = (params: { from: number; to: number }) => {
  return useQuery({
    queryKey: articleKeys.statisticByYearRange(params.from, params.to),
    queryFn: () => articleService.getArticleStatisticByYearRange(params),
    enabled: !!params.from && !!params.to,
  });
};

export const useArticleReviewersList = (applicationId: number) => {
  return useQuery({
    queryKey: articleKeys.reviewersList(applicationId),
    queryFn: () => articleService.getReviewersList(applicationId),
    enabled: !!applicationId && applicationId > 0,
  });
};

export const useArticlePeerReviewerResults = (externalId: number) => {
  return useQuery({
    queryKey: articleKeys.peerReviewerResults(externalId),
    queryFn: () => articleService.getPeerReviewerResults(externalId),
    enabled: !!externalId && externalId > 0,
  });
};
