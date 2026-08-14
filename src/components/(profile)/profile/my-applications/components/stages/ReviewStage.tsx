"use client";

import { useState } from "react";
import ApplicationInfoCard from "../ApplicationInfoCard";
import { ReviewersTable } from "@/components/review-stage";
import { ApplicationDetailType, StageStatus } from "@/types/article-type/userApplicationType";
import { fullDateTimeFormat } from "@/utils";
import { ReviewAlert } from "@/components/alert-component";
import { ResubmitPeerReviewModal } from "@/components/modals";
import { useTranslation } from "@/contexts/TranslationContext";

interface ReviewStageProps {
  applicationDetail: ApplicationDetailType;
}

export function ReviewStage({ applicationDetail }: ReviewStageProps) {
  const { t } = useTranslation();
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
        receivedDateLabel={t("myApplications.sentDate")}
        approvedDateLabel={t("myApplications.acceptedDate")}
        guideLabel={t("myApplications.guide")}
        guideLinkText={t("myApplications.guide")}
        onGuideClick={handleGuideClick}
      />

      <div className="space-y-4">
        <ReviewAlert
          status={reviewStage?.status as StageStatus}
          onEditApplication={handleEditApplication}
        />
        <ReviewersTable applicationId={applicationDetail.id} />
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
