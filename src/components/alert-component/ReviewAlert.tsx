"use client";

import React from "react";
import { Edit } from "lucide-react";
import { AlertBox, GradientButton } from "@/components/ui";
import { StageStatus } from "@/types/article-type/userApplicationType";
import { useTranslation } from "@/contexts/TranslationContext";

interface ReviewAlertProps {
  status: StageStatus;
  onEditApplication?: () => void;
}

const ReviewAlert: React.FC<ReviewAlertProps> = ({ status, onEditApplication }) => {
  const { t } = useTranslation();

  switch (status) {
    case StageStatus.Pending:
      return (
        <AlertBox title={t("alerts.review.pending.title")} variant="warning">
          <p className="text-base leading-relaxed">
            {t("alerts.review.pending.descBefore")}
            <strong className="text-foreground font-semibold">
              {t("alerts.review.pending.descHighlight")}
            </strong>
            {t("alerts.review.pending.descAfter")}
          </p>
        </AlertBox>
      );

    case StageStatus.Rejected:
      return (
        <AlertBox title={t("alerts.review.rejected.title")} variant="error">
          <div className="space-y-3 text-base leading-relaxed">
            <p>
              {t("alerts.review.rejected.descBefore")}
              <strong className="text-foreground font-semibold">
                {t("alerts.review.rejected.descHighlight")}
              </strong>
              {t("alerts.review.rejected.descAfter")}
            </p>
            {onEditApplication ? (
              <GradientButton
                type="button"
                onClick={onEditApplication}
                leftIcon={<Edit className="h-4 w-4" />}
                className="inline-flex items-center gap-2"
              >
                {t("alerts.review.rejected.edit")}
              </GradientButton>
            ) : null}
          </div>
        </AlertBox>
      );

    case StageStatus.Completed:
      return (
        <AlertBox title={t("alerts.review.completed.title")} variant="success">
          <p className="text-base leading-relaxed">{t("alerts.review.completed.desc")}</p>
        </AlertBox>
      );

    default:
      return null;
  }
};

export default ReviewAlert;
