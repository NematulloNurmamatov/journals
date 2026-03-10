"use client";

import React from "react";
import Image from "next/image";
import quoto from "@/assets/image/icon/quoto.png";
interface DetailContentProps {
  annotation: string;
}

export const DetailContent: React.FC<DetailContentProps> = ({ annotation }) => {
  return (
    <section className="relative md:ml-5 md:skew-x-12">
      <div className="bg-brand-foreground relative">
        <Image src={quoto} alt="logo" className="absolute top-2 left-7" priority />

        <div className="px-8 py-10 pt-20! md:-skew-x-12 md:px-12.5 md:py-13.75">
          <div className="space-y-2.5">
            <h2 className="font-ibm-sans text-xl font-normal text-black md:text-2xl">
              Annotatsiya
            </h2>
            <div
              className="font-ibm-sans journal-description-content space-y-4 text-base font-normal break-words text-black/70"
              dangerouslySetInnerHTML={{ __html: annotation }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
