"use client";

import { ProfilePageTitle } from "@/components/layouts/profile/profile-page-title";
import { Calendar as CalendarIcon, Loader2 } from "lucide-react";
import { useState, useMemo } from "react";
import { Select, Tooltip } from "antd";
import {
  useArticleStatisticByYear,
  useArticleStatisticByYearRange,
} from "@/lib/api/hooks/useArticle";
import { useTranslation } from "@/contexts/TranslationContext";

export const ArticlesChart = () => {
  const { t } = useTranslation();
  const [chartPeriod, setChartPeriod] = useState<"yearly" | "monthly">("monthly");
  const [selectedYear, setSelectedYear] = useState<number>(new Date().getFullYear());

  const years = useMemo(
    () => Array.from({ length: 10 }, (_, i) => new Date().getFullYear() - i),
    [],
  );

  const { data: statisticRes, isLoading: isMonthlyLoading } =
    useArticleStatisticByYear(selectedYear);

  const { data: rangeRes, isLoading: isYearlyLoading } = useArticleStatisticByYearRange({
    from: years[5], // Last 6 years for better visualization
    to: years[0],
  });

  const isLoading = chartPeriod === "monthly" ? isMonthlyLoading : isYearlyLoading;

  const months = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => t(`profile.dashboard.chart.m${i + 1}`));
  }, [t]);

  const chartData = useMemo(() => {
    if (chartPeriod === "monthly") {
      if (!statisticRes?.data?.months) {
        return months.map((month) => ({ label: month, value: 0, value2: 0 }));
      }

      return months.map((month, index) => {
        const monthKey = (index + 1).toString();
        const monthData = statisticRes.data.months[monthKey];
        return {
          label: month,
          value: monthData?.articles || 0,
          value2: monthData?.applications || 0,
        };
      });
    } else {
      // Yearly range
      const yearlyData = rangeRes?.data?.years || [];
      // Ensure we show at least the requested range even if data is empty
      const displayYears = years.slice(0, 6).reverse();

      return displayYears.map((year) => {
        const yearData = yearlyData.find((d: any) => d.year === year.toString());
        return {
          label: year.toString(),
          value: yearData?.articles || 0,
          value2: yearData?.applications || 0,
        };
      });
    }
  }, [chartPeriod, selectedYear, years, statisticRes, rangeRes, months]);

  const maxValue = useMemo(() => {
    const vals = chartData.flatMap((d: { value: number; value2: number }) => [d.value, d.value2]);
    const currentMax = Math.max(...vals);
    return currentMax > 0 ? Math.ceil(currentMax / 2) * 2 : 8;
  }, [chartData]);

  const yAxisTicks = useMemo(() => {
    const step = maxValue / 4;
    return Array.from({ length: 5 }, (_, i) => (maxValue - i * step).toFixed(0));
  }, [maxValue]);

  return (
    <div>
      <div className="mb-6 flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center">
        <ProfilePageTitle title={t("profile.dashboard.chart.title")} />

        <div className="flex w-full flex-col items-center gap-4 sm:flex-row lg:w-auto">
          <div className="flex w-full items-center sm:w-auto">
            <button
              onClick={() => setChartPeriod("yearly")}
              className={`flex-1 border-b-2 px-4 py-2 text-center text-sm whitespace-nowrap transition-all sm:flex-none ${chartPeriod === "yearly" ? "border-brand text-brand bg-white font-bold" : "border-zinc-200 font-medium text-zinc-500"}`}
            >
              {t("profile.dashboard.chart.yearly")}
            </button>
            <button
              onClick={() => setChartPeriod("monthly")}
              className={`flex-1 border-b-2 px-4 py-2 text-center text-sm whitespace-nowrap transition-all sm:flex-none ${chartPeriod === "monthly" ? "border-brand text-brand bg-white font-bold" : "border-zinc-200 font-medium text-zinc-500"}`}
            >
              {t("profile.dashboard.chart.monthly")}
            </button>
          </div>

          {chartPeriod === "monthly" && (
            <div className="flex w-full items-center gap-2 sm:w-auto">
              <Select
                value={selectedYear}
                onChange={(year) => setSelectedYear(year)}
                className="h-9 w-full sm:w-28"
                suffixIcon={<CalendarIcon className="h-4 w-4 text-zinc-500" />}
                variant="outlined"
                options={years.map((year) => ({
                  value: year,
                  label: <span className="text-sm font-medium">{year}</span>,
                }))}
              />
            </div>
          )}
        </div>
      </div>

      {/* Legend */}
      <div className="mb-8 flex items-center justify-end gap-6">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 bg-cyan-400"></div>
          <span className="text-xs font-medium text-zinc-500">
            {t("profile.dashboard.chart.articles")}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 bg-cyan-900"></div>
          <span className="text-xs font-medium text-zinc-500">
            {t("profile.dashboard.chart.applications")}
          </span>
        </div>
      </div>

      {/* Chart Visualization */}
      <div className="relative h-64 w-full">
        {isLoading && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/50 backdrop-blur-[1px]">
            <Loader2 className="text-brand h-8 w-8 animate-spin" />
          </div>
        )}

        <div className="absolute top-0 bottom-8 left-0 flex w-6 flex-col justify-between text-[10px] text-zinc-400 sm:w-8 sm:text-xs">
          {yAxisTicks.map((tick) => (
            <span key={tick}>{tick}</span>
          ))}
        </div>
        <div className="ml-8 flex h-full items-end justify-between gap-1 border-b border-l border-zinc-200 pr-1 pb-8 sm:ml-10 sm:gap-2">
          {/* Horizontal Grid Lines */}
          {[0, 25, 50, 75].map((top) => (
            <div
              key={top}
              className="absolute right-0 left-8 h-px bg-zinc-100 sm:left-10"
              style={{ top: `${top}%` }}
            ></div>
          ))}

          {chartData.map((item, index) => (
            <div
              key={index}
              className="group relative flex h-full flex-1 flex-col items-center justify-end gap-0.5 px-0.5 sm:gap-1"
            >
              <div className="flex h-full w-full items-end gap-0.5 sm:gap-1">
                <Tooltip title={`${t("profile.dashboard.chart.articles")}: ${item.value}`}>
                  <div
                    className="relative min-w-[4px] flex-1 cursor-pointer bg-cyan-400 transition-all duration-500 group-hover:opacity-80 hover:bg-cyan-500"
                    style={{ height: maxValue > 0 ? `${(item.value / maxValue) * 100}%` : "0%" }}
                  ></div>
                </Tooltip>
                <Tooltip title={`${t("profile.dashboard.chart.applications")}: ${item.value2}`}>
                  <div
                    className="relative min-w-[4px] flex-1 cursor-pointer bg-cyan-900 transition-all duration-500 group-hover:opacity-80 hover:bg-cyan-950"
                    style={{ height: maxValue > 0 ? `${(item.value2 / maxValue) * 100}%` : "0%" }}
                  ></div>
                </Tooltip>
              </div>
              <span className="absolute -bottom-6 text-[10px] whitespace-nowrap text-zinc-500 sm:text-xs">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
