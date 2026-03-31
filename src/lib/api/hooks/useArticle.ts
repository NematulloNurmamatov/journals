import { useQuery, useMutation } from "@tanstack/react-query";
import { articleService } from "../services/article.service";
import { ArticleCreateRequest, ArticleListParams } from "@/types";

export const articleKeys = {
  all: ["articles"] as const,
  lists: () => [...articleKeys.all, "list"] as const,
  list: (params?: ArticleListParams) => [...articleKeys.lists(), params] as const,
  details: () => [...articleKeys.all, "detail"] as const,
  detail: (id: string | number) => [...articleKeys.details(), id] as const,
  myApplications: (params?: { page?: number; page_size?: number }) =>
    [...articleKeys.all, "myApplications", params] as const,
  myApplicationDetail: (applicationId: number) =>
    [...articleKeys.all, "myApplicationDetail", applicationId] as const,
};

export const useMyApplications = (params?: { page?: number; page_size?: number }) => {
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

export const useArticleCreate = () => {
  const mutate = useMutation({
    mutationFn: ({ body, journalId }: { body: ArticleCreateRequest; journalId: number }) => {
      return articleService.articleCreate(body, journalId);
    },
  });
  return mutate;
};

export const useArticleViewUrl = () => {
  const mutate = useMutation({
    mutationFn: (articleId: number) => {
      return articleService.articleViewUrl(articleId);
    },
  });
  return mutate;
};
