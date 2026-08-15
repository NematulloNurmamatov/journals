"use client";

import { useJournalDetail, useStudyFields } from "@/lib/api/hooks";
import { useAppSelector } from "@/redux";
import { getJournalId } from "@/redux/selectors/useJournalSelector";

/**
 * Everything the home page needs, independent of which design variant renders it.
 *
 * Variant components (classic, pro, …) must stay markup-only and read their data from
 * here, so a second design does not mean a second copy of the fetching, the loading flag
 * and the error handling.
 */
export function useHomeData() {
  const journalId = useAppSelector(getJournalId);
  const { data: response, isLoading, isError } = useJournalDetail();
  const { data: studyFieldsRes } = useStudyFields(journalId || undefined);

  return {
    journal: response?.data?.journal,
    studyFields: studyFieldsRes?.data ?? [],
    isLoading,
    isError,
  };
}
