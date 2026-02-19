'use client';

import { User as UserIcon, UserCircle, ChevronDown, LogOut } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { LogoutConfirmationModal } from './LogoutConfirmationModal';
import { useTranslation } from '@/contexts/TranslationContext';
import { useUserProfile } from '@/lib/api/hooks/useUser';
import { FILE_URL } from '@/constants';
import Image from 'next/image';

interface UserProfileTriggerProps {
    fullName: string;
    scienceId: string;
    photo?: string;
    showChevron?: boolean;
    isOpen?: boolean;
}

const UserProfileTrigger = ({ fullName, scienceId, photo, showChevron = false, isOpen = false }: UserProfileTriggerProps) => {
    const avatarUrl = photo ? (photo.startsWith('http') ? photo : FILE_URL + photo) : null;

    return (
        <div className="flex items-center gap-3 pl-3 pr-2 py-1 transition-colors group cursor-pointer text-left">
            <div className="relative w-10 h-10 overflow-hidden border flex items-center justify-center shrink-0">
                {avatarUrl ? (
                    <Image
                        src={avatarUrl}
                        alt={fullName}
                        fill
                        className="object-contain"
                    />
                ) : (
                    <UserIcon className="w-5 h-5 text-primary" />
                )}
            </div>
            <div className="flex flex-col text-left">
                <span className="font-semibold text-brand text-sm leading-tight transition-colors">
                    {fullName.split(' ').slice(0, 2).join(' ') || fullName}
                </span>
                <span className="text-xs text-zinc-500  mt-0.5">
                    ScienceID: <span className="text-primary">{scienceId}</span>
                </span>
            </div>
            {showChevron && (
                <ChevronDown className={`w-4 h-4 text-primary transition-transform duration-200 ml-2 ${isOpen ? 'rotate-180' : ''}`} />
            )}
        </div>
    );
};

export const UserProfileDropdown = () => {
    const { t } = useTranslation();
    const router = useRouter();
    const { data: user } = useUserProfile();
    const [logoutModalOpen, setLogoutModalOpen] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    // Cast to any to access properties
    const userData = user?.data as any;

    if (!userData) return null;

    const fullName = userData?.full_name || 'Foydalanuvchi';
    const scienceId = userData?.science_id || '';
    const photo = userData?.photo;
    const avatarUrl = photo ? (photo.startsWith('http') ? photo : FILE_URL + photo) : null;

    const handleLogoutClick = () => {
        setLogoutModalOpen(true);
    };

    const handleProfileClick = () => {
        router.push('/profile');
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
                    <div className="flex items-center gap-3 mb-4">
                        <div className="relative w-10 h-10 overflow-hidden border flex items-center justify-center shrink-0">
                            {avatarUrl ? (
                                <Image
                                    src={avatarUrl}
                                    alt={fullName}
                                    fill
                                    className="object-contain"
                                />
                            ) : (
                                <UserIcon className="w-5 h-5 text-primary" />
                            )}
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-black dark:text-white line-clamp-1">{fullName}</h3>
                            <p className="text-xs text-gray-500">
                                ScienceID: <span className="text-primary font-medium">{scienceId}</span>
                            </p>
                        </div>
                    </div>

                    <DropdownMenuSeparator />

                    {/* Menu Items */}
                    <DropdownMenuItem
                        onClick={handleProfileClick}
                        className="cursor-pointer py-3"
                    >
                        <UserCircle className="w-5 h-5 mr-3" />
                        <span className="text-base font-medium">{t('common.profile')}</span>
                    </DropdownMenuItem>

                    {/* Add switch role logic here if needed in future */}

                    <DropdownMenuItem
                        onClick={handleLogoutClick}
                        className="cursor-pointer py-3 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 focus:text-red-600 focus:bg-red-50 dark:focus:bg-red-900/20"
                    >
                        <LogOut className="w-5 h-5 mr-3" />
                        <span className="text-base font-medium">{t('auth.logout')}</span>
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            {/* Logout Confirmation Modal */}
            <LogoutConfirmationModal
                open={logoutModalOpen}
                onOpenChange={setLogoutModalOpen}
            />
        </>
    );
};
