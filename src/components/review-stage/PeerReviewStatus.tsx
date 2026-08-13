"use client";

import React from "react";
import { Tag } from "antd";
import { useTranslation } from "@/contexts/TranslationContext";
import { PeerReviewStatus as PeerReviewStatusEnum } from "@/types/article-type/userApplicationType";

interface PeerReviewStatusProps {
  status: number;
  className?: string;
}

const STATUS_COLORS: Record<number, string> = {
  [PeerReviewStatusEnum.StatusPending]: "orange",
  [PeerReviewStatusEnum.StatusAccepted]: "green",
  [PeerReviewStatusEnum.StatusResubmitted]: "blue",
  [PeerReviewStatusEnum.StatusRejected]: "red",
  [PeerReviewStatusEnum.StatusDeadlineMissed]: "red",
  [PeerReviewStatusEnum.StatusReviewDeadlineExpired]: "red",
  [PeerReviewStatusEnum.StatusMinorRevision]: "gold",
  [PeerReviewStatusEnum.StatusMajorRevision]: "orange",
  [PeerReviewStatusEnum.StatusRecommended]: "green",
  [PeerReviewStatusEnum.StatusNotRecommended]: "red",
};

/** Modul darajasida hook chaqirib bo'lmaydi — shu sabab tarjima kalitlari. */
const STATUS_LABEL_KEYS: Record<number, string> = {
  [PeerReviewStatusEnum.StatusPending]: "reviewStage.statusPending",
  [PeerReviewStatusEnum.StatusAccepted]: "reviewStage.statusAccepted",
  [PeerReviewStatusEnum.StatusResubmitted]: "reviewStage.statusResubmitted",
  [PeerReviewStatusEnum.StatusRejected]: "reviewStage.statusRejected",
  [PeerReviewStatusEnum.StatusDeadlineMissed]: "reviewStage.statusDeadlineMissed",
  [PeerReviewStatusEnum.StatusReviewDeadlineExpired]: "reviewStage.statusReviewExpired",
  [PeerReviewStatusEnum.StatusMinorRevision]: "reviewStage.statusMinorRevision",
  [PeerReviewStatusEnum.StatusMajorRevision]: "reviewStage.statusMajorRevision",
  [PeerReviewStatusEnum.StatusRecommended]: "reviewStage.statusRecommended",
  [PeerReviewStatusEnum.StatusNotRecommended]: "reviewStage.statusNotRecommended",
};

export const PeerReviewStatus: React.FC<PeerReviewStatusProps> = ({ status, className = "" }) => {
  const { t } = useTranslation();
  const color = STATUS_COLORS[status] ?? "default";
  const label = t(
    STATUS_LABEL_KEYS[status] ?? STATUS_LABEL_KEYS[PeerReviewStatusEnum.StatusPending],
  );

  return (
    <Tag color={color} className={className}>
      {label}
    </Tag>
  );
};

export default PeerReviewStatus;
