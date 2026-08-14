"use client";

import React from "react";
import { Alert } from "antd";
import { Edit } from "lucide-react";
import { StageStatus } from "@/types/article-type/userApplicationType";
import { useTranslation } from "@/contexts/TranslationContext";

const linkClass =
  "text-primary font-medium underline underline-offset-2 transition-colors hover:opacity-80";

const editButtonClass =
  "bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-2 rounded-[4px] px-4 py-2 transition-colors";

interface TechnicalReviewAlertProps {
  status: StageStatus;
  reason?: string | null;
  onEditApplication?: () => void;
  onComplaint?: () => void;
}

const TechnicalReviewAlert: React.FC<TechnicalReviewAlertProps> = ({
  status,
  reason,
  onEditApplication,
  onComplaint,
}) => {
  const { t } = useTranslation();

  const complaintControl = onComplaint ? (
    <button type="button" onClick={onComplaint} className={linkClass}>
      &quot;{t("alerts.technicalReview.complaint")}&quot;
    </button>
  ) : (
    <strong className="text-primary font-semibold">
      &quot;{t("alerts.technicalReview.complaint")}&quot;
    </strong>
  );

  const renderAlertContent = () => {
    switch (status) {
      case StageStatus.Pending:
        return {
          type: "warning" as const,
          message: t("alerts.technicalReview.pending.title"),
          description: (
            <div className="mb-3">
              {t("alerts.technicalReview.pending.descBefore")}
              <strong>{t("alerts.technicalReview.pending.descHighlight")}</strong>
              {t("alerts.technicalReview.pending.descMiddle")}
              {complaintControl}
              {t("alerts.technicalReview.pending.descMiddle2")}
            </div>
          ),
        };

      case StageStatus.Rejected:
        return {
          type: "error" as const,
          message: (
            <div className="text-destructive">{t("alerts.technicalReview.rejected.title")}</div>
          ),
          description: (
            <div>
              <div className="mb-3">
                {t("alerts.technicalReview.rejected.descBefore")}
                <strong>{t("alerts.technicalReview.rejected.descHighlight")}</strong>
                {t("alerts.technicalReview.rejected.descAfter")}
                {reason ? (
                  <>
                    <br />
                    <span>{t("alerts.technicalReview.rejected.reason")}: </span>
                    <strong className="text-destructive">{reason}</strong>
                  </>
                ) : null}
              </div>
              {onEditApplication ? (
                <div className="mt-3 flex gap-2">
                  <button type="button" onClick={onEditApplication} className={editButtonClass}>
                    <Edit className="h-4 w-4" />
                    {t("alerts.technicalReview.rejected.edit")}
                  </button>
                </div>
              ) : null}
            </div>
          ),
        };

      case StageStatus.Completed:
        return {
          type: "success" as const,
          message: t("alerts.technicalReview.completed.title"),
          description: <div>{t("alerts.technicalReview.completed.desc")}</div>,
        };

      default:
        return null;
    }
  };

  const alertContent = renderAlertContent();

  if (!alertContent) {
    return null;
  }

  return (
    <Alert
      message={alertContent.message}
      type={alertContent.type}
      description={alertContent.description}
      showIcon
      closable={false}
    />
  );
};

export default TechnicalReviewAlert;
