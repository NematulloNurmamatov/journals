"use client";

import React from "react";
import { Edit } from "lucide-react";
import { AlertBox, GradientButton } from "@/components/ui";
import { StageStatus } from "@/types/article-type/userApplicationType";
import { useTranslation } from "@/contexts/TranslationContext";

const linkClass =
  "text-blue font-medium underline-offset-2 transition-colors hover:underline dark:text-blue";

interface FinalStageAlertProps {
  status: StageStatus;
  reason?: string | null;
  articleUrl?: string;
  roiUrl?: string;
  onEditApplication?: () => void;
}

const FinalStageAlert: React.FC<FinalStageAlertProps> = ({
  status,
  reason,
  articleUrl,
  roiUrl,
  onEditApplication,
}) => {
  const { t } = useTranslation();

  const complaintLink = (
    <a href="#" className={linkClass}>
      &quot;{t("alerts.finalStage.complaint")}&quot;
    </a>
  );

  switch (status) {
    case StageStatus.Pending:
      return (
        <AlertBox title={t("alerts.finalStage.pending.title")} variant="warning">
          <p className="text-base leading-relaxed">
            {t("alerts.finalStage.pending.descBefore")}
            <strong className="text-foreground font-semibold">
              {t("alerts.finalStage.pending.descHighlight")}
            </strong>
            {t("alerts.finalStage.pending.descMiddle")}
            {complaintLink}
            {t("alerts.finalStage.pending.descAfter")}
          </p>
        </AlertBox>
      );

    case StageStatus.Completed:
      return (
        <AlertBox title={t("alerts.finalStage.completed.title")} variant="success">
          <div className="space-y-3 text-base leading-relaxed">
            <p>{t("alerts.finalStage.completed.congrats")}</p>
            {articleUrl ? (
              <p>
                <span className="text-muted-foreground">
                  {t("alerts.finalStage.completed.article")}:{" "}
                </span>
                <a
                  href={articleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {t("alerts.finalStage.completed.view")}
                </a>
              </p>
            ) : null}
            {roiUrl ? (
              <p>
                <span className="text-muted-foreground">
                  {t("alerts.finalStage.completed.roiFile")}:{" "}
                </span>
                <a href={roiUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {t("alerts.finalStage.completed.open")}
                </a>
              </p>
            ) : null}
          </div>
        </AlertBox>
      );

    case StageStatus.Rejected:
      return (
        <AlertBox title={t("alerts.finalStage.rejected.title")} variant="error">
          <div className="space-y-3 text-base leading-relaxed">
            <p>
              {t("alerts.finalStage.rejected.descBefore")}
              <strong className="text-foreground font-semibold">
                {t("alerts.finalStage.rejected.descHighlight")}
              </strong>
              {t("alerts.finalStage.rejected.descAfter")}
              {complaintLink}
              {t("alerts.finalStage.rejected.descAfterLink")}
            </p>
            {reason ? (
              <p>
                <span className="text-muted-foreground">
                  {t("alerts.finalStage.rejected.reason")}:{" "}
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
                {t("alerts.finalStage.rejected.edit")}
              </GradientButton>
            ) : null}
          </div>
        </AlertBox>
      );

    default:
      return null;
  }
};

export default FinalStageAlert;
