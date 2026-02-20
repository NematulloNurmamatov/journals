'use client';

import React from 'react';
import { Article } from '@/types';

const IssnItem = ({ label, value }: { label: string; value: string | number }) => (
    <div className="relative group">
        <div className="relative ml-2 bg-white dark:bg-zinc-900 shadow-[4px_4px_10px_rgba(0,0,0,0.05)] py-2.5 sm:py-4 px-4 sm:px-6 -skew-x-10 border-r border-y border-zinc-100 dark:border-zinc-800 transition-transform hover:translate-x-1">
            <div className="skew-x-10 flex items-center justify-between gap-2">
                <span className="text-sm sm:text-lg text-zinc-600 dark:text-zinc-400">{label}:</span>
                <span className="text-sm sm:text-base font-semibold text-brand break-all">{value}</span>
            </div>
        </div>
    </div>
);

interface DetailSidebarIssnProps {
    article: Article;
}

export const DetailSidebarIssn: React.FC<DetailSidebarIssnProps> = ({ article }) => {
    const journal = article.journal;
    const issnData = [
        { label: 'DOi', value: journal?.issn_online ?? '-' },
        { label: 'ROI', value: journal?.issn ?? '-' },
    ];

    return (
        <div className="space-y-4">
            {issnData.map((item, index) => (
                <IssnItem key={index} label={item.label} value={item.value} />
            ))}
        </div>
    );
};
