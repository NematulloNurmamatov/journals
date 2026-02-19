'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MENU_ITEMS } from '../menu-items';

interface ProfileSidebarMobileProps {
    onClose?: () => void;
}

export function ProfileSidebarMobile({ onClose }: ProfileSidebarMobileProps) {
    const pathname = usePathname();

    return (
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 z-50 px-2 pb-safe">
            <div className="flex justify-around items-center h-16">
                {MENU_ITEMS.map(({ href, label, icon: Icon }) => {
                    const isActive = pathname === href || (href !== '/profile' && pathname?.startsWith(`${href}/`));

                    return (
                        <Link
                            key={href}
                            href={href}
                            onClick={onClose}
                            className={`
                                flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors
                                ${isActive
                                    ? 'text-primary'
                                    : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-300'
                                }
                            `}
                        >
                            <Icon className={`w-6 h-6 stroke-[1.5px] ${isActive ? "fill-primary/10" : ""}`} />
                            <span className="text-[10px] font-medium leading-none text-center max-w-[80px] truncate">
                                {label}
                            </span>
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}
