"use client";

import { FileText, Clock, Quote } from 'lucide-react';

export const ArticleStatsGrid = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 md:gap-5">
            {/* Articles Count */}
            <div className="bg-white p-6 border flex items-center gap-2.5">
                <div className="w-10 h-10 bg-cyan-100 flex items-center justify-center text-brand">
                    <FileText className="w-6 h-6" />
                </div>
                <div>
                    <p className="text-2xl font-normal text-brand">0</p>
                    <p className="text-brand/70 text-sm font-medium">Maqolalar soni</p>
                </div>
            </div>

            {/* In Progress */}
            <div className="bg-white p-6 border flex items-center gap-2.5">
                <div className="w-10 h-10 bg-cyan-100 flex items-center justify-center text-brand">
                    <Clock className="w-6 h-6" />
                </div>
                <div>
                    <p className="text-2xl font-normal text-brand">0</p>
                    <p className="text-brand/70 text-sm font-medium">Jarayondagi maqolalar</p>
                </div>
            </div>

            {/* Citations */}
            <div className="bg-white p-6 border flex items-center gap-2.5">
                <div className="w-10 h-10 bg-cyan-100 flex items-center justify-center text-brand">
                    <Quote className="w-6 h-6" />
                </div>
                <div>
                    <p className="text-2xl font-normal text-brand">0</p>
                    <p className="text-brand/70 text-sm font-medium">Iqtiboslar soni</p>
                </div>
            </div>
        </div>
    );
};
