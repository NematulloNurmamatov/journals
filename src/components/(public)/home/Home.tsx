'use client';

import { useJournalDetail } from "@/lib/api/hooks";
import { JournalDescription } from "./journal/JournalDescription";
import { JournalSidebar } from "./journal/JournalSidebar";
import { JournalTabs } from "./journal/JournalTabs";
import { JournalInfo } from "./journal/JournalInfo";
import { StudyFields } from "./StudyFields";
import { ReviewsSection } from "./sharhlar";
import { UsefulLinks } from "./UsefulLinks";
import { NewsSection } from "./news";
import { Skeleton } from "@/components/shared";

interface HomeProps {
  hero?: React.ReactNode;
}

const Home = ({ hero }: HomeProps) => {
  const { data: response, isLoading, isError } = useJournalDetail(7);
  const journal = response?.data;

  if (isLoading) {
    return (
      <div className="bg-[#F4F4F4] dark:bg-zinc-950 min-h-screen pb-20 pt-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
            <div className="col-span-1 space-y-4">
              <Skeleton className="h-96 w-full" />
              <Skeleton className="h-64 w-full" />
            </div>
            <div className="col-span-1 lg:col-span-3 space-y-6">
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
      <div className="bg-brand-foreground min-h-screen flex items-center justify-center">
        <div className="text-center p-8 bg-white dark:bg-zinc-900 rounded-lg shadow-lg mx-4">
          <p className="text-red-500 font-medium mb-2">Ma&apos;lumot yuklashda xatolik yuz berdi</p>
          <button
            onClick={() => window.location.reload()}
            className="text-brand hover:underline font-medium"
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
      <div className="relative container mx-auto pb-10 px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 -mt-12 md:-mt-50 lg:-mt-62">
          <div className="z-10 col-span-1">
            <JournalSidebar journal={journal} />
          </div>
          <div className="col-span-1 lg:col-span-3 space-y-4 md:space-y-6">
            <JournalInfo journal={journal} />
            <JournalDescription journal={journal} />
            <JournalTabs journal={journal} />
          </div>
        </div>

        <div className="mt-10 space-y-0 md:space-y-4">
          <StudyFields studyFields={journal?.study_fields || []} />
          <ReviewsSection />
          <UsefulLinks />
          <NewsSection />
        </div>
      </div>
    </main>
  );
};

export default Home;