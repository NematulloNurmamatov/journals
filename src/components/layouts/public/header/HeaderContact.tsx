'use client';

import phoneIcon from '@/assets/image/icon/phone-fill.svg';
import mailIcon from '@/assets/image/icon/mail-fill.svg';
import Image from 'next/image';

const contactStyle = {
  fontFamily: 'var(--font-ibm-plex-sans), sans-serif',
  fontWeight: 600,
  fontSize: '16px',
  lineHeight: '22px',
  letterSpacing: 0,
} as const;

export function HeaderContact() {
  return (
    <div className="flex items-center gap-6">
      <a
        href="tel:+998901234567"
        className="flex items-center gap-2 font-ibm-sans font-semibold text-zinc-900 dark:text-zinc-100"
        style={contactStyle}
      >
        <Image src={phoneIcon} alt="" className='w-5 h-5' />
        +998 90 123 45 67
      </a>
      <a
        href="mailto:journal@info.uz"
        className="flex items-center gap-2 font-ibm-sans font-semibold text-zinc-900 dark:text-zinc-100"
        style={contactStyle}
      >
        <Image src={mailIcon} alt="" className='w-5 h-5' />
        journal@info.uz
      </a>
    </div>
  );
}
