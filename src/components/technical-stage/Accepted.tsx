"use client";

import React from "react";
import Image from "next/image";
import accepted from "@/assets/image/technical-stage/accepted.svg";

const Accepted: React.FC = () => {
  return (
    <div className="flex items-center justify-center">
      <Image src={accepted} alt="accepted" />
    </div>
  );
};

export default Accepted;
