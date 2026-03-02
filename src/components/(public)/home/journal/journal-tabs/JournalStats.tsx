import fileText from "@/assets/image/icon/book-read-fill.svg";
import users from "@/assets/image/icon/team-fill.svg";
import download from "@/assets/image/icon/download-2-line.svg";
import star from "@/assets/image/icon/star-fill.svg";
import Image from "next/image";
import { JournalDetail } from "@/types";

interface JournalStatsProps {
  journal?: JournalDetail;
}

export function JournalStats({ journal }: JournalStatsProps) {
  const stats = [
    {
      icon: fileText,
      value: journal?.views_count ? journal.views_count.toLocaleString() : "0",
      label: "Jami ko‘rishlar",
    },
    { icon: users, value: "230", label: "Faol mualliflar" },
    { icon: download, value: "750K", label: "Yuklab olishlar soni" },
    {
      icon: star,
      value: journal ? `${journal.rating_avg} (${journal.rating_count})` : "0 (0)",
      label: "Reytinglar",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-2.5 border border-zinc-100 bg-white p-3 sm:gap-4 sm:p-4 lg:grid-cols-4 lg:gap-6 lg:p-6 dark:border-zinc-800 dark:bg-zinc-900">
      {stats.map(({ icon, value, label }) => (
        <div key={label} className="min-w-0">
          <div className="flex items-start justify-start">
            <div className="w-full">
              <div className="mb-1 flex items-center justify-start gap-1.5 sm:mb-2 sm:gap-2">
                <Image
                  src={icon}
                  alt=""
                  width={16}
                  height={16}
                  className="shrink-0 text-blue-600 sm:h-5 sm:w-5 dark:text-blue-400"
                />
                <p className="font-ibm-sans truncate text-[15px] leading-tight font-bold text-[#161616] sm:text-[18px] lg:text-[20px] dark:text-zinc-100">
                  {value}
                </p>
              </div>
              <p className="font-ibm-sans text-[11px] leading-[1.3] font-normal text-zinc-500 sm:text-[14px] lg:text-[16px] dark:text-zinc-400">
                {label}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
