"use client";

import { AlertBox } from "@/components/ui";
import { useTranslation } from "@/contexts/TranslationContext";

export const DashboardInfoBox = () => {
  const { t } = useTranslation();

  return (
    <AlertBox variant="warning" title={t("profile.dashboard.info.title")}>
      <p className="text-sm md:text-base">{t("profile.dashboard.info.description")}</p>
      <ul className="mt-2 ml-0 list-none space-y-1.5 md:space-y-0.5">
        <li className="flex flex-col gap-1.5 align-baseline md:flex-row md:items-center">
          <span className="flex shrink-0 items-center gap-1.5">
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded bg-green-500 text-[10px] text-white">
              ✓
            </span>
            <span className="text-sm font-medium md:hidden">
              {t("profile.dashboard.info.workplaceLabel")}:
            </span>
          </span>
          <span className="pl-5 text-sm md:pl-0 md:text-base">
            {t("profile.dashboard.info.workplaceDescription")}
          </span>
        </li>
        <li className="flex flex-col gap-1.5 align-baseline md:flex-row md:items-center">
          <span className="flex shrink-0 items-center gap-1.5">
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded bg-green-500 text-[10px] text-white">
              ✓
            </span>
            <span className="text-sm font-medium md:hidden">
              {t("profile.dashboard.info.hindexLabel")}:
            </span>
          </span>
          <span className="pl-5 text-sm md:pl-0 md:text-base">
            {t("profile.dashboard.info.hindexDescription")}
          </span>
        </li>
      </ul>
      <p className="text-brand mt-2 text-sm font-medium md:text-base">
        {t("profile.dashboard.info.footer")}
      </p>
    </AlertBox>
  );
};
