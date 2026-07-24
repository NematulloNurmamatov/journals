"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/utils";
import { useTranslation } from "@/contexts/TranslationContext";
import { getAboutNavItems } from "./aboutNav";

export function AboutSidebar() {
  const pathname = usePathname();
  const { t } = useTranslation();
  const items = getAboutNavItems(t);

  return (
    <aside className="lg:w-64 lg:shrink-0">
      <nav className="flex gap-1 overflow-x-auto border border-zinc-200 bg-white p-2 lg:sticky lg:top-24 lg:flex-col lg:overflow-visible">
        {items.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "font-ibm-sans px-4 py-3 text-lg whitespace-nowrap transition-colors",
                isActive
                  ? "bg-primary/10 text-primary font-semibold"
                  : "text-zinc-600 hover:bg-zinc-100",
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
