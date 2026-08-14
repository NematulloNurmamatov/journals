"use client";

import React from "react";
import { Alert } from "antd";
import { Edit } from "lucide-react";
import { StageStatus } from "@/types/article-type/userApplicationType";
import { useTranslation } from "@/contexts/TranslationContext";

const editButtonClass =
  "bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-2 rounded-[4px] px-4 py-2 transition-colors";

interface ReviewAlertProps {
  status: StageStatus;
  onEditApplication?: () => void;
}

const ReviewAlert: React.FC<ReviewAlertProps> = ({ status, onEditApplication }) => {
  const { t } = useTranslation();

  const renderAlertContent = () => {
    switch (status) {
      case StageStatus.Pending:
        return {
          type: "warning" as const,
          message: t("alerts.review.pending.title"),
          description: (
            <div className="mb-3">
              {t("alerts.review.pending.descBefore")}
              <strong>{t("alerts.review.pending.descHighlight")}</strong>
              {t("alerts.review.pending.descAfter")}
            </div>
          ),
        };

      case StageStatus.Rejected:
        return {
          type: "error" as const,
          message: <div className="text-destructive">{t("alerts.review.rejected.title")}</div>,
          description: (
            <div>
              <div className="mb-3">
                {t("alerts.review.rejected.descBefore")}
                <strong>{t("alerts.review.rejected.descHighlight")}</strong>
                {t("alerts.review.rejected.descAfter")}
              </div>
              {onEditApplication ? (
                <div className="mt-3 flex gap-2">
                  <button type="button" onClick={onEditApplication} className={editButtonClass}>
                    <Edit className="h-4 w-4" />
                    {t("alerts.review.rejected.edit")}
                  </button>
                </div>
              ) : null}
            </div>
          ),
        };

      case StageStatus.Completed:
        return {
          type: "success" as const,
          message: t("alerts.review.completed.title"),
          description: <div>{t("alerts.review.completed.desc")}</div>,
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

export default ReviewAlert;
