"use client";

import { useJournalDetail, useStudyFields } from "@/lib/api/hooks";
import { JournalDescription } from "./journal/JournalDescription";
import { JournalSidebar } from "./journal/JournalSidebar";
import { JournalTabs } from "./journal/JournalTabs";
import { JournalInfo } from "./journal/JournalInfo";
import { StudyFields } from "./StudyFields";
import { ReviewsSection } from "./reviews";
import { UsefulLinks } from "./UsefulLinks";
import { NewsSection } from "./news";
import { Skeleton } from "@/components/shared";
import { useAppSelector } from "@/redux";
import { getJournalId } from "@/redux/selectors/useJournalSelector";
import { HeroContent } from "./hero/HeroContent";
import { useTranslation } from "@/contexts/TranslationContext";

interface HomeProps {
  hero?: React.ReactNode;
}

const Home = ({ hero }: HomeProps) => {
  const journalId = useAppSelector(getJournalId);
  const { t } = useTranslation();
  const { data: response, isLoading, isError } = useJournalDetail();
  const { data: studyFieldsRes } = useStudyFields(journalId || undefined);
  const journal = response?.data?.journal;
  const studyFields = studyFieldsRes?.data || [];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F4F4F4] pt-16 pb-20 dark:bg-zinc-950">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-4">
            <div className="col-span-1 space-y-4">
              <Skeleton className="h-96 w-full" />
              <Skeleton className="h-64 w-full" />
            </div>
            <div className="col-span-1 space-y-6 lg:col-span-3">
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-64 w-full" />
              <Skeleton className="h-96 w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="bg-brand-foreground flex min-h-screen items-center justify-center">
        <div className="mx-4 rounded-lg bg-white p-8 text-center shadow-lg dark:bg-zinc-900">
          <p className="mb-2 font-medium text-red-500">{t("error.loadError")}</p>
          <button
            onClick={() => window.location.reload()}
            className="text-brand font-medium hover:underline"
          >
            {t("error.refreshPage")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#F4F4F4]">
      {hero}
      <div className="relative container mx-auto px-4 pb-10 lg:px-8">
        <div className="-mt-46 grid grid-cols-1 gap-5 md:-mt-95 lg:-mt-102 lg:grid-cols-4">
          <div className="z-10 col-span-1">
            <JournalSidebar journal={journal} />
          </div>
          <div className="col-span-1 space-y-4 md:space-y-6 lg:col-span-3">
            <HeroContent />
            <JournalInfo journal={journal} />
            <JournalDescription journal={journal} />
            <JournalTabs journal={journal} />
          </div>
        </div>

        <div className="mt-10 space-y-0 md:space-y-4">
          <StudyFields studyFields={studyFields} />
          <NewsSection />
          <ReviewsSection journal={journal} />
          <UsefulLinks />
        </div>
      </div>
    </main>
  );
};

export default Home;
