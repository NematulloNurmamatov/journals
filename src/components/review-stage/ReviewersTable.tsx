"use client";

import React, { useEffect, useState } from "react";
import { useTranslation } from "@/contexts/TranslationContext";
import { Table } from "antd";
import type { ColumnsType } from "antd/es/table";
import { useArticleReviewersList } from "@/lib/api/hooks/useArticle";
import { fullDateTimeFormat } from "@/utils";
import { ReviewerResult } from "@/types/article-type/peerReviewType";
import { TableHeaderText, TableText } from "@/components/table";
import { PeerReviewStatus } from "./PeerReviewStatus";
import { ReviewerDrawer } from "./ReviewerDrawer";

interface ReviewersTableProps {
  applicationId: number;
}

const formatReviewerName = (fullName?: string): string => {
  if (!fullName || typeof fullName !== "string") return "";
  const parts = fullName.trim().split(/\s+/);
  if (parts.length < 2) return fullName;
  return `${parts[0]} ${parts[1]}`;
};

const useWindowWidth = () => {
  const [width, setWidth] = useState<number>(
    typeof window !== "undefined" ? window.innerWidth : 1280,
  );

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return width;
};

export const ReviewersTable: React.FC<ReviewersTableProps> = ({ applicationId }) => {
  const { t } = useTranslation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedReviewer, setSelectedReviewer] = useState<ReviewerResult | undefined>(undefined);

  const { data: reviewersList, isLoading: isLoadingReviewersList } =
    useArticleReviewersList(applicationId);

  const windowWidth = useWindowWidth();
  const isMobile = windowWidth < 768;
  const isTablet = windowWidth >= 768 && windowWidth < 1024;

  const columns: ColumnsType<ReviewerResult> = [
    {
      title: <TableHeaderText text={t("reviewStage.colFullName")} />,
      dataIndex: "fullName",
      width: isMobile ? 130 : isTablet ? 150 : 200,
      render: (_: unknown, record: ReviewerResult) => (
        <span className="text-base font-normal text-black">
          {formatReviewerName(record?.reviewer?.full_name)}
        </span>
      ),
    },
    {
      title: <TableHeaderText text={t("reviewStage.colSentDate")} />,
      dataIndex: "created_at",
      width: isMobile ? 120 : isTablet ? 140 : 200,
      render: (_: unknown, record: ReviewerResult) => (
        <span className="text-sm font-normal text-black">
          {fullDateTimeFormat(record?.created_at)}
        </span>
      ),
    },
    {
      title: <TableHeaderText text={t("reviewStage.colDeadline")} />,
      dataIndex: "deadline",
      width: isMobile ? 120 : isTablet ? 140 : 200,
      render: (_: unknown, record: ReviewerResult) => (
        <span className="text-sm font-normal text-blue-600">
          {fullDateTimeFormat(record?.deadline)}
        </span>
      ),
    },
    {
      title: <TableHeaderText text={t("reviewStage.colStatus")} />,
      dataIndex: "status",
      width: isMobile ? 110 : isTablet ? 140 : 180,
      render: (_: unknown, record: ReviewerResult) => <PeerReviewStatus status={record?.status} />,
    },
    {
      title: <TableHeaderText text={t("reviewStage.colStatement")} />,
      width: isMobile ? 80 : isTablet ? 100 : 120,
      align: "center",
      fixed: isMobile || isTablet ? "right" : undefined,
      render: (_: unknown, record: ReviewerResult) => (
        <TableText
          text={t("reviewStage.view")}
          onClick={() => {
            setSelectedReviewer(record);
            setDrawerOpen(true);
          }}
        />
      ),
    },
  ];

  return (
    <>
      <div className="overflow-hidden rounded-lg bg-white">
        <div className="mt-2 mb-5 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">
            {t("reviewStage.reviewersTitle")}
          </h2>
        </div>

        <div className="w-full overflow-x-auto">
          <Table
            rowKey="id"
            columns={columns}
            dataSource={reviewersList?.data}
            pagination={false}
            scroll={{ x: isMobile ? 680 : isTablet ? 850 : 1200 }}
            size={isMobile || isTablet ? "small" : "middle"}
            className="rounded-lg border"
            loading={isLoadingReviewersList}
            locale={{ emptyText: t("reviewStage.noData") }}
          />
        </div>
      </div>

      <ReviewerDrawer
        open={drawerOpen}
        onClose={() => {
          setDrawerOpen(false);
          setSelectedReviewer(undefined);
        }}
        reviewer={selectedReviewer}
      />
    </>
  );
};

export default ReviewersTable;
