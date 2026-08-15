"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { useJournalDetail } from "@/lib/api/hooks/useJournal";
import { useTranslation } from "@/contexts/TranslationContext";
import { formatPhoneNumber, getLocalizedContent } from "@/utils/formatters";
import { SOCIAL_LINKS } from "@/components/layouts/public/footer-sections/constants";
import { getAboutNavItems } from "@/components/(public)/about/aboutNav";
import { LanguageSwitcher } from "@/components/shared";
import type { JournalSocialNetworks } from "@/types";

/**
 * Pro footer: a dark band with the journal identity and contacts on top, link columns
 * below, and the ISSN / language row at the bottom.
 *
 * Only routes that actually exist are linked — the about pages and the four public list
 * pages — so no column here can 404. It renders on every breakpoint, unlike the classic
 * footer, which is `hidden lg:block`.
 */
export function ProFooter() {
  const { data: journalResponse } = useJournalDetail();
  const { t, locale } = useTranslation();

  const journal = journalResponse?.data?.journal;
  const journalName = journal?.name ? getLocalizedContent(journal.name, locale).toUpperCase() : "-";
  const phone = journal?.phone_number;
  const email = journal?.email;
  const address = journal?.address?.address;
  const socials = journal?.social_networks;
  const activeSocials = SOCIAL_LINKS.filter(
    (social) => !!socials?.[social.key as keyof JournalSocialNetworks],
  );

  const aboutLinks = getAboutNavItems(t);
  const pageLinks = [
    { label: t("footer.pageLinks.articles"), href: "/articles" },
    { label: t("footer.pageLinks.editions"), href: "/editions" },
    { label: t("footer.pageLinks.authors"), href: "/authors" },
    { label: t("footer.pageLinks.news"), href: "/news" },
  ];

  const year = new Date().getFullYear();
  const copyright = t("footer.copyright").replace("{year}", String(year));

  return (
    <footer className="bg-pro-primary text-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col gap-6 border-b border-white/10 py-8 lg:flex-row lg:items-start lg:justify-between">
          <h2 className="font-ibm-sans-condensed max-w-2xl text-base font-bold tracking-wide">
            {journalName}
          </h2>

          <div className="flex flex-col gap-4 sm:flex-row sm:gap-10">
            {phone && (
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-white/40" />
                <div>
                  <p className="font-ibm-sans text-[11px] text-white/40">{t("footer.phone")}</p>
                  <a
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="font-ibm-sans text-sm font-medium text-white transition-colors hover:text-white/70"
                  >
                    {formatPhoneNumber(phone)}
                  </a>
                </div>
              </div>
            )}
            {email && (
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-white/40" />
                <div>
                  <p className="font-ibm-sans text-[11px] text-white/40">{t("footer.email")}</p>
                  <a
                    href={`mailto:${email}`}
                    className="font-ibm-sans text-sm font-medium text-white transition-colors hover:text-white/70"
                  >
                    {email}
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 py-10 sm:grid-cols-2 lg:grid-cols-3">
          <FooterColumn title={t("footer.about")} links={aboutLinks} />
          <FooterColumn title={t("footer.pages")} links={pageLinks} />

          <div className="flex flex-col gap-3">
            <h3 className="font-ibm-sans text-xs font-semibold tracking-widest text-white/50 uppercase">
              {t("footer.address")}
            </h3>
            {address && (
              <p className="font-ibm-sans flex items-start gap-2.5 text-sm leading-relaxed text-white/70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/40" />
                {address}
              </p>
            )}

            {activeSocials.length > 0 && (
              <>
                <h3 className="font-ibm-sans mt-3 text-xs font-semibold tracking-widest text-white/50 uppercase">
                  {t("footer.socials")}
                </h3>
                <div className="flex items-center gap-2.5">
                  {activeSocials.map(({ key, label, icon, bg }) => (
                    <a
                      key={key}
                      href={socials?.[key as keyof JournalSocialNetworks] ?? "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className={`flex h-9 w-9 items-center justify-center rounded-lg ${bg} transition-opacity hover:opacity-80`}
                    >
                      <Image
                        src={icon}
                        alt=""
                        width={18}
                        height={18}
                        className="object-contain brightness-0 invert"
                      />
                    </a>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container mx-auto flex flex-col items-center gap-3 px-4 py-4 lg:flex-row lg:justify-between lg:px-8">
          <p className="font-ibm-sans text-[13px] text-white/40">{copyright}</p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {journal?.issn_online && (
              <span className="font-ibm-sans text-[13px] text-white/40">
                {t("pro.topBar.onlineIssn")}: {journal.issn_online}
              </span>
            )}
            {journal?.issn && (
              <span className="font-ibm-sans text-[13px] text-white/40">
                {t("pro.topBar.printIssn")}: {journal.issn}
              </span>
            )}
            <div className="rounded-md border border-white/15 px-2 py-1">
              <LanguageSwitcher
                iconClassName="text-white/60"
                className="font-ibm-sans text-sm text-white"
                popupAlign="left"
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="font-ibm-sans text-xs font-semibold tracking-widest text-white/50 uppercase">
        {title}
      </h3>
      <ul className="flex flex-col gap-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="font-ibm-sans text-sm text-white/70 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
