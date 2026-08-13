"use client";

import React from "react";
import { Alert } from "antd";
import { PeerReviewStatus } from "@/types/article-type/userApplicationType";
import { getStatusLabelKey } from "./ReviewResponse";
import { useTranslation } from "@/contexts/TranslationContext";

interface StatusAlertProps {
  status: number;
}

export const StatusAlert: React.FC<StatusAlertProps> = ({ status }) => {
  const { t } = useTranslation();
  let alertType: "info" | "success" | "warning" | "error" = "info";
  let message = "";

  switch (status) {
    case PeerReviewStatus.StatusPending:
      alertType = "warning";
      message = t("reviewStage.alertPending");
      break;
    case PeerReviewStatus.StatusRejected:
      alertType = "error";
      message = t("reviewStage.alertRejected");
      break;
    case PeerReviewStatus.StatusDeadlineMissed:
      alertType = "error";
      message = t("reviewStage.alertDeadlineMissed");
      break;
    case PeerReviewStatus.StatusAccepted:
      alertType = "info";
      message = t("reviewStage.alertAccepted");
      break;
    case PeerReviewStatus.StatusReviewDeadlineExpired:
      alertType = "warning";
      message = t("reviewStage.alertReviewExpired");
      break;
    case PeerReviewStatus.StatusRecommended:
      alertType = "success";
      message = t("reviewStage.alertRecommended");
      break;
    case PeerReviewStatus.StatusMinorRevision:
      alertType = "warning";
      message = t("reviewStage.alertMinorRevision");
      break;
    case PeerReviewStatus.StatusMajorRevision:
      alertType = "error";
      message = t("reviewStage.alertMajorRevision");
      break;
    case PeerReviewStatus.StatusNotRecommended:
      alertType = "error";
      message = t("reviewStage.alertNotRecommended");
      break;
    default:
      alertType = "info";
      message = t("reviewStage.alertUnknown");
  }

  return (
    <Alert
      message={t(getStatusLabelKey(status)).toUpperCase()}
      description={message}
      type={alertType}
      showIcon
      style={{
        borderRadius: 0,
        border: "none",
      }}
    />
  );
};

export default StatusAlert;
