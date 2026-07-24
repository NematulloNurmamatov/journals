"use client";

import React, { useEffect, useState } from "react";
import { Drawer } from "antd";
import { X } from "lucide-react";
import { useArticlePeerReviewerResults } from "@/lib/api/hooks/useArticle";
import { fullDateTimeFormat } from "@/utils";
import { PeerReviewStatus, ReviewMethod } from "@/types/article-type/userApplicationType";
import { ReviewerResult } from "@/types/article-type/peerReviewType";
import { TimerDisplay } from "./TimerDisplay";
import { ReviewResponse } from "./ReviewResponse";
import { StatusAlert } from "./StatusAlert";

interface ReviewerDrawerProps {
  open: boolean;
  onClose: () => void;
  reviewer?: ReviewerResult;
}

const REVIEW_METHOD_LABELS: Record<number, string> = {
  [ReviewMethod.BirTomonlamaAnonim]: "Bir tomonlama anonim",
  [ReviewMethod.IkkiTomonlamaAnonim]: "Ikki tomonlama anonim",
  [ReviewMethod.UchTomonlamaAnonim]: "Uch tomonlama anonim",
  [ReviewMethod.OchiqTaqriz]: "Ochiq taqriz",
};

const getReviewMethodLabel = (method?: number): string => {
  if (method === undefined || method === null) return "Noma'lum";
  return REVIEW_METHOD_LABELS[method] ?? "Noma'lum";
};

export const ReviewerDrawer: React.FC<ReviewerDrawerProps> = ({ open, onClose, reviewer }) => {
  const externalId = reviewer?.external_id ?? 0;
  const subjects = reviewer?.reviewer?.subjects ?? [];

  const { data: reviewerData, isLoading } = useArticlePeerReviewerResults(externalId);

  const [drawerWidth, setDrawerWidth] = useState<number | string>(940);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const handleResize = () => {
      setDrawerWidth(window.innerWidth < 768 ? "100%" : 940);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!reviewerData?.deadline) return;

    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const deadline = new Date(reviewerData.deadline).getTime();
      const difference = deadline - now;

      if (difference <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      return { days, hours, minutes, seconds };
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [reviewerData?.deadline]);

  return (
    <Drawer
      title={<span className="text-base font-medium text-white">TAQRIZ NATIJALARI</span>}
      placement="right"
      onClose={onClose}
      open={open}
      width={drawerWidth}
      destroyOnHidden
      maskClosable
      push={false}
      zIndex={1000}
      closeIcon={<X className="h-5 w-5 text-white" />}
      className="reviewer-drawer"
      styles={{
        header: {
          borderBottom: "1px solid #e5e7eb",
          padding: "16px 24px",
          background: "#0C57A6",
        },
        body: {
          padding: "24px",
        },
      }}
    >
      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-gray-500">Yuklanmoqda...</div>
        </div>
      ) : reviewerData ? (
        <div className="space-y-4 md:space-y-8 lg:space-y-10">
          <div className="space-y-2 md:space-y-4">
            {/* Taqrizlash modeli, Taqrizchi, Ixtisoslik */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
              <div className="space-y-2 md:space-y-4">
                <div>
                  <h3 className="text-xs leading-5 font-medium text-black sm:text-base">
                    TAQRIZLASH MODELI
                  </h3>
                  <p className="leading-5 font-normal text-[#292D39]">
                    {getReviewMethodLabel(reviewerData?.review_method)}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs leading-5 font-medium text-black sm:text-base">
                    TAQRIZCHI
                  </h3>
                  <p className="leading-5 font-normal text-[#292D39]">
                    {reviewer?.reviewer?.full_name || "Anonim"}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs leading-5 font-medium text-black sm:text-base">
                    IXTISOSLIK
                  </h3>
                  <p className="leading-5 font-normal text-[#292D39]">
                    {subjects && subjects.length > 0
                      ? subjects
                          .map((s) => s.name?.uz || s.name?.ru || s.name?.en || s.code || "-")
                          .join(", ")
                      : "-"}
                  </p>
                </div>
              </div>
            </div>

            {/* Kelib tushgan sana, Muddati, Timer */}
            <div className="flex flex-wrap items-center gap-4 md:gap-6">
              <div className="flex items-center justify-between gap-4 md:gap-6">
                <div>
                  <h3 className="text-xs leading-5 font-medium text-black sm:text-base">
                    KELIB TUSHGAN SANA
                  </h3>
                  <p className="text-xs leading-5 font-normal text-[#292D39] sm:text-base">
                    {reviewerData?.created_at ? fullDateTimeFormat(reviewerData.created_at) : "-"}
                  </p>
                </div>
                <div className="h-10 w-px bg-[#2C3E50] opacity-20 md:h-12"></div>
                <div>
                  <h3 className="text-xs leading-5 font-medium text-black sm:text-base">
                    MUDDATI
                  </h3>
                  <p className="text-xs leading-5 font-normal text-[#292D39] sm:text-base">
                    {reviewerData?.deadline ? fullDateTimeFormat(reviewerData.deadline) : "-"}
                  </p>
                </div>
              </div>

              {PeerReviewStatus.StatusPending === reviewerData?.status && (
                <TimerDisplay timeLeft={timeLeft} />
              )}
            </div>
          </div>

          {/* Taqrizchi javobi */}
          {reviewerData?.reviews && <ReviewResponse reviews={reviewerData.reviews} />}

          {/* Status Alert */}
          {reviewerData?.status !== undefined && <StatusAlert status={reviewerData.status} />}
        </div>
      ) : null}
    </Drawer>
  );
};

export default ReviewerDrawer;
