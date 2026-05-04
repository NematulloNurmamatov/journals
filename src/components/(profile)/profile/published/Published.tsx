"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

import { ProfilePageTitle } from "@/components/layouts/profile/profile-page-title";
import { Input } from "@/components/ui/input";
import TableComponent from "@/components/table/TableComponent";
import { useAuthorArticles } from "@/lib/api/hooks/useArticle";
import { useJournalConfig } from "@/lib/api/hooks/useJournal";
import { useUserProfile } from "@/lib/api/hooks/useUser";
import { useTranslation } from "@/contexts/TranslationContext";
import type { Article } from "@/types";
import { useColumns } from "./components";

const PAGE_SIZE = 10;
const SEARCH_DEBOUNCE_MS = 400;

export function Published() {
  const router = useRouter();
  const { locale, t } = useTranslation();
  const { journalId } = useJournalConfig();
  const { data: userProfile } = useUserProfile();
  const scienceId = userProfile?.data?.science_id;

  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [params, setParams] = useState({ page: 1, page_size: PAGE_SIZE });

  useEffect(() => {
    if (searchQuery === debouncedSearch) return;
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setParams((prev) => ({ ...prev, page: 1 }));
    }, SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [searchQuery, debouncedSearch]);

  const { data, isLoading } = useAuthorArticles(scienceId, {
    ...params,
    search: debouncedSearch.trim() || undefined,
    journal_id: journalId ?? undefined,
  });

  const pagination = {
    page: params.page,
    pageSize: params.page_size,
    total: data?.data?.total || 0,
  };

  const onTitleClick = useCallback((id: number) => router.push(`/articles/${id}`), [router]);

  const columns = useColumns({ locale, pagination, onTitleClick, t });

  return (
    <div className="space-y-5">
      <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
        <ProfilePageTitle title={t("published.publishedTitle")} />
        <div className="relative w-full md:w-80">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t("published.searchPlaceholder")}
            className="border-zinc-200 bg-white pl-9"
          />
        </div>
      </div>
      <div className="overflow-hidden border">
        <TableComponent<Article>
          columns={columns}
          data={data?.data?.items ?? []}
          isLoading={isLoading}
          pagination={pagination}
          setPage={(page) => setParams((prev) => ({ ...prev, page }))}
          setPageSize={(page_size) => setParams((prev) => ({ ...prev, page_size }))}
          tableClassName="w-full"
        />
      </div>
    </div>
  );
}
