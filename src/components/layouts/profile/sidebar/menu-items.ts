import { Home, User, FileText, FileCheck } from 'lucide-react';

export const MENU_ITEMS = [
    {
        href: '/profile',
        label: 'Bosh sahifa',
        icon: Home,
    },
    {
        href: '/profile/personal-info',
        label: "Shaxsiy ma'lumotlar",
        icon: User,
    },
    {
        href: '/profile/my-applications',
        label: 'Mening arizalarim',
        icon: FileText,
    },
    {
        href: '/profile/published',
        label: 'Chop etilgan',
        icon: FileCheck,
    },
] as const;
