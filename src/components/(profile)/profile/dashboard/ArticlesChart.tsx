"use client";

import { ProfilePageTitle } from '@/components/layouts/profile/profile-page-title';
import { Calendar as CalendarIcon } from 'lucide-react';
import { useState } from 'react';

// Mock data for the chart
const chartData = [
    { label: '0', value: 3, value2: 1 },
    { label: '1', value: 1, value2: 3 },
    { label: '2', value: 1, value2: 4 },
    { label: '3', value: 4, value2: 5 },
    { label: '4', value: 3, value2: 3 },
    { label: '5', value: 4, value2: 4 },
    { label: '6', value: 1, value2: 4 },
    { label: '7', value: 3, value2: 5 },
    { label: '8', value: 4, value2: 4 },
    { label: '9', value: 4, value2: 4 },
    { label: '10', value: 3, value2: 2 },
    { label: '11', value: 4, value2: 3 },
    { label: '12', value: 5, value2: 5 },
];

export const ArticlesChart = () => {
    const [chartPeriod, setChartPeriod] = useState<'yearly' | 'monthly'>('monthly');

    return (
        <div>
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 gap-4">
                <ProfilePageTitle title="Maqolalar" />

                <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
                    <div className="flex items-center w-full sm:w-auto">
                        <button
                            onClick={() => setChartPeriod('yearly')}
                            className={`flex-1 sm:flex-none px-4 py-2 text-sm transition-all border-b-2 whitespace-nowrap text-center ${chartPeriod === 'yearly' ? 'border-brand text-brand font-bold bg-white' : 'border-zinc-200 text-zinc-500 font-medium'}`}
                        >
                            Yillar kesimida
                        </button>
                        <button
                            onClick={() => setChartPeriod('monthly')}
                            className={`flex-1 sm:flex-none px-4 py-2 text-sm transition-all border-b-2 whitespace-nowrap text-center ${chartPeriod === 'monthly' ? 'border-brand text-brand font-bold bg-white' : 'border-zinc-200 text-zinc-500 font-medium'}`}
                        >
                            Oylar kesimida
                        </button>
                    </div>

                    <div className="flex items-center justify-between sm:justify-center gap-2 bg-white border border-zinc-200 px-3 py-1.5 cursor-pointer hover:bg-zinc-50 w-full sm:w-auto">
                        <span className="text-sm font-medium text-zinc-900">2026</span>
                        <CalendarIcon className="w-4 h-4 text-zinc-500" />
                    </div>
                </div>
            </div>

            {/* Chart Visualization */}
            <div className="w-full h-64 relative">
                <div className="absolute left-0 top-0 bottom-8 w-6 sm:w-8 flex flex-col justify-between text-[10px] sm:text-xs text-zinc-400">
                    <span>8</span>
                    <span>6</span>
                    <span>4</span>
                    <span>2</span>
                    <span>0</span>
                </div>
                <div className="ml-8 sm:ml-10 h-full pb-8 flex items-end justify-between gap-1 sm:gap-2 border-l border-b border-zinc-200 pr-1">
                    {/* Horizontal Grid Lines */}
                    <div className="absolute left-8 sm:left-10 right-0 top-0 h-px bg-zinc-100" style={{ top: '0%' }}></div>
                    <div className="absolute left-8 sm:left-10 right-0 top-0 h-px bg-zinc-100" style={{ top: '25%' }}></div>
                    <div className="absolute left-8 sm:left-10 right-0 top-0 h-px bg-zinc-100" style={{ top: '50%' }}></div>
                    <div className="absolute left-8 sm:left-10 right-0 top-0 h-px bg-zinc-100" style={{ top: '75%' }}></div>


                    {chartData.map((item, index) => (
                        <div key={index} className="flex-1 flex flex-col items-center gap-0.5 sm:gap-1 group relative h-full justify-end px-0.5">
                            <div className="w-full flex gap-0.5 sm:gap-1 items-end h-full">
                                <div
                                    className="flex-1 bg-cyan-400 hover:bg-cyan-500 transition-all relative group-hover:opacity-80 min-w-[4px]"
                                    style={{ height: `${(item.value / 8) * 100}%` }}
                                ></div>
                                <div
                                    className="flex-1 bg-cyan-900 hover:bg-cyan-950 transition-all relative group-hover:opacity-80 min-w-[4px]"
                                    style={{ height: `${(item.value2 / 8) * 100}%` }}
                                ></div>
                            </div>
                            <span className="text-[10px] sm:text-xs text-zinc-500 absolute -bottom-6">{item.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
