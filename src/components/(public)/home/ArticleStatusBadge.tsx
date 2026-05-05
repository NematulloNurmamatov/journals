"use client";

import Image from "next/image";
import lock from "@/assets/image/icon/lock.svg";
import lockOpen from "@/assets/image/icon/unlock.svg";

import { useTranslation } from "@/contexts/TranslationContext";

export interface ArticleStatusBadgeProps {
  isOpen: boolean;
}

export function ArticleStatusBadge({ isOpen }: ArticleStatusBadgeProps) {
  const { t } = useTranslation();

  return (
    <span
      className={
        isOpen
          ? "inline-flex items-center gap-1.5 text-[14px] font-medium text-[#27AE60] dark:text-emerald-400"
          : "inline-flex items-center gap-1.5 text-[14px] font-medium text-[#EB5757] dark:text-red-400"
      }
    >
      {isOpen ? (
        <Image
          src={lockOpen}
          alt=""
          width={18}
          height={18}
          className="brightness-110 dark:brightness-200 dark:invert"
        />
      ) : (
        <Image
          src={lock}
          alt=""
          width={18}
          height={18}
          className="brightness-110 dark:brightness-200 dark:invert"
        />
      )}
      {isOpen ? t("articles.status.open") : t("articles.status.closed")}
    </span>
  );
}
