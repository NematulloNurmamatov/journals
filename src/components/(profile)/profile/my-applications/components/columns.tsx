import { useMemo } from "react";
import type { ColumnsType } from "antd/es/table";
import { TableHeaderText } from "@/components/table";
import { cn } from "@/lib/utils";

export interface Application {
  id: number;
  title: string;
  date: string;
  status: {
    stage: string;
    detail: string;
    color: string;
  };
}

interface UseColumnsProps {
  t: (key: string) => string;
  pagination?: {
    page: number;
    pageSize: number;
    total: number;
  };
}

export const useColumns = ({ t, pagination }: UseColumnsProps): ColumnsType<Application> => {
  return useMemo(
    () => [
      {
        title: <TableHeaderText text={t("myApplications.table.number")} />,
        dataIndex: "id",
        key: "id",
        width: 30,
        render: (_: unknown, __: unknown, index: number) => {
          if (pagination) {
            const pageIndex = (pagination.page - 1) * pagination.pageSize;
            return pageIndex + index + 1;
          }
          return index + 1;
        },
      },
      {
        title: <TableHeaderText text={t("myApplications.table.articleName")} />,
        dataIndex: "title",
        key: "title",
        width: 400,
        render: (text: string) => <span className="font-medium text-zinc-700">{text}</span>,
      },
      {
        title: <TableHeaderText text={t("myApplications.table.submittedDate")} />,
        dataIndex: "date",
        key: "date",
        width: 200,
        render: (text: string) => <span className="text-zinc-500">{text}</span>,
      },
      {
        title: <TableHeaderText text={t("myApplications.table.status")} />,
        key: "status",
        width: 200,
        render: (_, record: Application) => (
          <div className="flex flex-col">
            <span className="font-medium text-zinc-700">{record.status.stage}</span>
            <span className={cn("text-xs font-medium", record.status.color)}>
              {record.status.detail}
            </span>
          </div>
        ),
      },
    ],
    [pagination, t],
  );
};
