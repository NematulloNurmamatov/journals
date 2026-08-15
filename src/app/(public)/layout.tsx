"use client";

import { VariantHeader, VariantFooter } from "@/components/(public)/variants";
import { SubscriptionGate } from "@/components/shared";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <SubscriptionGate>
      <div className="bg-[#F4F4F4]">
        <VariantHeader />
        <main className="min-h-screen">{children}</main>
        <VariantFooter />
      </div>
    </SubscriptionGate>
  );
}
