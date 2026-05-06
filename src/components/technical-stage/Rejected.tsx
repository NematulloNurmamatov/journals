"use client";

import React from "react";
import Image from "next/image";
import rejected from "@/assets/image/technical-stage/rejected.svg";

const Rejected: React.FC = () => {
  return (
    <div className="flex items-center justify-center">
      <Image src={rejected} alt="rejected" />
    </div>
  );
};

export default Rejected;
