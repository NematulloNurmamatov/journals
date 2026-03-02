"use client";

import React from "react";
import Image from "next/image";

interface DetailContentProps {
  annotation: string;
  quoteIcon: any;
}

export const DetailContent: React.FC<DetailContentProps> = ({ annotation, quoteIcon }) => {
  return (
    <section className="relative overflow-hidden border border-zinc-100 bg-white p-8 lg:p-12 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="absolute top-2 left-3 text-[#00C1D4] opacity-20">
        <Image src={quoteIcon} alt="" width={80} height={80} />
      </div>
      <div className="relative">
        <h2 className="font-ibm-sans text-primary-foreground mb-2.5 align-middle text-[20px] leading-[28px] font-normal tracking-normal">
          Annotatsiya
        </h2>
        <div className="font-ibm-sans text-gray-foreground space-y-4 align-middle text-[16px] leading-[24px] font-normal tracking-normal dark:text-zinc-400">
          {annotation || "Annotatsiya mavjud emas."}
        </div>
      </div>
    </section>
  );
};
