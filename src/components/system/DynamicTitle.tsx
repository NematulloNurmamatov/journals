"use client";

import { useEffect } from "react";
import { useJournalDetail } from "@/lib/api/hooks/useJournal";

export function DynamicTitle() {
  const { data } = useJournalDetail();
  const journal = data?.data?.journal;
  const name = journal?.name?.uz || journal?.name?.en || journal?.name?.ru;

  useEffect(() => {
    if (name) {
      document.title = name;
    }
  }, [name]);

  return null;
}
