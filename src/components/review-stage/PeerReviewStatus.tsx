"use client";

import React from "react";
import { Tag } from "antd";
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

const STATUS_LABELS: Record<number, string> = {
  [PeerReviewStatusEnum.StatusPending]: "Kutilmoqda",
  [PeerReviewStatusEnum.StatusAccepted]: "Taqrizchi qabul qildi",
  [PeerReviewStatusEnum.StatusResubmitted]: "Qayta yuborildi",
  [PeerReviewStatusEnum.StatusRejected]: "Rad etildi",
  [PeerReviewStatusEnum.StatusDeadlineMissed]: "Muddati o'tib ketdi",
  [PeerReviewStatusEnum.StatusReviewDeadlineExpired]: "Taqriz muddati o'tib ketdi",
  [PeerReviewStatusEnum.StatusMinorRevision]: "Kichik tuzatish kiritilsin",
  [PeerReviewStatusEnum.StatusMajorRevision]: "Katta tuzatish kiritilsin",
  [PeerReviewStatusEnum.StatusRecommended]: "Qabul qilinsin",
  [PeerReviewStatusEnum.StatusNotRecommended]: "Qabul qilinmasin",
};

export const PeerReviewStatus: React.FC<PeerReviewStatusProps> = ({ status, className = "" }) => {
  const color = STATUS_COLORS[status] ?? "default";
  const label = STATUS_LABELS[status] ?? STATUS_LABELS[PeerReviewStatusEnum.StatusPending];

  return (
    <Tag color={color} className={className}>
      {label}
    </Tag>
  );
};

export default PeerReviewStatus;
