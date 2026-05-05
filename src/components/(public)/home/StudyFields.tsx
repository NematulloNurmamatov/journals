"use client";

import { useState } from "react";
import { Modal } from "antd";
import { SectionHeader } from "@/components/shared";
import { Tag } from "@/components/ui/Tag";
import { StudyField } from "@/types";
import { useTranslation } from "@/contexts/TranslationContext";
import { getLocalizedContent } from "@/utils/formatters";

interface StudyFieldsProps {
  studyFields: StudyField[];
}

export function StudyFields({ studyFields }: StudyFieldsProps) {
  const { t, locale } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!studyFields.length) return null;

  // Flatten study fields to include children if they exist
  const allFields = studyFields.reduce((acc: StudyField[], field) => {
    acc.push(field);
    if (field.children && field.children.length > 0) {
      acc.push(...field.children);
    }
    return acc;
  }, []);

  const MAX_DISPLAY = 10;
  const hasMore = allFields.length > MAX_DISPLAY;
  const displayedFields = allFields.slice(0, MAX_DISPLAY);

  return (
    <section className="pb-4 sm:pb-5">
      <SectionHeader title={t("articles.detail.studyFields")} />

      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
        {displayedFields.map((area) => (
          <Tag key={area.id}>{getLocalizedContent(area.name, locale)}</Tag>
        ))}

        {hasMore && (
          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex cursor-pointer items-center justify-center rounded-full bg-zinc-100 px-3 py-1 text-[13px] font-medium text-zinc-600 transition-colors hover:bg-zinc-200 hover:text-zinc-900 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700 dark:hover:text-zinc-100"
          >
            +{allFields.length - MAX_DISPLAY} ta
          </button>
        )}
      </div>

      <Modal
        title={<span className="text-lg font-semibold">{t("articles.detail.studyFields")}</span>}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
        width={700}
        destroyOnHidden
        centered
      >
        <div className="mt-4 max-h-[60vh] space-y-6 overflow-y-auto pr-2">
          {studyFields.map((parent) => (
            <div
              key={parent.id}
              className="border-b border-zinc-100 pb-4 last:border-0 last:pb-0 dark:border-zinc-800"
            >
              <h4 className="mb-3 text-[15px] font-semibold text-zinc-800 dark:text-zinc-200">
                {getLocalizedContent(parent.name, locale)}
              </h4>
              <div className="flex flex-wrap gap-2">
                {!parent.children || parent.children.length === 0 ? (
                  <Tag key={`self-${parent.id}`}>{getLocalizedContent(parent.name, locale)}</Tag>
                ) : (
                  parent.children.map((child) => (
                    <Tag key={child.id}>{getLocalizedContent(child.name, locale)}</Tag>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      </Modal>
    </section>
  );
}
