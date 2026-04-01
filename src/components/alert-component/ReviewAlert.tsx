"use client";

import React from "react";
import { Edit } from "lucide-react";
import { AlertBox, GradientButton } from "@/components/ui";
import { StageStatus } from "@/types/article-type/userApplicationType";

interface ReviewAlertProps {
  status: StageStatus;
  onEditApplication?: () => void;
}

const ReviewAlert: React.FC<ReviewAlertProps> = ({ status, onEditApplication }) => {
  switch (status) {
    case StageStatus.Pending:
      return (
        <AlertBox title="Taqriz bosqichida jarayonda" variant="warning">
          <p className="text-base leading-relaxed">
            Sizning maqolangiz hozirda{" "}
            <strong className="text-foreground font-semibold">taqriz bosqichida</strong> ko&apos;rib
            chiqilmoqda. Taqrizchilar xulosasidan keyin keyingi bosqich haqida xabar beriladi.
          </p>
        </AlertBox>
      );

    case StageStatus.Rejected:
      return (
        <AlertBox title="Taqriz bosqichida rad etildi" variant="error">
          <div className="space-y-3 text-base leading-relaxed">
            <p>
              Maqolangiz{" "}
              <strong className="text-foreground font-semibold">taqriz bosqichida</strong> rad
              etildi. Talab va tavsiyalarga muvofiq arizani yangilashingiz mumkin.
            </p>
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
        <AlertBox title="Taqriz bosqichi muvaffaqiyatli yakunlandi" variant="success">
          <p className="text-base leading-relaxed">
            Taqriz jarayoni ijobiy yakunlandi. Keyingi bosqichlar (masalan, to&apos;lov yoki chop
            etish) jurnal tartibiga muvofiq davom etadi.
          </p>
        </AlertBox>
      );

    default:
      return null;
  }
};

export default ReviewAlert;
