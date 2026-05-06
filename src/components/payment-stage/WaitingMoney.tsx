"use client";

import React from "react";
import Image from "next/image";
import waitingMoney from "@/assets/image/img/payment-waiting.svg";

const WaitingMoney: React.FC = () => {
  return (
    <div className="flex items-center justify-center">
      <Image src={waitingMoney} alt="waiting-money" />
    </div>
  );
};

export default WaitingMoney;
