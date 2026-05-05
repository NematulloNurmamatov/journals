"use client";

import Image from "next/image";
import { useState } from "react";
import { User as UserIcon, Copy, Check } from "lucide-react";
import { JournalDetail, ChiefEditor, Reviewer } from "@/types";
import { useChiefEditor, useSecretary, useReviewers } from "@/lib/api/hooks/useJournal";
import { useTranslation } from "@/contexts/TranslationContext";
import { FILE_URL } from "@/constants";

interface PersonCardProps {
  person: ChiefEditor | Reviewer;
}

function PersonCard({ person }: PersonCardProps) {
  const { locale } = useTranslation();
  const [imgError, setImgError] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(person.science_id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Use same URL logic as UserProfileDropdown
  const photo = person.photo;
  const avatarUrl = photo ? (photo.startsWith("http") ? photo : FILE_URL + photo) : null;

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
        {"subjects" in person && person.subjects?.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {person.subjects.map((subject) => (
              <span
                key={subject.id}
                className="bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
              >
                {subject.code} {subject.name[locale as keyof typeof subject.name]}
              </span>
            ))}
          </div>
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

  const { data: chiefEditorData, isLoading: isChiefLoading } = useChiefEditor(journalId);
  const { data: secretaryData, isLoading: isSecretaryLoading } = useSecretary(journalId);
  const { data: reviewersData, isLoading: isReviewersLoading } = useReviewers(journalId);

  const chiefEditor = chiefEditorData?.data || [];
  const secretary = secretaryData?.data || [];
  const reviewers = reviewersData?.data || [];

  if (isChiefLoading || isSecretaryLoading || isReviewersLoading) {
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
      {chiefEditor?.length > 0 && (
        <section className="mb-10">
          <h2 className="font-ibm-sans mb-4 text-[22px] font-semibold text-zinc-900 dark:text-zinc-100">
            {t("journal.editorial.chiefEditor")}
          </h2>
          {chiefEditor.map((person: ChiefEditor) => (
            <PersonCard key={person.id} person={person} />
          ))}
        </section>
      )}

      {secretary?.length > 0 && (
        <section className={reviewers?.length > 0 ? "mb-10" : ""}>
          <h2 className="font-ibm-sans mb-4 text-[22px] font-semibold text-zinc-900 dark:text-zinc-100">
            {t("journal.editorial.secretary")}
          </h2>
          {secretary.map((person: ChiefEditor) => (
            <PersonCard key={person.id} person={person} />
          ))}
        </section>
      )}

      {reviewers?.length > 0 && (
        <section>
          <h2 className="font-ibm-sans mb-4 text-[22px] font-semibold text-zinc-900 dark:text-zinc-100">
            {t("journal.editorial.reviewers")}
          </h2>
          {reviewers.map((person: Reviewer) => (
            <PersonCard key={person.id} person={person} />
          ))}
        </section>
      )}

      {!chiefEditor.length && !secretary.length && !reviewers.length && (
        <p className="py-10 text-center text-zinc-500">{t("common.noData")}</p>
      )}
    </div>
  );
}
