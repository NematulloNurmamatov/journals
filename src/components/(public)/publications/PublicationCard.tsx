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
    <div className="flex flex-col md:flex-row gap-2.5">
      <div className="relative w-full md:w-[90px] h-[130px] shrink-0 bg-white shadow-md overflow-hidden flex items-center justify-center">
        <div className="relative w-full h-full bg-[#054C54] flex flex-col items-center justify-center text-white p-2">
          <div className="border border-white/30 rounded p-1 mb-2">
            <BookOpen className="w-6 h-6" />
          </div>
          <span className="text-[10px] font-bold text-center leading-tight">RIC</span>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#1A8D98]" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent pointer-events-none" />
      </div>

      <div className="flex bg-white p-5 flex-col flex-grow justify-between ">
        <div>
          <h3 className="font-ibm-sans font-normal text-[16px] leading-[24px] tracking-normal align-middle text-[#054C54] dark:text-teal-300 mb-2.5 !text-brand">
            {pub.title}
          </h3>
          <p className="font-ibm-sans font-normal text-[14px] leading-[20px] tracking-[0.16px] align-middle !text-gray-foreground ">
            {pub.issue}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 mt-auto">
          <div className="flex items-center  gap-6">
            <div className="flex items-center gap-1.5 text-zinc-400 dark:text-zinc-500">
              <Image src={calendarIcon} alt="calendar" />
              <span className="font-ibm-sans font-normal text-[14px] leading-[18px] tracking-[0.16px] !text-primary-foreground">{pub.date}</span>
            </div>
            <div className="flex items-center gap-1.5 text-zinc-400 dark:text-zinc-500">
              <Image src={globeIcon} alt="globe" />
              <span className="font-ibm-sans font-normal text-[14px] leading-[18px] tracking-[0.16px] !text-primary-foreground">{pub.location}</span>
            </div>
            <div className="flex items-center gap-1.5 text-zinc-400 dark:text-zinc-500">
              <Image src={eyeIcon} alt="eye" />
              <span className="font-ibm-sans font-normal text-[14px] leading-[18px] tracking-[0.16px] !text-primary-foreground">{pub.views}</span>
            </div>
          </div>

          <button className="flex items-center gap-2 font-ibm-sans font-normal text-[14px] leading-[18px] tracking-[0.16px] text-[#054C54] hover:text-brand transition-colors ml-auto">
            Faylni ko'rish
            <Image src={fileTextIcon} alt="file text" width={16} height={16} />
          </button>
        </div>
      </div>
    </div>
  </div>
);

export default PublicationCard;
