"use client";

import { Edit } from "lucide-react";
import { AlertBox, GradientButton } from "@/components/ui";
import { useTranslation } from "@/contexts/TranslationContext";

interface ApplicationStatusAlertProps {
  applicationId: number;
}

export function ApplicationStatusAlert({ applicationId }: ApplicationStatusAlertProps) {
  const { t } = useTranslation();
  return (
    <AlertBox title={t("applications.statusAlertTitle")} variant="warning">
      <div className="space-y-4">
        <div>
          <p className="text-brand text-base leading-relaxed">
            {t("applications.statusAlertText1")}
            <strong className="text-zinc-900">{t("applications.statusAlertTechReview")}</strong>
            {t("applications.statusAlertText2")}
            <a href="#" className="inline text-blue-600 hover:underline">
              {t("applications.statusAlertComplaint")}
            </a>{" "}
            {t("applications.statusAlertText3")}
          </p>
        </div>
        <GradientButton
          href={`/my-applications/${applicationId}/edit`}
          leftIcon={<Edit className="h-4 w-4" />}
          className="inline-flex items-center gap-2"
        >
          {t("applications.editApplication")}
        </GradientButton>
      </div>
    </AlertBox>
  );
}
