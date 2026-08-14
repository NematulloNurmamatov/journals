import React from "react";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/contexts/TranslationContext";

interface ApplicationInfoCardProps {
  applicationId?: string;
  receivedDate?: string;
  approvedDate?: string;
  guideLinkText?: string;
  receivedDateLabel?: string;
  approvedDateLabel?: string;
  guideLabel?: string;
  showGuide?: boolean;
  className?: string;
  onGuideClick?: () => void;
}

const labelClass = "text-sm font-medium text-muted-foreground";
const valueClass = "text-base font-semibold text-foreground";

/**
 * Karta foni slib-ui dagidek: och tint va chapdan aksent chizig'i, to'liq
 * chegara va soyasiz. Tint brend tokeni orqali berilgani uchun qorong'i
 * mavzuda ham, journal rangi almashganda ham to'g'ri ishlaydi.
 */
const cardClass = "bg-primary/5 border-l-primary mb-6 rounded-xl border-l-4 p-6";

const ApplicationInfoCard: React.FC<ApplicationInfoCardProps> = ({
  applicationId,
  receivedDate,
  approvedDate,
  guideLinkText,
  receivedDateLabel,
  approvedDateLabel,
  guideLabel,
  showGuide = true,
  className = "",
  onGuideClick,
}) => {
  const { t } = useTranslation();
  const defaultGuideLinkText = guideLinkText || "Qo'llanma";
  const showReceivedDate = receivedDateLabel && receivedDate;
  const showApprovedDate = approvedDateLabel && approvedDate !== undefined;
  const hasContent =
    applicationId || showReceivedDate || showApprovedDate || (showGuide && guideLabel);

  if (!hasContent) {
    return null;
  }

  const columnsCount = [
    applicationId,
    showReceivedDate,
    showApprovedDate,
    showGuide && guideLabel,
  ].filter(Boolean).length;

  const gridColsClass =
    {
      1: "md:grid-cols-1",
      2: "md:grid-cols-2",
      3: "md:grid-cols-3",
      4: "md:grid-cols-4",
    }[columnsCount] || "md:grid-cols-4";

  return (
    <div
      className={cn(cardClass, className)}
    >
      <div className={cn("grid grid-cols-1 gap-6", gridColsClass)}>
        {applicationId && (
          <div>
            <div className={cn(labelClass, "mb-2")}>{t("applications.appId")}</div>
            <div className={valueClass}>{applicationId}</div>
          </div>
        )}

        {showReceivedDate && (
          <div>
            <div className={cn(labelClass, "mb-2")}>{receivedDateLabel}</div>
            <div className={valueClass}>{receivedDate}</div>
          </div>
        )}

        {showApprovedDate && (
          <div>
            <div className={cn(labelClass, "mb-2")}>{approvedDateLabel}</div>
            <div className={valueClass}>{approvedDate || "----"}</div>
          </div>
        )}

        {showGuide && guideLabel && (
          <div>
            <div className={labelClass}>{guideLabel}</div>
            <div className={cn(labelClass, "mb-2")}>
              {onGuideClick ? (
                <button
                  type="button"
                  onClick={onGuideClick}
                  className="text-primary hover:text-primary text-base font-semibold underline-offset-4 transition-colors hover:underline"
                >
                  {defaultGuideLinkText}
                </button>
              ) : (
                <span className="text-primary text-base font-semibold">{defaultGuideLinkText}</span>
              )}{" "}
              <span className="text-muted-foreground">{t("applications.readGuide")}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ApplicationInfoCard;
