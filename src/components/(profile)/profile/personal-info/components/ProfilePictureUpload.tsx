"use client";
import { useState } from "react";
import { User, Camera, Loader2 } from "lucide-react";
import { buildFileUrl } from "@/utils";
import { GradientButton } from "@/components/ui";
import ImgCrop from "antd-img-crop";
import { Upload } from "antd";
import Image from "next/image";
import { useTranslation } from "@/contexts/TranslationContext";

interface ProfilePictureUploadProps {
  photoUrl?: string;
  onFileSelect?: (file: File) => void;
  isLoading?: boolean;
}

export function ProfilePictureUpload({
  photoUrl,
  onFileSelect,
  isLoading = false,
}: ProfilePictureUploadProps) {
  const { t } = useTranslation();
  const [imgError, setImgError] = useState(false);
  // Reset the broken-image flag when a new photoUrl arrives. React's documented way to
  // adjust state during render is to keep the previous prop in state, not in a ref —
  // a ref written during render breaks under concurrent rendering.
  const [lastPhotoUrl, setLastPhotoUrl] = useState(photoUrl);

  if (lastPhotoUrl !== photoUrl) {
    setLastPhotoUrl(photoUrl);
    setImgError(false);
  }

  const avatarUrl = !imgError ? buildFileUrl(photoUrl) : null;

  const handleBeforeUpload = (file: any) => {
    if (onFileSelect) {
      onFileSelect(file as File);
    }
    return false; // Prevent default upload behavior
  };

  const uploadProps = {
    accept: "image/png, image/jpeg, image/jpg",
    showUploadList: false,
    beforeUpload: handleBeforeUpload,
    disabled: isLoading,
  };

  return (
    <div className="flex flex-col items-center gap-4 md:flex-row md:items-start md:gap-6">
      <div className="group relative flex h-32 w-32 shrink-0 items-center justify-center overflow-hidden border border-gray-100 bg-gray-50 md:h-32 md:w-32">
        {avatarUrl ? (
          <Image
            src={avatarUrl}
            alt="Profile"
            fill
            unoptimized={avatarUrl.startsWith("blob:") || avatarUrl.startsWith("data:")}
            className="object-cover transition-transform group-hover:scale-110"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex h-32 w-32 items-center justify-center">
            <User className="text-primary/40 h-16 w-16" />
          </div>
        )}

        {/* Hover Overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
          <ImgCrop
            rotationSlider
            showGrid
            showReset
            modalTitle={t("personalInfo.cropImage")}
            modalOk={t("personalInfo.save")}
            modalCancel={t("personalInfo.cancel")}
            cropShape="rect"
            quality={1}
            cropperProps={{ objectFit: "contain" } as any}
            modalProps={
              { styles: { body: { height: "auto", minHeight: 300, maxHeight: "70vh" } } } as any
            }
          >
            <Upload
              {...uploadProps}
              className="flex h-full w-full cursor-pointer items-center justify-center"
            >
              <Camera className="h-8 w-8 cursor-pointer text-white" />
            </Upload>
          </ImgCrop>
        </div>

        {/* Loading Overlay */}
        {isLoading && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/60 backdrop-blur-[2px]">
            <Loader2 className="text-primary h-8 w-8 animate-spin" />
          </div>
        )}
      </div>

      <div className="flex w-full flex-col items-center space-y-4 text-center transition-all md:items-start md:text-left">
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
            {t("personalInfo.profilePicture")}
          </h3>
          <p className="max-w-xs text-sm font-normal text-zinc-500 dark:text-zinc-400">
            {t("personalInfo.fileSizeLimit")}
            <br className="hidden md:block" /> {t("personalInfo.acceptedFormats")} .png, .jpeg, .jpg
          </p>
        </div>

        <div className="flex w-full items-center justify-center gap-3 md:justify-start">
          <ImgCrop
            rotationSlider
            showGrid
            showReset
            modalTitle={t("personalInfo.cropImage")}
            modalOk={t("personalInfo.save")}
            modalCancel={t("personalInfo.cancel")}
            cropShape="rect"
            quality={1}
            cropperProps={{ objectFit: "contain" } as any}
            modalProps={
              { styles: { body: { height: "auto", minHeight: 300, maxHeight: "70vh" } } } as any
            }
          >
            <Upload {...uploadProps}>
              <GradientButton disabled={isLoading} className="cursor-pointer px-8">
                {isLoading ? t("personalInfo.loading") : t("personalInfo.uploadImage")}
              </GradientButton>
            </Upload>
          </ImgCrop>
        </div>
      </div>
    </div>
  );
}
