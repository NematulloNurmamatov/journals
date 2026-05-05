"use client";

import { ProfilePageTitle } from "@/components/layouts/profile/profile-page-title";
import TableComponent from "@/components/table/TableComponent";
import { CoAuthor } from "@/types";
import { ColumnsType } from "antd/es/table";
import { useTranslation } from "@/contexts/TranslationContext";

export interface CoAuthorsTableProps {
  coAuthors: CoAuthor[];
}

export function CoAuthorsTable({ coAuthors }: CoAuthorsTableProps) {
  const { t } = useTranslation();
  const columns: ColumnsType<CoAuthor> = [
    {
      title: t("common.no"),
      dataIndex: "id",
      key: "id",
      width: 50,
      render: (_: unknown, __: CoAuthor, index: number) => index + 1,
    },
    {
      title: t("common.fullName"),
      dataIndex: "full_name",
      key: "full_name",
      width: 350,
      render: (text) => <span className="font-medium text-zinc-700 uppercase">{text}</span>,
    },
    {
      title: t("applicant.scienceId").replace(":", ""),
      dataIndex: "science_id",
      key: "science_id",
      width: 150,
    },
    {
      title: t("applicant.organization"),
      key: "organization",
      render: (_, record) => (
        <span className="uppercase">{record.job?.organization_name ?? "—"}</span>
      ),
    },
    {
      title: t("applicant.position"),
      key: "position",
      width: 150,
      render: (_, record) => record.job?.position_name ?? "—",
    },
    {
      title: t("applicant.educationLevel"),
      key: "degree",
      width: 150,
      render: (_, record) => record.user?.academic_degree ?? "—",
    },
  ];

  return (
    <div className="space-y-2 md:space-y-4">
      <ProfilePageTitle title={t("applications.coAuthors")} />

      <div className="hidden overflow-hidden border md:block">
        <TableComponent
          columns={columns}
          data={coAuthors}
          isLoading={false}
          showPagination={false}
          scroll={{ x: 800 }}
        />
      </div>

      <div className="space-y-4 md:hidden">
        {coAuthors?.length > 0 &&
          coAuthors?.map((author) => (
            <div key={author.id} className="space-y-3 border border-zinc-200 bg-white p-4">
              <div className="flex items-start justify-between">
                <span className="rounded bg-zinc-100 px-2 py-1 text-xs text-zinc-500">
                  #{author.id}
                </span>
                <span className="text-brand text-sm font-semibold">
                  {author.user?.academic_degree ?? "—"}
                </span>
              </div>

              <div>
                <h4 className="text-brand mb-1 text-sm font-medium uppercase">
                  {author.full_name}
                </h4>
                <p className="text-xs text-zinc-500">
                  {t("applicant.scienceId")}{" "}
                  <span className="text-primary font-medium">{author.science_id}</span>
                </p>
              </div>

              <div className="space-y-2 border-t border-zinc-100 pt-3">
                <div>
                  <p className="text-xs text-zinc-400">{t("applicant.organization")}</p>
                  <p className="text-sm text-zinc-700 uppercase">
                    {author.job?.organization_name ?? "—"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-400">{t("applicant.position")}</p>
                  <p className="text-sm text-zinc-700">{author.job?.position_name ?? "—"}</p>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
