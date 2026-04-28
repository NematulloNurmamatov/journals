import { useMemo } from "react";
import type { ColumnsType } from "antd/es/table";
import { TableHeaderText } from "@/components/table";
import { StatusBadge } from "@/components";

export interface Application {
  id: number;
  title: string;
  date: string;
  status: {
    stage: number;
    status: number;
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
        render: (_: unknown, record: Application) => {
          if (record.status == null) {
            return <span className="text-base font-normal text-gray-500">-</span>;
          }
          return <StatusBadge stage={record.status.stage} status={record.status.status} />;
        },
      },
    ],
    [pagination, t],
  );
};
