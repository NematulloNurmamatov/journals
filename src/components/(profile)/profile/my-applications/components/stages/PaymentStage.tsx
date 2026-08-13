"use client";

import ApplicationInfoCard from "../ApplicationInfoCard";
import { WaitingMoney, FreePayment, PaymentReceipt } from "@/components/payment-stage";
import { ApplicationDetailType, StageStatus } from "@/types/article-type/userApplicationType";
import { fullDateTimeFormat } from "@/utils";
import { PaymentAlert } from "@/components/alert-component";
import { usePaymentMutation } from "@/lib/api/hooks/usePaymentMutation";
import { useTranslation } from "@/contexts/TranslationContext";
import { useRouter } from "next/navigation";

interface PaymentStageProps {
  applicationDetail: ApplicationDetailType;
}

export function PaymentStage({ applicationDetail }: PaymentStageProps) {
  const { t, locale } = useTranslation();
  const router = useRouter();
  const applicationId = applicationDetail?.number;
  const { mutate: payment, isPending } = usePaymentMutation();

  const handleGuideClick = () => {
    router.push("/author-guidelines");
  };

  const handlePaymentClick = async () => {
    const redirectUrl = `${window.location.origin}/my-applications/${applicationDetail?.id}`;
    try {
      await payment({
        application_id: Number(applicationDetail?.id),
        article_id: Number(applicationDetail?.article_id),
        journal_id: Number(applicationDetail?.journal_id),
        amount: Number(applicationDetail?.journal?.publishing_price ?? 0),
        redirect_url: redirectUrl,
      });
    } catch {
      // usePaymentMutation's onError already surfaces the failure to the user;
      // swallowing here only keeps the awaited rejection from going unhandled.
    }
  };

  const paymentStage = applicationDetail?.review_stages?.find(
    (stage) => stage.stage === 30 && stage.is_old === false,
  );

  const reviewStage = applicationDetail?.review_stages?.find(
    (stage) => stage.stage === 20 && stage.is_old === false,
  );

  const isFreeJournal = applicationDetail?.journal?.publishing_price === null;
  const isReviewCompleted = reviewStage?.status === StageStatus.Completed;

  const paymentStatus =
    isFreeJournal && isReviewCompleted ? StageStatus.Completed : paymentStage?.status;

  const isPaymentPending = paymentStatus === StageStatus.Pending;
  const isPaymentCompleted = paymentStatus === StageStatus.Completed;

  return (
    <div>
      <div className="bg my-6">
        <ApplicationInfoCard
          applicationId={applicationId}
          receivedDate={
            paymentStage?.created_at ? fullDateTimeFormat(paymentStage.created_at) : undefined
          }
          approvedDate={
            paymentStage?.reviewed_at ? fullDateTimeFormat(paymentStage.reviewed_at) : undefined
          }
          receivedDateLabel={t("applications.paymentReceivedDate")}
          approvedDateLabel={t("applications.paymentApprovedDate")}
          guideLabel={t("applications.paymentGuideLabel")}
          guideLinkText={t("applications.guideSuffix")}
          onGuideClick={handleGuideClick}
        />
      </div>
      <div className="my-6 space-y-4">
        {isFreeJournal && isReviewCompleted ? (
          <PaymentAlert
            message={t("alerts.payment.notRequiredMessage")}
            description={t("alerts.payment.notRequiredDescription")}
            type="success"
          />
        ) : isPaymentCompleted ? (
          <PaymentAlert
            message={t("alerts.payment.successMessage")}
            description={t("alerts.payment.successDescription")}
            type="success"
          />
        ) : isPaymentPending ? (
          <PaymentAlert
            message={t("alerts.payment.pendingMessage")}
            description={`${t("alerts.payment.pendingDescription")} ${
              applicationDetail?.journal?.publishing_price
                ? applicationDetail?.journal?.publishing_price / 100
                : 0
            } ${t("alerts.payment.pendingDescriptionSuffix")}`}
            type="warning"
            paymentAmount={
              applicationDetail?.journal?.publishing_price
                ? applicationDetail?.journal?.publishing_price / 100
                : 0
            }
            paymentButton={[
              {
                label: t("alerts.payment.paymentButton"),
                onClick: handlePaymentClick,
                loading: isPending,
              },
            ]}
          />
        ) : null}

        {isPaymentPending && !isFreeJournal && <WaitingMoney />}
        {isFreeJournal && isReviewCompleted && <FreePayment />}
        {isPaymentCompleted &&
          !(isFreeJournal && isReviewCompleted) &&
          applicationDetail?.invoices?.ticket_data && (
            <PaymentReceipt
              ticketData={applicationDetail?.invoices?.ticket_data}
              journalName={applicationDetail?.journal?.name?.[locale]}
            />
          )}
      </div>
    </div>
  );
}

export default PaymentStage;
