"use client";

import React from "react";
import { cn } from "@/utils";

export interface SectionCardProps {
  /** Lucide (yoki boshqa) ikonka — brend fonli nishon ichida chiziladi. */
  icon?: React.ElementType;
  /** Karta sarlavhasi. */
  title: React.ReactNode;
  /** Sarlavha ostidagi ixtiyoriy izoh. */
  subtitle?: React.ReactNode;
  /** Sarlavha qatorining o'ng tomonidagi ixtiyoriy element. */
  action?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  headerClassName?: string;
}

/**
 * Oq "bo'lim kartasi": ikonka + sarlavha + izoh, ostida mazmun.
 * Uzun formalarni mazmuniy bo'laklarga ajratish uchun.
 */
export const SectionCard: React.FC<SectionCardProps> = ({
  icon: Icon,
  title,
  subtitle,
  action,
  children,
  className,
  headerClassName,
}) => {
  return (
    <div className={cn("border-border bg-card rounded-2xl border p-5 shadow-sm md:p-6", className)}>
      <div
        className={cn(
          "mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
          headerClassName,
        )}
      >
        <div className="flex items-center gap-2.5">
          {Icon && (
            <div className="bg-primary/10 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl">
              <Icon className="text-primary h-5 w-5" />
            </div>
          )}
          <div>
            <h2 className="text-foreground text-base font-bold">{title}</h2>
            {subtitle && <p className="text-muted-foreground text-xs">{subtitle}</p>}
          </div>
        </div>
        {action}
      </div>

      {children}
    </div>
  );
};

export default SectionCard;
