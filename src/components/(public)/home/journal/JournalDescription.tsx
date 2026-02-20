'use client';

import { useTranslation } from '@/contexts/TranslationContext';
import Image from 'next/image';
import quoto from '@/assets/image/icon/quoto.png';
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
    <section className="relative md:ml-5 md:skew-x-12">
      <div className="relative bg-brand-foreground">
        <Image src={quoto} alt="logo" className='absolute top-2 left-7' priority />

        <div className="px-8 py-10 pt-20! md:px-12.5 md:py-13.75 md:-skew-x-12">
          <div className="space-y-2.5">
            <h2 className="font-ibm-sans font-normal text-black text-xl md:text-2xl">
              {name}
            </h2>
            <div
              className="font-ibm-sans font-normal text-black/70 text-base space-y-4 journal-description-content break-words"
              dangerouslySetInnerHTML={{ __html: description }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
