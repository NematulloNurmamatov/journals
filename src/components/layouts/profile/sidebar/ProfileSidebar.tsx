'use client';

import { ProfileSidebarDesktop } from './desktop/ProfileSidebarDesktop';
import { ProfileSidebarMobile } from './mobile/ProfileSidebarMobile';

interface ProfileSidebarProps {
    onClose?: () => void;
}

export function ProfileSidebar({ onClose }: ProfileSidebarProps) {
    return (
        <>
            <ProfileSidebarDesktop onClose={onClose} />
            <ProfileSidebarMobile onClose={onClose} />
        </>
    );
}
