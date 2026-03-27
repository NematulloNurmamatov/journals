"use client";

import React from "react";
import { DatePicker } from "@/components/shared";
import moment from "moment";
import { X } from "lucide-react";

import { ArticleAccess, Language } from "@/constants/enums";
import { useTranslation } from "@/contexts/TranslationContext";
import { useLanguages, useStudyFields } from "@/lib/api/hooks";
import { StudyField } from "@/types";
import { useAppSelector } from "@/redux";
import { getJournalId } from "@/redux/selectors/useJournalSelector";
import { cn } from "@/utils";
import { getLocalizedContent } from "@/utils/formatters";

import { FilterTitle } from "./filters/FilterTitle";
import { CheckboxItem } from "./filters/CheckboxItem";
import { StudyFieldItem } from "./filters/StudyFieldItem";

interface ArticleFiltersProps {
  accessTypes: ArticleAccess[];
  handleAccessTypeToggle: (type: ArticleAccess) => void;
  selectedLangs: (string | number)[];
  handleLangToggle: (lang: string | number) => void;
  dateFrom: string;
  setDateFrom: (val: string) => void;
  dateTo: string;
  setDateTo: (val: string) => void;
  selectedTags: string[];
  toggleTag: (tag: string) => void;
  selectedStudyFields: number[];
  toggleStudyField: (id: number) => void;
  clearFilters: () => void;
  popularTags: string[];
}

export const ArticleFilters: React.FC<ArticleFiltersProps> = ({
  accessTypes,
  handleAccessTypeToggle,
  selectedLangs,
  handleLangToggle,
  selectedStudyFields,
  toggleStudyField,
  dateFrom,
  setDateFrom,
  dateTo,
  setDateTo,
  popularTags,
  selectedTags,
  toggleTag,
  clearFilters,
}) => {
  const { t, locale } = useTranslation();
  const journalId = useAppSelector(getJournalId);
  const { data: studyFieldsRes } = useStudyFields(journalId || undefined);
  const studyFields = studyFieldsRes?.data || [];
  const { data: languagesRes } = useLanguages();
  const languages = languagesRes?.data || [];

  const hasActiveFilters =
    accessTypes.length > 0 ||
    (selectedLangs.length > 0 &&
      !(selectedLangs.length === 1 && selectedLangs[0] === Language.ALL)) ||
    selectedStudyFields.length > 0 ||
    !!dateFrom ||
    !!dateTo ||
    selectedTags.length > 0;

  return (
    <aside className="col-span-2">
      <div className="bg-brand-foreground">
        <div className="flex items-center justify-between border-b p-2.5">
          <h2 className="font-ibm-sans text-brand text-xl font-normal">{t("articles.filter")}</h2>
          <button
            onClick={clearFilters}
            disabled={!hasActiveFilters}
            className={cn(
              "flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-red-500 transition-colors hover:bg-red-50 hover:text-red-700",
              !hasActiveFilters &&
                "cursor-not-allowed opacity-50 hover:bg-transparent hover:text-red-500",
            )}
          >
            <X className="h-4 w-4" />
            {t("articles.clearButton")}
          </button>
        </div>

        <div className="space-y-6 p-2.5">
          {/* Nashr qilish modeli */}
          <div>
            <FilterTitle>{t("articles.accessType")}</FilterTitle>
            <div className="space-y-3">
              {[
                { id: ArticleAccess.OPEN, label: t("articles.accessOptions.open") },
                { id: ArticleAccess.CLOSED, label: t("articles.accessOptions.closed") },
              ].map((type) => (
                <CheckboxItem
                  key={type.id}
                  label={type.label}
                  isSelected={accessTypes.includes(type.id)}
                  onClick={() => handleAccessTypeToggle(type.id)}
                />
              ))}
            </div>
          </div>

          {/* Tillar */}
          <div>
            <FilterTitle>{t("articles.languages")}</FilterTitle>
            <div className="space-y-3">
              {[
                { id: Language.ALL, label: t("articles.allLanguages") },
                ...languages.map((l: any) => ({
                  id: l.id,
                  label: getLocalizedContent(l.name, locale),
                })),
              ].map((lang: any) => (
                <CheckboxItem
                  key={lang.id}
                  label={lang.label}
                  isSelected={selectedLangs.includes(lang.id)}
                  onClick={() => handleLangToggle(lang.id)}
                />
              ))}
            </div>
          </div>

          {/* Kategoriya (Study Fields) */}
          <div>
            <FilterTitle>{t("articles.studyFields")}</FilterTitle>
            <div className="custom-scrollbar max-h-60 space-y-2 overflow-y-auto pr-2">
              {studyFields.map((field: StudyField) => (
                <StudyFieldItem
                  key={field.id}
                  field={field}
                  selectedFields={selectedStudyFields}
                  toggleField={toggleStudyField}
                  locale={locale}
                />
              ))}
            </div>
          </div>

          {/* Dates */}
          <div className="flex gap-4">
            <div className="flex-1">
              <FilterTitle>{t("articles.dateFrom")}</FilterTitle>
              <div className="relative">
                <DatePicker
                  picker="year"
                  placeholder="YYYY"
                  className="bg-brand/5 h-9.5 w-full border-none text-base"
                  value={dateFrom ? moment(dateFrom, "YYYY") : null}
                  onChange={(_: any, dateString: any) => setDateFrom(dateString as string)}
                />
              </div>
            </div>
            <div className="flex-1">
              <FilterTitle>{t("articles.dateTo")}</FilterTitle>
              <div className="relative">
                <DatePicker
                  picker="year"
                  placeholder="YYYY"
                  className="bg-brand/5 h-9.5 w-full border-none text-sm"
                  value={dateTo ? moment(dateTo, "YYYY") : null}
                  onChange={(_: any, dateString: any) => setDateTo(dateString as string)}
                />
              </div>
            </div>
          </div>

          {/* Mashhur teglar */}
          <div>
            <FilterTitle>{t("articles.tags")}</FilterTitle>
            <div className="flex flex-wrap gap-2.5">
              {popularTags.map((tag: string) => {
                const isSelected = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className={cn(
                      "flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium transition-all",
                      isSelected
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-brand/5 text-brand border-zinc-100 hover:bg-zinc-100",
                    )}
                  >
                    {tag}
                    {isSelected && <X className="h-3 w-3" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};
