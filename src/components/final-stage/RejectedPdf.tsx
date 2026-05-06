"use client";

import React from "react";
import Image from "next/image";
import rejectedPdf from "@/assets/image/final-stage/reject-Photoroom 1.svg";

const RejectedPdf: React.FC = () => {
  return (
    <div className="flex items-center justify-center">
      <Image src={rejectedPdf} alt="rejected-pdf" />
    </div>
  );
};

export default RejectedPdf;
