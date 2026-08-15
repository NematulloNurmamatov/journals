"use client";

import { useJournalVariant } from "@/lib/api/hooks";
import { variantRegistry, type VariantSlots } from "./registry";
import type { HomeProps } from "../home/Home";

/**
 * Components of the current journal's design variant.
 *
 * Use the `Variant*` wrappers below from routes: they are client components, so the route
 * files stay server components and can keep passing server-rendered nodes (the hero
 * banner) down as props.
 *
 * Known limitation: the variant is only known after `/journal-config` resolves on the
 * client, so a pro domain paints the classic shell for the first few hundred milliseconds
 * on a cold load. Locally that never happens — `NEXT_PUBLIC_JOURNAL_TYPE` is inlined at
 * build time and applies from the first render. The real fix is resolving the config
 * server-side from the request Host in the root layout; do that before pro goes live on
 * its own domain.
 */
export function useVariantSlots(): VariantSlots {
  return variantRegistry[useJournalVariant()];
}

export function VariantHeader() {
  const { Header } = useVariantSlots();
  return <Header />;
}

export function VariantFooter() {
  const { Footer } = useVariantSlots();
  return <Footer />;
}

export function VariantHome(props: HomeProps) {
  const { Home } = useVariantSlots();
  return <Home {...props} />;
}
