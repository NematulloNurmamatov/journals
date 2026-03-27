import { useState } from "react";
import { formatPhoneNumber } from "@/utils/formatters";
import { UserProfileData } from "@/types/user-type/userProfileType";
import { User } from "lucide-react";
import Image from "next/image";
import { FILE_URL } from "@/constants";

interface ProfileInfoProps {
  userData: UserProfileData;
}

export function ProfileInfo({ userData }: ProfileInfoProps) {
  const [imgError, setImgError] = useState(false);
  const fullName = userData.full_name || "Foydalanuvchi";
  const phone = userData.phone || "";
  const email = userData.email || "";
  const photo = userData.photo;
  const avatarUrl =
    photo && !imgError ? (photo.startsWith("http") ? photo : FILE_URL + photo) : null;

  return (
    <div className="flex w-full items-start gap-3 md:w-auto md:items-center md:gap-5">
      <div className="flex flex-1 gap-3 md:flex-initial md:gap-5">
        {/* Profil rasmi */}
        <div className="border-primary/20 relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden border md:h-20 md:w-20 lg:h-25 lg:w-25">
          {avatarUrl ? (
            <Image
              src={avatarUrl}
              alt={fullName}
              fill
              className="object-contain"
              onError={() => setImgError(true)}
            />
          ) : (
            <User className="text-primary h-8 w-8 md:h-10 md:w-10 lg:h-12 lg:w-12" />
          )}
        </div>
        {/* Foydalanuvchi ma'lumotlari */}
        <div className="flex flex-1 flex-col space-y-1.5 md:space-y-2.5">
          <h1 className="text-brand line-clamp-2 text-base font-normal md:line-clamp-none md:text-lg lg:text-xl">
            {fullName}
          </h1>

          <div className="space-y-1 text-xs text-black md:space-y-1.5 md:text-sm lg:text-base">
            {phone && <p>{formatPhoneNumber(phone)}</p>}
            {email && <p>{email}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
