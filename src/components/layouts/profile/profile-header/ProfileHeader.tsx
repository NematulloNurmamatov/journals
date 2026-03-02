"use client";

import { useUserProfile } from "@/lib/api/hooks/useUser";
import type { UserProfileData } from "@/types/user-type/userProfileType";
import { ProfileInfo } from "./ProfileInfo";
import { ProfileIdentifiers } from "./ProfileIdentifiers";

export function ProfileHeader() {
  const { data: user, isLoading } = useUserProfile();

  if (isLoading) {
    return (
      <div className="rounded-lg border bg-white p-10 dark:bg-zinc-900">
        <div className="flex animate-pulse items-center gap-6">
          <div className="h-24 w-24 rounded-lg bg-zinc-200 dark:bg-zinc-700" />
          <div className="flex-1 space-y-3">
            <div className="h-6 w-1/3 rounded bg-zinc-200 dark:bg-zinc-700" />
            <div className="h-4 w-1/4 rounded bg-zinc-200 dark:bg-zinc-700" />
            <div className="h-4 w-1/4 rounded bg-zinc-200 dark:bg-zinc-700" />
          </div>
        </div>
      </div>
    );
  }

  if (!user?.data) return null;

  const userData: UserProfileData = user.data;

  return (
    <div className="bg-brand-foreground relative p-3 md:p-5">
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center md:gap-6">
        <ProfileInfo userData={userData} />
        <ProfileIdentifiers userData={userData} />
      </div>
    </div>
  );
}
