"use client";

import { useMemo } from "react";
import {
  CheckCircle2,
  XCircle,
  FileText,
  XOctagon,
  Clock,
  MessageSquareQuote,
  CreditCard,
  FileCheck,
  LucideIcon,
} from "lucide-react";
import { useMyApplicationDetail } from "@/lib/api";
import type { ReviewStage as ReviewStageRow } from "@/types";
import { cn } from "@/lib/utils";

type StageUiStatus = "pending" | "in_progress" | "rejected" | "approved";

type StageConfig = {
  id: string;
  stage: number;
  title: string;
  description: string;
  defaultIcon: LucideIcon;
  isAlwaysEnabled?: boolean;
};

const STAGES: StageConfig[] = [
  {
    id: "application-info",
    stage: 0,
    title: "Ariza ma'lumoti",
    description: "1-bosqich",
    defaultIcon: FileText,
    isAlwaysEnabled: true,
  },
  {
    id: "technical-review",
    stage: 10,
    title: "Texnik ekspertiza",
    description: "2-bosqich",
    defaultIcon: XOctagon,
  },
  {
    id: "review-stage",
    stage: 20,
    title: "Taqriz bosqichi",
    description: "3-bosqich",
    defaultIcon: MessageSquareQuote,
  },
  {
    id: "payment-stage",
    stage: 30,
    title: "To'lov bosqichi",
    description: "4-bosqich",
    defaultIcon: CreditCard,
  },
  {
    id: "final-stage",
    stage: 40,
    title: "Yakuniy bosqich",
    description: "5-bosqich",
    defaultIcon: FileCheck,
  },
];

interface DerivedStage extends StageConfig {
  status: StageUiStatus;
  disabled: boolean;
  icon: LucideIcon;
}

interface ApplicationStagesProps {
  applicationId: number;
  currentStage: string;
  onStageChange: (id: string) => void;
}

const STATUS_TEXT: Record<StageUiStatus, string> = {
  in_progress: "Jarayonda",
  approved: "Tasdiqlandi",
  rejected: "Rad etildi",
  pending: "Kutilmoqda",
};

const STATUS_BADGE_CLASS: Record<StageUiStatus, string> = {
  in_progress: "border-blue-100 bg-blue-50 text-blue-600",
  approved: "border-green-100 bg-green-50 text-green-600",
  rejected: "border-red-100 bg-red-50 text-red-600",
  pending: "border-zinc-200 bg-zinc-100 text-zinc-500",
};

const STATUS_COLOR: Record<StageUiStatus, string> = {
  in_progress: "text-blue-500",
  approved: "text-green-500",
  rejected: "text-red-500",
  pending: "text-zinc-400",
};

function findActiveReviewStage(rows: ReviewStageRow[], stage: number) {
  return rows.find((s) => s.stage === stage && s.is_old === false);
}

function toUiStatus(numericStatus: number | undefined): StageUiStatus {
  if (numericStatus === 0) return "in_progress";
  if (numericStatus === 1) return "approved";
  if (numericStatus === -1) return "rejected";
  return "pending";
}

function computeDerivedStages(
  reviewStages: ReviewStageRow[],
  isFreeJournal: boolean,
): DerivedStage[] {
  const getStageStatus = (config: StageConfig): number | undefined => {
    if (config.stage === 0) return 1;

    if (config.stage === 10) {
      const row = findActiveReviewStage(reviewStages, 10);
      return row?.status;
    }

    if (config.stage === 20) {
      const row = findActiveReviewStage(reviewStages, 20);
      return row?.status;
    }

    if (config.stage === 30) {
      const row = reviewStages.find((s) => s.stage === config.stage);
      if (row) return row.status;

      if (isFreeJournal) {
        const reviewRow = findActiveReviewStage(reviewStages, 20);
        if (reviewRow?.status === 1) return 1;
      }
      return undefined;
    }

    const row = reviewStages.find((s) => s.stage === config.stage);
    return row?.status;
  };

  const stageExistsInPipeline = (config: StageConfig): boolean => {
    if (config.stage === 10) {
      return reviewStages.some((s) => s.stage === 10 && s.is_old === false);
    }
    if (config.stage === 20) {
      return reviewStages.some((s) => s.stage === 20 && s.is_old === false);
    }
    if (config.stage === 30) {
      const exists = reviewStages.some((s) => s.stage === config.stage);
      if (exists) return true;
      if (isFreeJournal) {
        const reviewRow = findActiveReviewStage(reviewStages, 20);
        return reviewRow?.status === 1;
      }
      return false;
    }
    return reviewStages.some((s) => s.stage === config.stage);
  };

  const isStageEnabled = (config: StageConfig): boolean => {
    if (config.isAlwaysEnabled) return true;

    if (!stageExistsInPipeline(config)) return false;

    const currentIndex = STAGES.findIndex((s) => s.id === config.id);

    for (let i = 0; i < currentIndex; i++) {
      const prevStage = STAGES[i];
      const prevStatus = getStageStatus(prevStage);

      if (prevStatus === -1) return false;
      if (prevStatus === 0 && !prevStage.isAlwaysEnabled) return false;
    }

    return true;
  };

  const getIcon = (config: StageConfig, status: number | undefined): LucideIcon => {
    if (status === undefined) return config.defaultIcon;
    if (status === 1) return CheckCircle2;
    if (status === -1) return XCircle;
    if (status === 0) return Clock;
    return config.defaultIcon;
  };

  return STAGES.map((stage) => {
    const numericStatus = getStageStatus(stage);
    const enabled = isStageEnabled(stage);
    const uiStatus = toUiStatus(numericStatus);

    return {
      ...stage,
      status: uiStatus,
      disabled: !enabled,
      icon: getIcon(stage, numericStatus),
    };
  });
}

