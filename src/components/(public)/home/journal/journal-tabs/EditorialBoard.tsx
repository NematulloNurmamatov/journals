"use client";

import Image from "next/image";
import { useState } from "react";
import { User as UserIcon, Copy, Check } from "lucide-react";
import { JournalDetail, EditorialBoardMember } from "@/types";
import { useEditorialBoard } from "@/lib/api/hooks/useJournal";
import { useTranslation } from "@/contexts/TranslationContext";
import { buildFileUrl } from "@/utils";

interface EditorialStaffCardProps {
  person: EditorialBoardMember;
}

function EditorialStaffCard({ person }: EditorialStaffCardProps) {
  const [imgError, setImgError] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(person.science_id ?? "");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const avatarUrl = buildFileUrl(person.photo);

  return (
    <div className="group flex items-center gap-4 py-3">
      <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden border border-zinc-200 bg-zinc-50">
        {avatarUrl && !imgError ? (
          <Image
            src={avatarUrl}
            alt={person.full_name}
            fill
            className="object-contain"
            onError={() => setImgError(true)}
          />
        ) : (
          <UserIcon className="text-primary/50 h-6 w-6" />
        )}
      </div>
      <div className="flex flex-col">
        <h3 className="font-ibm-sans text-[17px] leading-tight font-semibold text-zinc-900">
          {person.full_name}
        </h3>
        {person.science_id && (
          <div className="font-ibm-sans mt-1 flex items-center gap-1.5 text-sm text-zinc-500">
            <span>ScienceID:</span>
            <span className="text-primary font-medium">{person.science_id}</span>
            <button
              onClick={handleCopy}
              className="hover:text-primary transition-colors focus:outline-none"
              title="Copy ScienceID"
            >
              {copied ? (
                <Check size={14} className="text-emerald-500" />
              ) : (
                <Copy size={14} className="text-zinc-400 hover:text-zinc-600" />
              )}
            </button>
          </div>
        )}
        {(person.workplace || person.position) && (
          <p className="font-ibm-sans mt-1 text-sm text-zinc-500">
            {[person.workplace, person.position].filter(Boolean).join(", ")}
          </p>
        )}
      </div>
    </div>
  );
}

interface EditorialBoardProps {
  journal?: JournalDetail;
}

export function EditorialBoard({ journal }: EditorialBoardProps) {
  const { t } = useTranslation();
  const journalId = journal?.id;

  const { data: editorialBoardData, isLoading: isEditorialBoardLoading } =
    useEditorialBoard(journalId);

  const editorialStaff = editorialBoardData?.data?.items || [];

  const editorialStaffByRole = editorialStaff.reduce<Map<string, EditorialBoardMember[]>>(
    (groups, person) => {
      const roleTitle = person.role_title || "";
      const existing = groups.get(roleTitle);
      if (existing) {
        existing.push(person);
      } else {
        groups.set(roleTitle, [person]);
      }
      return groups;
    },
    new Map(),
  );

  if (isEditorialBoardLoading) {
    return (
      <div className="bg-brand-foreground animate-pulse space-y-8 border border-zinc-100 p-4 sm:p-6 lg:p-8">
        <div className="mb-4 h-8 w-48 rounded bg-zinc-200" />
        <div className="flex gap-4">
          <div className="h-16 w-16 rounded-full bg-zinc-200" />
          <div className="space-y-2">
            <div className="h-5 w-64 rounded bg-zinc-200" />
            <div className="h-4 w-32 rounded bg-zinc-200" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-brand-foreground border border-zinc-100 p-4 sm:p-6 lg:p-8 dark:border-zinc-800 dark:bg-zinc-900">
      {Array.from(editorialStaffByRole.entries()).map(([roleTitle, members], index) => (
        <section
          key={roleTitle || `role-${index}`}
          className={index < editorialStaffByRole.size - 1 ? "mb-10" : ""}
        >
          <h2 className="font-ibm-sans mb-2 text-[22px] font-semibold">
            {roleTitle.charAt(0).toUpperCase() + roleTitle.slice(1).toLowerCase()}
          </h2>
          {members.map((person) => (
            <EditorialStaffCard key={person.id} person={person} />
          ))}
        </section>
      ))}

      {!editorialStaff.length && (
        <p className="py-10 text-center text-zinc-500">{t("common.noData")}</p>
      )}
    </div>
  );
}
