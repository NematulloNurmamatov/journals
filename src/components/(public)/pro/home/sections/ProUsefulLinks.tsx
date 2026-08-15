"use client";

import React from "react";
import {
  ArrowUpRight,
  Award,
  BookMarked,
  ChevronLeft,
  ChevronRight,
  Database,
  ExternalLink,
  FolderOpen,
  Globe,
  GraduationCap,
  Network,
  Settings,
  Sparkles,
  Table,
  User,
} from "lucide-react";
import { cn } from "@/utils";
import { useTranslation } from "@/contexts/TranslationContext";
import type { JournalDetail } from "@/types";

type CardIcon = typeof Globe;

/** The wash every card fades into on hover. No card wears it by default. */
const PRO_GRADIENT = "linear-gradient(90deg, #143A6C 0%, #0B78C4 100%)";

interface LinkCard {
  key: string;
  title: string;
  subtitle?: string;
  href: string;
  icon: CardIcon;
}

/**
 * The publishing services every journal on the platform links out to. Used to fill the rail
 * when the journal record itself carries no `indexing` entries — these are links to the
 * services' own sites, not a claim that this journal is listed in them. An `indexing` entry
 * with a matching name replaces the default, so a journal that really is in DOAJ links to
 * its own DOAJ page.
 */
const DEFAULT_SERVICES: { key: string; title: string; href: string; icon: CardIcon }[] = [
  { key: "crossref", title: "Crossref", href: "https://www.crossref.org", icon: Globe },
  { key: "orcid", title: "ORCID", href: "https://orcid.org", icon: User },
  { key: "doaj", title: "DOAJ", href: "https://doaj.org", icon: FolderOpen },
  { key: "scopus", title: "Scopus", href: "https://www.scopus.com", icon: Table },
  { key: "wos", title: "Web of Science", href: "https://www.webofscience.com", icon: Award },
  {
    key: "scholar",
    title: "Google Scholar",
    href: "https://scholar.google.com",
    icon: GraduationCap,
  },
  { key: "openaire", title: "OpenAIRE", href: "https://www.openaire.eu", icon: Network },
  { key: "issn", title: "ISSN Portal", href: "https://portal.issn.org", icon: BookMarked },
  {
    key: "semanticscholar",
    title: "Semantic Scholar",
    href: "https://www.semanticscholar.org",
    icon: Sparkles,
  },
  { key: "lens", title: "Lens.org", href: "https://www.lens.org", icon: Database },
];

/**
 * "Jurnal bog'langan tizimlar va foydali havolalar" — a horizontal rail with arrow controls
 * and a page indicator.
 *
 * The rail scrolls one viewport-width at a time; the dashes bottom-left show which page you
 * are on and jump to it when clicked, and both are driven by the rail's own scroll position,
 * so dragging or a trackpad swipe keeps them in sync.
 */
