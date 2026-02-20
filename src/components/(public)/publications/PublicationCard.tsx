'use client';

import { BookOpen } from 'lucide-react';
import Image from 'next/image';

import calendarIcon from '@/assets/image/icon/calendar.svg';
import globeIcon from '@/assets/image/icon/earth-line.svg';
import eyeIcon from '@/assets/image/icon/eye.svg';
import fileTextIcon from '@/assets/image/icon/file-text-line.svg';


export type Publication = {
  id: string;
  title: string;
  issue: string;
  date: string;
  location: string;
  views: number;
};

type PublicationCardProps = {
  pub: Publication;
};

const PublicationCard = ({ pub }: PublicationCardProps) => (
  <div className="">
    <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-4">
      <div className="relative w-full sm:w-[90px] h-32 sm:h-[130px] shrink-0 bg-white shadow-md overflow-hidden flex items-center justify-center">
        <div className="relative w-full h-full bg-[#054C54] flex flex-col items-center justify-center text-white p-2">
          <div className="border border-white/30 rounded p-1 mb-1 sm:mb-2">
            <BookOpen className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <span className="text-[10px] font-bold text-center leading-tight">RIC</span>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#1A8D98]" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent pointer-events-none" />
      </div>

      <div className="flex bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-3 sm:p-5 flex-col flex-grow justify-between min-w-0">
        <div className="mb-3 sm:mb-4">
          <h3 className="font-ibm-sans font-normal text-sm sm:text-base leading-snug sm:leading-[24px] text-brand dark:text-teal-300 mb-1 sm:mb-2.5 line-clamp-2">
            {pub.title}
          </h3>
          <p className="font-ibm-sans font-normal text-xs sm:text-[14px] leading-tight sm:leading-[20px] text-gray-foreground/80 dark:text-zinc-400">
            {pub.issue}
          </p>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-3 mt-auto">
          <div className="flex flex-wrap items-center gap-3 sm:gap-6">
            <div className="flex items-center gap-1 text-zinc-400 dark:text-zinc-500">
              <Image src={calendarIcon} alt="calendar" width={14} height={14} />
              <span className="font-ibm-sans font-normal text-[11px] sm:text-[14px] leading-tight text-primary-foreground dark:text-zinc-300">{pub.date}</span>
            </div>
            <div className="flex items-center gap-1 text-zinc-400 dark:text-zinc-500">
              <Image src={globeIcon} alt="globe" width={14} height={14} />
              <span className="font-ibm-sans font-normal text-[11px] sm:text-[14px] leading-tight text-primary-foreground dark:text-zinc-300">{pub.location}</span>
            </div>
            <div className="flex items-center gap-1 text-zinc-400 dark:text-zinc-500">
              <Image src={eyeIcon} alt="eye" width={14} height={14} />
              <span className="font-ibm-sans font-normal text-[11px] sm:text-[14px] leading-tight text-primary-foreground dark:text-zinc-300">{pub.views}</span>
            </div>
          </div>

          <button className="flex items-center gap-1.5 font-ibm-sans font-normal text-[12px] sm:text-[14px] leading-tight text-brand dark:text-teal-400 hover:text-brand/80 transition-colors ml-auto">
            Faylni ko'rish
            <Image src={fileTextIcon} alt="file text" width={14} height={14} className="sm:w-4 sm:h-4" />
          </button>
        </div>
      </div>
    </div>
  </div>
);

export default PublicationCard;
