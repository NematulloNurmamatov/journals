import type { ComponentType } from "react";
import type { JournalType } from "@/types";
import { Header as ClassicHeader, Footer as ClassicFooter } from "@/components/layouts/public";
import ClassicHome, { type HomeProps } from "../home/Home";
import { ProHeader, ProFooter, ProHome } from "../pro";

/**
 * The pieces of the public site that a design variant may replace. Everything not listed
 * here is shared by all variants — keep it that way for as long as the designs allow, and
 * only promote a component to a slot once the two designs genuinely differ in it.
 */
export interface VariantSlots {
  Header: ComponentType;
  Footer: ComponentType;
  Home: ComponentType<HomeProps>;
}

/**
 * Typed as `Record<JournalType, …>` on purpose: adding a variant to `JournalType`
 * (src/types/journal-type/journalType.ts) fails the build here until it has a full set of
 * slots, so a half-wired variant can never reach production.
 *
 * The classic slots point at the components where they already live rather than a
 * `classic/` folder — moving 50-odd files would rewrite imports across the app and lose
 * `git blame` for no behavioural gain. Move them if and when classic starts diverging.
 */
export const variantRegistry: Record<JournalType, VariantSlots> = {
  classic: {
    Header: ClassicHeader,
    Footer: ClassicFooter,
    Home: ClassicHome,
  },
  pro: {
    Header: ProHeader,
    Footer: ProFooter,
    Home: ProHome,
  },
};
