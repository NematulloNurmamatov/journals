"use client";
import Image, { StaticImageData } from "next/image";
import { Plus, ExternalLink } from "lucide-react";
import { GradientButton } from "@/components/ui";
import { useTranslation } from "@/contexts/TranslationContext";
import Link from "next/link";

interface MetricCardProps {
  logo: StaticImageData;
  sourceName: string;
  hIndex: number;
  url?: string;
  onEdit: () => void;
}

export const MetricCard = ({ logo, sourceName, hIndex, url, onEdit }: MetricCardProps) => {
  const { t } = useTranslation();

  return (
    <div className="bg-brand-foreground relative overflow-hidden border border-zinc-100">
      <div className="flex">
        <div className="relative h-40 w-40 shrink-0 bg-white p-4">
          <Image src={logo} alt={sourceName} fill className="object-contain p-4" />
        </div>
        <div className="flex flex-col justify-center space-y-2 p-6">
          <p className="text-sm font-medium tracking-wider text-zinc-400 uppercase">{sourceName}</p>
          <div className="flex items-baseline gap-2">
            <span className="text-brand text-4xl font-bold">{hIndex}</span>
            <span className="text-sm font-medium text-zinc-500">{t("personalInfo.hIndex")}</span>
          </div>

          <div className="pt-1">
            {url ? (
              <Link
                href={url}
                target="_blank"
                className="flex items-center gap-1.5 text-xs font-medium text-blue-600 transition-colors hover:text-blue-700"
              >
                {t("personalInfo.profile")} <ExternalLink className="h-3 w-3" />
              </Link>
            ) : (
              <span className="text-xs font-medium text-zinc-400">
                {t("profile.personalInfo.urlNotFound")}
              </span>
            )}
          </div>

          <div className="absolute right-4 bottom-4">
            <GradientButton
              variant="ghost"
              className="h-10 w-10 rounded-full p-0 hover:bg-zinc-100"
              onClick={onEdit}
            >
              <Plus className="h-6 w-6 text-blue-500" />
            </GradientButton>
          </div>
        </div>
      </div>
    </div>
  );
};
