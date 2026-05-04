"use client";

import { User, Building2, Briefcase } from "lucide-react";
import { ProfilePageTitle } from "@/components/layouts/profile/profile-page-title";
import { useUserProfile } from "@/lib/api";
import { useTranslation } from "@/contexts/TranslationContext";

export function ApplicantInfo() {
  const { t } = useTranslation();
  const { data: userProfile } = useUserProfile();
  return (
    <div className="space-y-2 md:space-y-4">
      <ProfilePageTitle title={t("applications.submitter")} />

      <div className="bg-brand-foreground border-t-2 p-4">
        <div className="flex flex-col items-start gap-6 md:flex-row">
          <div className="flex w-full shrink-0 items-center justify-center md:w-auto">
            <div className="border-primary relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border bg-white">
              <User className="text-primary h-10 w-10" />
            </div>
          </div>

          <div className="w-full flex-1">
            <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-2">
              <div className="space-y-2 text-center md:text-left">
                <h4 className="text-brand text-lg leading-tight font-semibold uppercase">
                  {userProfile?.data?.full_name}
                </h4>
                <div className="text-brand/70 flex flex-col items-center justify-center gap-1 text-sm md:flex-row md:items-start md:justify-start md:gap-4">
                  <div className="flex items-center gap-1">
                    <span>{t("applicant.scienceId")}</span>
                    <span className="text-primary font-semibold">
                      {userProfile?.data?.science_id}
                    </span>
                  </div>
                </div>
                <div className="text-brand/70 flex flex-wrap items-center justify-center gap-3 text-sm md:justify-start">
                  {userProfile?.data?.academic_degree && (
                    <div className="flex items-center gap-1">
                      <span>{t("applicant.educationLevel")}</span>
                      <span className="text-primary font-semibold">
                        {userProfile?.data?.academic_degree}
                      </span>
                    </div>
                  )}
                  {userProfile?.data?.academic_title && (
                    <div className="flex items-center gap-1">
                      <span>{t("applicant.academicTitle")}</span>
                      <span className="text-primary font-semibold">
                        {userProfile?.data?.academic_title}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="border-brand/20 space-y-3 border-t border-dashed pt-2 md:border-t-0 md:pt-0 md:pl-6">
                <div className="flex items-start gap-3">
                  <Building2 className="text-primary mt-0.5 h-5 w-5 shrink-0" />
                  <span className="text-brand text-sm font-medium">
                    {userProfile?.data?.job?.organization_name}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Briefcase className="text-primary h-5 w-5 shrink-0" />
                  <span className="text-brand text-sm font-medium">
                    {userProfile?.data?.job?.position_name}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
