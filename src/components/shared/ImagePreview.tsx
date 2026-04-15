"use client";

import { useState } from "react";
import { Image as AntImage } from "antd";
import { ExpandOutlined } from "@ant-design/icons";
import { ImageIcon } from "lucide-react";

import { FILE_URL } from "@/constants";

function buildFullUrl(path?: string | null) {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://") || path.startsWith("blob:")) {
    return path;
  }
  return FILE_URL ? `${FILE_URL}${path.startsWith("/") ? "" : "/"}${path}` : path;
}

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
  <div className="bg-primary/60 relative flex h-full w-full flex-col items-center justify-center p-6 text-white backdrop-blur-sm">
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
  const finalSrc = prependBaseUrl ? buildFullUrl(src) : src || "";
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
      preview={{
        mask: (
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
        maskClassName: "cursor-pointer",
      }}
    />
  );
};

export default ImagePreview;
