import { useQuery } from "@tanstack/react-query";
import { studyFieldService } from "../services";

export const studyFieldKeys = {
  all: ["studyfield"] as const,
  lists: () => [...studyFieldKeys.all, "list"] as const,
  list: (journalId?: number, search?: string) =>
    [...studyFieldKeys.lists(), { journalId, search }] as const,
};

export function useStudyFields(journalId?: number, search?: string) {
  return useQuery({
    queryKey: studyFieldKeys.list(journalId, search),
    queryFn: () => studyFieldService.getStudyFields(journalId, search),
    enabled: !!journalId,
  });
}
