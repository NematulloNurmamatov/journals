"use client";

import Link from "next/link";
import Image from "next/image";
import { StaticImageData } from "next/image";
import { cn } from "@/utils";
import { useAppSelector } from "@/redux";
import { getJournalDetail } from "@/redux/selectors/useJournalSelector";
import { useTranslation } from "@/contexts/TranslationContext";
import {
  ClarivateLogo,
  CrossrefLogo,
  CyberleninkaLogo,
  ElibraryLogo,
  OrcidLogo,
  ScopusLogo,
  SlibLogo,
} from "@/assets";

const INDEXING_LOGOS: Record<string, { name: string; logo: StaticImageData }> = {
  scopus: { name: "Scopus", logo: ScopusLogo },
  clarivate: { name: "Clarivate Web of Science", logo: ClarivateLogo },
  "web of science": { name: "Clarivate Web of Science", logo: ClarivateLogo },
  wos: { name: "Clarivate Web of Science", logo: ClarivateLogo },
  elibrary: { name: "eLIBRARY.RU", logo: ElibraryLogo },
  "e-library": { name: "eLIBRARY.RU", logo: ElibraryLogo },
  crossref: { name: "Crossref", logo: CrossrefLogo },
  cyberleninka: { name: "CYBERLENINKA", logo: CyberleninkaLogo },
  orcid: { name: "ORCID", logo: OrcidLogo },
};

export function ConnectedSystems() {
  const { t } = useTranslation();
  const journal = useAppSelector(getJournalDetail);
  const indexing = journal?.indexing || [];

  const slibItem = {
    name: "SLIB.UZ",
    href: journal?.id ? `https://slib.uz/journal/${journal.id}` : "https://slib.uz/",
    logo: SlibLogo,
  };

  const matched = indexing
    .map((item) => {
      const key = item.indexing?.trim().toLowerCase();
      const meta = key ? INDEXING_LOGOS[key] : undefined;
      if (!meta) return null;
      return { name: meta.name, logo: meta.logo, href: item.url || "#" };
    })
    .filter((item): item is { name: string; logo: StaticImageData; href: string } => item !== null);

  const items = [slibItem, ...matched];

  return (
    <div className="space-y-3">
      <h3 className="text-brand px-1 text-lg font-semibold">
        {t("journal.sidebar.connectedSystems")}
      </h3>
      <div className="grid grid-cols-1">
        {items.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            target={item.href !== "#" ? "_blank" : undefined}
            rel={item.href !== "#" ? "noopener noreferrer" : undefined}
            className={cn(
              "flex items-center justify-center border p-6 transition-all duration-200",
              "bg-brand-foreground hover:bg-zinc-50",
            )}
          >
            <div className="relative flex h-16 w-40 items-center justify-center">
              <Image src={item.logo} alt={item.name} fill className="scale-200 object-contain" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
