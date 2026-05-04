"use client";

import React from "react";
import { Edit } from "lucide-react";
import { AlertBox, GradientButton } from "@/components/ui";
import { StageStatus } from "@/types/article-type/userApplicationType";
import { useTranslation } from "@/contexts/TranslationContext";

const linkClass =
  "text-blue font-medium underline-offset-2 transition-colors hover:underline dark:text-blue";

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
    <strong className="text-blue font-semibold">
      &quot;{t("alerts.technicalReview.complaint")}&quot;
    </strong>
  );

  switch (status) {
    case StageStatus.Pending:
      return (
        <AlertBox title={t("alerts.technicalReview.pending.title")} variant="warning">
          <p className="text-base leading-relaxed">
            {t("alerts.technicalReview.pending.descBefore")}
            <strong className="text-foreground font-semibold">
              {t("alerts.technicalReview.pending.descHighlight")}
            </strong>
            {t("alerts.technicalReview.pending.descMiddle")}
            {complaintControl}
            {t("alerts.technicalReview.pending.descMiddle2")}
          </p>
        </AlertBox>
      );

    case StageStatus.Rejected:
      return (
        <AlertBox title={t("alerts.technicalReview.rejected.title")} variant="error">
          <div className="space-y-3 text-base leading-relaxed">
            <p>
              {t("alerts.technicalReview.rejected.descBefore")}
              <strong className="text-foreground font-semibold">
                {t("alerts.technicalReview.rejected.descHighlight")}
              </strong>
              {t("alerts.technicalReview.rejected.descAfter")}
            </p>
            {reason ? (
              <p>
                <span className="text-muted-foreground">
                  {t("alerts.technicalReview.rejected.reason")}:{" "}
                </span>
                <span className="text-destructive font-semibold">{reason}</span>
              </p>
            ) : null}
            {onEditApplication ? (
              <GradientButton
                type="button"
                onClick={onEditApplication}
                leftIcon={<Edit className="h-4 w-4" />}
                className="inline-flex items-center gap-2"
              >
                {t("alerts.technicalReview.rejected.edit")}
              </GradientButton>
            ) : null}
          </div>
        </AlertBox>
      );

    case StageStatus.Completed:
      return (
        <AlertBox title={t("alerts.technicalReview.completed.title")} variant="success">
          <p className="text-base leading-relaxed">{t("alerts.technicalReview.completed.desc")}</p>
        </AlertBox>
      );

    default:
      return null;
  }
};

export default TechnicalReviewAlert;
