"use client";

import { User } from "lucide-react";
import { ImagePreview, Skeleton } from "@/components/shared";
import { useTranslation } from "@/contexts/TranslationContext";
import { useChiefEditor, useEditorialBoard, useSecretary } from "@/lib/api/hooks";

interface BoardPerson {
  id: number | string;
  full_name: string;
  science_id?: string;
  photo?: string;
  badge?: string;
}

/**
 * "Tahririyat kengashi" — the editor-in-chief first, then the secretaries and the rest of
 * the board, each group behind its own label chip.
 *
 * Three endpoints feed it (`/chief-editor`, `/secretary`, `/journal-editorial/list`); a
 * group with no people simply does not render, so a journal that only filled in a chief
 * editor still looks finished.
 */
export function ProEditorialBoard({ journalId }: { journalId?: number }) {
  const { t } = useTranslation();

  const { data: chiefResponse, isLoading: chiefLoading } = useChiefEditor(journalId);
  const { data: secretaryResponse, isLoading: secretaryLoading } = useSecretary(journalId);
  const { data: boardResponse, isLoading: boardLoading } = useEditorialBoard(journalId, {
    page: 1,
    page_size: 24,
  });

  const isLoading = chiefLoading || secretaryLoading || boardLoading;

  const chiefEditors: BoardPerson[] = (chiefResponse?.data ?? []).map((person) => ({
    ...person,
    badge: t("pro.board.chiefEditor"),
  }));
  const secretaries: BoardPerson[] = secretaryResponse?.data ?? [];
  const members: BoardPerson[] = (boardResponse?.data?.items ?? []).map((member) => ({
    id: member.id,
    full_name: member.full_name,
    science_id: member.science_id,
    photo: member.photo,
    badge: member.role_title || undefined,
  }));

  const groups = [
    { label: t("pro.board.chiefEditor"), people: chiefEditors, showBadge: true },
    { label: t("pro.board.secretary"), people: secretaries, showBadge: false },
    { label: t("pro.board.member"), people: members, showBadge: false },
  ].filter((group) => group.people.length > 0);

  if (!isLoading && groups.length === 0) {
    return null;
  }

  return (
    <section className="bg-pro-bg py-12 lg:py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <h2 className="font-ibm-sans-condensed text-pro-action text-2xl font-semibold lg:text-3xl">
          {t("pro.board.title")}
        </h2>

        {isLoading ? (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} className="h-64 w-full" />
            ))}
          </div>
        ) : (
          <div className="mt-6 space-y-8">
            {groups.map((group, index) => (
              <div key={group.label} className="space-y-4">
                {/* The first group is the chief editor; its role is on the card itself. */}
                {index > 0 && (
                  <span className="font-ibm-sans text-pro-action inline-block rounded-lg bg-[#DCE6F7] px-3 py-1.5 text-sm font-semibold">
                    {group.label}
                  </span>
                )}

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {group.people.map((person) => (
                    <BoardCard key={`${group.label}-${person.id}`} person={person} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function BoardCard({ person }: { person: BoardPerson }) {
  return (
    <article className="bg-pro-layer flex flex-col gap-4 rounded-xl p-5 shadow-sm">
      <div className="h-31 w-31 overflow-hidden rounded-lg bg-zinc-100">
        <ImagePreview
          src={person.photo}
          alt={person.full_name}
          className="h-full! w-full! object-cover"
          rootClassName="h-full! w-full!"
          width="100%"
          height="100%"
          fallback={
            <div className="flex h-full w-full items-center justify-center bg-zinc-100">
              <User className="h-10 w-10 text-zinc-400" />
            </div>
          }
        />
      </div>

      <div className="space-y-1.5">
        <h3 className="font-ibm-sans text-pro-action text-base leading-snug font-medium">
          {person.full_name}
        </h3>
        {person.science_id && (
          <p className="font-ibm-sans text-sm text-zinc-500">{person.science_id}</p>
        )}
        {person.badge && (
          <span className="font-ibm-sans mt-1 inline-block rounded-md bg-zinc-100 px-2.5 py-1 text-xs text-zinc-600">
            {person.badge}
          </span>
        )}
      </div>
    </article>
  );
}
