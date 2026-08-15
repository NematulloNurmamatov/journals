"use client";

import { HomeError, HomeSkeleton } from "@/components/(public)/home/HomeStates";
import { useHomeData } from "@/components/(public)/home/useHomeData";
import { ProHero } from "./sections/ProHero";
import { ProArticles } from "./sections/ProArticles";
import { ProStats } from "./sections/ProStats";
import { ProAbout } from "./sections/ProAbout";
import { ProEditorialBoard } from "./sections/ProEditorialBoard";
import { ProPublicationFlow } from "./sections/ProPublicationFlow";
import { ProEcosystem } from "./sections/ProEcosystem";
import { ProUsefulLinks } from "./sections/ProUsefulLinks";
import { ProNews } from "./sections/ProNews";

/**
 * Pro home page — section order follows the design.
 *
 * Composition only: every section fetches through the shared hooks, so nothing here
 * duplicates the classic page's data layer. The classic `hero` prop is ignored on purpose —
 * pro renders its own `ProHero` instead of the classic banner image.
 */
const ProHome = () => {
  const { journal, isLoading, isError } = useHomeData();

  if (isLoading) {
    return <HomeSkeleton />;
  }

  if (isError) {
    return <HomeError />;
  }

  return (
    <main className="bg-pro-bg min-h-screen">
      <ProHero journal={journal} />
      <ProArticles journalId={journal?.id} />
      <ProStats journal={journal} />
      <ProAbout journal={journal} />
      <ProEditorialBoard journalId={journal?.id} />
      <ProPublicationFlow />
      <ProEcosystem />
      <ProUsefulLinks journal={journal} />
      <ProNews journalId={journal?.id} />
    </main>
  );
};

export default ProHome;
