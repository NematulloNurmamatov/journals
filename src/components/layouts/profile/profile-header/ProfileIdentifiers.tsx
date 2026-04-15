"use client";

import { useState } from "react";
import { message } from "antd";
import { UserProfileData } from "@/types/user-type/userProfileType";
import { formatOrcidId, getOrcidProfileRedirectUri } from "@/lib/utils";
import { GradientButton } from "@/components/ui";
import { authService } from "@/lib/api/services";
import { useTranslation } from "@/contexts/TranslationContext";

interface ProfileIdentifiersProps {
  userData: UserProfileData;
}

export function ProfileIdentifiers({ userData }: ProfileIdentifiersProps) {
  const { t } = useTranslation();
  const [isOrcidLoading, setIsOrcidLoading] = useState(false);

  const scienceId = userData.science_id || "N/A";
  const hasOrcid = Boolean(userData.orcid_id?.trim());
  const orcidId = hasOrcid ? formatOrcidId(userData.orcid_id) : "N/A";

  const handleConnectOrcid = async () => {
    const redirectUri = getOrcidProfileRedirectUri();
    if (!redirectUri) return;

    setIsOrcidLoading(true);
    try {
      const res = await authService.getOrcidAuthorizeUrl(redirectUri);
      const uri = res.data?.authorize_uri;
      if (!uri) {
        message.error(t("profile.orcidAuthorizeError"));
        return;
      }
      window.location.assign(uri);
    } catch {
      message.error(t("profile.orcidAuthorizeError"));
    } finally {
      setIsOrcidLoading(false);
    }
  };

  return (
    <div className="flex w-full flex-col justify-between gap-2 md:h-20 md:w-auto md:gap-0 md:pl-0 lg:h-25">
      <div className="flex items-center justify-between gap-2 text-sm md:justify-end md:gap-2.5 md:text-base">
        <span className="font-medium whitespace-nowrap text-black">Science ID:</span>
        <span className="bg-primary/5 text-primary px-2 py-1 text-xs font-medium md:p-2 md:text-sm lg:text-base">
          {scienceId}
        </span>
      </div>
      <div className="flex flex-col items-stretch gap-2 text-sm sm:flex-row sm:items-center sm:justify-end md:gap-2.5 md:text-base">
        <span className="font-medium whitespace-nowrap text-black">Orcid ID:</span>
        {hasOrcid ? (
          <span className="bg-primary/10 text-primary px-2 py-1 text-xs font-normal md:p-2 md:text-sm lg:text-base">
            {orcidId}
          </span>
        ) : (
          <GradientButton
            type="button"
            variant="solid"
            showArrow
            isLoading={isOrcidLoading}
            disabled={isOrcidLoading}
            onClick={handleConnectOrcid}
            className="h-9 min-h-9 shrink-0 px-3 text-xs md:h-10 md:px-4 md:text-sm"
          >
            {t("profile.connectOrcid")}
          </GradientButton>
        )}
      </div>
    </div>
  );
}
