"use client";

import { useState } from "react";
import { message } from "antd";

import { ProfilePageTitle } from "@/components/layouts/profile/profile-page-title";
import { useDeleteOrganizationQuery } from "@/lib/api/hooks/useOrganization";
import { useUserProfile } from "@/lib/api/hooks/useUser";
import { useTranslation } from "@/contexts/TranslationContext";
import { UserProfileData } from "@/types/user-type/userProfileType";

import { JobCard } from "./JobCard";
import { NoticeSection } from "./NoticeSection";
import { WorkplaceDialog } from "./WorkplaceDialog";

interface WorkplaceInfoProps {
  userData: UserProfileData;
}

export function WorkplaceInfo({ userData }: WorkplaceInfoProps) {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { refetch: refetchUser } = useUserProfile();
  const deleteMutation = useDeleteOrganizationQuery();

  const hasJob = !!userData.job?.organization_name;

  const handleDelete = async () => {
    try {
      await deleteMutation.mutateAsync();
      message.success(t("profile.workplace.deleteSuccess"));
      refetchUser();
    } catch {
      message.error(t("profile.workplace.deleteError"));
    }
  };

  return (
    <div className="space-y-6">
      <ProfilePageTitle title={t("profile.workplace.title")} />

      {hasJob ? (
        <JobCard
          userData={userData}
          onEdit={() => setIsModalOpen(true)}
          onDelete={handleDelete}
          isDeleting={deleteMutation.isPending}
        />
      ) : (
        <NoticeSection onOpenModal={() => setIsModalOpen(true)} t={t} />
      )}

      <WorkplaceDialog
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        initialPosition={userData.job?.position_name || ""}
        initialOrgId={userData.job?.organization_id ?? null}
        initialOrgName={userData.job?.organization_name || ""}
      />
    </div>
  );
}
