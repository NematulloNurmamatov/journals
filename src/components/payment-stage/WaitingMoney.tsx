"use client";

import React from "react";
import Image from "next/image";
import waitingMoney from "@/assets/image/icon/calendar.svg";

const WaitingMoney: React.FC = () => {
  return (
    <div className="flex items-center justify-center">
      <Image src={waitingMoney} alt="" width={96} height={96} className="h-auto w-20 sm:w-24" />
    </div>
  );
};

export default WaitingMoney;
