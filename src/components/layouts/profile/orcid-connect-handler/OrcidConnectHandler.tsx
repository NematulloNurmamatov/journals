"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { message } from "antd";
import { useQueryClient } from "@tanstack/react-query";
import { authService } from "@/lib/api/services";
import { userKeys } from "@/lib/api/hooks/useUser";
import { getOrcidProfileRedirectUri } from "@/lib/utils";
import { useTranslation } from "@/contexts/TranslationContext";

const orcidConnectByCode = new Map<string, Promise<void>>();

export function OrcidConnectHandler() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const { t } = useTranslation();
  const code = searchParams.get("code") ?? undefined;

  useEffect(() => {
    if (!code) return;

    let promise = orcidConnectByCode.get(code);
    if (!promise) {
      promise = (async () => {
        const redirectUri = getOrcidProfileRedirectUri();
        try {
          await authService.connectOrcid({ code, redirect_uri: redirectUri });
          await queryClient.invalidateQueries({ queryKey: userKeys.profile() });
          message.success(t("profile.orcidConnectSuccess"));
        } catch {
          message.error(t("profile.orcidConnectError"));
        } finally {
          orcidConnectByCode.delete(code);
          router.replace("/profile");
        }
      })();
      orcidConnectByCode.set(code, promise);
    }
  }, [code, router, queryClient, t]);

  return null;
}
