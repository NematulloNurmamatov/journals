"use client";

import React from "react";
import Image from "next/image";
import waitingPdf from "@/assets/image/final-stage/waitingpdf.svg";

const WaitingPdf: React.FC = () => {
  return (
    <div className="flex items-center justify-center">
      <Image src={waitingPdf} alt="waiting-pdf" />
    </div>
  );
};

export default WaitingPdf;
