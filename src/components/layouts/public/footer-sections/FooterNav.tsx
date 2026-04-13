'use client';

import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Phone, Mail, ChevronRight } from 'lucide-react';
import { useJournalDetail } from '@/lib/api/hooks/useJournal';
import { useTranslation } from '@/contexts/TranslationContext';
import { getLocalizedContent } from '@/utils/formatters';
import { SOCIAL_LINKS, PAGE_LINKS, USEFUL_LINKS, CONTACT, STYLES } from './constants';

function NavList({ items, external = false }: { items: { label: string; href: string }[]; external?: boolean }) {
    return (
        <ul className="flex flex-col gap-2.5">
            {items.map((item) => {
                const content = (
                    <>
                        <ChevronRight className="w-3.5 h-3.5 text-white/30 group-hover:text-white/60 transition-colors" />
                        {item.label}
                    </>
                );

                return (
                    <li key={item.label}>
                        {external ? (
                            <a href={item.href} target="_blank" rel="noopener noreferrer" className={STYLES.navLink}>
                                {content}
                            </a>
                        ) : (
                            <Link href={item.href} className={STYLES.navLink}>
                                {content}
                            </Link>
                        )}
                    </li>
                );
            })}
        </ul>
    );
}

export function FooterNav() {
    const { data: journalResponse, isLoading } = useJournalDetail();
    const { locale } = useTranslation();

    const journalData = journalResponse?.data?.journal;
    const journalName = journalData?.name
        ? getLocalizedContent(journalData.name, locale).toUpperCase()
        : '-';

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
                <div className="flex flex-col gap-4">
                    <h3 className={STYLES.sectionTitle}>Jurnal haqida</h3>
                    <p className="font-ibm-sans text-sm text-white/80 leading-relaxed max-w-72">
                        {isLoading ? <span className="inline-block w-full h-12 bg-white/5 rounded animate-pulse" /> : journalName}
                    </p>
                    <div className="flex items-center gap-2.5 mt-2">
                        {SOCIAL_LINKS.map(({ href, label, icon, bg }) => (
                            <a key={label} href={href} aria-label={label} className={`w-9 h-9 rounded-lg ${bg} flex items-center justify-center hover:opacity-80 transition-opacity duration-200`}>
                                <Image src={icon} alt="" width={18} height={18} className="object-contain brightness-0 invert" />
                            </a>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col gap-4">
                    <h3 className={STYLES.sectionTitle}>Sahifalar</h3>
                    <NavList items={PAGE_LINKS} />
                </div>

                <div className="flex flex-col gap-4">
                    <h3 className={STYLES.sectionTitle}>Foydali havolalar</h3>
                    <NavList items={USEFUL_LINKS} external />
                </div>

                <div className="flex flex-col gap-4">
                    <h3 className={STYLES.sectionTitle}>Manzil</h3>
                    <div className="flex items-start gap-2.5">
                        <MapPin className={`${STYLES.contactIcon} mt-0.5`} />
                        <p className="font-ibm-sans text-sm text-white/70 leading-relaxed">{CONTACT.address}</p>
                    </div>
                    <div className={STYLES.contactRow}>
                        <Phone className={STYLES.contactIcon} />
                        <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className={STYLES.contactLink}>{CONTACT.phone}</a>
                    </div>
                    <div className={STYLES.contactRow}>
                        <Mail className={STYLES.contactIcon} />
                        <a href={`mailto:${CONTACT.email}`} className={STYLES.contactLink}>{CONTACT.email}</a>
                    </div>
                </div>
            </div>
        </div>
    );
}
