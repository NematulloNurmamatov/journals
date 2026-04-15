"use client";

import { useTranslation } from "@/contexts/TranslationContext";
import Image from "next/image";
import quoto from "@/assets/image/icon/quoto.png";
import { JournalDetail } from "@/types";
import { getLocalizedContent } from "@/utils/formatters";
import { SubmitArticleButton } from "@/components/shared";
import { ArticleAccess } from "@/constants/enums";

interface JournalDescriptionProps {
  journal?: JournalDetail;
}

export function JournalDescription({ journal }: JournalDescriptionProps) {
  const { t, locale } = useTranslation();

  const description = getLocalizedContent(
    journal?.description,
    locale,
    t("journal.description.p1"),
  );
  const name = getLocalizedContent(journal?.name, locale, t("journal.description.title"));

  return (
    <section className="relative lg:ml-5 lg:skew-x-6">
      <div className="bg-brand-foreground relative">
        <Image src={quoto} alt="logo" className="absolute top-2 left-7" priority />

        {journal?.submission_access === ArticleAccess.OPEN && (
          <div className="absolute top-4 right-4 z-10 md:top-6 md:right-6 lg:-skew-x-6">
            <SubmitArticleButton />
          </div>
        )}

        <div className="px-8 py-10 pt-20! md:px-12.5 md:py-13.75 lg:-skew-x-6">
          <div className="space-y-2.5">
            <h2 className="font-ibm-sans text-xl font-normal text-black md:text-2xl">{name}</h2>
            <div
              className="font-ibm-sans journal-description-content space-y-4 text-base font-normal break-words text-black/70"
              dangerouslySetInnerHTML={{ __html: description }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
