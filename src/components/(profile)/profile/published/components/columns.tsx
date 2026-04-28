import { useMemo } from "react";
import type { ColumnsType } from "antd/es/table";
import { TableHeaderText, TableText } from "@/components/table";
import { fullDateFormat } from "@/utils/dateFormats";
import { getLocalizedContent } from "@/utils/formatters";
import type { Article } from "@/types";

interface UseColumnsProps {
  locale: string;
  pagination: {
    page: number;
    pageSize: number;
    total: number;
  };
  onTitleClick: (id: number) => void;
}

export const useColumns = ({
  locale,
  pagination,
  onTitleClick,
}: UseColumnsProps): ColumnsType<Article> => {
  return useMemo(
    () => [
      {
        title: <TableHeaderText text="№" />,
        key: "index",
        width: 30,
        render: (_, __, index) => (pagination.page - 1) * pagination.pageSize + index + 1,
      },
      {
        title: <TableHeaderText text="Maqola nomi" />,
        key: "name",
        width: 360,
        render: (_, record) => (
          <TableText
            text={getLocalizedContent(record.name, locale, "-")}
            className="uppercase"
            onClick={() => onTitleClick(record.id)}
          />
        ),
      },
      {
        title: <TableHeaderText text="Jurnal" />,
        key: "journal",
        width: 240,
        render: (_, record) => (
          <TableText text={getLocalizedContent(record.journal?.name, locale, "-")} disabled />
        ),
      },
      {
        title: <TableHeaderText text="Fan yo'nalishi" />,
        key: "study_fields",
        width: 320,
        render: (_, record) => {
          const fields = record.study_fields ?? [];
          if (fields.length === 0) return <TableText text="-" disabled />;
          return (
            <div className="flex flex-col gap-1">
              {fields.map((f) => (
                <TableText key={f.id} text={getLocalizedContent(f.name, locale, "-")} disabled />
              ))}
            </div>
          );
        },
      },
      {
        title: <TableHeaderText text="Yuborilgan sana" />,
        dataIndex: "publication_date",
        key: "publication_date",
        width: 160,
        render: (date: string) => <TableText text={date ? fullDateFormat(date) : "-"} disabled />,
      },
    ],
    [locale, pagination.page, pagination.pageSize, onTitleClick],
  );
};
