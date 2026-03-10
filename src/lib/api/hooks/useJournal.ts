import { useQuery, useMutation } from "@tanstack/react-query";
import { journalService } from "../services/journal.service";

export const journalKeys = {
  all: ["journal"] as const,
  details: () => [...journalKeys.all, "detail"] as const,
  detail: (id: number | string) => [...journalKeys.details(), id] as const,
  chiefEditors: () => [...journalKeys.all, "chiefEditor"] as const,
  chiefEditor: (id: number | string) => [...journalKeys.chiefEditors(), id] as const,
  requirements: () => [...journalKeys.all, "requirements"] as const,
  ratings: (journalId: number, params?: any) =>
    [...journalKeys.all, "ratings", journalId, params] as const,
};

export function useJournalDetail(id: number | string) {
  return useQuery({
    queryKey: journalKeys.detail(id),
    queryFn: () => journalService.getJournalDetail(id),
    enabled: !!id,
  });
}

export function useChiefEditor(id: number | string) {
  return useQuery({
    queryKey: journalKeys.chiefEditor(id),
    queryFn: () => journalService.getChiefEditor(id),
    enabled: !!id,
  });
}

export const useJournalRequirements = (journalId: number) => {
  return useQuery({
    queryKey: journalKeys.requirements(),
    queryFn: () => {
      return journalService.getJournalRequirements(journalId);
    },
    enabled: !!journalId,
  });
};

export const useJournalRatings = (
  journalId: number,
  params?: { page?: number; page_size?: number; ordering?: string },
) => {
  return useQuery({
    queryKey: journalKeys.ratings(journalId, params),
    queryFn: () => journalService.getJournalRatings(journalId, params),
    enabled: !!journalId,
  });
};

export const useCreateJournalRating = () => {
  return useMutation({
    mutationFn: journalService.createJournalRating,
  });
};

export const useDeleteJournalRating = () => {
  return useMutation({
    mutationFn: (id: number) => journalService.deleteJournalRating(id),
  });
};
