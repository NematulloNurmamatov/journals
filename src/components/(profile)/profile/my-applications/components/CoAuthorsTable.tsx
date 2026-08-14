"use client";

import { useMemo } from "react";
import { ProfilePageTitle } from "@/components/layouts/profile/profile-page-title";
import TableComponent from "@/components/table/TableComponent";
import { CoAuthor, CoAuthorWithAffiliation } from "@/types";
import { ColumnsType } from "antd/es/table";
import { useTranslation } from "@/contexts/TranslationContext";

export interface CoAuthorsTableProps {
  coAuthors: CoAuthor[];
  /** Tashkilot va lavozim shu ro'yxatdan olinadi — `co_authors` da `job` yo'q. */
  affiliations?: CoAuthorWithAffiliation[];
}

export function CoAuthorsTable({ coAuthors, affiliations }: CoAuthorsTableProps) {
  const { t } = useTranslation();

  // author_id bo'yicha tashkilot + lavozim.
  const affiliationByAuthorId = useMemo(() => {
    const map = new Map<number, CoAuthorWithAffiliation>();
    (affiliations || []).forEach((aff) => map.set(aff.author_id, aff));
    return map;
  }, [affiliations]);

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
        <span className="uppercase">
          {affiliationByAuthorId.get(record.id)?.organization_name ?? "—"}
        </span>
      ),
    },
    {
      title: t("applicant.position"),
      key: "position",
      width: 150,
      render: (_, record) => affiliationByAuthorId.get(record.id)?.position_name ?? "—",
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
                    {affiliationByAuthorId.get(author.id)?.organization_name ?? "—"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-400">{t("applicant.position")}</p>
                  <p className="text-sm text-zinc-700">
                    {affiliationByAuthorId.get(author.id)?.position_name ?? "—"}
                  </p>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
