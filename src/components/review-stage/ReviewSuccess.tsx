"use client";

import React from "react";
import Image from "next/image";
import reviewSuccess from "@/assets/image/img/success.svg";

const ReviewSuccess: React.FC = () => {
  return (
    <div className="flex items-center justify-center">
      <Image src={reviewSuccess} alt="review-success" />
    </div>
  );
};

export default ReviewSuccess;
