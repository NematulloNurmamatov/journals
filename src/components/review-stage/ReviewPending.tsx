"use client";

import React from "react";
import Image from "next/image";
import reviewPending from "@/assets/image/review-pending.svg";

const ReviewPending: React.FC = () => {
  return (
    <div className="flex items-center justify-center">
      <Image src={reviewPending} alt="review-pending" />
    </div>
  );
};

export default ReviewPending;
