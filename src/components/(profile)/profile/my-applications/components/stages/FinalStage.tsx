"use client";

import { Alert } from "antd";
import { FinalStageAlert } from "@/components/alert-component";
import ApplicationInfoCard from "../ApplicationInfoCard";
import { WaitingPdf, CheckedPdf, RejectedPdf } from "@/components/final-stage";
import { useArticleRoiResultQuery } from "@/lib/api/hooks/useArticle";
import { ApplicationDetailType, StageStatus } from "@/types/article-type/userApplicationType";
import { fullDateTimeFormat } from "@/utils";

import { useTranslation } from "@/contexts/TranslationContext";

interface FinalStageProps {
  applicationDetail: ApplicationDetailType;
}

export function FinalStage({ applicationDetail }: FinalStageProps) {
  const { t } = useTranslation();
  const applicationId = applicationDetail?.number;
  const { data: roiResult, isLoading: isLoadingRoiResult } = useArticleRoiResultQuery(
    Number(applicationDetail?.id),
  );

  const handleGuideClick = () => {};

  const handleEditApplication = () => {};

  const finalStage = applicationDetail?.review_stages?.find((stage) => stage.stage === 40);

  const finalStatus = finalStage?.status;
  const isFinalPending = finalStatus === StageStatus.Pending;
  const isFinalCompleted = finalStatus === StageStatus.Completed;
  const isFinalRejected = finalStatus === StageStatus.Rejected;

  const articleId = applicationDetail?.article_id;
  const articleUrl = articleId ? `${window.location.origin}/articles/${articleId}` : undefined;

  const roi = applicationDetail?.article?.roi;

  const roiResultData = roiResult?.data;
  const roiPercent = roiResultData?.percent;
  const roiUrl = roiResultData?.roi;

  const renderRoiAlert = () => {
    if (!roiResultData || !roiPercent || isLoadingRoiResult) {
      return null;
    }

    if (roiPercent >= 60 && roiPercent < 90) {
      return (
        <Alert
          type="warning"
          message={t("applications.roiResult")}
          description={
            <div>
              <div className="mb-2">{t("applications.similarityWarning")}</div>
              <div>
                <strong>{t("applications.similarityPercent")}</strong> {roiPercent}%
              </div>
              {roiUrl && (
                <div className="mt-2">
                  <strong>{t("applications.similarArticleRoi")}</strong>{" "}
                  <a
                    href={roiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-light underline"
                  >
                    {roiUrl}
                  </a>
                </div>
              )}
            </div>
          }
          showIcon
          closable={false}
        />
      );
    }

    if (roiPercent >= 90 && roiPercent <= 100) {
      return (
        <Alert
          type="error"
          message={t("applications.roiResult")}
          description={
            <div>
              <div className="mb-2">{t("applications.similarityTooHigh")}</div>
              {roiUrl && (
                <div className="mb-2">
                  <strong>{t("applications.similarArticleRoi")}</strong>{" "}
                  <a
                    href={roiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-light underline"
                  >
                    {roiUrl}
                  </a>
                </div>
              )}
              <div>
                <strong>{t("applications.similarityPercent")}</strong> {roiPercent}%
              </div>
            </div>
          }
          showIcon
          closable={false}
        />
      );
    }

    return null;
  };

  return (
    <div>
      <div className="bg my-6">
        <ApplicationInfoCard
          applicationId={applicationId}
          receivedDate={
            finalStage?.created_at ? fullDateTimeFormat(finalStage.created_at) : undefined
          }
          approvedDate={
            finalStage?.reviewed_at ? fullDateTimeFormat(finalStage.reviewed_at) : undefined
          }
          receivedDateLabel={t("applications.sentDate")}
          approvedDateLabel={t("applications.acceptedDate")}
          guideLabel={t("applications.guide")}
          guideLinkText={t("applications.guide")}
          onGuideClick={handleGuideClick}
        />
      </div>
      <div className="space-y-4">
        {(isFinalPending || isFinalRejected) && renderRoiAlert()}
        {(isFinalCompleted || !roiPercent || roiPercent < 90) && (
          <FinalStageAlert
            status={finalStatus as StageStatus}
            reason={finalStage?.reason}
            articleUrl={articleUrl}
            roiUrl={roi || undefined}
            onEditApplication={handleEditApplication}
          />
        )}
      </div>

      {isFinalPending && <WaitingPdf />}
      {isFinalCompleted && <CheckedPdf />}
      {isFinalRejected && <RejectedPdf />}
    </div>
  );
}

export default FinalStage;
