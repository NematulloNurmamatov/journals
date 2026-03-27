import { useState, useRef } from "react";
import { User, Trash2, Camera, Loader2 } from "lucide-react";
import Image from "next/image";
import { FILE_URL } from "@/constants";
import { GradientButton } from "@/components/ui";

interface ProfilePictureUploadProps {
  photoUrl?: string;
  onFileSelect?: (file: File) => void;
  onDelete?: () => void;
  isLoading?: boolean;
}

export function ProfilePictureUpload({
  photoUrl,
  onFileSelect,
  onDelete,
  isLoading = false,
}: ProfilePictureUploadProps) {
  const [imgError, setImgError] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const lastPhotoUrl = useRef(photoUrl);

  if (lastPhotoUrl.current !== photoUrl) {
    setImgError(false);
    lastPhotoUrl.current = photoUrl;
  }

  const avatarUrl =
    photoUrl && !imgError
      ? photoUrl.startsWith("http") || photoUrl.startsWith("blob:")
        ? photoUrl
        : FILE_URL + photoUrl
      : null;

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && onFileSelect) {
      onFileSelect(file);
      // Clear the input so the same file can be selected again
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 md:flex-row md:items-start md:gap-6">
      <div className="group relative flex h-32 w-32 shrink-0 items-center justify-center overflow-hidden rounded-sm border border-gray-100 bg-gray-50 md:h-32 md:w-32">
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
          <User className="text-primary/40 h-16 w-16" />
        )}

        {/* Hover Overlay */}
        <div
          onClick={handleUploadClick}
          className="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100"
        >
          <Camera className="h-8 w-8 text-white" />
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
          <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">Profil uchun rasm</h3>
          <p className="max-w-xs text-sm font-normal text-zinc-500 dark:text-zinc-400">
            Fayl hajmi 1mb dan oshmasligi kerak.
            <br className="hidden md:block" /> Qabul qilinadigan format: .png, .jpeg, .jpg
          </p>
        </div>

        <div className="flex w-full items-center justify-center gap-3 md:justify-start">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/png, image/jpeg"
            className="hidden"
          />
          <GradientButton onClick={handleUploadClick} disabled={isLoading} className="px-8">
            {isLoading ? "Yuklanmoqda..." : "Yuklash"}
          </GradientButton>
          {photoUrl && (
            <GradientButton
              variant="error-outline"
              onClick={onDelete}
              disabled={isLoading}
              className="px-4"
            >
              <Trash2 className="h-5 w-5" />
            </GradientButton>
          )}
        </div>
      </div>
    </div>
  );
}
