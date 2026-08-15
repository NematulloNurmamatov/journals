"use client";

import React from "react";
import Image from "next/image";
import journalCover from "@/assets/image/img/journal cover.png";
import { SubmitArticleButton } from "@/components/shared";
import { Icon } from "@/components/ui";
import { SearchOverlay } from "@/components/layouts/public/header/SearchOverlay";
import { useTranslation } from "@/contexts/TranslationContext";
import { useEditions } from "@/lib/api/hooks";
import { getLocalizedContent } from "@/utils/formatters";
import { yearFormat } from "@/utils/dateFormats";
import { ArticleAccess } from "@/constants/enums";
import type { JournalDetail } from "@/types";

interface ProHeroProps {
  journal?: JournalDetail;
}

/**
 * Pro hero: a looping video backdrop with the journal cover on the left, and the journal's
 * identity, the submit call to action and the search box on the right.
 *
 * The video is served from `public/video/hero.mp4` rather than imported from `src/assets`,
 * because Next only turns imports into asset URLs for images — a video import would need a
 * webpack rule, and a static file streams better anyway.
 *
 * Deliberately not the classic `HeroContent`: that one is painted white to sit on top of
 * the classic banner image, so on this backdrop it renders invisible.
 */
export function ProHero({ journal }: ProHeroProps) {
  const { t, locale } = useTranslation();
  const [isSearchOpen, setIsSearchOpen] = React.useState(false);

  const { data: editionsResponse } = useEditions(journal?.id, { page: 1, page_size: 1 });
  const latestEdition = editionsResponse?.data?.items?.[0];

  const journalName = journal?.name ? getLocalizedContent(journal.name, locale) : "-";
  const publisherName = journal?.publisher?.name;
  const isSubmissionOpen = journal?.submission_access === ArticleAccess.OPEN;
  const currentIssue = latestEdition
    ? [latestEdition.name, latestEdition.number && `№${latestEdition.number}`]
        .filter(Boolean)
        .join(" · ") || yearFormat(latestEdition.published_at)
    : undefined;

  return (
    <section className="relative flex overflow-hidden lg:h-190">
      {/*
        The blur sits on the video itself, not on the tint above it as a `backdrop-filter`:
        Chrome promotes video to its own compositing layer, and a backdrop filter over that
        layer is unreliable — it renders unblurred in most builds. `scale-105` hides the
        soft, semi-transparent edge that blurring leaves around the frame.
      */}
      <video
        className="absolute inset-0 h-full w-full scale-105 object-cover blur-xs"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden
      >
        <source src="/video/hero.mp4" type="video/mp4" />
      </video>

      {/* Tint over the footage so the dark text keeps its contrast on every frame. */}
      <span
        aria-hidden
        style={{ backgroundImage: "linear-gradient(225deg, #C3CDD8 0%, #C3CDD8 100%)" }}
        className="pointer-events-none absolute inset-0 opacity-50"
      />

      <div className="relative container mx-auto flex w-full items-center px-4 py-10 lg:px-8 lg:py-14">
        <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-[476px_1fr] lg:gap-14">
          <Image
            src={journalCover}
            alt={journalName}
            priority
            className="mx-auto !w-[476px] lg:mx-0 lg:w-full"
          />

          <div className="flex flex-col justify-center gap-5">
            <div className="border-pro-action flex flex-col gap-4 border-l-5 pl-4 lg:gap-5 lg:pl-5">
              <h1 className="text-pro-text-primary text-[28px] leading-9 font-bold sm:text-[34px] sm:leading-11 lg:text-[48px] lg:leading-12.5">
                {journalName}
              </h1>

              {publisherName && (
                <p className="text-pro-text-primary text-[16px] leading-6 lg:text-[20px] lg:leading-7">
                  {t("journal.info.publisherLabel")} {publisherName}
                </p>
              )}

              {currentIssue && (
                <p className="text-pro-text-primary flex items-center gap-2 text-[16px] leading-6 lg:text-[20px] lg:leading-7">
                  <Icon name="calendar" size={30} />
                  {t("pro.hero.currentIssue")}: {currentIssue}
                </p>
              )}

              <p className="text-pro-text-primary flex flex-wrap items-center gap-2 text-[16px] leading-6 lg:text-[20px] lg:leading-7">
                <Icon name={isSubmissionOpen ? "unlock" : "lock"} size={30} />
                {t("pro.hero.submissionAccess")}:
                <span className="bg-pro-layer text-pro-text-primary flex h-7.5 min-w-14.5 items-center justify-center rounded-md px-2 py-1 text-center text-[16px] leading-5.5">
                  {isSubmissionOpen ? t("pro.hero.accessOpen") : t("pro.hero.accessClosed")}
                </span>
              </p>
            </div>
            {/* The width and the shell styling belong on the container span — the inner
                button only fills it, or the flex column stretches the button full width. */}
            <SubmitArticleButton
              disabled={!isSubmissionOpen}
              variant="solid"
              containerClassName="mt-10 bg-pro-action pro-button-primary h-13 w-43.5 self-start rounded-[10px]"
              className="h-13! w-full rounded-[10px] text-[16px] leading-5.5"
            />

            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="border-pro-border-subtle bg-pro-layer mt-10 flex h-21.5 w-full max-w-231 items-center gap-5 rounded-4xl border p-5 text-left"
            >
              <Icon name="search" size={28} className="text-pro-text-primary" />
              <span className="text-pro-text-placeholder flex-1 truncate text-[16px] leading-6 lg:text-[20px] lg:leading-7">
                {t("pro.hero.searchPlaceholder")}
              </span>
              <span className="border-pro-border-subtle text-pro-text-primary hidden shrink-0 rounded-xl border px-4 py-2.5 text-[16px] leading-5.5 sm:inline-block">
                {t("header.search")}
              </span>
            </button>
          </div>
        </div>
      </div>

      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </section>
  );
}
