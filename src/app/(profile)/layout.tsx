"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { TokenService } from "@/utils";
import { Footer, Header } from "@/components/layouts";
import { SubscriptionGate } from "@/components/shared";

export default function RootProfileLayout({ children }: { children: React.ReactNode }) {
  const { isLoading } = useAuth();
  const router = useRouter();
  const isAuthenticated = TokenService.isAuthenticated();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !isLoading && !isAuthenticated) {
      router.push("/");
    }
  }, [mounted, isLoading, isAuthenticated, router]);

  // Handle server-side rendering or initial hydration match
  const content =
    !mounted || isLoading || !isAuthenticated ? (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-950">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#004953] border-t-transparent" />
      </div>
    ) : (
      <div className="bg-[#F4F4F4]">
        <Header />
        <main className="container mx-auto min-h-screen p-3 md:p-5 lg:p-0">{children}</main>
        <Footer />
      </div>
    );

  // To'siq eng tashqarida: obuna tugagan bo'lsa auth spinneri ham ko'rsatilmaydi.
  return <SubscriptionGate>{content}</SubscriptionGate>;
}
