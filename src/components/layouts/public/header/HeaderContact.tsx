'use client';

import Image from 'next/image';
import phoneIcon from '@/assets/image/icon/phone-fill.svg';
import mailIcon from '@/assets/image/icon/mail-fill.svg';
import { useJournalDetail } from '@/lib/api/hooks/useJournal';
import { formatPhoneNumber } from '@/utils/formatters';

const contactStyle = {
  fontFamily: 'var(--font-ibm-plex-sans), sans-serif',
  fontWeight: 600,
  fontSize: '16px',
  lineHeight: '22px',
  letterSpacing: 0,
} as const;

export function HeaderContact() {
  const { data } = useJournalDetail();
  const journal = data?.data?.journal;
  const phone = journal?.phone_number;
  const email = journal?.email;

  if (!phone && !email) return null;

  return (
    <div className="flex items-center gap-6">
      {phone && (
        <a
          href={`tel:${phone.replace(/\s+/g, '')}`}
          className="flex items-center gap-2 font-ibm-sans font-semibold text-zinc-900 dark:text-zinc-100"
          style={contactStyle}
        >
          <Image src={phoneIcon} alt="" className="w-5 h-5" />
          {formatPhoneNumber(phone)}
        </a>
      )}
      {email && (
        <a
          href={`mailto:${email}`}
          className="flex items-center gap-2 font-ibm-sans font-semibold text-zinc-900 dark:text-zinc-100"
          style={contactStyle}
        >
          <Image src={mailIcon} alt="" className="w-5 h-5" />
          {email}
        </a>
      )}
    </div>
  );
}
