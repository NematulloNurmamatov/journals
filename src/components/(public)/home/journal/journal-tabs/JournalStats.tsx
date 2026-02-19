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
    <div className="grid grid-cols-2 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 lg:grid-cols-4 p-5 gap-4">
      {stats.map(({ icon, value, label }) => (
        <div
          key={label}
          className=""
        >
          <div className="flex items-start justify-start">
            <div>
              <div className=" flex items-center gap-2 mb-2 justify-start">
                <Image src={icon} alt="" width={20} height={20} className="text-blue-600 dark:text-blue-400" />
                <p className="font-ibm-sans font-normal text-[20px] leading-[28px] tracking-normal align-middle text-[#161616] dark:text-zinc-100">
                  {value}
                </p>
              </div>
              <p className="font-ibm-sans font-normal text-[16px] leading-[22px] tracking-normal align-middle text-zinc-500 dark:text-zinc-400">{label}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
