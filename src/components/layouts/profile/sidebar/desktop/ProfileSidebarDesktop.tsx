'use client';

import { LogOut } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { LogoutConfirmationModal } from '@/components/shared';
import { MENU_ITEMS } from '../menu-items';

interface ProfileSidebarDesktopProps {
    onClose?: () => void;
}

export function ProfileSidebarDesktop({ onClose }: ProfileSidebarDesktopProps) {
    const pathname = usePathname();
    const [logoutModalOpen, setLogoutModalOpen] = useState(false);

    return (
        <nav className="hidden lg:block space-y-0.5 border">
            {MENU_ITEMS.map(({ href, label, icon: Icon }) => {
                const isActive = pathname === href || (href !== '/profile' && pathname?.startsWith(`${href}/`));

                return (
                    <Link
                        key={href}
                        href={href}
                        onClick={onClose}
                        className={`
                            flex items-center bg-brand-foreground gap-3 px-4 py-5 group
                            ${isActive
                                ? 'bg-primary/5 text-primary border-l-4 border-primary'
                                : 'hover:bg-primary/5 border-l-4 border-transparent hover:border-primary'
                            }
                        `}
                    >
                        <Icon className={`w-5 h-5 shrink-0 transition-colors ${isActive ? 'text-primary' : 'text-zinc-500 group-hover:text-primary'}`} />
                        <span className={`font-medium ${isActive ? 'text-primary font-semibold' : 'group-hover:text-primary'}`}>{label}</span>
                    </Link>
                );
            })}

            {/* Logout Button */}
            <button
                onClick={() => setLogoutModalOpen(true)}
                className="flex items-center bg-red-50 cursor-pointer gap-3 px-4 py-5 w-full text-red-600 hover:bg-red-100 border-transparent border-l-4 hover:border-red-500"
            >
                <LogOut className="w-5 h-5 shrink-0" />
                <span className="font-medium">Tizimdan chiqish</span>
            </button>

            {/* Logout Confirmation Modal */}
            <LogoutConfirmationModal
                open={logoutModalOpen}
                onOpenChange={setLogoutModalOpen}
            />
        </nav>
    );
}
