import fileText from '@/assets/image/icon/book-read-fill.svg';
import users from '@/assets/image/icon/team-fill.svg';
import download from '@/assets/image/icon/download-2-line.svg';
import star from '@/assets/image/icon/star-fill.svg';
import Image from 'next/image';
import { JournalDetail } from '@/types';

interface JournalStatsProps {
  journal?: JournalDetail;
}

export function JournalStats({ journal }: JournalStatsProps) {
  const stats = [
    {
      icon: fileText,
      value: journal?.views_count ? journal.views_count.toLocaleString() : '0',
      label: "Jami ko‘rishlar"
    },
    { icon: users, value: '230', label: 'Faol mualliflar' },
    { icon: download, value: '750K', label: "Yuklab olishlar soni" },
    {
      icon: star,
      value: journal ? `${journal.rating_avg} (${journal.rating_count})` : '0 (0)',
      label: 'Reytinglar'
    },
  ];

  return (
    <div className="grid grid-cols-2 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 lg:grid-cols-4 p-3 sm:p-4 lg:p-6 gap-2.5 sm:gap-4 lg:gap-6">
      {stats.map(({ icon, value, label }) => (
        <div key={label} className="min-w-0">
          <div className="flex items-start justify-start">
            <div className="w-full">
              <div className="flex items-center gap-1.5 sm:gap-2 mb-1 sm:mb-2 justify-start">
                <Image src={icon} alt="" width={16} height={16} className="text-blue-600 dark:text-blue-400 sm:w-5 sm:h-5 shrink-0" />
                <p className="font-ibm-sans font-bold text-[15px] sm:text-[18px] lg:text-[20px] leading-tight text-[#161616] dark:text-zinc-100 truncate">
                  {value}
                </p>
              </div>
              <p className="font-ibm-sans font-normal text-[11px] sm:text-[14px] lg:text-[16px] leading-[1.3] text-zinc-500 dark:text-zinc-400">{label}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
