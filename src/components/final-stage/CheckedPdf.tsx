"use client";

import React from "react";
import Image from "next/image";
import checkedPdf from "@/assets/image/final-stage/checkedpdf.svg";

const CheckedPdf: React.FC = () => {
  return (
    <div className="flex items-center justify-center">
      <Image src={checkedPdf} alt="checked-pdf" />
    </div>
  );
};

export default CheckedPdf;
