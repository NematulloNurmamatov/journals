"use client";

import { useJournalDetail } from "@/lib/api/hooks";
import { GLOBAL_JOURNAL_ID } from "@/constants";
import { JournalDescription } from "./journal/JournalDescription";
import { JournalSidebar } from "./journal/JournalSidebar";
import { JournalTabs } from "./journal/JournalTabs";
import { JournalInfo } from "./journal/JournalInfo";
import { StudyFields } from "./StudyFields";
import { ReviewsSection } from "./reviews";
import { UsefulLinks } from "./UsefulLinks";
import { NewsSection } from "./news";
import { Skeleton } from "@/components/shared";

interface HomeProps {
  hero?: React.ReactNode;
}

const Home = ({ hero }: HomeProps) => {
  const { data: response, isLoading, isError } = useJournalDetail(GLOBAL_JOURNAL_ID);
  const journal = response?.data;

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
          <p className="mb-2 font-medium text-red-500">Ma&apos;lumot yuklashda xatolik yuz berdi</p>
          <button
            onClick={() => window.location.reload()}
            className="text-brand font-medium hover:underline"
          >
            Sahifani yangilash
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#F4F4F4]">
      {hero}
      <div className="relative container mx-auto px-4 pb-10 lg:px-8">
        <div className="-mt-12 grid grid-cols-1 gap-5 md:-mt-50 lg:-mt-62 lg:grid-cols-4">
          <div className="z-10 col-span-1">
            <JournalSidebar journal={journal} />
          </div>
          <div className="col-span-1 space-y-4 md:space-y-6 lg:col-span-3">
            <JournalInfo journal={journal} />
            <JournalDescription journal={journal} />
            <JournalTabs journal={journal} />
          </div>
        </div>

        <div className="mt-10 space-y-0 md:space-y-4">
          <StudyFields studyFields={journal?.study_fields || []} />
          <ReviewsSection journal={journal} />
          <UsefulLinks />
          <NewsSection />
        </div>
      </div>
    </main>
  );
};

export default Home;
