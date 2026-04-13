import telegramIcon from '@/assets/image/icon/telegram-2-fill.svg';
import instagramIcon from '@/assets/image/icon/instagram-fill.svg';
import youtubeIcon from '@/assets/image/icon/youtube-fill.svg';
import facebookIcon from '@/assets/image/icon/facebook-circle-fill.svg';

export const SOCIAL_LINKS = [
    { href: '#', label: 'Telegram', icon: telegramIcon, bg: 'bg-[#2AABEE]' },
    { href: '#', label: 'Instagram', icon: instagramIcon, bg: 'bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888]' },
    { href: '#', label: 'YouTube', icon: youtubeIcon, bg: 'bg-[#FF0000]' },
    { href: '#', label: 'Facebook', icon: facebookIcon, bg: 'bg-[#1877F2]' },
] as const;

export const PAGE_LINKS = [
    { label: 'Annotatsiyalar', href: '#' },
    { label: 'Maqolalar', href: '#' },
    { label: 'Nashrlar', href: '#' },
    { label: 'Mualliflar', href: '#' },
    { label: 'Yangiliklar', href: '#' },
];

export const USEFUL_LINKS = [
    { label: 'Uzsci.uz', href: 'https://uzsci.uz' },
    { label: 'Kun.uz', href: 'https://kun.uz' },
    { label: 'Slib.uz', href: 'https://slib.uz' },
];

export const CONTACT = {
    address: "Toshkent shahar, Olmazor tumani, Universitet ko'chasi, 7-uy",
    phone: '+998 90 123 45 67',
    email: 'journal@info.uz',
    workHours: 'Du-Ju: 9:00 - 18:00',
};

export const STYLES = {
    iconCircle: 'w-10 h-10 rounded-full bg-white/5 flex items-center justify-center',
    iconSm: 'w-4 h-4 text-white/70',
    label: 'font-ibm-sans text-[11px] text-white/40',
    linkText: 'font-ibm-sans text-sm text-white font-medium hover:text-white/70 transition-colors',
    sectionTitle: 'font-ibm-sans font-bold text-[15px] text-white',
    navLink: 'group font-ibm-sans text-sm text-white/70 hover:text-white transition-colors duration-200 inline-flex items-center gap-1.5',
    contactRow: 'flex items-center gap-2.5',
    contactIcon: 'w-4 h-4 text-white/40 shrink-0',
    contactLink: 'font-ibm-sans text-sm text-white/70 hover:text-white transition-colors',
} as const;
