"use client";

import { ProfilePageTitle } from "@/components/layouts/profile/profile-page-title";
import { Calendar as CalendarIcon } from "lucide-react";
import { useState } from "react";

// Mock data for the chart
const chartData = [
  { label: "0", value: 3, value2: 1 },
  { label: "1", value: 1, value2: 3 },
  { label: "2", value: 1, value2: 4 },
  { label: "3", value: 4, value2: 5 },
  { label: "4", value: 3, value2: 3 },
  { label: "5", value: 4, value2: 4 },
  { label: "6", value: 1, value2: 4 },
  { label: "7", value: 3, value2: 5 },
  { label: "8", value: 4, value2: 4 },
  { label: "9", value: 4, value2: 4 },
  { label: "10", value: 3, value2: 2 },
  { label: "11", value: 4, value2: 3 },
  { label: "12", value: 5, value2: 5 },
];

export const ArticlesChart = () => {
  const [chartPeriod, setChartPeriod] = useState<"yearly" | "monthly">("monthly");

  return (
    <div>
      <div className="mb-6 flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center">
        <ProfilePageTitle title="Maqolalar" />

        <div className="flex w-full flex-col items-center gap-4 sm:flex-row lg:w-auto">
          <div className="flex w-full items-center sm:w-auto">
            <button
              onClick={() => setChartPeriod("yearly")}
              className={`flex-1 border-b-2 px-4 py-2 text-center text-sm whitespace-nowrap transition-all sm:flex-none ${chartPeriod === "yearly" ? "border-brand text-brand bg-white font-bold" : "border-zinc-200 font-medium text-zinc-500"}`}
            >
              Yillar kesimida
            </button>
            <button
              onClick={() => setChartPeriod("monthly")}
              className={`flex-1 border-b-2 px-4 py-2 text-center text-sm whitespace-nowrap transition-all sm:flex-none ${chartPeriod === "monthly" ? "border-brand text-brand bg-white font-bold" : "border-zinc-200 font-medium text-zinc-500"}`}
            >
              Oylar kesimida
            </button>
          </div>

          <div className="flex w-full cursor-pointer items-center justify-between gap-2 border border-zinc-200 bg-white px-3 py-1.5 hover:bg-zinc-50 sm:w-auto sm:justify-center">
            <span className="text-sm font-medium text-zinc-900">2026</span>
            <CalendarIcon className="h-4 w-4 text-zinc-500" />
          </div>
        </div>
      </div>

      {/* Chart Visualization */}
      <div className="relative h-64 w-full">
        <div className="absolute top-0 bottom-8 left-0 flex w-6 flex-col justify-between text-[10px] text-zinc-400 sm:w-8 sm:text-xs">
          <span>8</span>
          <span>6</span>
          <span>4</span>
          <span>2</span>
          <span>0</span>
        </div>
        <div className="ml-8 flex h-full items-end justify-between gap-1 border-b border-l border-zinc-200 pr-1 pb-8 sm:ml-10 sm:gap-2">
          {/* Horizontal Grid Lines */}
          <div
            className="absolute top-0 right-0 left-8 h-px bg-zinc-100 sm:left-10"
            style={{ top: "0%" }}
          ></div>
          <div
            className="absolute top-0 right-0 left-8 h-px bg-zinc-100 sm:left-10"
            style={{ top: "25%" }}
          ></div>
          <div
            className="absolute top-0 right-0 left-8 h-px bg-zinc-100 sm:left-10"
            style={{ top: "50%" }}
          ></div>
          <div
            className="absolute top-0 right-0 left-8 h-px bg-zinc-100 sm:left-10"
            style={{ top: "75%" }}
          ></div>

          {chartData.map((item, index) => (
            <div
              key={index}
              className="group relative flex h-full flex-1 flex-col items-center justify-end gap-0.5 px-0.5 sm:gap-1"
            >
              <div className="flex h-full w-full items-end gap-0.5 sm:gap-1">
                <div
                  className="relative min-w-[4px] flex-1 bg-cyan-400 transition-all group-hover:opacity-80 hover:bg-cyan-500"
                  style={{ height: `${(item.value / 8) * 100}%` }}
                ></div>
                <div
                  className="relative min-w-[4px] flex-1 bg-cyan-900 transition-all group-hover:opacity-80 hover:bg-cyan-950"
                  style={{ height: `${(item.value2 / 8) * 100}%` }}
                ></div>
              </div>
              <span className="absolute -bottom-6 text-[10px] text-zinc-500 sm:text-xs">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
