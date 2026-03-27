"use client";
import { useState } from "react";

import { ProfilePictureUpload } from "./components/ProfilePictureUpload";
import { PersonalDetailsForm } from "@/components/forms";
import { ResearchMetrics } from "./components/ResearchMetrics";
import { WorkplaceInfo } from "./components/WorkplaceInfo";
import { useUserProfile } from "@/lib/api/hooks/useUser";
import { ProfilePageTitle } from "@/components/layouts/profile/profile-page-title";
import { message } from "antd";

export function PersonalInfo() {
  const { data: userProfile, isLoading: isProfileLoading } = useUserProfile();
  const [fakePhoto, setFakePhoto] = useState<string | null>(null);
  const [isFakeLoading, setIsFakeLoading] = useState(false);

  if (isProfileLoading) {
    return (
      <div className="flex min-h-100 items-center justify-center">
        <div className="border-primary h-8 w-8 animate-spin rounded-full border-b-2"></div>
      </div>
    );
  }

  const userData = userProfile?.data;

  if (!userData) {
    return <div>Foydalanuvchi ma'lumotlari topilmadi</div>;
  }

  const handleFileSelect = (file: File) => {
    if (file.size > 1024 * 1024) {
      message.error("Fayl hajmi 1MB dan oshmasligi kerak");
      return;
    }

    // Set immediate preview
    const previewUrl = URL.createObjectURL(file);
    setFakePhoto(previewUrl);
    setIsFakeLoading(true);

    // Simulate network delay for "uploading"
    setTimeout(() => {
      setIsFakeLoading(false);
      message.success("Profil rasmi muvaffaqiyatli yangilandi (Fake)");
    }, 1500);
  };

  const handleDeletePhoto = () => {
    setFakePhoto(null);
    message.success("Profil rasmi o'chirildi (Fake)");
  };

  return (
    <div className="space-y-4 md:space-y-6">
      <ProfilePageTitle title="Shaxsiy ma'lumotlar" />

      <ProfilePictureUpload
        photoUrl={fakePhoto || userData.photo}
        onFileSelect={handleFileSelect}
        onDelete={handleDeletePhoto}
        isLoading={isFakeLoading}
      />

      <PersonalDetailsForm userData={userData} />

      <ResearchMetrics />

      <WorkplaceInfo />
    </div>
  );
}
