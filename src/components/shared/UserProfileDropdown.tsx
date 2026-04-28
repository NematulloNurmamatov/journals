"use client";

import { User as UserIcon, UserCircle, ChevronDown, LogOut, FilePen } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { LogoutConfirmationModal } from "./LogoutConfirmationModal";
import { SubmissionGuidelineModal } from "./SubmissionGuidelineModal";
import { useTranslation } from "@/contexts/TranslationContext";
import { useUserProfile } from "@/lib/api/hooks/useUser";
import { useJournalDetail } from "@/lib/api/hooks/useJournal";
import { ArticleAccess, FILE_URL } from "@/constants";
import Image from "next/image";

interface UserProfileTriggerProps {
  fullName: string;
  scienceId: string;
  photo?: string;
  showChevron?: boolean;
  isOpen?: boolean;
}

const UserProfileTrigger = ({
  fullName,
  scienceId,
  photo,
  showChevron = false,
  isOpen = false,
}: UserProfileTriggerProps) => {
  const [imgError, setImgError] = useState(false);
  const avatarUrl = photo ? (photo.startsWith("http") ? photo : FILE_URL + photo) : null;

  return (
    <div className="group flex cursor-pointer items-center gap-3 py-1 pr-2 pl-3 text-left transition-colors">
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden border">
        {avatarUrl && !imgError ? (
          <Image
            src={avatarUrl}
            alt={fullName}
            fill
            className="object-contain"
            onError={() => setImgError(true)}
          />
        ) : (
          <UserIcon className="text-primary h-5 w-5" />
        )}
      </div>
      <div className="flex flex-col text-left">
        <span className="text-brand text-sm leading-tight font-semibold transition-colors">
          {fullName.split(" ").slice(0, 2).join(" ") || fullName}
        </span>
        <span className="mt-0.5 text-xs text-zinc-500">
          ScienceID: <span className="text-primary">{scienceId}</span>
        </span>
      </div>
      {showChevron && (
        <ChevronDown
          className={`text-primary ml-2 h-4 w-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      )}
    </div>
  );
};

export const UserProfileDropdown = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const { data: user } = useUserProfile();
  const { data: journalResponse } = useJournalDetail();
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);
  const [guidelineModalOpen, setGuidelineModalOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  const canSubmitArticle = journalResponse?.data?.journal?.submission_access === ArticleAccess.OPEN;

  // Cast to any to access properties
  const userData = user?.data as any;

  if (!userData) return null;

  const fullName = userData?.full_name || "Foydalanuvchi";
  const scienceId = userData?.science_id || "";
  const photo = userData?.photo;
  const avatarUrl = photo ? (photo.startsWith("http") ? photo : FILE_URL + photo) : null;

  const handleLogoutClick = () => {
    setLogoutModalOpen(true);
  };

  const handleProfileClick = () => {
    router.push("/profile");
  };

  const handleSubmitArticleClick = () => {
    setGuidelineModalOpen(true);
  };

  const handleGuidelineConfirm = () => {
    setGuidelineModalOpen(false);
    router.push("/article-create");
  };

  return (
    <>
      <DropdownMenu onOpenChange={setIsOpen}>
        <DropdownMenuTrigger asChild>
          <button className="focus:outline-none focus-visible:outline-none">
            <UserProfileTrigger
              fullName={fullName}
              scienceId={scienceId}
              photo={photo}
              showChevron
              isOpen={isOpen}
            />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-72 p-4">
          {/* User Profile Header */}
          <div className="mb-4 flex items-center gap-3">
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden border">
              {avatarUrl && !imgError ? (
                <Image
                  src={avatarUrl}
                  alt={fullName}
                  fill
                  className="object-contain"
                  onError={() => setImgError(true)}
                />
              ) : (
                <UserIcon className="text-primary h-5 w-5" />
              )}
            </div>
            <div>
              <h3 className="line-clamp-1 text-sm font-semibold text-black dark:text-white">
                {fullName}
              </h3>
              <p className="text-xs text-gray-500">
                ScienceID: <span className="text-primary font-medium">{scienceId}</span>
              </p>
            </div>
          </div>

          <DropdownMenuSeparator />

          {/* Menu Items */}
          <DropdownMenuItem onClick={handleProfileClick} className="cursor-pointer py-3">
            <UserCircle className="mr-3 h-5 w-5" />
            <span className="text-base font-medium">{t("common.profile")}</span>
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={canSubmitArticle ? handleSubmitArticleClick : undefined}
            disabled={!canSubmitArticle}
            className="cursor-pointer py-3"
          >
            <FilePen className="mr-3 h-5 w-5" />
            <span className="text-base font-medium">{t("articles.submitButton")}</span>
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={handleLogoutClick}
            className="cursor-pointer py-3 text-red-600 hover:bg-red-50 hover:text-red-700 focus:bg-red-50 focus:text-red-600 dark:hover:bg-red-900/20 dark:focus:bg-red-900/20"
          >
            <LogOut className="mr-3 h-5 w-5" />
            <span className="text-base font-medium">{t("auth.logout")}</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Submission Guideline Modal */}
      <SubmissionGuidelineModal
        isOpen={guidelineModalOpen}
        onClose={() => setGuidelineModalOpen(false)}
        onConfirm={handleGuidelineConfirm}
      />

      {/* Logout Confirmation Modal */}
      <LogoutConfirmationModal open={logoutModalOpen} onOpenChange={setLogoutModalOpen} />
    </>
  );
};
