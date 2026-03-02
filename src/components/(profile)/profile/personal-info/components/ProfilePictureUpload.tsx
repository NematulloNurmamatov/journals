import { User, Trash2 } from "lucide-react";
import Image from "next/image";
import { FILE_URL } from "@/constants";
import { GradientButton } from "@/components/ui";

interface ProfilePictureUploadProps {
  photoUrl?: string;
  onUpload?: () => void;
  onDelete?: () => void;
}

export function ProfilePictureUpload({ photoUrl, onUpload, onDelete }: ProfilePictureUploadProps) {
  const avatarUrl = photoUrl
    ? photoUrl.startsWith("http")
      ? photoUrl
      : FILE_URL + photoUrl
    : null;

  return (
    <div className="flex flex-col items-center gap-4 md:flex-row md:items-start md:gap-6">
      <div className="relative flex h-32 w-32 shrink-0 items-center justify-center overflow-hidden rounded-sm border border-gray-100 bg-gray-50 md:h-32 md:w-32">
        {avatarUrl ? (
          <Image src={avatarUrl} alt="Profile" fill className="object-contain" />
        ) : (
          <User className="text-primary h-12 w-12" />
        )}
      </div>

      <div className="flex w-full flex-col items-center space-y-4 text-center md:items-start md:text-left">
        <div className="space-y-2">
          <h3 className="text-base font-semibold text-black">Profil uchun rasm</h3>
          <p className="text-sm font-normal text-black/60">
            Fayl hajmi 1mb dan oshmasligi kerak.
            <br className="hidden md:block" /> Qabul qilinadigan fayl turi: .png .jpeg
          </p>
        </div>

        <div className="flex w-full items-center justify-center gap-3 md:justify-start">
          <GradientButton onClick={onUpload}>Yuklash</GradientButton>
          <GradientButton variant="error-outline" onClick={onDelete}>
            <Trash2 className="h-5 w-5" />
          </GradientButton>
        </div>
      </div>
    </div>
  );
}
