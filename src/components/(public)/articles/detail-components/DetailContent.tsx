"use client";

import React from "react";
import Image from "next/image";
import quoto from "@/assets/image/icon/quoto.png";
import { useTranslation } from "@/contexts/TranslationContext";
interface DetailContentProps {
  annotation: string;
}

export const DetailContent: React.FC<DetailContentProps> = ({ annotation }) => {
  const { t } = useTranslation();

  return (
    <section className="relative lg:ml-5 lg:skew-x-6">
      <div className="bg-brand-foreground relative">
        <Image src={quoto} alt="logo" className="absolute top-2 left-7" priority />

        <div className="px-8 pt-20! pb-6 md:px-12.5 md:pb-10 lg:-skew-x-6">
          <div className="space-y-2.5">
            <h2 className="font-ibm-sans text-xl font-normal text-black uppercase md:text-2xl">
              {t("articles.detail.annotation")}
            </h2>
            <div
              className="font-ibm-sans journal-description-content wrap-break-words text-lg font-normal text-black/70"
              dangerouslySetInnerHTML={{ __html: annotation }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
