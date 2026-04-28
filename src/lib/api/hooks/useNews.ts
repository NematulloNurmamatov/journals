import { useQuery } from "@tanstack/react-query";
import { newsService } from "../services/news.service";
import { NewsListParams } from "@/types";

export const newsKeys = {
  all: ["news"] as const,
  lists: () => [...newsKeys.all, "list"] as const,
  list: (journalId: number, params?: NewsListParams) =>
    [...newsKeys.lists(), journalId, params] as const,
  details: () => [...newsKeys.all, "detail"] as const,
  detail: (id: number) => [...newsKeys.details(), id] as const,
};

export function useNewsList(journalId?: number, params?: NewsListParams) {
  return useQuery({
    queryKey: newsKeys.list(journalId as number, params),
    queryFn: () => newsService.getNewsList(journalId as number, params),
    enabled: !!journalId,
  });
}

export function useNewsDetail(id?: number) {
  return useQuery({
    queryKey: newsKeys.detail(id as number),
    queryFn: () => newsService.getNewsDetail(id as number),
    enabled: !!id,
  });
}
