"use client";

import React from "react";
import { Edit } from "lucide-react";
import { AlertBox, GradientButton } from "@/components/ui";
import { StageStatus } from "@/types/article-type/userApplicationType";

const linkClass =
  "text-blue font-medium underline-offset-2 transition-colors hover:underline dark:text-blue";

interface TechnicalReviewAlertProps {
  status: StageStatus;
  reason?: string | null;
  onEditApplication?: () => void;
  onComplaint?: () => void;
}

const TechnicalReviewAlert: React.FC<TechnicalReviewAlertProps> = ({
  status,
  reason,
  onEditApplication,
  onComplaint,
}) => {
  const complaintControl = onComplaint ? (
    <button type="button" onClick={onComplaint} className={linkClass}>
      &quot;Shikoyat yuborish&quot;
    </button>
  ) : (
    <strong className="text-blue font-semibold">&quot;Shikoyat yuborish&quot;</strong>
  );

  switch (status) {
    case StageStatus.Pending:
      return (
        <AlertBox title="Texnik ekspertiza bosqichida jarayonda" variant="warning">
          <p className="text-base leading-relaxed">
            Sizning arizangiz hozirda{" "}
            <strong className="text-foreground font-semibold">texnik ekspertiza bosqichida</strong>.
            Ushbu jarayon odatda 3-5 ish kunini oladi. Agar jurnal ushbu muddat ichida arizangizni
            ko&apos;rib chiqmasa {complaintControl} tugmasi orqali &quot;ariza tekshirilmagan&quot;
            sababli shikoyat yuborishingiz mumkin. Biz sizning murojaatingizni albatta ko&apos;rib
            chiqamiz.
          </p>
        </AlertBox>
      );

    case StageStatus.Rejected:
      return (
        <AlertBox title="Texnik ekspertiza bosqichida rad etildi" variant="error">
          <div className="space-y-3 text-base leading-relaxed">
            <p>
              Arizangiz{" "}
              <strong className="text-foreground font-semibold">
                texnik ekspertiza bosqichida
              </strong>{" "}
              rad etildi. Talab va tavsiyalarga muvofiq arizani yangilashingiz mumkin.
            </p>
            {reason ? (
              <p>
                <span className="text-muted-foreground">Sabab: </span>
                <span className="text-destructive font-semibold">{reason}</span>
              </p>
            ) : null}
            {onEditApplication ? (
              <GradientButton
                type="button"
                onClick={onEditApplication}
                leftIcon={<Edit className="h-4 w-4" />}
                className="inline-flex items-center gap-2"
              >
                Arizani tahrirlash
              </GradientButton>
            ) : null}
          </div>
        </AlertBox>
      );

    case StageStatus.Completed:
      return (
        <AlertBox title="Texnik ekspertiza bosqichida tasdiqlandi" variant="success">
          <p className="text-base leading-relaxed">
            Texnik ekspertiza ijobiy yakunlandi. Keyingi bosqichlar (masalan, taqriz) jurnal
            tartibiga muvofiq davom etadi.
          </p>
        </AlertBox>
      );

    default:
      return null;
  }
};

export default TechnicalReviewAlert;
