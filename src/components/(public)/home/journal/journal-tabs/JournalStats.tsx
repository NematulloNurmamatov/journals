"use client";
import { Eye, Star, LockOpen, Calendar } from "lucide-react";
import { JournalDetail } from "@/types";
import { useTranslation } from "@/contexts/TranslationContext";

interface JournalStatsProps {
  journal?: JournalDetail;
}

export function JournalStats({ journal }: JournalStatsProps) {
  const { t } = useTranslation();
  const iconClass = "h-4 w-4 shrink-0 sm:h-5 sm:w-5";

  const accessTypeText = journal
    ? `${journal.access_type === 10 ? t("enums.articleAccess.open") : t("enums.articleAccess.closed")} ${t("journal.info.accessSuffix")}`
    : "—";

  const yearSuffix = t("journal.info.yearSuffix");
  const formattedDate = journal?.date_of_established
    ? `${new Date(journal.date_of_established).getFullYear()}${yearSuffix ? ` - ${yearSuffix}` : ""}`
    : "—";

  const stats = [
    {
      icon: <LockOpen className={iconClass} strokeWidth={1.75} />,
      value: accessTypeText,
      label: t("journal.info.typeLabel"),
    },
    {
      icon: <Calendar className={iconClass} strokeWidth={1.75} />,
      value: formattedDate,
      label: t("journal.info.dateLabel"),
    },
    {
      icon: <Eye className={iconClass} strokeWidth={1.75} />,
      value: journal?.views_count ? journal.views_count.toLocaleString() : "0",
      label: t("journal.info.viewsLabel"),
    },
    {
      icon: <Star className={iconClass} strokeWidth={1.75} />,
      value: journal ? journal.rating_avg.toFixed(1) : "0",
      label: t("journal.info.ratingsLabel"),
    },
  ];

  return (
    <div className="text-brand lg:text-brand-foreground grid w-full grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4 sm:gap-x-6 lg:gap-x-8">
      {stats.map(({ icon, value, label }) => (
        <div key={label} className="min-w-0 text-center">
          <div className="mb-1.5 flex items-center justify-center gap-2 sm:mb-2">
            {icon}
            <p className="font-ibm-sans text-base leading-tight font-bold whitespace-nowrap sm:text-lg lg:text-xl">
              {value}
            </p>
          </div>
          <p className="font-ibm-sans text-xs leading-tight font-normal opacity-80 sm:text-sm lg:text-base">
            {label}
          </p>
        </div>
      ))}
    </div>
  );
}
