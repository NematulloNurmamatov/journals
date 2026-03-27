"use client";

import { User } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import logo from "@/assets/image/img/bg.png";
import { JournalDetail, ChiefEditor } from "@/types";
import { ConnectedSystems } from "@/components/shared";
import { PRICE_DIVISOR } from "@/constants";
import { useChiefEditor } from "@/lib/api/hooks";
import { useAppSelector } from "@/redux";
import { getJournalId } from "@/redux/selectors/useJournalSelector";

interface JournalSidebarProps {
  journal?: JournalDetail;
}

const ISSNItem = ({ label, value }: { label: string; value: string | number }) => (
  <div className="group relative">
    {/* Gray indicator on the left */}
    <div className="absolute top-1 bottom-1 left-0 z-0 w-2 rounded-s-sm bg-zinc-100" />

    {/* Main slanted container */}
    <div className="bg-brand-foreground relative ml-2 -skew-x-10 border-y border-r border-zinc-100 px-4 py-2.5 shadow-[4px_4px_10px_rgba(0,0,0,0.05)] transition-transform hover:translate-x-1 sm:px-6 sm:py-4">
      {/* Content (counter-skewed to be straight) */}
      <div className="flex skew-x-10 items-center justify-between gap-2">
        <span className="text-sm text-zinc-600 sm:text-lg">{label}:</span>
        <span className="text-brand text-sm font-semibold sm:text-base">{value}</span>
      </div>
    </div>
  </div>
);

const EditorSection = ({
  editor,
  isLoading,
  isError,
}: {
  editor?: ChiefEditor;
  isLoading?: boolean;
  isError?: boolean;
}) => {
  const [imgError, setImgError] = useState(false);
  const photoUrl =
    editor?.photo && !imgError
      ? `${process.env.NEXT_PUBLIC_FILE_URL?.replace(/\/$/, "")}/${editor.photo}`
      : null;

  return (
    <div className="space-y-3">
      <h3 className="text-brand px-1 text-lg font-semibold sm:text-xl">Bosh muharrir</h3>
      <div className="bg-brand-foreground p-4 sm:p-8">
        {isLoading ? (
          <div className="flex animate-pulse flex-row items-center gap-4 lg:flex-col lg:gap-0">
            <div className="h-28 w-20 shrink-0 rounded bg-gray-200 sm:h-40 sm:w-28 lg:mb-4" />
            <div className="h-4 w-32 rounded bg-gray-200" />
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center justify-center p-4 text-center">
            <p className="rounded bg-red-50 p-3 text-sm font-medium text-red-500">
              Ma&apos;lumot yuklashda xatolik
            </p>
          </div>
        ) : editor ? (
          <div className="flex flex-row items-center gap-4 lg:flex-col lg:gap-0">
            <div className="bg-brand-foreground relative h-32 w-24 shrink-0 border border-gray-200 p-1 transition-transform sm:h-36 sm:w-28 lg:mb-6 lg:h-40 lg:w-32">
              {photoUrl ? (
                <div className="relative h-full w-full overflow-hidden">
                  <Image
                    src={photoUrl}
                    alt={editor.full_name}
                    fill
                    className="object-cover"
                    onError={() => setImgError(true)}
                  />
                </div>
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gray-100">
                  <User className="h-10 w-10 text-gray-400 sm:h-12 sm:w-12" />
                </div>
              )}
            </div>

            <div className="flex flex-col lg:items-center">
              <h4 className="text-brand mb-1 text-base leading-tight font-medium sm:text-lg lg:mb-2 lg:text-center lg:text-xl">
                {editor.full_name}
              </h4>

              {editor.science_id && (
                <p className="font-ibm-sans text-brand/60 text-sm font-medium tracking-wide sm:text-base">
                  {editor.science_id}
                </p>
              )}
            </div>
          </div>
        ) : (
          <div className="flex flex-row items-center gap-4 lg:flex-col lg:justify-center lg:gap-0">
            <div className="relative flex h-28 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-cyan-100 bg-[#E0F7FA]/50 sm:h-32 sm:w-24 lg:mb-6">
              <div className="absolute inset-x-0 top-0 h-full origin-top-left -skew-y-3 border-b border-cyan-100 bg-[#E0F7FA]" />
              <User className="text-brand fill-brand relative z-10 h-10 w-10 opacity-80 sm:h-12 sm:w-12" />
            </div>
            <p className="text-brand text-base font-semibold uppercase sm:text-lg lg:text-center">
              Muharrir biriktirilmagan
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export function JournalSidebar({ journal }: JournalSidebarProps) {
  const [coverError, setCoverError] = useState(false);
  const reduxJournalId = useAppSelector(getJournalId);
  const {
    data: response,
    isLoading,
    isError,
  } = useChiefEditor(journal?.id || reduxJournalId || undefined);
  const chiefEditor = response?.data?.[0];

  const coverImage =
    journal?.cover_image_url && !coverError
      ? `${process.env.NEXT_PUBLIC_FILE_URL?.replace(/\/$/, "")}/${journal.cover_image_url}`
      : logo;

  const issnData = [
    { label: "Online ISSN", value: journal?.issn_online || "-" },
    { label: "Print ISSN", value: journal?.issn || "-" },
    {
      label: "Chop etish narxi",
      value: journal?.publishing_price
        ? `${(journal.publishing_price / PRICE_DIVISOR).toLocaleString()} so‘m`
        : "-",
    },
  ];

  return (
    <aside className="w-full shrink-0 space-y-6">
      <div>
        <Image
          src={coverImage}
          alt="journal cover"
          width={400}
          height={600}
          className="w-full object-contain shadow-lg"
          onError={() => setCoverError(true)}
        />
      </div>

      <div className="space-y-4">
        {issnData.map((item, index) => (
          <ISSNItem key={index} label={item.label} value={item.value} />
        ))}
      </div>

      <EditorSection editor={chiefEditor} isLoading={isLoading} isError={isError} />

      <ConnectedSystems />
    </aside>
  );
}
