"use client";

import React from "react";
import { Edit } from "lucide-react";
import { AlertBox, GradientButton } from "@/components/ui";
import { StageStatus } from "@/types/article-type/userApplicationType";

const linkClass =
  "text-blue font-medium underline-offset-2 transition-colors hover:underline dark:text-blue";

interface FinalStageAlertProps {
  status: StageStatus;
  reason?: string | null;
  articleUrl?: string;
  roiUrl?: string;
  onEditApplication?: () => void;
}

const FinalStageAlert: React.FC<FinalStageAlertProps> = ({
  status,
  reason,
  articleUrl,
  roiUrl,
  onEditApplication,
}) => {
  const complaintLink = (
    <a href="#" className={linkClass}>
      &quot;Shikoyat yuborish&quot;
    </a>
  );

  switch (status) {
    case StageStatus.Pending:
      return (
        <AlertBox title="Yakuniy bosqichda jarayonda" variant="warning">
          <p className="text-base leading-relaxed">
            Sizning arizangiz hozirda{" "}
            <strong className="text-foreground font-semibold">yakuniy bosqichda</strong> ko&apos;rib
            chiqilmoqda. Agar jurnal belgilangan muddat ichida javob bermasa {complaintLink} tugmasi
            orqali murojaat qilishingiz mumkin.
          </p>
        </AlertBox>
      );

    case StageStatus.Completed:
      return (
        <AlertBox title="Yakuniy bosqich muvaffaqiyatli yakunlandi" variant="success">
          <div className="space-y-3 text-base leading-relaxed">
            <p>
              Tabriklaymiz! Maqolangiz chop etish jarayoni yakunlandi yoki yakuniy tasdiq olindi.
              Quyidagi havolalar orqali maqola yoki qo&apos;shimcha materiallarga o&apos;tishingiz
              mumkin.
            </p>
            {articleUrl ? (
              <p>
                <span className="text-muted-foreground">Maqola: </span>
                <a
                  href={articleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Ko&apos;rish
                </a>
              </p>
            ) : null}
            {roiUrl ? (
              <p>
                <span className="text-muted-foreground">ROI fayli: </span>
                <a href={roiUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Ochish
                </a>
              </p>
            ) : null}
          </div>
        </AlertBox>
      );

    case StageStatus.Rejected:
      return (
        <AlertBox title="Yakuniy bosqichda rad etildi" variant="error">
          <div className="space-y-3 text-base leading-relaxed">
            <p>
              Arizangiz <strong className="text-foreground font-semibold">yakuniy bosqichda</strong>{" "}
              rad etildi. Zarurat bo&apos;lsa {complaintLink} orqali qo&apos;llab-quvvatlashga
              murojaat qilishingiz mumkin.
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

    default:
      return null;
  }
};

export default FinalStageAlert;
