"use client";

import React from "react";
import { Author } from "@/types";
import { SectionHeader } from "@/components/shared";

interface DetailAuthorsProps {
  authors: Author[];
}

export const DetailAuthors: React.FC<DetailAuthorsProps> = ({ authors }) => {
  return (
    <section>
      <SectionHeader title="Hammualliflar" />
      <div className=" ">
        {(authors || []).map((author: Author) => (
          <div
            key={author.id}
            className="py-0.5 transition-colors hover:bg-zinc-50/50 dark:hover:bg-zinc-800/50"
          >
            <div className="flex items-start gap-1">
              <div className="w-full space-y-0.5 overflow-hidden bg-white p-2 sm:space-y-1 sm:p-2.5 dark:divide-zinc-800 dark:bg-zinc-900">
                <h3 className="font-ibm-sans cursor-pointer text-[16px] leading-[24px] font-normal! tracking-normal break-words text-[#054C54] hover:underline sm:text-[20px] sm:leading-[28px] dark:text-emerald-400">
                  {author.full_name}
                </h3>
                <p className="font-ibm-mono text-[12px] leading-[18px] font-normal! tracking-[0.32px] text-zinc-400 sm:text-[14px] sm:leading-[20px] dark:text-zinc-500">
                  ABC-{author.id}-000{author.id}
                </p>
                <p className="font-ibm-sans text-[13px] leading-[20px] font-normal! tracking-normal break-words text-zinc-500 sm:text-[16px] sm:leading-[24px] dark:text-zinc-400">
                  {author.affiliation || "NATIONAL ACADEMY OF SCIENCES"} RESEARCH CENTER
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
