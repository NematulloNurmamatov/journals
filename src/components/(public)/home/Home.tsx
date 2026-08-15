"use client";

import { JournalDescription } from "./journal/JournalDescription";
import { JournalSidebar } from "./journal/JournalSidebar";
import { JournalTabs } from "./journal/JournalTabs";
import { JournalInfo } from "./journal/JournalInfo";
import { StudyFields } from "./StudyFields";
import { ReviewsSection } from "./reviews";
import { UsefulLinks } from "./UsefulLinks";
import { NewsSection } from "./news";
import { HeroContent } from "./hero/HeroContent";
import { HomeError, HomeSkeleton } from "./HomeStates";
import { useHomeData } from "./useHomeData";

export interface HomeProps {
  /**
   * Rendered by the route (src/app/(public)/page.tsx) and passed in, because the classic
   * banner is an async server component that reads an SVG off disk — it cannot be imported
   * into a client variant. A variant may ignore it and render its own banner instead.
   */
  hero?: React.ReactNode;
}

const Home = ({ hero }: HomeProps) => {
  const { journal, studyFields, isLoading, isError } = useHomeData();

  if (isLoading) {
    return <HomeSkeleton />;
  }

  if (isError) {
    return <HomeError />;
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
