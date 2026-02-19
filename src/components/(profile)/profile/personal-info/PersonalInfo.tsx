'use client';

import { ProfilePictureUpload } from './components/ProfilePictureUpload';
import { PersonalDetailsForm } from '@/components/forms';
import { ResearchMetrics } from './components/ResearchMetrics';
import { WorkplaceInfo } from './components/WorkplaceInfo';
import { useUserProfile } from '@/lib/api/hooks/useUser';
import { ProfilePageTitle } from '@/components/layouts/profile/profile-page-title';

export function PersonalInfo() {
    const { data: userProfile, isLoading } = useUserProfile();

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-100">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
        );
    }

    const userData = userProfile?.data;

    if (!userData) {
        return <div>Foydalanuvchi ma'lumotlari topilmadi</div>;
    }

    return (
        <div className="space-y-4 md:space-y-6">
            <ProfilePageTitle title="Shaxsiy ma'lumotlar" />

            <ProfilePictureUpload
                photoUrl={userData.photo}
                onUpload={() => console.log('Upload clicked')}
                onDelete={() => console.log('Delete clicked')}
            />

            <PersonalDetailsForm userData={userData} />

            <ResearchMetrics />

            <WorkplaceInfo />
        </div>
    );
}
