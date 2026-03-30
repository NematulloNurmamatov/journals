"use client";
import { Search, Loader2 } from "lucide-react";
import { ProfilePageTitle } from "@/components/layouts/profile/profile-page-title";
import { GradientButton } from "@/components/ui";
import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input, message } from "antd";
import {
  useOrganizationQuery,
  useCreateOrganizationQuery,
  useDeleteOrganizationQuery,
} from "@/lib/api/hooks/useOrganization";
import { useUserProfile } from "@/lib/api/hooks/useUser";
import { useTranslation } from "@/contexts/TranslationContext";
import { UserProfileData } from "@/types/user-type/userProfileType";

// Imported sub-components
import { NoticeSection } from "./NoticeSection";
import { JobCard } from "./JobCard";

interface WorkplaceInfoProps {
  userData: UserProfileData;
}

export function WorkplaceInfo({ userData }: WorkplaceInfoProps) {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [position, setPosition] = useState(userData.job?.position_name || "");
  const [selectedOrgId, setSelectedOrgId] = useState<number | null>(null);

  const { refetch: refetchUser } = useUserProfile();
  const {
    resData: organizations,
    isLoading,
    setName,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useOrganizationQuery();

  const createMutation = useCreateOrganizationQuery();
  const deleteMutation = useDeleteOrganizationQuery();

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    if (scrollHeight - scrollTop <= clientHeight + 50 && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  const hasJob = !!userData.job?.organization_name;

  useEffect(() => {
    const timer = setTimeout(() => {
      setName(search);
    }, 500);
    return () => clearTimeout(timer);
  }, [search, setName]);

  const handleSave = async () => {
    if (!selectedOrgId || !position) return;

    try {
      await createMutation.mutateAsync({
        organization_id: selectedOrgId,
        position_name: position,
      });
      message.success(t("profile.workplace.saveSuccess"));
      setIsModalOpen(false);
      refetchUser();
    } catch (error) {
      message.error(t("profile.workplace.saveError"));
    }
  };

  const handleDelete = async () => {
    try {
      await deleteMutation.mutateAsync();
      message.success(t("profile.workplace.deleteSuccess"));
      refetchUser();
    } catch (error) {
      message.error(t("profile.workplace.deleteError"));
    }
  };

  return (
    <div className="space-y-6">
      <ProfilePageTitle title={t("profile.workplace.title")} />

      {!hasJob && <NoticeSection onOpenModal={() => setIsModalOpen(true)} t={t} />}

      {hasJob && (
        <JobCard
          userData={userData}
          onEdit={() => setIsModalOpen(true)}
          onDelete={handleDelete}
          isDeleting={deleteMutation.isPending}
        />
      )}

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="p-8 sm:max-w-2xl">
          <DialogHeader className="mb-4">
            <DialogTitle className="text-2xl font-bold text-[#1E293B]">
              {t("profile.workplace.modalTitle")}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            <div className="relative">
              <span className="absolute top-1/2 left-4 -translate-y-1/2 text-zinc-400">
                {isLoading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <Search className="h-5 w-5" />
                )}
              </span>
              <Input
                placeholder={t("profile.workplace.searchPlaceholder")}
                className="h-14 rounded-lg border-zinc-200 pl-12 text-lg"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div
              onScroll={handleScroll}
              className="custom-scrollbar max-h-[350px] space-y-1 overflow-y-auto pr-2"
            >
              {organizations.map((org) => (
                <div
                  key={org.id}
                  onClick={() => setSelectedOrgId(org.id)}
                  className={`cursor-pointer rounded-lg border p-4 text-[15px] font-medium transition-colors ${
                    selectedOrgId === org.id
                      ? "border-blue-200 bg-blue-50 text-blue-700"
                      : "border-transparent text-zinc-700 hover:bg-zinc-50"
                  }`}
                >
                  <div className="uppercase">{org.name}</div>
                  <div className="mt-1 text-xs font-normal text-zinc-400">{org.address}</div>
                </div>
              ))}
              {isFetchingNextPage && (
                <div className="flex items-center justify-center p-4">
                  <Loader2 className="h-6 w-6 animate-spin text-blue-500" />
                </div>
              )}
              {organizations.length === 0 && !isLoading && (
                <div className="py-8 text-center text-zinc-500">
                  {t("profile.workplace.noOrganizations")}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <label className="block text-[15px] font-medium text-zinc-600">
                {t("profile.workplace.positionLabel")} *
              </label>
              <Input
                placeholder={t("profile.workplace.positionPlaceholder")}
                className="h-14 rounded-lg border-zinc-200 text-lg"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
              />
            </div>
          </div>

          <DialogFooter className="mt-8">
            <GradientButton
              className="h-14 w-full text-lg font-semibold"
              onClick={handleSave}
              disabled={!selectedOrgId || !position}
              isLoading={createMutation.isPending}
            >
              {t("common.save")}
            </GradientButton>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
