"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useJournalDetail } from "@/lib/api/hooks/useJournal";

export function DynamicTitle() {
  const { data } = useJournalDetail();
  const pathname = usePathname();
  const journal = data?.data?.journal;
  const name = journal?.name?.uz || journal?.name?.en || journal?.name?.ru;

  useEffect(() => {
    if (!name) return;
    document.title = name;
    const id = window.setTimeout(() => {
      document.title = name;
    }, 0);
    return () => window.clearTimeout(id);
  }, [name, pathname]);

  return null;
}
