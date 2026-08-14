"use client";

import React from "react";
import { BanIcon, CheckIcon, Clock3Icon, Download } from "lucide-react";
import { PeerReviewerResultsReview } from "@/types/article-type/peerReviewType";
import { PeerReviewStatus } from "@/types/article-type/userApplicationType";
import { buildFileUrl } from "@/utils";
import { useTranslation } from "@/contexts/TranslationContext";

interface ReviewResponseProps {
  reviews: PeerReviewerResultsReview[];
}

/**
 * Tarjima kalitini qaytaradi — matnning o'zini emas. Bu funksiya modul
 * darajasida, ya'ni hook chaqira olmaydi; chaqiruv joyi `t()` bilan tarjima
 * qilib, ko'rinishni saqlash uchun bosh harfga o'tkazadi.
 */
export const getStatusLabelKey = (status: number): string => {
  switch (status) {
    case PeerReviewStatus.StatusAccepted:
      return "reviewStage.statusAccepted";
    case PeerReviewStatus.StatusRejected:
    case PeerReviewStatus.StatusNotRecommended:
      return "reviewStage.statusNotRecommended";
    case PeerReviewStatus.StatusMinorRevision:
      return "reviewStage.statusMinorRevision";
    case PeerReviewStatus.StatusMajorRevision:
      return "reviewStage.statusMajorRevision";
    case PeerReviewStatus.StatusRecommended:
      return "reviewStage.statusRecommended";
    case PeerReviewStatus.StatusPending:
      return "reviewStage.statusPending";
    default:
      return "reviewStage.statusUnknown";
  }
};

export const getStatusColor = (status: number): string => {
  switch (status) {
    case PeerReviewStatus.StatusNotRecommended:
    case PeerReviewStatus.StatusMajorRevision:
      return "#D92D20";
    case PeerReviewStatus.StatusRecommended:
      return "#079455";
    case PeerReviewStatus.StatusMinorRevision:
      return "#F79009";
    default:
      return "#d9d9d9";
  }
};

const getStatusIcon = (status: number) => {
  switch (status) {
    case PeerReviewStatus.StatusNotRecommended:
    case PeerReviewStatus.StatusMajorRevision:
      return <BanIcon strokeWidth={3} className="h-4 w-4" />;
    case PeerReviewStatus.StatusRecommended:
      return <CheckIcon strokeWidth={3} className="h-4 w-4" />;
    case PeerReviewStatus.StatusMinorRevision:
      return <Clock3Icon strokeWidth={3} className="h-4 w-4" />;
    default:
      return <span>○</span>;
  }
};

const getFileName = (url: string | null | undefined): string => url?.split("/").pop() || "";

export const ReviewResponse: React.FC<ReviewResponseProps> = ({ reviews }) => {
  const { t } = useTranslation();
  if (!reviews || reviews.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3 md:space-y-5">
      <h3 className="text-xs font-medium text-black uppercase sm:text-base">
        {t("reviewStage.responseTitle")}
      </h3>
      <div className="relative">
        {reviews.map((item, index) => (
          <div key={item.id ?? index} className="flex items-start gap-2 pb-3 sm:gap-3 sm:pb-4">
            {index < reviews.length - 1 && (
              <div
                className="absolute top-8 left-4 sm:top-10 sm:left-5"
                style={{
                  borderLeft: "2px dotted #e5e7eb",
                  height: "calc(100% - 2.5rem)",
                }}
              />
            )}

            <div
              className="relative z-10 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-base font-bold text-white sm:h-10 sm:w-10 sm:text-xl"
              style={{ backgroundColor: getStatusColor(item.status) }}
            >
              {getStatusIcon(item.status)}
            </div>
            <div className="flex-1 space-y-1.5">
              <h4 className="text-xs font-medium text-gray-700 uppercase sm:text-base">
                {t(getStatusLabelKey(item.status)).toUpperCase()}
              </h4>
              {item.report_file_link && (
                <a
                  href={buildFileUrl(item.report_file_link)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground flex w-full items-center gap-2 rounded border border-gray-200 px-3 py-2 text-xs hover:underline sm:text-sm md:w-96"
                >
                  <Download className="h-4 w-4 shrink-0" />
                  <span className="truncate">{getFileName(item.report_file_link)}</span>
                </a>
              )}
              <p className="text-xs font-normal text-gray-500 sm:text-sm">
                <span className="font-medium">{t("reviewStage.commentLabel")}:</span>{" "}
                {item.comment}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewResponse;
