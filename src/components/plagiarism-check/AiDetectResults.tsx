"use client";

import React, { type ReactNode } from "react";
import { Progress } from "antd";
import { UserCheck, AlertTriangle, Bot } from "lucide-react";
import PlagiarismResultsHeader from "./PlagiarismResultsHeader";
import { AiDetectResult, AntiPlagStatus } from "@/types/article-type/userApplicationType";
import { AlertBox } from "@/components/ui";

interface AiDetectResultCardProps {
  icon: ReactNode;
  percentage: number;
  label: string;
  color: string;
}

const AiDetectResultCard: React.FC<AiDetectResultCardProps> = ({
  icon,
  percentage,
  label,
  color,
}) => {
  return (
    <div className="bg-card rounded-lg p-6 shadow-lg">
      <div className="mb-4 flex items-center gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center" aria-hidden>
          {icon}
        </div>
        <div className="flex-1">
          <div className="text-foreground mb-1 text-2xl font-bold">{percentage}%</div>
          <div className="text-muted-foreground text-sm font-medium">{label}</div>
        </div>
      </div>
      <Progress
        percent={percentage}
        showInfo={false}
        strokeColor={color}
        trailColor="#EEF1FB"
        strokeLinecap="round"
      />
    </div>
  );
};

interface AiDetectResultsProps {
  aiDetectResult?: AiDetectResult;
}

const normalizePercentage = (value: number): number => {
  const percentage = value > 1 ? value : value * 100;
  return Math.round(percentage * 100) / 100;
};

const getStatusMessage = (status: number): string => {
  switch (status) {
    case AntiPlagStatus.Loading:
      return "Yuklanmoqda...";
    case AntiPlagStatus.Loaded:
      return "Yuklandi";
    case AntiPlagStatus.Checking:
      return "Tekshirilmoqda...";
    case AntiPlagStatus.Failed:
      return "Muvafaqqiyatsiz";
    case AntiPlagStatus.Success:
      return "Muvaffaqiyatli";
    case AntiPlagStatus.ShortReportPreparing:
      return "Qisqa hisobot tayyorlanmoqda...";
    case AntiPlagStatus.FullReportPreparing:
      return "To'liq hisobot tayyorlanmoqda...";
    case AntiPlagStatus.Ready:
      return "Tayyor";
    default:
      return "";
  }
};

/** Detector: 4 — yakuniy muvaffaqiyat; Antiplagdagi «Success» dan farqli emas, lekin yuklanish holatiga kirmaydi */
const isStatusLoading = (status: number): boolean => {
  return (
    status === AntiPlagStatus.Loading ||
    status === AntiPlagStatus.Loaded ||
    status === AntiPlagStatus.Checking ||
    status === AntiPlagStatus.ShortReportPreparing ||
    status === AntiPlagStatus.FullReportPreparing
  );
};

const isStatusFailed = (status: number): boolean => {
  return status === AntiPlagStatus.Failed;
};

const AiDetectResults: React.FC<AiDetectResultsProps> = ({ aiDetectResult }) => {
  if (!aiDetectResult) return null;

  const canShowResults = (): boolean => {
    const st = aiDetectResult.status;
    if (isStatusFailed(st)) return false;
    if (st === AntiPlagStatus.Success || st === AntiPlagStatus.Ready) {
      return true;
    }
    return Boolean(aiDetectResult.report_url?.trim());
  };

  const status = aiDetectResult.status;
  const statusLine = aiDetectResult.status_display?.trim() || getStatusMessage(status);

  const isLoading = isStatusLoading(status);
  const isFailed = isStatusFailed(status);
  const isReady = canShowResults();

  const handleOpenReport = () => {
    if (aiDetectResult.report_url?.trim()) {
      window.open(aiDetectResult.report_url, "_blank");
    }
  };

  return (
    <div className="">
      {isReady && (
        <PlagiarismResultsHeader
          title="Detector tekshiruvi natijasi"
          description="Quyida Detector tekshiruvi natijalari va tegishli ko'rsatkichlar ko'rsatiladi. Qo'shimcha ma'lumot hisobot faylida bo'lishi mumkin."
          onDownloadFullReport={aiDetectResult.report_url?.trim() ? handleOpenReport : undefined}
        />
      )}

      {isLoading && (
        <div className="flex flex-col items-center justify-center py-12">
          <p className="text-muted-foreground mt-4 text-lg">{statusLine}</p>
          <p className="text-muted-foreground mt-2 text-base font-medium">
            Tekshiruv 5-10 daqiqa davom etadi
          </p>
        </div>
      )}

      {isFailed && (
        <AlertBox title="Xatolik" variant="error" className="mb-6">
          <p>
            {
              "Detector tekshiruvi muvafaqqiyatsiz yakunlandi. Iltimos, keyinroq qayta urinib ko'ring."
            }
          </p>
        </AlertBox>
      )}

      {isReady && (
        <>
          <p className="text-muted-foreground mb-4 text-sm">
            So&apos;zlar soni: {aiDetectResult.words_count ?? 0}
          </p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <AiDetectResultCard
              icon={
                <UserCheck className="h-9 w-9" strokeWidth={1.65} style={{ color: "#36C76C" }} />
              }
              percentage={normalizePercentage(aiDetectResult.human_percent ?? 0)}
              label="ORIGINAL MATN"
              color="#36C76C"
            />
            <AiDetectResultCard
              icon={
                <AlertTriangle
                  className="h-9 w-9"
                  strokeWidth={1.65}
                  style={{ color: "#fa8c16" }}
                />
              }
              percentage={normalizePercentage(aiDetectResult.warn_percent ?? 0)}
              label="EHTIMOLIY SUN'IY INTELLEKT"
              color="#fa8c16"
            />
            <AiDetectResultCard
              icon={<Bot className="h-9 w-9" strokeWidth={1.65} style={{ color: "#FF6692" }} />}
              percentage={normalizePercentage(aiDetectResult.ai_percent ?? 0)}
              label="SUN'IY INTELLEKT"
              color="#FF6692"
            />
          </div>
        </>
      )}

      {!isReady && !isLoading && !isFailed && (
        <div className="flex flex-col items-center justify-center py-12">
          <div
            className="inline-block rounded-md px-4 py-2 text-base font-bold"
            style={{
              backgroundColor: status === AntiPlagStatus.Success ? "#f6ffed" : "#f9f0ff",
              color: status === AntiPlagStatus.Success ? "#52c41a" : "#722ed1",
              border: `1px solid ${status === AntiPlagStatus.Success ? "#b7eb8f" : "#d3adf7"}`,
            }}
          >
            {statusLine}
          </div>
          <p className="text-muted-foreground mt-2 text-base">Tekshiruv 5-10 daqiqa davom etadi</p>
        </div>
      )}
    </div>
  );
};

export default AiDetectResults;
