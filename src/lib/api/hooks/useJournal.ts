import { useQuery, useMutation } from "@tanstack/react-query";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/redux";
import { setJournalConfig } from "@/redux/reducers/journal";
import {
  getJournalConfig,
  getJournalDetail,
  getJournalId,
  getJournalWebsiteUrl,
  getJournalConf,
  getJournalConfigType,
  getJournalLanguageId,
  getJournalConfigId,
  getJournalConfigIsActive,
  getJournalConfigCreatedAt,
  getJournalConfigUpdatedAt,
} from "@/redux/selectors/useJournalSelector";
import { journalService, JournalSubscriptionExpiredError } from "../services/journal.service";
import { resolveJournalType } from "@/lib/journal-variant";
import type { JournalType } from "@/types";

export const journalKeys = {
  all: ["journal"] as const,
  details: () => [...journalKeys.all, "detail"] as const,
  detail: (id: number | string) => [...journalKeys.details(), id] as const,
  chiefEditors: () => [...journalKeys.all, "chiefEditor"] as const,
  chiefEditor: (id: number | string) => [...journalKeys.chiefEditors(), id] as const,
  secretaries: () => [...journalKeys.all, "secretary"] as const,
  secretary: (id: number | string) => [...journalKeys.secretaries(), id] as const,
  ratings: (journalId: number, params?: any) =>
    [...journalKeys.all, "ratings", journalId, params] as const,
  ratingStats: (journalId: number) => [...journalKeys.all, "ratingStats", journalId] as const,
  reviewers: (id: number | string) => [...journalKeys.all, "reviewers", id] as const,
  editorialBoard: (id: number | string, params?: { page?: number; page_size?: number }) =>
    [...journalKeys.all, "editorialBoard", id, params] as const,
};

export function useJournalDetail() {
  const dispatch = useAppDispatch();

  const query = useQuery({
    queryKey: journalKeys.details(),
    queryFn: () => journalService.getJournalDetail(),
    retry: (failureCount, error) =>
      !(error instanceof JournalSubscriptionExpiredError) && failureCount < 3,
  });

  useEffect(() => {
    if (query.data?.data) {
      dispatch(setJournalConfig(query.data.data));
    }
  }, [query.data, dispatch]);

  const subscriptionExpiredError =
    query.error instanceof JournalSubscriptionExpiredError ? query.error : undefined;

  return {
    ...query,
    isSubscriptionExpired: !!subscriptionExpiredError,
    subscriptionExpiredHostname: subscriptionExpiredError?.hostname,
  };
}

export function useJournalConfig() {
  return {
    config: useAppSelector(getJournalConfig),
    journal: useAppSelector(getJournalDetail),
    journalId: useAppSelector(getJournalId),
    websiteUrl: useAppSelector(getJournalWebsiteUrl),
    conf: useAppSelector(getJournalConf),
    type: useAppSelector(getJournalConfigType),
    languageId: useAppSelector(getJournalLanguageId),
    configId: useAppSelector(getJournalConfigId),
    isActive: useAppSelector(getJournalConfigIsActive),
    createdAt: useAppSelector(getJournalConfigCreatedAt),
    updatedAt: useAppSelector(getJournalConfigUpdatedAt),
  };
}

/**
 * The design variant the current journal should be rendered with.
 *
 * Always returns a variant this build can render — `DEFAULT_JOURNAL_TYPE` while the config
 * request is still in flight, or when the backend names a variant this build does not know.
 * Prefer the `variants` registry (`@/components/(public)/variants`) over branching on this
 * value inside a component; reach for the hook directly only for one-off tweaks.
 */
export function useJournalVariant(): JournalType {
  return resolveJournalType(useAppSelector(getJournalConfigType));
}

/**
 * `GET /journal/detail/:id` ham ko'rish deb hisoblanadi, shuning uchun
 * maqola detali kabi sessiya davomida bir marta olinadi.
 */
export function useJournalById(id?: number | string) {
  return useQuery({
    queryKey: journalKeys.detail(id as number | string),
    queryFn: () => journalService.getJournalById(id as number | string),
    enabled: !!id,
    staleTime: Infinity,
    refetchOnMount: false,
  });
}

export function useChiefEditor(id?: number | string) {
  return useQuery({
    queryKey: journalKeys.chiefEditor(id as number | string),
    queryFn: () => journalService.getChiefEditor(id as number | string),
    enabled: !!id,
  });
}

export function useSecretary(id?: number | string) {
  return useQuery({
    queryKey: journalKeys.secretary(id as number | string),
    queryFn: () => journalService.getSecretary(id as number | string),
    enabled: !!id,
  });
}

export function useReviewers(id?: number | string) {
  return useQuery({
    queryKey: journalKeys.reviewers(id as number | string),
    queryFn: () => journalService.getReviewers(id as number | string),
    enabled: !!id,
  });
}

export function useEditorialBoard(
  id?: number | string,
  params?: { page?: number; page_size?: number },
) {
  return useQuery({
    queryKey: journalKeys.editorialBoard(id as number | string, params),
    queryFn: () => journalService.getEditorialBoard(id as number | string, params),
    enabled: !!id,
  });
}

export const useJournalRatings = (
  journalId?: number,
  params?: { page?: number; page_size?: number; ordering?: string },
) => {
  return useQuery({
    queryKey: journalKeys.ratings(journalId as number, params),
    queryFn: () => journalService.getJournalRatings(journalId as number, params),
    enabled: !!journalId,
  });
};

export const useJournalRatingStats = (journalId?: number) => {
  return useQuery({
    queryKey: journalKeys.ratingStats(journalId as number),
    queryFn: () => journalService.getJournalRatingStats(journalId as number),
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
