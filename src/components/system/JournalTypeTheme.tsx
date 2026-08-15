"use client";

import { useEffect } from "react";
import { useJournalVariant } from "@/lib/api/hooks";

/**
 * Keeps `<html data-journal-type>` in step with the resolved variant, so CSS token
 * overrides in globals.css and Tailwind's `data-[journal-type=pro]:` variant work.
 *
 * The attribute is first written by the inline script in src/app/layout.tsx, from the
 * config cached in localStorage, so styling is correct before paint on repeat visits.
 * This component corrects it once the live config arrives (first visit, or a config that
 * changed since it was cached).
 */
export function JournalTypeTheme() {
  const type = useJournalVariant();

  useEffect(() => {
    document.documentElement.dataset.journalType = type;
  }, [type]);

  return null;
}
