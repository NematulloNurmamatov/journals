"use client";

import { Header, Footer } from "@/components/layouts/public";
import { SubscriptionGate } from "@/components/shared";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <SubscriptionGate>
      <div className="bg-[#F4F4F4]">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </div>
    </SubscriptionGate>
  );
}
