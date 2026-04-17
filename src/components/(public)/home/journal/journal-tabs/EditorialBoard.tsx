"use client";

import Image from "next/image";
import { useState } from "react";
import { User as UserIcon } from "lucide-react";
import { JournalDetail, ChiefEditor } from "@/types";
import { useChiefEditor, useSecretary } from "@/lib/api/hooks/useJournal";
import { useTranslation } from "@/contexts/TranslationContext";
import { FILE_URL } from "@/constants";

interface PersonCardProps {
  person: ChiefEditor;
}

function PersonCard({ person }: PersonCardProps) {
  const [imgError, setImgError] = useState(false);

  // Use same URL logic as UserProfileDropdown
  const photo = person.photo;
  const avatarUrl = photo ? (photo.startsWith("http") ? photo : FILE_URL + photo) : null;

  return (
    <div className="group flex items-center gap-4 py-3">
      <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-800/50">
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
        <h3 className="font-ibm-sans text-[17px] leading-tight font-semibold text-zinc-900 dark:text-zinc-100">
          {person.full_name}
        </h3>
        <p className="font-ibm-sans mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          ScienceID:{" "}
          <a
            href={`https://scienceweb.uz/profile/${person.science_id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-medium hover:underline"
          >
            {person.science_id}
          </a>
        </p>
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

  const chiefEditor = chiefEditorData?.data?.[0];
  const secretary = secretaryData?.data?.[0];

  if (isChiefLoading || isSecretaryLoading) {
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
      {chiefEditor && (
        <section className="mb-10">
          <h2 className="font-ibm-sans mb-4 text-[22px] font-semibold text-zinc-900 dark:text-zinc-100">
            {t("journal.editorial.chiefEditor")}
          </h2>
          <PersonCard person={chiefEditor} />
        </section>
      )}

      {secretary && (
        <section>
          <h2 className="font-ibm-sans mb-4 text-[22px] font-semibold text-zinc-900 dark:text-zinc-100">
            {t("journal.editorial.secretary")}
          </h2>
          <PersonCard person={secretary} />
        </section>
      )}

      {!chiefEditor && !secretary && (
        <p className="py-10 text-center text-zinc-500">{t("common.noData")}</p>
      )}
    </div>
  );
}
