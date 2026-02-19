'use client';

import React from 'react';
import Image from 'next/image';

interface DetailContentProps {
    annotation: string;
    quoteIcon: any;
}

export const DetailContent: React.FC<DetailContentProps> = ({ annotation, quoteIcon }) => {
    return (
        <section className="bg-white dark:bg-zinc-900 p-8 lg:p-12 border border-zinc-100 dark:border-zinc-800 relative overflow-hidden">
            <div className="absolute top-2 left-3 text-[#00C1D4] opacity-20">
                <Image src={quoteIcon} alt="" width={80} height={80}/>
            </div>
            <div className="relative">
                <h2 className="font-ibm-sans font-normal text-[20px] leading-[28px] tracking-normal align-middle text-primary-foreground mb-2.5">
                    Annotatsiya
                </h2>
                <div className="font-ibm-sans font-normal text-[16px] leading-[24px] tracking-normal align-middle text-gray-foreground dark:text-zinc-400 space-y-4">
                    {annotation || "Annotatsiya mavjud emas."}
                </div>
            </div>
        </section>
    );
};
