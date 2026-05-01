"use client";

import {
  DashboardInfoBox,
  OverallStats,
  ExternalMetricsGrid,
  // ArticleStatsGrid,
  ArticlesChart,
} from "@/components/(profile)/profile/dashboard";

const Profile = () => {
  return (
    <div className="space-y-2.5 md:space-y-5">
      <DashboardInfoBox />

      <div className="grid grid-cols-1 gap-2.5 md:gap-5 lg:grid-cols-12">
        <OverallStats />

        <ExternalMetricsGrid />
      </div>

      {/* <ArticleStatsGrid /> */}

      <ArticlesChart />
    </div>
  );
};

export default Profile;
