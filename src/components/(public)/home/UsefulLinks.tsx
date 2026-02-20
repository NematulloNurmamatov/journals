'use client';

import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/utils';
import scopusImg from '@/assets/image/img/scopus.svg';
import slibImg from '@/assets/image/img/slib.svg';
import clarivateImg from '@/assets/image/img/clarivate.svg';
import libraryImg from '@/assets/image/img/library.svg';
import cImg from '@/assets/image/img/c.svg';
import { SectionHeader } from '@/components/shared';

const USEFUL_LINKS = [
  { name: 'Scopus', href: '#', image: scopusImg },
  { name: 'SLIB.UZ', href: '#', image: slibImg },
  { name: 'Clarivate Web of Science', href: '#', image: clarivateImg },
  { name: 'eLIBRARY.RU', href: '#', image: libraryImg },
  { name: 'Crossref', href: '#', image: cImg },
  { name: 'CYBERLENINKA', href: '#', image: libraryImg },
];

export function UsefulLinks() {
  return (
    <section>
      <SectionHeader title="Foydali havolalar" />
      <div className="overflow-hidden">
        <div className="flex animate-useful-links-marquee w-max gap-2 sm:gap-2.5">
          {[...USEFUL_LINKS, ...USEFUL_LINKS].map((link, index) => (
            <Link
              key={`${link.name}-${index}`}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className={cn(
                'group flex shrink-0 flex-col items-center rounded-lg px-2 py-1.5 sm:px-3 sm:py-2',
                'hover:bg-zinc-100 dark:hover:bg-zinc-800/50 transition-colors'
              )}
            >
              <Image
                src={link.image}
                alt={link.name}
                className="shrink-0 object-contain"
              />
              <span
                className={cn(
                  'mt-1.5 sm:mt-2 min-h-[1.25rem] text-center text-[10px] sm:text-xs font-medium truncate max-w-[80px] sm:max-w-[100px]',
                  'text-zinc-600 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-100',
                  'translate-y-3 opacity-0 transition-all duration-200 ease-out',
                  'group-hover:translate-y-0 group-hover:opacity-100'
                )}
                title={link.name}
              >
                {link.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
