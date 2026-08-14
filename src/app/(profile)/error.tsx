"use client";

import { useEffect } from "react";
import { AppErrorFallback } from "@/components/shared";

export default function ProfileError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Profile page error:", error);
  }, [error]);

  return <AppErrorFallback error={error} onReset={reset} />;
}
