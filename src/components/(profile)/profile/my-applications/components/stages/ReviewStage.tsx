"use client";

import { useState } from "react";
import ApplicationInfoCard from "../ApplicationInfoCard";
// import { ReviewersTable } from '@/components/review-stage';
import { ApplicationDetailType, StageStatus } from "@/types/article-type/userApplicationType";
import { fullDateTimeFormat } from "@/utils";
import { ReviewAlert } from "@/components/alert-component";
import { ResubmitPeerReviewModal } from "@/components/modals";

interface ReviewStageProps {
  applicationDetail: ApplicationDetailType;
}

export function ReviewStage({ applicationDetail }: ReviewStageProps) {
  const [isResubmitModalOpen, setIsResubmitModalOpen] = useState(false);
  const applicationNumber = applicationDetail?.number;

  const handleEditApplication = () => {
    setIsResubmitModalOpen(true);
  };

  const handleResubmitSuccess = () => {
    setIsResubmitModalOpen(false);
  };

  const handleGuideClick = () => {};

  const reviewStage = applicationDetail?.review_stages?.find(
    (stage) => stage?.stage === 20 && stage?.is_old === false,
  );

  return (
    <div className="my-4 space-y-6">
      <ApplicationInfoCard
        applicationId={applicationNumber}
        receivedDate={
          reviewStage?.created_at ? fullDateTimeFormat(reviewStage?.created_at) : undefined
        }
        approvedDate={
          reviewStage?.reviewed_at ? fullDateTimeFormat(reviewStage?.reviewed_at) : undefined
        }
        receivedDateLabel="Yuborilgan sana"
        approvedDateLabel="Qabul qilingan sana"
        guideLabel="Qo'llanma"
        guideLinkText="Qo'llanma"
        onGuideClick={handleGuideClick}
      />

      <div className="space-y-4">
        <ReviewAlert
          status={reviewStage?.status as StageStatus}
          onEditApplication={handleEditApplication}
        />
        {/* <ReviewersTable applicationId={applicationId} /> */}
        {/* {reviewStage?.status === StageStatus.Rejected && (
                    <ReviewersTable applicationId={applicationId} />
                )}
                {reviewStage?.status === StageStatus.Completed && (
                    <ReviewersTable applicationId={applicationId} />
                )} */}
      </div>

      <ResubmitPeerReviewModal
        open={isResubmitModalOpen}
        onClose={() => setIsResubmitModalOpen(false)}
        applicationDetail={applicationDetail}
        onSuccess={handleResubmitSuccess}
      />
    </div>
  );
}

export default ReviewStage;
