"use client";

import { ProfilePageTitle } from "@/components/layouts/profile/profile-page-title";
import { useState } from "react";
import { useParams } from "next/navigation";
import {
  ApplicationStages,
  ApplicationInfoStage,
  ReviewStage,
  PaymentStage,
  FinalStage,
  TechnicalExpertStage,
} from "./components";
import { useMyApplicationDetail } from "@/lib/api";
import { ApplicationDetailType } from "@/types";

export function MyApplicationDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: applicationDetailData } = useMyApplicationDetail(Number(id));
  const [currentStage, setCurrentStage] = useState("application-info");
  const renderStageComponent = () => {
    switch (currentStage) {
      case "application-info":
        return (
          <ApplicationInfoStage
            applicationDetail={applicationDetailData?.data as ApplicationDetailType}
          />
        );
      case "technical-review":
        return (
          <TechnicalExpertStage
            applicationDetail={applicationDetailData?.data as ApplicationDetailType}
          />
        );
      case "review-stage":
        return (
          <ReviewStage applicationDetail={applicationDetailData?.data as ApplicationDetailType} />
        );
      case "payment-stage":
        return (
          <PaymentStage applicationDetail={applicationDetailData?.data as ApplicationDetailType} />
        );
      case "final-stage":
        return (
          <FinalStage applicationDetail={applicationDetailData?.data as ApplicationDetailType} />
        );
      default:
        return (
          <ApplicationInfoStage
            applicationDetail={applicationDetailData?.data as ApplicationDetailType}
          />
        );
    }
  };

  return (
    <div className="space-y-5 py-4">
      <ProfilePageTitle title={`Ariza ma'lumotlari`} showBackButton />

      <div className="space-y-5">
        <ApplicationStages
          applicationId={Number(id)}
          currentStage={currentStage}
          onStageChange={setCurrentStage}
        />

        <div>{renderStageComponent()}</div>
      </div>
    </div>
  );
}
