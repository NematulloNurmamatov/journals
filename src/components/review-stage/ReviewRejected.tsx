"use client";

import React from "react";
import Image from "next/image";
import reviewRejected from "@/assets/image/technical-stage/rejected.svg";

const ReviewRejected: React.FC = () => {
  return (
    <div className="flex items-center justify-center">
      <Image src={reviewRejected} alt="review-rejected" />
    </div>
  );
};

export default ReviewRejected;
