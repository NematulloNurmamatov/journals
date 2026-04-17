import { Eye, Star, LockOpen, Calendar } from "lucide-react";
import { JournalDetail } from "@/types";
import { getArticleAccessLabel } from "@/constants/enums";

interface JournalStatsProps {
  journal?: JournalDetail;
}

export function JournalStats({ journal }: JournalStatsProps) {
  const iconClass = "h-4 w-4 shrink-0 sm:h-5 sm:w-5";

  const accessTypeText = journal ? getArticleAccessLabel(journal.access_type) + " kirish" : "—";
  const formattedDate = journal?.date_of_established
    ? `${new Date(journal.date_of_established).getFullYear()} - yil`
    : "—";

  const stats = [
    {
      icon: <LockOpen className={iconClass} strokeWidth={1.75} />,
      value: accessTypeText,
      label: "Jurnal turi",
    },
    {
      icon: <Calendar className={iconClass} strokeWidth={1.75} />,
      value: formattedDate,
      label: "Yaratilgan sana",
    },
    {
      icon: <Eye className={iconClass} strokeWidth={1.75} />,
      value: journal?.views_count ? journal.views_count.toLocaleString() : "0",
      label: "Jami ko‘rishlar",
    },
    {
      icon: <Star className={iconClass} strokeWidth={1.75} />,
      value: journal ? journal.rating_avg.toFixed(1) : "0",
      label: "Reytinglar",
    },
  ];

  return (
    <div className="text-brand lg:text-brand-foreground grid w-full grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4 sm:gap-x-6 lg:gap-x-8">
      {stats.map(({ icon, value, label }) => (
        <div key={label} className="min-w-0 text-center">
          <div className="mb-1.5 flex items-center justify-center gap-2 sm:mb-2">
            {icon}
            <p className="font-ibm-sans text-base leading-tight font-bold sm:text-lg lg:text-xl">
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
