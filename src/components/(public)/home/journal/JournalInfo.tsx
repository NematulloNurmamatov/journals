"use client";

import { useTranslation } from "@/contexts/TranslationContext";
import { LockOpen, Calendar } from "lucide-react";
import { JournalDetail } from "@/types";
import { ArticleAccess, getArticleAccessLabel } from "@/constants/enums";
import { fullDateFormat } from "@/utils/dateFormats";
import { SubmitArticleButton } from "@/components/shared";

interface JournalInfoProps {
  journal?: JournalDetail;
}

export function JournalInfo({ journal }: JournalInfoProps) {
  const { t } = useTranslation();

  const formattedDate = journal?.date_of_established
    ? fullDateFormat(journal.date_of_established)
    : t("journal.info.dateValue");

  const accessTypeText = journal
    ? getArticleAccessLabel(journal.access_type) + " kirish"
    : t("journal.info.typeValue");

  return (
    <div className="flex justify-between gap-6 p-5 sm:gap-16 sm:p-8 lg:justify-start lg:gap-24 lg:p-8">
      {/* Journal Type */}
      <div className="text-brand lg:text-brand-foreground flex flex-col gap-2">
        <div className="flex items-center gap-2.5">
          <LockOpen className="h-5 w-5 shrink-0 md:h-6 md:w-6" strokeWidth={1.5} />
          <h3 className="font-ibm-sans wrap-break-words text-lg font-normal md:text-xl">
            {accessTypeText}
          </h3>
        </div>
        <p className="font-ibm-sans text-sm opacity-80 md:text-base">
          {t("journal.info.typeLabel")} {/* Jurnal turi */}
        </p>
      </div>

      {/* Created Date */}
      <div className="text-brand lg:text-brand-foreground flex flex-col gap-2 lg:flex-1">
        <div className="flex items-center gap-2.5">
          <Calendar className="h-5 w-5 shrink-0 md:h-6 md:w-6" strokeWidth={1.5} />
          <h3 className="font-ibm-sans text-lg font-normal md:text-xl">{formattedDate}</h3>
        </div>
        <p className="font-ibm-sans text-sm opacity-80 md:text-base">
          {t("journal.info.dateLabel")} {/* Tashkil etilgan sana */}
        </p>
      </div>

      {journal?.submission_access === ArticleAccess.OPEN && (
        <div className="z-10 hidden lg:block">
          <SubmitArticleButton />
        </div>
      )}
    </div>
  );
}
