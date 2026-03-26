"use client";

import { useEffect, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
// import { authService } from "@/lib/api/services/auth.service";
// import { TokenService } from "@/utils";

function CallbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const code = searchParams.get("code");
  const calledRef = useRef(false);

  useEffect(() => {
    if (!code) {
      if (!calledRef.current) {
        // router.push('/login?error=no_code');
      }
      return;
    }

    if (calledRef.current) return;
    calledRef.current = true;

    const handleLogin = async () => {
      // ── OAuth callback (eski tizim — comment qilindi) ────────────────────────
      // try {
      //   const response = await authService.authLogin({ code });
      //   if (response.access) {
      //     TokenService.setTokens(response.access, response.refresh);
      //     window.location.href = "/";
      //   } else {
      //     router.push("/?error=auth_failed");
      //   }
      // } catch (error) {
      //   console.error("Callback login error:", error);
      //   router.push("/?error=server_error");
      // }
      // ────────────────────────────────────────────────────────────────────────

      // Yangi Phone+OTP tizimida OAuth callback ishlatilmaydi
      router.push("/");
    };

    handleLogin();
  }, [code, router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-950">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
        <p className="font-medium text-zinc-600 dark:text-zinc-400">Tizimga kirilmoqda...</p>
      </div>
    </div>
  );
}

export default function AuthCallbackPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-950">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
        </div>
      }
    >
      <CallbackContent />
    </Suspense>
  );
}
