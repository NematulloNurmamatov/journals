'use client';

import React from 'react';
import Image from 'next/image';
import { Star } from 'lucide-react';
import { Article } from '@/types';
import { getArticleAccessLabel } from '@/constants/enums';

interface DetailHeaderProps {
    article: Article;
    date: string;
    lockIcon: any;
    calendarIcon: any;
    eyeIcon: any;
}

export const DetailHeader: React.FC<DetailHeaderProps> = ({
    article,
    date,
    lockIcon,
    calendarIcon,
    eyeIcon
}) => {
    return (
        <div className="text-white pt-4 pb-12 relative z-30">
            <div className="container mx-auto px-4 lg:px-8">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-12 gap-y-6 sm:gap-y-4">
                        <div className="flex flex-col items-center gap-1 sm:gap-2">
                            <div className="flex items-center gap-1.5 sm:gap-2">
                                <Image src={lockIcon} alt="" width={18} height={18} className="brightness-200 sm:w-[20px] sm:h-[20px]" />
                                <span className="font-bold text-xs sm:text-sm">{getArticleAccessLabel(article.access_type)}</span>
                            </div>
                            <span className="text-[10px] sm:text-[11px] text-zinc-300 uppercase tracking-widest">Maqola turi:</span>
                        </div>

                        <div className="flex flex-col items-center gap-1 sm:gap-2">
                            <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-bold">
                                <Image src={calendarIcon} alt="" width={18} height={18} className="brightness-200 sm:w-[20px] sm:h-[20px]" />
                                <span>{date}</span>
                            </div>
                            <span className="text-[10px] sm:text-[11px] text-zinc-300 uppercase tracking-widest">Yaratilgan sana:</span>
                        </div>

                        <div className="flex flex-col items-center gap-1 sm:gap-2">
                            <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-bold">
                                <Image src={eyeIcon} alt="" width={18} height={18} className="brightness-200 sm:w-[20px] sm:h-[20px]" />
                                <span>{article.views_count}</span>
                            </div>
                            <span className="text-[10px] sm:text-[11px] text-zinc-300 uppercase tracking-widest">Ko'rishlar soni:</span>
                        </div>

                        <div className="flex flex-col items-center gap-1 sm:gap-2">
                            <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-bold">
                                <Star className="w-4 h-4 sm:w-5 sm:h-5 text-zinc-100 fill-zinc-100" />
                                <span>{article.rating_avg.toFixed(1)}</span>
                            </div>
                            <span className="text-[10px] sm:text-[11px] text-zinc-300 uppercase tracking-widest">Reyting:</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
