"use client";

import { Image } from "antd";
import React, { useState, useEffect } from "react";
import { FILE_URL } from "@/constants";
import { ExpandOutlined } from "@ant-design/icons";

import { User } from "lucide-react";

interface TableImageProps {
  image: string;
  alt?: string;
}

const TableImage: React.FC<TableImageProps> = ({ image, alt = "Image" }) => {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [image]);

  if (!image || imageError) {
    return (
      <div className="border-ice-blue flex h-[50px] w-[50px] items-center justify-center rounded-full border bg-gray-100">
        <User className="h-6 w-6 text-zinc-400" />
      </div>
    );
  }

  return (
    <div className="border-ice-blue flex h-[50px] w-[50px] items-center rounded-full border bg-white">
      <Image
        src={`${FILE_URL}${image}`}
        alt={alt}
        onError={() => setImageError(true)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          backgroundColor: "#f8f9fa",
          borderRadius: "50%",
        }}
        preview={{
          cover: (
            <div
              style={{
                position: "absolute",
                bottom: "4px",
                right: "4px",
                fontSize: "14px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ExpandOutlined />
            </div>
          ),
        }}
      />
    </div>
  );
};

export default TableImage;
