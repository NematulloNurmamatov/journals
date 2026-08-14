"use client";

import type { ReactNode } from "react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  FormInput,
  FormMultiSelect,
  FormSelect,
  FormTag,
  FormReferences,
  FormTextarea,
} from "@/components/forms";
import { AuthorWorkplaceSection } from "@/components/profile/AuthorWorkplaceSection";
import AddedAuthorField from "@/components/(profile)/article-create/AddedAuthorField";
import { FileUpload, SectionCard } from "@/components/shared";
import { GradientButton } from "@/components/ui";
import { AlignLeft, ArrowLeft, BookOpen, FileText, Paperclip, Tags, Users } from "lucide-react";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import type { LanguageListResponse, StudyFieldListResponse } from "@/types";
import { useTranslation } from "@/contexts/TranslationContext";

type StudyFieldTreeItem = {
  title: string;
  value: number;
  key: number;
  children?: { title: string; value: number; key: number }[];
};

/** `FormInput` o'z yorlig'ini chizadi; qolgan maydonlar uchun umumiy yorliq. */
function FieldLabel({ children, required }: { children: ReactNode; required?: boolean }) {
  return (
    <FormLabel className="text-foreground mb-2 block text-lg font-medium">
      {children} {required && <span className="text-destructive">*</span>}
    </FormLabel>
  );
}

export interface ArticleSubmissionFormProps<T extends FieldValues> {
  form: UseFormReturn<T>;
  mode?: "create" | "edit";
  journalId: number | undefined;
  isValidJournalId: boolean;
  languagesData?: LanguageListResponse;
  isLanguagesLoading: boolean;
  studyFieldsData?: StudyFieldListResponse;
  isStudyFieldsLoading: boolean;
  mainAuthorData?: { data?: { id?: number; science_id?: string } };
  onSubmit: (data: T) => void;
  onInvalid?: () => void;
  isSubmitting: boolean;
  submitLabel: string;
  title: string;
  articleFileHelperText?: string;
  articleIdForPresignedPreview?: number;
  /** Tahrir rejimida sarlavha yonidagi "Orqaga" tugmasi. */
  onBack?: () => void;
}

