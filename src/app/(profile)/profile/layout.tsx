"use client";

import { Suspense, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { TokenService } from "@/utils";
import { OrcidConnectHandler, ProfileHeader, ProfileSidebar } from "@/components/layouts";

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  const { isLoading } = useAuth();
  const router = useRouter();
  const isAuthenticated = TokenService.isAuthenticated();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/");
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading || !isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-950">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#004953] border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="bg-[#F4F4F4]">
      <div className="container mx-auto min-h-screen">
        <Suspense fallback={null}>
          <OrcidConnectHandler />
        </Suspense>
        <ProfileHeader />
        <div className="flex flex-col lg:grid lg:grid-cols-4">
          <div className="lg:col-span-1">
            <ProfileSidebar />
          </div>
          <main className="w-full py-5 pb-20 pl-5 lg:col-span-3 lg:pb-5">{children}</main>
        </div>
      </div>
    </div>
  );
}
