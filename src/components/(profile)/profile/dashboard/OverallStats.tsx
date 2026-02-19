"use client";

import { BarChart3, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const OverallStats = () => {
    return (
        <div className="lg:col-span-4 bg-white p-5 border flex flex-col justify-between">
            <div className='space-y-2.5 mb-2.5'>
                <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 bg-cyan-100 flex items-center justify-center text-brand">
                        <BarChart3 className="w-6 h-6" />
                    </div>
                    <span className="text-3xl font-normal text-brand">0</span>
                </div>

                <div className="text-base text-brand">
                    <p>Iqtiboslar soni (Citation count)</p>
                    <p>Maqolalar soni (Publications)</p>
                    <p>Ko'rishlar soni (Views)</p>
                    <p>Reytinglar (Article ratings)</p>
                    <p>Faollik ko'rsatkichi (Engagement)</p>
                </div>
            </div>

            <div >
                <Link href="#" className="flex items-center gap-1 text-blue-600 hover:text-blue-700 font-medium text-base">
                    H-index (UzSCI) <ArrowRight className="w-5 h-5" />
                </Link>
            </div>
        </div>
    );
};
