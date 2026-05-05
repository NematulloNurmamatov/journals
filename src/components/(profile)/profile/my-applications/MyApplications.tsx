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
import { useAppSelector } from "@/redux";
import { getJournalId } from "@/redux/selectors/useJournalSelector";
import { UserApplication } from "@/types/article-type/userApplicationType";

export function MyApplications() {
  const router = useRouter();
  const { locale, t } = useTranslation();
  const journalId = useAppSelector(getJournalId);
  const [params, setParams] = useState({ page: 1, page_size: 10 });

  const { data, isLoading } = useMyApplications({
    ...params,
    journal_id: journalId || undefined,
  });

  const pagination = {
    page: params.page,
    pageSize: params.page_size,
    total: data?.data?.total || 0,
  };

  const columns = useColumns({ t, pagination });

  const applications =
    data?.data?.items?.map((item: UserApplication) => {
      const title =
        item.article?.name?.[locale as "uz" | "ru" | "en"] ||
        item.article?.name?.uz ||
        t("applications.untitledArticle");

      return {
        id: item.id,
        title,
        date: item.article?.publication_date
          ? fullDateTimeFormat(item.article.publication_date)
          : "-",
        status: {
          stage: item.current_stage?.stage ?? 0,
          status: item.current_stage?.status ?? 0,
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
