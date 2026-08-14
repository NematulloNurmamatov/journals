"use client";

import ApplicationInfoCard from "../ApplicationInfoCard";
import { ApplicationDetailType, StageStatus } from "@/types/article-type/userApplicationType";
import {
  PlagiarismResults,
  SpellCheckResults,
  AiDetectResults,
} from "@/components/plagiarism-check";
import { fullDateTimeFormat } from "@/utils";
import { TechnicalReviewAlert } from "@/components/alert-component";
import { Waiting, Accepted, Rejected } from "@/components/technical-stage";
import { useParams, useRouter } from "next/navigation";
import { useTranslation } from "@/contexts/TranslationContext";

interface TechnicalExpertStageProps {
  applicationDetail?: ApplicationDetailType | null;
}

export function TechnicalExpertStage({ applicationDetail }: TechnicalExpertStageProps) {
  const { t } = useTranslation();
  const applicationId = applicationDetail?.number;
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const handleEditApplication = () => {
    router.push(`/my-applications/${id}/edit`);
  };

  const handleGuideClick = () => {};

  const handleComplaint = () => {};

  const technicalStage = applicationDetail?.review_stages?.find(
    (stage) => stage.stage === 10 && stage.is_old === false,
  );

  const antiPlagResult = technicalStage?.anti_plag_result;
  const aiDetectResult = technicalStage?.ai_detect_result;
  const spellCheckResults =
    applicationDetail?.review_stages
      ?.filter((stage) => stage.spell_check_result)
      .map((stage) => stage.spell_check_result!)
      .filter(Boolean) || [];

  const hasPlagiarismData = !!antiPlagResult;
  const hasSpellCheckData =
    spellCheckResults.length > 0 && spellCheckResults.some((result) => result.result_file !== null);

  return (
    <div className="my-4 space-y-6">
      <ApplicationInfoCard
        applicationId={applicationId}
        receivedDate={
          technicalStage?.created_at ? fullDateTimeFormat(technicalStage?.created_at) : undefined
        }
        approvedDate={
          technicalStage?.reviewed_at ? fullDateTimeFormat(technicalStage?.reviewed_at) : undefined
        }
        receivedDateLabel={t("myApplications.sentDate")}
        approvedDateLabel={t("myApplications.acceptedDate")}
        guideLabel={t("myApplications.guide")}
        guideLinkText={t("myApplications.guide")}
        onGuideClick={handleGuideClick}
      />
      <TechnicalReviewAlert
        status={technicalStage?.status as StageStatus}
        reason={technicalStage?.reason}
        onEditApplication={handleEditApplication}
        onComplaint={handleComplaint}
      />

      {technicalStage?.status === StageStatus.Completed && <Accepted />}
      {technicalStage?.status === StageStatus.Rejected && <Rejected />}
      {technicalStage?.status === StageStatus.Pending && <Waiting />}

      {hasPlagiarismData && (
        <div className="space-y-4">
          <PlagiarismResults antiPlagResult={antiPlagResult} />
        </div>
      )}

      {aiDetectResult && (
        <div className="space-y-4">
          <AiDetectResults aiDetectResult={aiDetectResult} />
        </div>
      )}

      {hasSpellCheckData && <SpellCheckResults spellCheckResults={spellCheckResults} />}
    </div>
  );
}
