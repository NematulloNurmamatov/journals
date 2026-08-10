"use client";

import { Header, Footer } from "@/components/layouts/public";
import { SubscriptionExpiredPage } from "@/components/shared";
import { useJournalDetail } from "@/lib/api/hooks/useJournal";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  const { isSubscriptionExpired, subscriptionExpiredHostname } = useJournalDetail();

  if (isSubscriptionExpired) {
    return <SubscriptionExpiredPage hostname={subscriptionExpiredHostname ?? ""} />;
  }

  return (
    <div className="bg-[#F4F4F4]">
      <Header />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </div>
  );
}
