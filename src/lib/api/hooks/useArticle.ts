import { useQuery, useMutation } from "@tanstack/react-query";
import { articleService } from "../services/article.service";
import { ArticleCreateRequest, ArticleListParams } from "@/types";

export const articleKeys = {
    all: ["articles"] as const,
    lists: () => [...articleKeys.all, "list"] as const,
    list: (params?: ArticleListParams) => [...articleKeys.lists(), params] as const,
    details: () => [...articleKeys.all, "detail"] as const,
    detail: (id: string | number) => [...articleKeys.details(), id] as const,
};

export const useArticles = (params?: ArticleListParams) => {
    return useQuery({
        queryKey: articleKeys.list(params),
        queryFn: () => articleService.getArticles(params),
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
        mutationFn: ({
            body,
            journalId,
        }: {
            body: ArticleCreateRequest;
            journalId: number;
        }) => {
            return articleService.articleCreate(body, journalId);
        },
    });
    return mutate;
}