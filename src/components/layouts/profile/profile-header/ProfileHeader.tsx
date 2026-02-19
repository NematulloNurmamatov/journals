'use client';

import { useUserProfile } from '@/lib/api/hooks/useUser';
import type { UserProfileData } from '@/types/user-type/userProfileType';
import { ProfileInfo } from './ProfileInfo';
import { ProfileIdentifiers } from './ProfileIdentifiers';

export function ProfileHeader() {
    const { data: user, isLoading } = useUserProfile();

    if (isLoading) {
        return (
            <div className="border rounded-lg p-10 bg-white dark:bg-zinc-900">
                <div className="flex items-center gap-6 animate-pulse">
                    <div className="w-24 h-24 bg-zinc-200 dark:bg-zinc-700 rounded-lg" />
                    <div className="flex-1 space-y-3">
                        <div className="h-6 bg-zinc-200 dark:bg-zinc-700 rounded w-1/3" />
                        <div className="h-4 bg-zinc-200 dark:bg-zinc-700 rounded w-1/4" />
                        <div className="h-4 bg-zinc-200 dark:bg-zinc-700 rounded w-1/4" />
                    </div>
                </div>
            </div>
        );
    }

    if (!user?.data) return null;

    const userData: UserProfileData = user.data;

    return (
        <div className="relative bg-brand-foreground p-3 md:p-5">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-6">
                <ProfileInfo userData={userData} />
                <ProfileIdentifiers userData={userData} />
            </div>
        </div>
    );
}
