import { useMemo } from "react";
import type { ColumnsType } from "antd/es/table";
import { AuthorDetail } from "@/types";
import { TableHeaderText, TableText, TableImage } from "@/components/table";

interface UseColumnsProps {
  pagination: {
    page: number;
    pageSize: number;
    total: number;
  };
}

export const useColumns = ({ pagination }: UseColumnsProps): ColumnsType<AuthorDetail> => {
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
        title: <TableHeaderText text="F.I.O" />,
        dataIndex: "full_name",
        key: "full_name",
        width: 250,
        render: (_: string, record: AuthorDetail) => (
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="shrink-0 scale-90 sm:scale-100">
              <TableImage image={record.photo || ""} alt={record.full_name} />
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
        render: (science_id: string | null) => (
          <TableText text={science_id || "-"} disabled className="font-ibm-mono text-[13px]" />
        ),
      },
      {
        title: <TableHeaderText text="Maqolalar" />,
        dataIndex: "article_count",
        key: "article_count",
        width: 100,
        align: "center",
        render: (count: number) => (
          <span className="text-brand inline-flex min-w-[32px] items-center justify-center rounded bg-zinc-100 px-2 py-0.5 text-[12px] font-medium dark:bg-zinc-800 dark:text-emerald-400">
            {count || 0}
          </span>
        ),
      },
      {
        title: <TableHeaderText text="Reyting" />,
        dataIndex: "research_metrics",
        key: "rating",
        width: 100,
        align: "center",
        render: () => {
          return (
            <div className="flex justify-center text-center">
              <TableText text={"-"} disabled />
            </div>
          );
        },
      },
      {
        title: <TableHeaderText text="Unvoni" />,
        dataIndex: "academic_title",
        key: "academic_title",
        width: 180,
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