export function ApplicationStages({
  applicationId,
  currentStage,
  onStageChange,
}: ApplicationStagesProps) {
  const { data, isPending, isError, error } = useMyApplicationDetail(applicationId);

  const detail = data?.data;
  const queryEnabled = !!applicationId && !Number.isNaN(applicationId);

  const derivedStages = useMemo((): DerivedStage[] | null => {
    if (!detail) return null;
    const reviewStages = detail.review_stages ?? [];
    const journal = detail.journal as { publishing_price?: number | null } | undefined;
    const isFreeJournal = journal?.publishing_price === null;

    return computeDerivedStages(reviewStages, isFreeJournal);
  }, [detail]);

  const showSkeleton = queryEnabled && isPending && !detail;

  if (showSkeleton) {
    return (
      <div
        className="w-full overflow-x-auto border-b"
        aria-busy="true"
        aria-label="Bosqichlar yuklanmoqda"
      >
        <div className="flex min-w-max md:min-w-0">
          {STAGES?.map((s) => (
            <div key={s.id} className="flex flex-1 flex-col gap-2 px-4 py-4">
              <div className="h-5 w-full max-w-[140px] animate-pulse rounded bg-zinc-200" />
              <div className="h-3 w-full max-w-[80px] animate-pulse rounded bg-zinc-100" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  const stages = derivedStages ?? computeDerivedStages([], false);

  return (
    <div className="w-full overflow-x-auto border-b">
      {isError && (
        <p
          className="border-b border-red-100 bg-red-50 px-4 py-2 text-sm text-red-700"
          role="alert"
        >
          Bosqichlar holati yuklanmadi. Sahifani yangilab ko‘ring.
          {process.env.NODE_ENV === "development" && error?.message ? ` (${error.message})` : ""}
        </p>
      )}
      <div className="flex min-w-max md:min-w-0" role="tablist" aria-label="Ariza bosqichlari">
        {stages.map((stage) => {
          const Icon = stage.icon;
          const isActive = currentStage === stage.id;
          const isLocked = stage.disabled;
          const statusColor = STATUS_COLOR[stage.status];
          const labelColor = isActive ? "text-foreground" : statusColor;

          return (
            <button
              key={stage.id}
              type="button"
              disabled={isLocked}
              aria-current={isActive ? "step" : undefined}
              onClick={() => onStageChange(stage.id)}
              className={cn(
                "flex flex-1 flex-col gap-1 border-b-2 px-4 py-4 text-left transition-colors",
                "focus-visible:ring-brand focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none",
                isActive ? "border-brand bg-brand-foreground" : "border-transparent",
                isLocked
                  ? "cursor-not-allowed bg-zinc-50 opacity-50"
                  : "cursor-pointer hover:bg-zinc-50",
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className={cn("text-base font-medium whitespace-nowrap", labelColor)}>
                  {stage.title}
                </span>
                <Icon className={cn("h-6 w-6 shrink-0", labelColor)} />
              </div>
              <div className="mt-1 flex items-center justify-between gap-2">
                <span className="text-sm whitespace-nowrap text-zinc-400">{stage.description}</span>
                {stage.id !== "application-info" && (
                  <span
                    className={cn(
                      "shrink-0 rounded-full border px-1.5 py-0.5 text-[10px]",
                      STATUS_BADGE_CLASS[stage.status],
                    )}
                  >
                    {STATUS_TEXT[stage.status]}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
