"use client";

import { JournalDetail } from "@/types";
import { ArticleAccess } from "@/constants/enums";
import { SubmitArticleButton } from "@/components/shared";
import { JournalStats } from "./journal-tabs";

interface JournalInfoProps {
  journal?: JournalDetail;
}

export function JournalInfo({ journal }: JournalInfoProps) {
  return (
    <div className="flex flex-col gap-6 p-5 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
      <JournalStats journal={journal} />

      <div className="z-10 hidden lg:block">
        <SubmitArticleButton disabled={journal?.submission_access !== ArticleAccess.OPEN} />
      </div>
    </div>
  );
}
