"use client";

import { useState } from "react";
import { Image as AntImage } from "antd";
import { ExpandOutlined } from "@ant-design/icons";
import { ImageIcon } from "lucide-react";

import { buildFileUrl } from "@/utils";

type ImagePreviewProps = {
  src?: string | null;
  alt?: string;
  className?: string;
  rootClassName?: string;
  width?: string | number;
  height?: string | number;
  iconSize?: number;
  fallback?: React.ReactNode;
  prependBaseUrl?: boolean;
};

const DefaultFallback = () => (
  <div className="relative flex h-full w-full animate-pulse flex-col items-center justify-center bg-gray-300/60 p-6 text-white backdrop-blur-sm">
    <ImageIcon className="h-15 w-15" strokeWidth={1.5} />
  </div>
);

const ImagePreview = ({
  src,
  alt = "",
  className = "!h-full !w-full object-cover",
  rootClassName = "!h-full !w-full",
  width = "100%",
  height = "100%",
  iconSize = 14,
  fallback,
  prependBaseUrl = true,
}: ImagePreviewProps) => {
  const [imgError, setImgError] = useState(false);
  const finalSrc = prependBaseUrl ? buildFileUrl(src) : src || "";
  const showImage = !!finalSrc && !imgError;

  if (!showImage) return <>{fallback ?? <DefaultFallback />}</>;

  return (
    <AntImage
      src={finalSrc}
      alt={alt}
      width={width}
      height={height}
      rootClassName={rootClassName}
      className={className}
      onError={() => setImgError(true)}
      classNames={{
        cover: "cursor-pointer",
      }}
      preview={{
        cover: (
          <div
            style={{
              position: "absolute",
              bottom: "8px",
              right: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ExpandOutlined style={{ fontSize: iconSize }} />
          </div>
        ),
      }}
    />
  );
};

export default ImagePreview;
