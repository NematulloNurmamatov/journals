"use client";

import React from "react";
import Image from "next/image";
import waiting from "@/assets/image/technical-stage/waiting.svg";

const Waiting: React.FC = () => {
  return (
    <div className="flex items-center justify-center">
      <Image src={waiting} alt="waiting" />
    </div>
  );
};

export default Waiting;
