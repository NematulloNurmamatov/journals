"use client";
import { useState } from "react";
import scopusLogo from "@/assets/image/scopus.png";
import wosLogo from "@/assets/image/web.png";
import { ProfilePageTitle } from "@/components/layouts/profile/profile-page-title";
import { message } from "antd";
import { useTranslation } from "@/contexts/TranslationContext";
import { useUpdateResearchMetric } from "@/lib/api/hooks";
import { UserProfileData } from "@/types/user-type/userProfileType";

// Imported sub-components
import { MetricCard } from "./MetricCard";
import { MetricEditDialog } from "./MetricEditDialog";

interface ResearchMetricsProps {
  userData: UserProfileData;
}

export function ResearchMetrics({ userData }: ResearchMetricsProps) {
  const { t } = useTranslation();
  const updateMetric = useUpdateResearchMetric();
  const [editingMetric, setEditingMetric] = useState<{
    source: string;
    label: string;
    hIndex: number;
    url: string;
  } | null>(null);

  const scopus = userData.research_metrics?.find((m) => m.source === "SCOPUS");
  const wos = userData.research_metrics?.find((m) => m.source === "WOS");

  const handleOpenModal = (source: string, label: string, currentMetric?: any) => {
    setEditingMetric({
      source,
      label,
      hIndex: currentMetric?.h_index || 0,
      url: currentMetric?.profile_url || "",
    });
  };

  const handleSave = async () => {
    if (!editingMetric) return;

    try {
      await updateMetric.mutateAsync({
        h_index: editingMetric.hIndex,
        profile_url: editingMetric.url,
        source: editingMetric.source,
      });
      message.success(t("profile.personalInfo.updateSuccess"));
      setEditingMetric(null);
    } catch (error) {
      message.error(t("profile.personalInfo.updateError"));
    }
  };

  return (
    <div className="space-y-6">
      <ProfilePageTitle title="H-Index Scopus va WoS" />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <MetricCard
          logo={scopusLogo}
          sourceName="Scopus"
          hIndex={scopus?.h_index || 0}
          url={scopus?.profile_url}
          onEdit={() => handleOpenModal("SCOPUS", "SCOPUS", scopus)}
        />
        <MetricCard
          logo={wosLogo}
          sourceName="Web of Science"
          hIndex={wos?.h_index || 0}
          url={wos?.profile_url}
          onEdit={() => handleOpenModal("WOS", "WoS", wos)}
        />
      </div>

      <MetricEditDialog
        isOpen={!!editingMetric}
        onOpenChange={(open) => !open && setEditingMetric(null)}
        metric={editingMetric}
        onMetricChange={setEditingMetric}
        onSave={handleSave}
        isLoading={updateMetric.isPending}
        t={t}
      />
    </div>
  );
}
