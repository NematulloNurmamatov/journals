'use client';

import React from 'react';
import { ExternalLink, Download } from 'lucide-react';
import { SectionHeader } from '@/components/shared';
import Image from 'next/image';
import pdfIcon from '@/assets/image/icon/pdf.svg';
import { GradientButton } from '@/components/ui';

interface DetailFilesProps {
    articleId: number;
    roi: string | null;
}

export const DetailFiles: React.FC<DetailFilesProps> = ({ articleId, roi }) => {
    return (
        <section>
            <SectionHeader title="Maqola faylini ko'rish" />
            <div className="bg-white dark:bg-zinc-900 p-2.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6">
                <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-14 h-14 sm:w-20 sm:h-20 bg-[#F4F4F4] shrink-0 flex items-center justify-center">
                        <Image src={pdfIcon} alt="file" className="w-8 h-8 sm:w-auto sm:h-auto" />
                    </div>
                    <div>
                        <h3 className="font-ibm-sans font-normal text-[16px] sm:text-[20px] leading-6 sm:leading-7 tracking-normal text-brand">
                            fayl_{articleId}
                        </h3>
                        <p className="font-ibm-mono font-normal text-[12px] sm:text-[14px] leading-5 tracking-[0.32px] text-zinc-400 dark:text-zinc-500 break-all">
                            {roi || `ABC-${articleId}-0001`}
                        </p>
                    </div>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-4 w-full sm:w-auto">
                    <button className="font-ibm-sans font-normal text-[13px] sm:text-[14px] leading-4.5 tracking-[0.16px] px-4 sm:px-6 py-[9px] border-2 border-[#054C54] text-[#054C54] dark:border-emerald-500 dark:text-emerald-500 hover:bg-[#054C54] hover:text-white dark:hover:bg-emerald-500 dark:hover:text-zinc-950 transition-all flex items-center justify-center gap-2 group">
                        Faylni online ko'rish
                        <ExternalLink className="w-4 h-4" />
                    </button>
                    <GradientButton>
                        Faylni yuklab olish
                        <Download className="w-4 h-4" />
                    </GradientButton>
                </div>
            </div>
        </section>
    );
};
