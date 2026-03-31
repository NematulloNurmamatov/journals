"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { fullDateTimeFormat } from "@/utils/dateFormats";
import { ProfilePageTitle } from "@/components/layouts/profile/profile-page-title";
import { Input } from "@/components/ui/input";
import TableComponent from "@/components/table/TableComponent";
import { useColumns } from "./components";
import { useMyApplications } from "@/lib/api/hooks";
import { useTranslation } from "@/contexts/TranslationContext";
import { StageLabel, StageStatus, StageType, StatusLabel } from "@/types";

export function MyApplications() {
  const router = useRouter();
  const { locale, t } = useTranslation();
  const [params, setParams] = useState({ page: 1, page_size: 10 });

  const { data, isLoading } = useMyApplications(params);

  const pagination = {
    page: params.page,
    pageSize: params.page_size,
    total: data?.data?.total || 0,
  };

  const columns = useColumns({ t, pagination });

  // Map API items to Application interface
  const applications =
    data?.data?.items?.map((item) => {
      const title =
        item.article?.name?.[locale as "uz" | "ru" | "en"] ||
        item.article?.name?.uz ||
        "Nomsiz maqola";

      const stageMap: Record<number, { title: string; color: string }> = {
        [StageType.Submission]: { title: t(StageLabel.Submission), color: "text-zinc-500" },
        [StageType.TechnicalReview]: {
          title: t(StageLabel.TechnicalReview),
          color: "text-blue-500",
        },
        [StageType.PlagiarismCheck]: {
          title: t(StageLabel.PlagiarismCheck),
          color: "text-orange-500",
        },
        [StageType.Review]: { title: t(StageLabel.Review), color: "text-purple-500" },
        [StageType.Payment]: { title: t(StageLabel.Payment), color: "text-blue-600" },
        [StageType.Final]: { title: t(StageLabel.Final), color: "text-green-600" },
      };

      const currentStageInfo = stageMap[item.current_stage?.stage] || {
        title: t(StageLabel.Unknown),
        color: "text-zinc-500",
      };

      const statusLabels: Record<number, string> = {
        [StageStatus.Pending]: t(StatusLabel.Pending),
        [StageStatus.Completed]: t(StatusLabel.Completed),
        [StageStatus.Rejected]: t(StatusLabel.Rejected),
      };

      return {
        id: item.id,
        title,
        date: item.article?.publication_date
          ? fullDateTimeFormat(item.article.publication_date)
          : "-",
        status: {
          stage: currentStageInfo.title,
          detail: statusLabels[item.current_stage?.status] || "",
          color: currentStageInfo.color,
        },
      };
    }) || [];

  return (
    <div className="space-y-5">
      <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
        <ProfilePageTitle title={t("myApplications.title")} />
        <div className="relative w-full md:w-80">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <Input
            placeholder={t("myApplications.searchPlaceholder")}
            className="border-zinc-200 bg-white pl-9"
          />
        </div>
      </div>

      <div className="overflow-hidden border">
        <TableComponent
          columns={columns}
          data={applications}
          isLoading={isLoading}
          pagination={pagination}
          showPagination={true}
          setPage={(page) => setParams((prev) => ({ ...prev, page }))}
          setPageSize={(page_size) => setParams((prev) => ({ ...prev, page_size }))}
          scroll={{ x: 960 }}
          onRow={(record) => ({
            className: "cursor-pointer hover:bg-zinc-50",
            onClick: () => router.push(`/my-applications/${record.id}`),
          })}
        />
      </div>
    </div>
  );
}
