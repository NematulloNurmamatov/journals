"use client";

import React from "react";
import { Alert } from "antd";
import { PeerReviewStatus } from "@/types/article-type/userApplicationType";
import { getStatusLabel } from "./ReviewResponse";

interface StatusAlertProps {
  status: number;
}

export const StatusAlert: React.FC<StatusAlertProps> = ({ status }) => {
  let alertType: "info" | "success" | "warning" | "error" = "info";
  let message = "";

  switch (status) {
    case PeerReviewStatus.StatusPending:
      alertType = "warning";
      message = "Arizangiz yuborildi.";
      break;
    case PeerReviewStatus.StatusRejected:
      alertType = "error";
      message = "Arizangiz rad etildi.";
      break;
    case PeerReviewStatus.StatusDeadlineMissed:
      alertType = "error";
      message = "Arizangiz ko'rib chiqilmadi va ko'rib chiqish muddati tugagan.";
      break;
    case PeerReviewStatus.StatusAccepted:
      alertType = "info";
      message = "Arizangiz qabul qilindi va jarayonda.";
      break;
    case PeerReviewStatus.StatusReviewDeadlineExpired:
      alertType = "warning";
      message = "Taqriz berish muddati tugagan.";
      break;
    case PeerReviewStatus.StatusRecommended:
      alertType = "success";
      message = "Tabriklaymiz! Maqolangiz qabul qilindi.";
      break;
    case PeerReviewStatus.StatusMinorRevision:
      alertType = "warning";
      message = "Maqolangizga kichik tuzatishlar kiritish talab qilinadi.";
      break;
    case PeerReviewStatus.StatusMajorRevision:
      alertType = "error";
      message = "Maqolangizni qayta ishlash kerak.";
      break;
    case PeerReviewStatus.StatusNotRecommended:
      alertType = "error";
      message = "Maqolangiz rad etildi.";
      break;
    default:
      alertType = "info";
      message = "Status ma'lumoti mavjud emas.";
  }

  return (
    <Alert
      message={getStatusLabel(status)}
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
