import { useMemo } from "react";
import type { ColumnsType } from "antd/es/table";
import { User } from "lucide-react";
import { AuthorDetail } from "@/types";
import { TableHeaderText, TableText } from "@/components/table";
import { ImagePreview } from "@/components/shared";
import { useTranslation } from "@/contexts/TranslationContext";

const AuthorAvatarFallback = () => (
  <div className="flex h-full w-full items-center justify-center bg-gray-100">
    <User className="h-6 w-6 text-zinc-400" />
  </div>
);

interface UseColumnsProps {
  pagination: {
    page: number;
    pageSize: number;
    total: number;
  };
}

export const useColumns = ({ pagination }: UseColumnsProps): ColumnsType<AuthorDetail> => {
  const { t } = useTranslation();
  return useMemo(
    () => [
      {
        title: <TableHeaderText text="№" />,
        width: 50,
        align: "center",
        render: (_: unknown, __: unknown, index: number) => {
          const pageIndex = (pagination.page - 1) * pagination.pageSize;
          return (
            <span className="font-ibm-mono text-xs text-zinc-500">{pageIndex + index + 1}</span>
          );
        },
      },
      {
        title: <TableHeaderText text={t("authors.columns.fullName")} />,
        dataIndex: "full_name",
        key: "full_name",
        width: 250,
        render: (_: string, record: AuthorDetail) => (
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="border-ice-blue relative flex h-[50px] w-[50px] shrink-0 scale-90 items-center justify-center overflow-hidden rounded-full border bg-white sm:scale-100">
              <ImagePreview
                src={record.photo || ""}
                alt={record.full_name}
                className="!h-full !w-full object-contain"
                fallback={<AuthorAvatarFallback />}
              />
            </div>
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-[13px] font-semibold text-zinc-900 sm:text-sm dark:text-zinc-100">
                {record.full_name}
              </span>
              <span className="font-ibm-mono text-[11px] text-zinc-400 uppercase md:hidden">
                ID: {record.science_id || "-"}
              </span>
            </div>
          </div>
        ),
      },
      {
        title: <TableHeaderText text="Science ID" />,
        dataIndex: "science_id",
        key: "science_id",
        width: 140,
        responsive: ["md", "lg", "xl", "xxl"],
        render: (science_id: string | null) => (
          <TableText text={science_id || "-"} disabled className="font-ibm-mono text-[13px]" />
        ),
      },
      {
        title: <TableHeaderText text={t("authors.columns.articles")} />,
        dataIndex: "article_count",
        key: "article_count",
        width: 100,
        align: "center",
        responsive: ["sm", "md", "lg", "xl", "xxl"],
        render: (count: number) => (
          <span className="text-brand inline-flex min-w-[32px] items-center justify-center rounded bg-zinc-100 px-2 py-0.5 text-[12px] font-medium dark:bg-zinc-800 dark:text-emerald-400">
            {count || 0}
          </span>
        ),
      },
      {
        title: <TableHeaderText text={t("authors.columns.rating")} />,
        dataIndex: "research_metrics",
        key: "rating",
        width: 100,
        align: "center",
        responsive: ["lg", "xl", "xxl"],
        render: () => {
          return (
            <div className="flex justify-center text-center">
              <TableText text={"-"} disabled />
            </div>
          );
        },
      },
      {
        title: <TableHeaderText text={t("authors.columns.academicTitle")} />,
        dataIndex: "academic_title",
        key: "academic_title",
        width: 180,
        responsive: ["md", "lg", "xl", "xxl"],
        render: (title: string | null, record: AuthorDetail) => (
          <TableText
            text={title || record.academic_degree || "-"}
            disabled
            className="text-[13px]"
          />
        ),
      },
    ],
    [pagination],
  );
};