export function ProUsefulLinks({ journal }: { journal?: JournalDetail }) {
  const { t } = useTranslation();
  const railRef = React.useRef<HTMLDivElement>(null);
  const [pageCount, setPageCount] = React.useState(1);
  const [page, setPage] = React.useState(0);

  const indexingCards: LinkCard[] = (journal?.indexing ?? [])
    .filter((entry) => entry?.indexing && entry?.url)
    .map((entry) => ({
      key: `indexing-${entry.id}`,
      title: entry.indexing,
      href: entry.url,
      icon:
        DEFAULT_SERVICES.find((s) => s.title.toLowerCase() === entry.indexing.toLowerCase())
          ?.icon ?? ExternalLink,
    }));

  const usedTitles = new Set(indexingCards.map((card) => card.title.toLowerCase()));
  const fallbackCards: LinkCard[] = DEFAULT_SERVICES.filter(
    (service) => !usedTitles.has(service.title.toLowerCase()),
  ).map((service) => ({
    ...service,
    subtitle: t(`pro.links.services.${service.key}`),
  }));

  const cards: LinkCard[] = [
    ...(journal?.website
      ? [
          {
            key: "website",
            title: t("pro.links.website"),
            subtitle: t("pro.links.websiteSubtitle"),
            href: journal.website,
            icon: Settings,
          },
        ]
      : []),
    ...indexingCards,
    ...fallbackCards,
  ];

  const measure = React.useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    setPageCount(Math.max(1, Math.ceil(rail.scrollWidth / rail.clientWidth)));
    setPage(Math.round(rail.scrollLeft / rail.clientWidth));
  }, []);

  React.useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    measure();
    const handleScroll = () => setPage(Math.round(rail.scrollLeft / rail.clientWidth));

    rail.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      rail.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", measure);
    };
  }, [measure, cards.length]);

  const goToPage = (index: number) => {
    const rail = railRef.current;
    if (!rail) return;
    const target = Math.min(Math.max(index, 0), pageCount - 1);
    rail.scrollTo({ left: target * rail.clientWidth, behavior: "smooth" });
  };

  /** Arrow keys move the rail a full page, the way the buttons do. */
  const handleRailKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    goToPage(page + (event.key === "ArrowRight" ? 1 : -1));
  };

  if (cards.length === 0) {
    return null;
  }

  return (
    <section className="bg-pro-layer py-12 lg:py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-ibm-sans text-xs font-semibold tracking-widest text-amber-500 uppercase">
              {t("pro.links.label")}
            </p>
            <h2 className="font-ibm-sans-condensed text-pro-action mt-1 text-2xl font-semibold lg:text-3xl">
              {t("pro.links.title")}
            </h2>
            <p className="font-ibm-sans mt-2 text-sm leading-relaxed text-zinc-600">
              {t("pro.links.subtitle")}
            </p>
          </div>

          {journal?.website && (
            <a
              href={journal.website}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ibm-sans bg-pro-action flex w-fit shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              {t("pro.links.all")}
              <ArrowUpRight size={16} />
            </a>
          )}
        </div>

        <div
          ref={railRef}
          role="region"
          aria-label={t("pro.links.title")}
          tabIndex={0}
          onKeyDown={handleRailKeyDown}
          className="focus-visible:ring-pro-action/30 mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto rounded-2xl pb-2 [scrollbar-width:none] focus-visible:ring-2 focus-visible:outline-none [&::-webkit-scrollbar]:hidden"
        >
          {cards.map((card) => (
            <a
              key={card.key}
              href={card.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-pro-bg text-pro-action relative flex h-80 w-72 shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl p-6 focus-visible:outline-none sm:w-80"
            >
              {/*
                Every card starts light and identical; the gradient only exists on hover.
                It sits in its own layer and cross-fades in, because a background gradient
                itself cannot be transitioned. The card never moves.
              */}
              <span
                aria-hidden
                style={{ backgroundImage: PRO_GRADIENT }}
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
              />

              <card.icon
                size={26}
                className="text-pro-action relative transition-colors duration-500 ease-out group-hover:text-white group-focus-visible:text-white motion-reduce:transition-none"
              />

              <div className="relative">
                <h3 className="font-ibm-sans-condensed text-2xl font-medium transition-colors duration-500 ease-out group-hover:text-white group-focus-visible:text-white motion-reduce:transition-none">
                  {card.title}
                </h3>

                {card.subtitle && (
                  <p className="font-ibm-sans mt-1 text-sm text-zinc-500 transition-colors duration-500 ease-out group-hover:text-white/70 group-focus-visible:text-white/70 motion-reduce:transition-none">
                    {card.subtitle}
                  </p>
                )}

                {/*
                  A white circle that widens into the "Batafsil" pill. The label's max-width
                  and margin animate (width: auto cannot), so the pill fills out smoothly
                  instead of jumping.
                */}
                <span className="font-ibm-sans text-pro-action mt-6 inline-flex h-9 items-center rounded-full bg-white px-2.5 text-sm font-medium transition-[padding] duration-500 ease-out group-hover:px-4 group-focus-visible:px-4 motion-reduce:transition-none">
                  <span className="mr-0 max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-500 ease-out group-hover:mr-1.5 group-hover:max-w-32 group-hover:opacity-100 group-focus-visible:mr-1.5 group-focus-visible:max-w-32 group-focus-visible:opacity-100 motion-reduce:transition-none">
                    {t("pro.links.more")}
                  </span>
                  <ExternalLink size={14} className="shrink-0" />
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5">
            {Array.from({ length: pageCount }).map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => goToPage(index)}
                aria-label={`${index + 1}`}
                aria-current={index === page}
                className={cn(
                  "h-1 rounded-full transition-all",
                  index === page ? "bg-pro-action w-8" : "w-4 bg-zinc-300 hover:bg-zinc-400",
                )}
              />
            ))}
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => goToPage(page - 1)}
              disabled={page === 0}
              aria-label={t("pro.links.prev")}
              className="text-pro-action flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 transition-colors hover:bg-zinc-50 disabled:cursor-not-allowed disabled:text-zinc-300 disabled:hover:bg-transparent"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => goToPage(page + 1)}
              disabled={page >= pageCount - 1}
              aria-label={t("pro.links.next")}
              className="text-pro-action flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 transition-colors hover:bg-zinc-50 disabled:cursor-not-allowed disabled:text-zinc-300 disabled:hover:bg-transparent"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
