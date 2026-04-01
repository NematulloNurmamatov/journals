"use client";

import ApplicationInfoCard from "../ApplicationInfoCard";
import { WaitingMoney, FreePayment, PaymentReceipt } from "@/components/payment-stage";
import { ApplicationDetailType, StageStatus } from "@/types/article-type/userApplicationType";
import { fullDateTimeFormat } from "@/utils";
import { PaymentAlert } from "@/components/alert-component";
import { useInvoiceCreate } from "@/lib/api/hooks/useArticle";
import { extractInvoicePaymentUrl } from "@/types";

interface PaymentStageProps {
  applicationDetail: ApplicationDetailType;
}

export function PaymentStage({ applicationDetail }: PaymentStageProps) {
  const applicationId = applicationDetail?.number;
  const { mutateAsync: createInvoice, isPending } = useInvoiceCreate();

  const handleGuideClick = () => {};

  const handlePaymentClick = async () => {
    const callbackUrl = `${window.location.origin}/my-applications/${applicationDetail?.id}`;
    try {
      const res = await createInvoice({
        application_id: Number(applicationDetail?.id),
        article_id: Number(applicationDetail?.article_id),
        callback_url: callbackUrl,
        payment_category: "PUBLISH_ARTICLE",
        payment_provider: "PAYME",
      });
      const paymentUrl = extractInvoicePaymentUrl(res.data);
      if (paymentUrl) {
        window.location.assign(paymentUrl);
      }
    } catch {
      // xato API / tarmoq — keyinroq toast qo‘shish mumkin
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
          receivedDateLabel="Yuborilgan sana"
          approvedDateLabel="Qabul qilingan sana"
          guideLabel="Qo'llanma"
          guideLinkText="Qo'llanma"
          onGuideClick={handleGuideClick}
        />
      </div>
      <div className="my-6 space-y-4">
        {isFreeJournal && isReviewCompleted ? (
          <PaymentAlert
            message="To'lov talab etilmaydi"
            description="To'lov talab etilmaydi"
            type="success"
          />
        ) : isPaymentCompleted ? (
          <PaymentAlert
            message="To'lov muvaffaqiyatli amalga oshirildi"
            description="To'lov muvaffaqiyatli amalga oshirildi"
            type="success"
          />
        ) : isPaymentPending ? (
          <PaymentAlert
            message="To'lov jarayonda"
            description={`To'lov jarayonda ${
              applicationDetail?.journal?.publishing_price
                ? applicationDetail?.journal?.publishing_price / 100
                : 0
            } ${"UZS"}`}
            type="warning"
            paymentAmount={
              applicationDetail?.journal?.publishing_price
                ? applicationDetail?.journal?.publishing_price / 100
                : 0
            }
            paymentButton={[
              {
                label: "To'lov qilish",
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
              journalName={applicationDetail?.journal?.name?.["uz"]}
            />
          )}
      </div>
    </div>
  );
}

export default PaymentStage;
