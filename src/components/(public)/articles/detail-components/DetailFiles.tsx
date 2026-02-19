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
            <div className="bg-white dark:bg-zinc-900 p-2.5  flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    <div className="w-20 h-20 bg-[#F4F4F4]  flex items-center justify-center">
                        <Image src={pdfIcon} alt="file" />
                    </div>
                    <div>
                        <h3 className="font-ibm-sans font-normal text-[20px] leading-7 tracking-normal align-middle text-brand">
                            fayl_{articleId}
                        </h3>
                        <p className="font-ibm-mono font-normal text-[14px] leading-5 tracking-[0.32px] align-middle text-zinc-400 dark:text-zinc-500">
                            {roi || `ABC-${articleId}-0001`}
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-4 w-full md:w-auto">
                    <button className="font-ibm-sans font-normal text-[14px] leading-4.5 tracking-[0.16px] flex-1 md:flex-none px-6 py-[9px] border-2 border-[#054C54] text-[#054C54] dark:border-emerald-500 dark:text-emerald-500 hover:bg-[#054C54] hover:text-white dark:hover:bg-emerald-500 dark:hover:text-zinc-950 transition-all flex items-center justify-center gap-2 group">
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
