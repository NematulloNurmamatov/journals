"use client";

import { BookOpen } from "lucide-react";
import Image from "next/image";

import calendarIcon from "@/assets/image/icon/calendar.svg";
import globeIcon from "@/assets/image/icon/earth-line.svg";
import eyeIcon from "@/assets/image/icon/eye.svg";
import fileTextIcon from "@/assets/image/icon/file-text-line.svg";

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
    <div className="flex flex-col gap-2.5 sm:flex-row sm:gap-4">
      <div className="relative flex h-32 w-full shrink-0 items-center justify-center overflow-hidden bg-white shadow-md sm:h-[130px] sm:w-[90px]">
        <div className="relative flex h-full w-full flex-col items-center justify-center bg-[#054C54] p-2 text-white">
          <div className="mb-1 rounded border border-white/30 p-1 sm:mb-2">
            <BookOpen className="h-5 w-5 sm:h-6 sm:w-6" />
          </div>
          <span className="text-center text-[10px] leading-tight font-bold">RIC</span>
          <div className="absolute right-0 bottom-0 left-0 h-1 bg-[#1A8D98]" />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent" />
      </div>

      <div className="flex min-w-0 flex-grow flex-col justify-between border border-zinc-100 bg-white p-3 sm:p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mb-3 sm:mb-4">
          <h3 className="font-ibm-sans text-brand mb-1 line-clamp-2 text-sm leading-snug font-normal sm:mb-2.5 sm:text-base sm:leading-[24px] dark:text-teal-300">
            {pub.title}
          </h3>
          <p className="font-ibm-sans text-gray-foreground/80 text-xs leading-tight font-normal sm:text-[14px] sm:leading-[20px] dark:text-zinc-400">
            {pub.issue}
          </p>
        </div>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 sm:gap-6">
            <div className="flex items-center gap-1 text-zinc-400 dark:text-zinc-500">
              <Image src={calendarIcon} alt="calendar" width={14} height={14} />
              <span className="font-ibm-sans text-primary-foreground text-[11px] leading-tight font-normal sm:text-[14px] dark:text-zinc-300">
                {pub.date}
              </span>
            </div>
            <div className="flex items-center gap-1 text-zinc-400 dark:text-zinc-500">
              <Image src={globeIcon} alt="globe" width={14} height={14} />
              <span className="font-ibm-sans text-primary-foreground text-[11px] leading-tight font-normal sm:text-[14px] dark:text-zinc-300">
                {pub.location}
              </span>
            </div>
            <div className="flex items-center gap-1 text-zinc-400 dark:text-zinc-500">
              <Image src={eyeIcon} alt="eye" width={14} height={14} />
              <span className="font-ibm-sans text-primary-foreground text-[11px] leading-tight font-normal sm:text-[14px] dark:text-zinc-300">
                {pub.views}
              </span>
            </div>
          </div>

          <button className="font-ibm-sans text-brand hover:text-brand/80 ml-auto flex items-center gap-1.5 text-[12px] leading-tight font-normal transition-colors sm:text-[14px] dark:text-teal-400">
            Faylni ko'rish
            <Image
              src={fileTextIcon}
              alt="file text"
              width={14}
              height={14}
              className="sm:h-4 sm:w-4"
            />
          </button>
        </div>
      </div>
    </div>
  </div>
);

export default PublicationCard;
