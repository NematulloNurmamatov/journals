"use client";

import React from "react";
import Image from "next/image";
import checkedMoney from "@/assets/image/img/success.svg";

const FreePayment: React.FC = () => {
  return (
    <div className="flex items-center justify-center">
      <Image src={checkedMoney} alt="" width={120} height={120} className="h-auto w-24 sm:w-32" />
    </div>
  );
};

export default FreePayment;
