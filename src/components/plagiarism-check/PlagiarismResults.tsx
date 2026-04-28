"use client";

import React from "react";
import { BookMarked, CheckCircle2, Quote, ShieldAlert, type LucideIcon } from "lucide-react";
import { Progress } from "antd";
import PlagiarismResultsHeader from "./PlagiarismResultsHeader";
import { AntiPlagResult, AntiPlagStatus } from "@/types/article-type/userApplicationType";
import { AlertBox } from "@/components/ui";

export const PLAGIARISM_RESULT_LABELS = {
  originality: "Orijinallik",
  quotes: "Iqtiboslar",
  selfCitation: "O‘z-o‘ziga iqtibos",
  plagiarism: "O‘zlashtirish",
} as const;

const CARD_ICONS: Record<
  (typeof PLAGIARISM_RESULT_LABELS)[keyof typeof PLAGIARISM_RESULT_LABELS],
  LucideIcon
> = {
  [PLAGIARISM_RESULT_LABELS.originality]: CheckCircle2,
  [PLAGIARISM_RESULT_LABELS.quotes]: Quote,
  [PLAGIARISM_RESULT_LABELS.selfCitation]: BookMarked,
  [PLAGIARISM_RESULT_LABELS.plagiarism]: ShieldAlert,
};

interface PlagiarismResultItem {
  icon: LucideIcon;
  percentage: number;
  label: string;
  color: string;
}

interface PlagiarismResultCardProps {
  icon: LucideIcon;
  percentage: number;
  label: string;
  color: string;
}

