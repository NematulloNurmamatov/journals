'use client';

import Image from 'next/image';
import { Phone, Mail } from 'lucide-react';
import { STYLES } from './constants';
import footerLogo from '@/assets/image/footer-logo.svg';
import { useJournalDetail } from '@/lib/api/hooks/useJournal';
import { formatPhoneNumber } from '@/utils/formatters';

function ContactItem({
    icon: Icon,
    label,
    children,
}: {
    icon: typeof Phone;
    label: string;
    children: React.ReactNode;
}) {
    return (
        <div className="flex items-center gap-3">
            <div className={STYLES.iconCircle}>
                <Icon className={STYLES.iconSm} />
            </div>
            <div>
                <p className={STYLES.label}>{label}</p>
                {children}
            </div>
        </div>
    );
}

export function FooterTopBar() {
    const { data } = useJournalDetail();
    const journal = data?.data?.journal;
    const phone = journal?.phone_number;
    const email = journal?.email;

    return (
        <div className="border-b border-white/10">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex items-center justify-between">
                    <Image src={footerLogo} alt="SLIB.UZ" className="h-12 w-auto sm:h-14" priority />

                    <div className="hidden lg:flex items-center gap-6 xl:gap-8">
                        {phone && (
                            <ContactItem icon={Phone} label="Telefon">
                                <a
                                    href={`tel:${phone.replace(/\s+/g, '')}`}
                                    className={STYLES.linkText}
                                >
                                    {formatPhoneNumber(phone)}
                                </a>
                            </ContactItem>
                        )}
                        {phone && email && <div className="w-px h-8 bg-white/10" />}
                        {email && (
                            <ContactItem icon={Mail} label="Email">
                                <a href={`mailto:${email}`} className={STYLES.linkText}>
                                    {email}
                                </a>
                            </ContactItem>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
