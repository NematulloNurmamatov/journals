import { useQuery } from "@tanstack/react-query";
import { editionService } from "../services/edition.service";
import { EditionListParams } from "@/types";

export const editionKeys = {
  all: ["edition"] as const,
  lists: () => [...editionKeys.all, "list"] as const,
  list: (journalId: number, params?: EditionListParams) =>
    [...editionKeys.lists(), journalId, params] as const,
  details: () => [...editionKeys.all, "detail"] as const,
  detail: (id: number) => [...editionKeys.details(), id] as const,
};

export function useEditions(journalId?: number, params?: EditionListParams) {
  return useQuery({
    queryKey: editionKeys.list(journalId as number, params),
    queryFn: () => editionService.getEditions(journalId as number, params),
    enabled: !!journalId,
  });
}

export function useEditionDetail(id?: number) {
  return useQuery({
    queryKey: editionKeys.detail(id as number),
    queryFn: () => editionService.getEditionDetail(id as number),
    enabled: !!id,
  });
}
