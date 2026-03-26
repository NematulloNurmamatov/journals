'use client';

import Image from 'next/image';
import Link from 'next/link';
import { BookOpen } from 'lucide-react';
import { useJournalDetail } from '@/lib/api/hooks/useJournal';
import { GLOBAL_JOURNAL_ID } from '@/constants';
import { useTranslation } from '@/contexts/TranslationContext';
import { getLocalizedContent } from '@/utils/formatters';
import telegramIcon from '@/assets/image/icon/telegram-2-fill.svg';
import instagramIcon from '@/assets/image/icon/instagram-fill.svg';
import youtubeIcon from '@/assets/image/icon/youtube-fill.svg';
import facebookIcon from '@/assets/image/icon/facebook-circle-fill.svg';
import mailIcon from '@/assets/image/icon/mail-fill.svg';
import phoneIcon from '@/assets/image/icon/phone-fill.svg';

const FOOTER_SOCIAL = [
    { href: '#', label: 'Telegram', icon: telegramIcon },
    { href: '#', label: 'Instagram', icon: instagramIcon },
    { href: '#', label: 'YouTube', icon: youtubeIcon },
    { href: '#', label: 'Facebook', icon: facebookIcon },
] as const;

const SAHIFALAR = [
    { label: 'Annotatsiyalar', href: '#' },
    { label: 'Maqolalar', href: '#' },
    { label: 'Nashrlar', href: '#' },
    { label: 'Mualliflar', href: '#' },
    { label: 'Yangiliklar', href: '#' },
];

const FOYDALI_HAVOLALAR = [
    { label: 'Uzsci', href: 'https://uzsci.uz' },
    { label: 'kun.uz', href: 'https://kun.uz' },
    { label: 'slib.uz', href: 'https://slib.uz' },
];

const ADDRESS = "Toshkent shahar Olmazor tumani/Unversitet kuchasi 7-UY";
const PHONE = "+998 90 123 45 67";
const EMAIL = "journal@info.uz";

export function FooterContent() {
    const { data: journalResponse, isLoading } = useJournalDetail(GLOBAL_JOURNAL_ID);
    const { locale } = useTranslation();

    const journalData = journalResponse?.data;

    const journalName = journalData?.name
        ? getLocalizedContent(journalData.name, locale).toUpperCase()
        : "-";

    return (
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12 items-start  text-white">
                <div className="md:col-span-1 flex flex-col justify-between h-full min-h-40 text-start">
                    <p className="font-ibm-sans text-xs sm:text-sm font-semibold uppercase tracking-wide text-white/95 max-w-60 leading-tight">
                        {isLoading ? "..." : journalName}
                    </p>

                    <div className="flex flex-col gap-1 mt-auto">
                        <div className="flex items-center gap-2">
                            <BookOpen className="w-8 h-8 text-white" />
                            <div className="flex flex-col">
                                <span className="font-ibm-sans font-bold text-2xl text-white leading-none">SLIB.UZ</span>
                                <p className="font-ibm-sans text-[8px] text-white/80 uppercase tracking-tighter">SCIENTIFIC LIBRARY OF UZBEKISTAN</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="md:col-span-1 text-start">
                    <h3 className="font-ibm-sans font-semibold text-white text-sm mb-5">Sahifalar</h3>
                    <ul className="flex flex-col gap-3">
                        {SAHIFALAR.map((item) => (
                            <li key={item.label}>
                                <Link
                                    href={item.href}
                                    className="font-ibm-sans text-xs text-white/80 hover:text-white transition-colors"
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="md:col-span-1 text-start">
                    <h3 className="font-ibm-sans font-semibold text-white text-sm mb-5">Foydali havolalar</h3>
                    <ul className="flex flex-col gap-3">
                        {FOYDALI_HAVOLALAR.map((item) => (
                            <li key={item.label}>
                                <a
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-ibm-sans text-xs text-white/80 hover:text-white transition-colors"
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="md:col-span-1 text-start flex flex-col gap-6">
                    <p className="font-ibm-sans text-xs text-white/80 leading-relaxed max-w-50">{ADDRESS}</p>

                    <div className="flex items-center gap-4">
                        {FOOTER_SOCIAL.map(({ href, label, icon }) => (
                            <a
                                key={label}
                                href={href}
                                aria-label={label}
                                className="text-white/80 hover:text-white transition-colors"
                            >
                                <Image src={icon} alt="" width={18} height={18} className="object-contain brightness-0 invert" />
                            </a>
                        ))}
                    </div>

                    <div className="flex flex-col gap-4 mt-4">
                        <a
                            href={`tel:${PHONE.replace(/\s/g, '')}`}
                            className="font-ibm-sans text-xs text-white/80 hover:text-white inline-flex items-center gap-3 transition-colors"
                        >
                            <Image src={phoneIcon} alt="" width={16} height={16} className="object-contain shrink-0 brightness-0 invert" />
                            {PHONE}
                        </a>
                        <a
                            href={`mailto:${EMAIL}`}
                            className="font-ibm-sans text-xs text-white/80 hover:text-white inline-flex items-center gap-3 transition-colors"
                        >
                            <Image src={mailIcon} alt="" width={16} height={16} className="object-contain shrink-0 brightness-0 invert" />
                            {EMAIL}
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
