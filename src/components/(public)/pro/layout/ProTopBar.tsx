"use client";

import { LogIn, Search } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useTranslation } from "@/contexts/TranslationContext";
import { useJournalDetail } from "@/lib/api/hooks/useJournal";
import { LanguageSwitcher, NotificationDropdown, UserProfileDropdown } from "@/components/shared";

/**
 * ISSN chips on the left, search / language / account on the right.
 *
 * The three controls follow the design spec — 38px tall, 10px radius, 1px
 * `--pro-border-subtle` hairline — and sit centred in a 60px white bar. The language
 * switcher is the shared component with its own height, padding and grey fill overridden
 * here, so classic keeps its styling untouched.
 */
export function ProTopBar({ onSearchOpen }: { onSearchOpen: () => void }) {
  const { t } = useTranslation();
  const { isAuthenticated, openLoginModal } = useAuth();
  const { data: journalResponse } = useJournalDetail();

  const journal = journalResponse?.data?.journal;
  const issnChips = [
    journal?.issn_online && { label: t("pro.topBar.onlineIssn"), value: journal.issn_online },
    journal?.issn && { label: t("pro.topBar.printIssn"), value: journal.issn },
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <div className=" hidden  bg-white md:block">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex h-15 items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {issnChips.map((chip) => (
              <span
                key={chip.label}
                className="font-ibm-sans bg-pro-layer-03 text-pro-text-secondary rounded-md px-2 py-1 text-sm"
              >
                {chip.label}: {chip.value}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onSearchOpen}
              className="border-pro-border-subtle flex h-9.5 w-40.5 items-center gap-1 rounded-[10px] border bg-white px-2 text-left transition-colors hover:border-zinc-300"
            >
              <Search size={18} className="text-pro-text-primary shrink-0" />
              <span className="font-ibm-sans truncate text-[14px] leading-5 tracking-[0.16px] text-zinc-400">
                {t("common.search")}...
              </span>
            </button>

            <div className="border-pro-border-subtle flex h-9.5 w-25.75 items-center justify-center rounded-[10px] border bg-white">
              <LanguageSwitcher
                iconClassName="text-pro-text-primary"
                className="text-pro-text-primary h-9! gap-1! bg-transparent! px-2! py-0! hover:bg-transparent! [&>span]:text-[14px] [&>span]:leading-5 [&>span]:font-normal [&>span]:tracking-[0.16px]"
              />
            </div>

            {isAuthenticated && <NotificationDropdown />}

            {isAuthenticated ? (
              <UserProfileDropdown />
            ) : (
              <button
                type="button"
                onClick={() => openLoginModal()}
                className="font-ibm-sans bg-pro-action flex h-9.5 items-center gap-1 rounded-[10px] px-4 text-[16px] leading-5.5 font-normal text-white transition-opacity hover:opacity-90"
              >
                {t("pro.topBar.login")}
                <LogIn size={18} className="shrink-0" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
