'use client';

import React from 'react';
import { Author } from '@/types';
import { SectionHeader } from '@/components/shared';

interface DetailAuthorsProps {
    authors: Author[];
}

export const DetailAuthors: React.FC<DetailAuthorsProps> = ({ authors }) => {
    return (
        <section>
            <SectionHeader title="Hammualliflar" />
            <div className=" ">
                {(authors || []).map((author: Author) => (
                    <div key={author.id} className="py-0.5 hover:bg-zinc-50/50 dark:hover:bg-zinc-800/50 transition-colors">
                        <div className="flex items-start gap-1">
                            <div className="space-y-0.5 sm:space-y-1 p-2 sm:p-2.5 overflow-hidden w-full dark:divide-zinc-800 bg-white dark:bg-zinc-900">
                                <h3 className="font-ibm-sans font-normal! text-[16px] sm:text-[20px] leading-[24px] sm:leading-[28px] tracking-normal text-[#054C54] dark:text-emerald-400 hover:underline cursor-pointer break-words">
                                    {author.full_name}
                                </h3>
                                <p className="font-ibm-mono font-normal! text-[12px] sm:text-[14px] leading-[18px] sm:leading-[20px] tracking-[0.32px] text-zinc-400 dark:text-zinc-500">
                                    ABC-{author.id}-000{author.id}
                                </p>
                                <p className="font-ibm-sans font-normal! text-[13px] sm:text-[16px] leading-[20px] sm:leading-[24px] tracking-normal text-zinc-500 dark:text-zinc-400 break-words">
                                    {author.affiliation || 'NATIONAL ACADEMY OF SCIENCES'} RESEARCH CENTER
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};
