'use client';

import Image from 'next/image';
import Link from 'next/link';
import { MapPin, ChevronRight } from 'lucide-react';
import { useJournalDetail } from '@/lib/api/hooks/useJournal';
import { useTranslation } from '@/contexts/TranslationContext';
import { getLocalizedContent } from '@/utils/formatters';
import type { JournalSocialNetworks } from '@/types';
import { SOCIAL_LINKS, CONTACT, STYLES } from './constants';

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
    const { locale, t } = useTranslation();

    const pageLinks = [
        { label: t('footer.pageLinks.articles'), href: '/articles' },
        { label: t('footer.pageLinks.editions'), href: '/editions' },
        { label: t('footer.pageLinks.authors'), href: '/authors' },
        { label: t('footer.pageLinks.news'), href: '/news' },
    ];

    const journalData = journalResponse?.data?.journal;
    // const indexingLinks = (journalData?.indexing || [])
    //     .filter((i) => i?.indexing && i?.url)
    //     .map((i) => ({ label: i.indexing, href: i.url }));
    // const usefulLinks = [...USEFUL_LINKS, ...indexingLinks];
    const journalName = journalData?.name
        ? getLocalizedContent(journalData.name, locale).toUpperCase()
        : '-';
    const socials = journalData?.social_networks;
    const addressData = journalData?.address;
    const address = addressData?.address || CONTACT.address;
    const mapHref =
        addressData?.latitude && addressData?.longitude
            ? `https://www.google.com/maps?q=${addressData.latitude},${addressData.longitude}`
            : null;
    const activeSocials = SOCIAL_LINKS.filter(
        (s) => !!socials?.[s.key as keyof JournalSocialNetworks],
    );

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-8">
                <div className="flex flex-col gap-4">
                    <h3 className={STYLES.sectionTitle}>{t('footer.about')}</h3>
                    <p className="font-ibm-sans text-sm text-white/80 leading-relaxed max-w-72">
                        {isLoading ? <span className="inline-block w-full h-12 bg-white/5 rounded animate-pulse" /> : journalName}
                    </p>
                    {activeSocials.length > 0 && (
                        <div className="flex items-center gap-2.5 mt-2">
                            {activeSocials.map(({ key, label, icon, bg }) => (
                                <a
                                    key={key}
                                    href={socials?.[key as keyof JournalSocialNetworks] ?? '#'}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    className={`w-9 h-9 rounded-lg ${bg} flex items-center justify-center hover:opacity-80 transition-opacity duration-200`}
                                >
                                    <Image src={icon} alt="" width={18} height={18} className="object-contain brightness-0 invert" />
                                </a>
                            ))}
                        </div>
                    )}
                </div>

                <div className="flex flex-col gap-4">
                    <h3 className={STYLES.sectionTitle}>{t('footer.pages')}</h3>
                    <NavList items={pageLinks} />
                </div>

                {/* <div className="flex flex-col gap-4">
                    <h3 className={STYLES.sectionTitle}>{t('footer.usefulLinks')}</h3>
                    <NavList items={usefulLinks} external />
                </div> */}

                <div className="flex flex-col gap-4">
                    <h3 className={STYLES.sectionTitle}>{t('footer.address')}</h3>
                    {mapHref ? (
                        <a
                            href={mapHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-start gap-2.5 group"
                        >
                            <MapPin className={`${STYLES.contactIcon} mt-0.5 group-hover:text-white transition-colors`} />
                            <p className="font-ibm-sans text-sm text-white/70 leading-relaxed group-hover:text-white transition-colors">
                                {address}
                            </p>
                        </a>
                    ) : (
                        <div className="flex items-start gap-2.5">
                            <MapPin className={`${STYLES.contactIcon} mt-0.5`} />
                            <p className="font-ibm-sans text-sm text-white/70 leading-relaxed">{address}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
