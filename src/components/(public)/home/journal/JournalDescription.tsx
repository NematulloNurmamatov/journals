'use client';

import { useTranslation } from '@/contexts/TranslationContext';
import Image from 'next/image';
import quoto from '@/assets/image/icon/quoto.png';
import edge from '@/assets/image/edge.svg';
import { JournalDetail } from '@/types';
import { getLocalizedContent } from '@/utils/formatters';

interface JournalDescriptionProps {
  journal?: JournalDetail;
}

export function JournalDescription({ journal }: JournalDescriptionProps) {
  const { t, locale } = useTranslation();

  const description = getLocalizedContent(journal?.description, locale, t('journal.description.p1'));
  const name = getLocalizedContent(journal?.name, locale, t('journal.description.title'));

  return (
    <section className="relative bg-white my-11.25 ml-11.25">
      <div className="relative bg-brand-foreground">
        <Image src={edge} alt="edge" className="absolute -top-10.25 -left-10" priority />
        <Image src={quoto} alt="logo" className='absolute -top-2 left-0' priority />

        <div className="px-8 py-10 md:px-12.5 md:py-13.75">
          <div className="space-y-2.5">
            <h2 className="font-ibm-sans font-normal text-black text-lg md:text-xl">
              {name}
            </h2>
            <div
              className="font-ibm-sans font-normal text-black/70 text-base space-y-4 journal-description-content"
              dangerouslySetInnerHTML={{ __html: description }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