export function ArticleSubmissionForm<T extends FieldValues>({
  form,
  mode = "create",
  journalId,
  isValidJournalId,
  languagesData,
  isLanguagesLoading,
  studyFieldsData,
  isStudyFieldsLoading,
  mainAuthorData,
  onSubmit,
  onInvalid,
  isSubmitting,
  submitLabel,
  title,
  articleFileHelperText,
  articleIdForPresignedPreview,
  onBack,
}: ArticleSubmissionFormProps<T>) {
  const { t, locale } = useTranslation();

  // Standart qiymat destructuring'da tura olmaydi — `t` hali mavjud emas.
  const articleFileHelper = articleFileHelperText ?? t("articleCreate.articleFileHelper");

  const existingContentFile =
    mode === "edit"
      ? (form.watch("existingContentFile" as never) as unknown as string | undefined)
      : undefined;

  const existingExpertConclusionFile =
    mode === "edit"
      ? (form.watch("existingExpertConclusionFile" as never) as unknown as string | undefined)
      : undefined;

  return (
    <div className="px-4 py-6 sm:px-6">
      {/* slib-ui dagi `max-w-container-lg` bilan bir xil kenglik. Tailwind 4 da
          `--container-lg` tokeni `max-w-lg` ni qayta belgilab yuboradi (uni
          `ui/dialog.tsx` ishlatadi), shuning uchun bevosita qiymat. */}
      <div className="mx-auto max-w-[1440px]">
        {/* Sarlavha va "Orqaga" bir qatorda: tahrir sahifasi forma bilan
            tekislanib turishi uchun. */}
        <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-foreground text-2xl font-semibold">{title}</h2>
          {mode === "edit" && onBack && (
            <button
              type="button"
              onClick={onBack}
              className="text-muted-foreground hover:text-foreground self-start text-sm font-medium transition-colors sm:self-auto"
            >
              <ArrowLeft className="mr-2 inline h-4 w-4" />
              {t("common.back")}
            </button>
          )}
        </div>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit, onInvalid)}
            className="mt-6 w-full"
            noValidate
          >
            {/* Maydonlar maqola qanday tasvirlanishiga qarab bo'limlarga
                ajratilgan: nima, qanday indekslanadi, kim yozgan, nimaga
                tayangan, nima deydi va fayllar. */}
            <div className="w-full space-y-5">
              <SectionCard icon={FileText} title={t("articleCreate.sectionMain")}>
                <div className="space-y-6">
                  <div className="grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-3">
                    <FormField
                      control={form.control}
                      name={"name.uz" as any}
                      render={({ field }) => (
                        <FormInput
                          label={t("articleCreate.articleNameUzbek")}
                          placeholder={t("articleCreate.articleNameUzbek")}
                          value={field.value}
                          onChange={field.onChange}
                          required
                        />
                      )}
                    />

                    <FormField
                      control={form.control}
                      name={"name.ru" as any}
                      render={({ field }) => (
                        <FormInput
                          label={t("articleCreate.articleNameRussian")}
                          placeholder={t("articleCreate.articleNameRussian")}
                          value={field.value}
                          onChange={field.onChange}
                          required
                        />
                      )}
                    />

                    <FormField
                      control={form.control}
                      name={"name.en" as any}
                      render={({ field }) => (
                        <FormInput
                          label={t("articleCreate.articleNameEnglish")}
                          placeholder={t("articleCreate.articleNameEnglish")}
                          value={field.value}
                          onChange={field.onChange}
                          required
                        />
                      )}
                    />
                  </div>
                  <div className="grid w-full grid-cols-1 items-start gap-6 sm:grid-cols-2">
                    <FormField
                      control={form.control}
                      name={"language_id" as any}
                      render={({ field }) => (
                        <FormSelect
                          label={t("articleCreate.language")}
                          placeholder={t("articleCreate.language")}
                          value={field.value}
                          onChange={field.onChange}
                          options={
                            languagesData?.data?.map((language) => ({
                              label: language?.name?.[locale] ?? language?.name?.uz ?? "",
                              value: language?.id,
                            })) || []
                          }
                          loading={isLanguagesLoading}
                          required
                          disabled={isLanguagesLoading}
                        />
                      )}
                    />
                    <FormField
                      control={form.control}
                      name={"study_fields_ids" as any}
                      render={({ field }) => {
                        const childrenIds = new Set<number | string>();
                        studyFieldsData?.data?.forEach((studyField) => {
                          studyField?.children?.forEach((child) => {
                            childrenIds.add(child?.id);
                          });
                        });

                        return (
                          <FormMultiSelect
                            label={t("articleCreate.studyFields")}
                            placeholder={t("articleCreate.studyFields")}
                            value={field.value}
                            onChange={(selectedIds) => {
                              const filteredIds = selectedIds.filter((id) => childrenIds.has(id));
                              field.onChange(filteredIds);
                            }}
                            loading={isStudyFieldsLoading}
                            disabled={isStudyFieldsLoading}
                            treeData={
                              studyFieldsData?.data?.map((studyField) => ({
                                title: studyField?.name?.[locale] || studyField?.name?.uz || "",
                                value: studyField?.id,
                                key: studyField?.id,
                                children: studyField?.children?.map((child) => ({
                                  title: child?.name?.[locale] || child?.name?.uz || "",
                                  value: child?.id,
                                  key: child?.id,
                                })),
                              })) || ([] as StudyFieldTreeItem[])
                            }
                            required
                          />
                        );
                      }}
                    />
                  </div>
                </div>
              </SectionCard>

              <SectionCard
                icon={Tags}
                title={t("articleCreate.sectionKeywords")}
                subtitle={t("articleCreate.sectionKeywordsHint")}
              >
                {/* Kalit so'zlar maqola nomi va annotatsiya kabi uchala tilda
                    to'ldiriladi. Teglar ustma-ust: ro'yxat uzun bo'ladi va tor
                    ustunda ko'rinmay qolardi. */}
                <div className="w-full space-y-4">
                  {(
                    [
                      ["tags.uz", "articleCreate.keywordsUzbek"],
                      ["tags.ru", "articleCreate.keywordsRussian"],
                      ["tags.en", "articleCreate.keywordsEnglish"],
                    ] as const
                  ).map(([fieldName, labelKey]) => (
                    <FormField
                      key={fieldName}
                      control={form.control}
                      name={fieldName as Path<T>}
                      render={({ field }) => (
                        <FormTag
                          label={t(labelKey)}
                          value={field.value}
                          onChange={field.onChange}
                          required
                          className="w-full"
                        />
                      )}
                    />
                  ))}
                </div>
              </SectionCard>

              <SectionCard icon={Users} title={t("articleCreate.sectionAuthors")}>
                <div className="space-y-6">
                  <div className="w-full">
                    <FormItem>
                      <FieldLabel required>{t("articleCreate.yourWorkplace")}</FieldLabel>
                      <AuthorWorkplaceSection />
                    </FormItem>
                  </div>
                  <FormField
                    control={form.control}
                    name={"co_authors_ids" as any}
                    render={({ field }) => (
                      <FormItem className="w-full">
                        <FieldLabel>{t("articleCreate.addAuthor")}</FieldLabel>
                        <FormControl>
                          <AddedAuthorField
                            value={field.value?.map((authorId: number) => ({
                              id: authorId,
                              full_name: "",
                              science_id: "",
                              organization: undefined,
                              position_name: undefined,
                            }))}
                            onChange={(authors) => {
                              const authorIds = authors.map((author) => author.id);
                              field.onChange(authorIds);
                            }}
                            mainAuthorId={mainAuthorData?.data?.id}
                            mainAuthorScienceId={mainAuthorData?.data?.science_id}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </SectionCard>

              <SectionCard icon={BookOpen} title={t("articleCreate.sectionReferences")}>
                <FormField
                  control={form.control}
                  name={"references" as any}
                  render={({ field }) => (
                    <FormReferences
                      label={t("articleCreate.references")}
                      value={field.value}
                      onChange={field.onChange}
                      placeholder={t("articleCreate.referencePlaceholder")}
                      addButtonText={t("articleCreate.addReference")}
                      required
                    />
                  )}
                />
              </SectionCard>

              <SectionCard icon={AlignLeft} title={t("articleCreate.sectionAnnotation")}>
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name={"annotation.uz" as any}
                    render={({ field }) => (
                      <FormTextarea
                        label={t("articleCreate.annotationUzbek")}
                        placeholder={t("articleCreate.annotationPlaceholder")}
                        value={field.value}
                        onChange={field.onChange}
                        required
                        rows={4}
                        maxLength={1800}
                      />
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={"annotation.ru" as any}
                    render={({ field }) => (
                      <FormTextarea
                        label={t("articleCreate.annotationRussian")}
                        placeholder={t("articleCreate.annotationPlaceholder")}
                        value={field.value}
                        onChange={field.onChange}
                        required
                        rows={4}
                        maxLength={1800}
                      />
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={"annotation.en" as any}
                    render={({ field }) => (
                      <FormTextarea
                        label={t("articleCreate.annotationEnglish")}
                        placeholder={t("articleCreate.annotationPlaceholder")}
                        value={field.value}
                        onChange={field.onChange}
                        required
                        rows={4}
                        maxLength={1800}
                      />
                    )}
                  />
                </div>
              </SectionCard>

              <SectionCard icon={Paperclip} title={t("articleCreate.sectionFiles")}>
                <div className="grid w-full items-start gap-6 lg:grid-cols-2">
                  <FormField
                    control={form.control}
                    name={"file" as any}
                    render={({ field: { onChange, value } }) => (
                      <FormItem>
                        <FieldLabel required>{t("articleCreate.articleFile")}</FieldLabel>
                        <FormControl>
                          <FileUpload
                            key={`content_file_${journalId ?? "na"}_${mode}`}
                            value={
                              ((value as string | null | undefined) ??
                                existingContentFile ??
                                null) as string | null
                            }
                            onChange={onChange}
                            bucket="PRIVATE"
                            filename="article"
                            helperText={
                              mode === "edit"
                                ? `${articleFileHelper} ${t("articleCreate.keepCurrentFileNote")}`
                                : articleFileHelper
                            }
                            accept=".docx"
                            maxSizeMB={20}
                            preferLocalPreview={true}
                            articleIdForPresignedPreview={
                              mode === "edit" ? articleIdForPresignedPreview : undefined
                            }
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={"expert_conclusion_file" as any}
                    render={({ field: { onChange, value } }) => (
                      <FormItem>
                        <FieldLabel>{t("articleCreate.expertConclusionFile")}</FieldLabel>
                        <FormControl>
                          <FileUpload
                            key={`expert_conclusion_file_${journalId ?? "na"}_${mode}`}
                            value={
                              ((value as string | null | undefined) ??
                                existingExpertConclusionFile ??
                                null) as string | null
                            }
                            onChange={onChange}
                            bucket="PUBLIC"
                            filename="expert-conclusion"
                            helperText={
                              mode === "edit"
                                ? `${t("articleCreate.expertConclusionHelper")} ${t("articleCreate.keepCurrentFileNote")}`
                                : t("articleCreate.expertConclusionHelper")
                            }
                            accept=".pdf"
                            maxSizeMB={20}
                            preferLocalPreview={true}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </SectionCard>
            </div>
            <div className="pt-6">
              <div className="flex justify-start gap-4">
                <GradientButton
                  type="submit"
                  isLoading={isSubmitting}
                  disabled={isSubmitting || !isValidJournalId}
                  className="bg-primary h-auto rounded-md px-8 py-3 font-medium transition-all duration-200 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isSubmitting ? t("articleCreate.submitting") : submitLabel}
                </GradientButton>
              </div>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
