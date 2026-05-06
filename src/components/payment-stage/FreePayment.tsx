"use client";

import React from "react";
import Image from "next/image";
import checkedMoney from "@/assets/image/img/free_payment.svg";

const FreePayment: React.FC = () => {
  return (
    <div className="flex items-center justify-center">
      <Image src={checkedMoney} alt="free-payment" />
    </div>
  );
};

export default FreePayment;
