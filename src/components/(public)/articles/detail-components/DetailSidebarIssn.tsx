import React from "react";
import { Article } from "@/types";
import { useTranslation } from "@/contexts/TranslationContext";
import { buildDoiUrl, buildRoiUrl } from "@/utils";

interface IssnItemProps {
  label: string;
  value: string | null;
  href?: string;
}

const IssnItem = ({ label, value, href }: IssnItemProps) => {
  const { t } = useTranslation();
  return (
    <div className="group relative">
      <div className="relative ml-2 -skew-x-10 border-y border-r border-zinc-100 bg-white px-4 py-2.5 shadow-[4px_4px_10px_rgba(0,0,0,0.05)] transition-transform hover:translate-x-1 sm:px-6 sm:py-4 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex skew-x-10 items-center justify-between gap-2">
          <span className="text-sm text-zinc-600 sm:text-lg dark:text-zinc-400">{label}:</span>
          {value ? (
            href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand text-sm font-semibold break-all underline sm:text-base"
              >
                {value}
              </a>
            ) : (
              <span className="text-brand text-sm font-semibold break-all sm:text-base">
                {value}
              </span>
            )
          ) : (
            <span className="text-sm text-zinc-400 sm:text-base dark:text-zinc-500">
              {t("articles.detail.notAvailable")}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

interface DetailSidebarIssnProps {
  article: Article;
}

export const DetailSidebarIssn: React.FC<DetailSidebarIssnProps> = ({ article }) => {
  // slib-ui dagidek: API bo'sh kod ham, to'liq URL ham qaytarishi mumkin —
  // `build*Url` ikkalasini ham to'liq havolaga keltiradi va o'shani ko'rsatadi.
  const roiUrl = buildRoiUrl(article.roi);
  const doiUrl = buildDoiUrl(article.doi);

  const issnData: IssnItemProps[] = [
    {
      label: "ROI",
      value: roiUrl || null,
      href: roiUrl || undefined,
    },
    {
      label: "DOI",
      value: doiUrl || null,
      href: doiUrl || undefined,
    },
    {
      label: "ISSN",
      value: article.journal?.issn ?? null,
    },
    {
      label: "ISSN Online",
      value: article.journal?.issn_online ?? null,
    },
  ];

  return (
    <div className="space-y-4">
      {issnData.map((item, index) => (
        <IssnItem key={index} label={item.label} value={item.value} href={item.href} />
      ))}
    </div>
  );
};