const PlagiarismResultCard: React.FC<PlagiarismResultCardProps> = ({
  icon: Icon,
  percentage,
  label,
  color,
}) => {
  return (
    <div className="bg-card rounded-lg p-6 shadow-lg">
      <div className="mb-4 flex items-center gap-4">
        <Icon className="h-12 w-12 shrink-0" style={{ color }} strokeWidth={1.5} aria-hidden />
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

interface PlagiarismResultsProps {
  antiPlagResult?: AntiPlagResult;
  results?: PlagiarismResultItem[];
  onDownloadFullReport?: () => void;
  onDownloadShortReport?: () => void;
}

const PlagiarismResults: React.FC<PlagiarismResultsProps> = ({
  antiPlagResult,
  results,
  onDownloadFullReport,
  onDownloadShortReport,
}) => {
  const normalizePercentage = (value: number): number => {
    const percentage = value > 1 ? value : value * 100;
    return Math.round(percentage * 100) / 100;
  };

  const getOriginalPercentage = (): number => {
    if (results) {
      const original = results.find((r) => r.label === PLAGIARISM_RESULT_LABELS.originality);
      return original?.percentage ?? 0;
    }
    if (antiPlagResult?.unknown_percent !== undefined) {
      return normalizePercentage(antiPlagResult.unknown_percent);
    }
    return 0;
  };

  const getQuotePercentage = (): number => {
    if (results) {
      const quote = results.find((r) => r.label === PLAGIARISM_RESULT_LABELS.quotes);
      return quote?.percentage ?? 0;
    }
    if (antiPlagResult?.legal_percent !== undefined) {
      return normalizePercentage(antiPlagResult.legal_percent);
    }
    return 0;
  };

  const getSelfCitePercentage = (): number => {
    if (results) {
      const selfCite = results.find((r) => r.label === PLAGIARISM_RESULT_LABELS.selfCitation);
      return selfCite?.percentage ?? 0;
    }
    if (antiPlagResult?.self_cite_percent !== undefined) {
      return normalizePercentage(antiPlagResult.self_cite_percent);
    }
    return 0;
  };

  const getPlagiarismPercentage = (): number => {
    if (results) {
      const plagiarism = results.find((r) => r.label === PLAGIARISM_RESULT_LABELS.plagiarism);
      return plagiarism?.percentage ?? 0;
    }
    if (antiPlagResult?.plagiarism_percent !== undefined) {
      return normalizePercentage(antiPlagResult.plagiarism_percent);
    }
    return 0;
  };

  const handleDownloadFullReport = () => {
    if (antiPlagResult?.full_report_url) {
      window.open(antiPlagResult.full_report_url, "_blank");
    } else if (onDownloadFullReport) {
      onDownloadFullReport();
    }
  };

  const handleDownloadShortReport = () => {
    if (antiPlagResult?.short_report_url) {
      window.open(antiPlagResult.short_report_url, "_blank");
    } else if (onDownloadShortReport) {
      onDownloadShortReport();
    }
  };

  const getStatusMessage = (): string => {
    if (antiPlagResult?.status === undefined || antiPlagResult?.status === null) return "";

    switch (antiPlagResult.status) {
      case AntiPlagStatus.Loading:
        return "Yuklanmoqda…";
      case AntiPlagStatus.Loaded:
        return "Yuklandi";
      case AntiPlagStatus.Checking:
        return "Tekshirilmoqda…";
      case AntiPlagStatus.Failed:
        return "Xato";
      case AntiPlagStatus.Success:
        return "Muvaffaqiyatli";
      case AntiPlagStatus.ShortReportPreparing:
        return "Qisqa hisobot tayyorlanmoqda…";
      case AntiPlagStatus.FullReportPreparing:
        return "To‘liq hisobot tayyorlanmoqda…";
      case AntiPlagStatus.Ready:
        return "Tayyor";
      default:
        return "";
    }
  };

  const isStatusLoading = (): boolean => {
    if (antiPlagResult?.status === undefined || antiPlagResult?.status === null) return false;
    const status = antiPlagResult.status;
    return (
      status === AntiPlagStatus.Loading ||
      status === AntiPlagStatus.Loaded ||
      status === AntiPlagStatus.Checking ||
      status === AntiPlagStatus.Success ||
      status === AntiPlagStatus.ShortReportPreparing ||
      status === AntiPlagStatus.FullReportPreparing
    );
  };

  const isStatusFailed = (): boolean => {
    if (antiPlagResult?.status === undefined || antiPlagResult?.status === null) return false;
    return antiPlagResult.status === AntiPlagStatus.Failed;
  };

  const canShowResults = (): boolean => {
    if (antiPlagResult?.status === undefined || antiPlagResult?.status === null) return false;
    return antiPlagResult.status === AntiPlagStatus.Ready;
  };

  const canDownloadReports = (): boolean => {
    if (antiPlagResult?.status === undefined || antiPlagResult?.status === null) return false;
    return antiPlagResult.status === AntiPlagStatus.Ready;
  };

  return (
    <div className="">
      <PlagiarismResultsHeader
        onDownloadFullReport={canDownloadReports() ? handleDownloadFullReport : undefined}
        onDownloadShortReport={canDownloadReports() ? handleDownloadShortReport : undefined}
      />

      {isStatusLoading() && (
        <div className="flex flex-col items-center justify-center py-12">
          <p className="text-muted-foreground mt-4 text-lg">{getStatusMessage()}</p>
        </div>
      )}

      {isStatusFailed() && (
        <AlertBox title="Anti-plagiat tekshiruvi xato" variant="error" className="mb-6">
          <p>
            Hisobot yuklanmadi yoki tekshiruv muvaffaqiyatsiz tugadi. Keyinroq qayta urinib ko‘ring
            yoki qo‘llab-quvvatlashga murojaat qiling.
          </p>
        </AlertBox>
      )}

      {canShowResults() && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <PlagiarismResultCard
            icon={
              results?.find((r) => r.label === PLAGIARISM_RESULT_LABELS.originality)?.icon ??
              CARD_ICONS[PLAGIARISM_RESULT_LABELS.originality]
            }
            percentage={getOriginalPercentage()}
            label={PLAGIARISM_RESULT_LABELS.originality}
            color="#36C76C"
          />
          <PlagiarismResultCard
            icon={
              results?.find((r) => r.label === PLAGIARISM_RESULT_LABELS.quotes)?.icon ??
              CARD_ICONS[PLAGIARISM_RESULT_LABELS.quotes]
            }
            percentage={getQuotePercentage()}
            label={PLAGIARISM_RESULT_LABELS.quotes}
            color="#16CDC7"
          />
          <PlagiarismResultCard
            icon={
              results?.find((r) => r.label === PLAGIARISM_RESULT_LABELS.selfCitation)?.icon ??
              CARD_ICONS[PLAGIARISM_RESULT_LABELS.selfCitation]
            }
            percentage={getSelfCitePercentage()}
            label={PLAGIARISM_RESULT_LABELS.selfCitation}
            color="#635BFF"
          />
          <PlagiarismResultCard
            icon={
              results?.find((r) => r.label === PLAGIARISM_RESULT_LABELS.plagiarism)?.icon ??
              CARD_ICONS[PLAGIARISM_RESULT_LABELS.plagiarism]
            }
            percentage={getPlagiarismPercentage()}
            label={PLAGIARISM_RESULT_LABELS.plagiarism}
            color="#FF6692"
          />
        </div>
      )}
    </div>
  );
};

export default PlagiarismResults;
