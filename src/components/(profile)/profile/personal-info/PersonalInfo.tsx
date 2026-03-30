"use client";

import { ProfilePictureUpload } from "./components/ProfilePictureUpload";
import { PersonalDetailsForm } from "@/components/forms";
import { ResearchMetrics } from "./components/ResearchMetrics";
import { WorkplaceInfo } from "./components/WorkplaceInfo";
import { useUserProfile, useUpdateProfile } from "@/lib/api/hooks/useUser";
import { useUploadFile } from "@/lib/api/hooks/useUpload";
import { ProfilePageTitle } from "@/components/layouts/profile/profile-page-title";
import { message } from "antd";
import { useTranslation } from "@/contexts/TranslationContext";

export function PersonalInfo() {
  const { data: userProfile, isLoading: isProfileLoading } = useUserProfile();
  const uploadFile = useUploadFile();
  const updateProfile = useUpdateProfile();
  const { t } = useTranslation();

  if (isProfileLoading) {
    return (
      <div className="flex min-h-100 items-center justify-center">
        <div className="border-primary h-8 w-8 animate-spin rounded-full border-b-2"></div>
      </div>
    );
  }

  const userData = userProfile?.data;

  if (!userData) {
    return <div>{t("profile.personalInfo.notFound")}</div>;
  }

  const handleFileSelect = async (file: File) => {
    if (file.size > 2 * 1024 * 1024) {
      message.error(t("profile.personalInfo.fileSizeError"));
      return;
    }

    try {
      const uploadRes = await uploadFile.mutateAsync({
        file,
        filename: `image/${file.name}`,
        bucket: "PUBLIC",
      });

      if (uploadRes?.url) {
        // From the screenshot, it seems the backend returns the full filename key
        await updateProfile.mutateAsync({ photo: uploadRes.filename });
        message.success(t("profile.personalInfo.photoUpdateSuccess"));
      }
    } catch (error) {
      console.error("Upload error:", error);
      message.error(t("profile.personalInfo.photoUpdateError"));
    }
  };

  return (
    <div className="space-y-4 md:space-y-6">
      <ProfilePageTitle title={t("profile.personalInfo.title")} />

      <ProfilePictureUpload
        photoUrl={userData.photo}
        onFileSelect={handleFileSelect}
        isLoading={uploadFile.isPending || updateProfile.isPending}
      />

      <PersonalDetailsForm userData={userData} />

      <ResearchMetrics userData={userData} />

      <WorkplaceInfo userData={userData} />
    </div>
  );
}
