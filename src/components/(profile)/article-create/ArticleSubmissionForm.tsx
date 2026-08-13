"use client";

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
import { FileUpload } from "@/components/shared";
import { GradientButton } from "@/components/ui";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import type { LanguageListResponse, StudyFieldListResponse } from "@/types";
import { useTranslation } from "@/contexts/TranslationContext";

type StudyFieldTreeItem = {
  title: string;
  value: number;
  key: number;
  children?: { title: string; value: number; key: number }[];
};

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
    <div className="py-5">
      <div className="flex w-full items-start justify-start">
        <h2 className="text-primary text-3xl font-normal">{title}</h2>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit, onInvalid)} className="mt-6 w-full" noValidate>
          <div className="w-full space-y-4">
            <div className="grid w-full grid-cols-1 items-start gap-6 sm:grid-cols-3">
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
            {/* Kalit so'zlar bu qatordan chiqarilgach, ikkilangan grid keraksiz
                qoldi — til va fan yo'nalishlari endi to'liq kenglikni bo'lishadi. */}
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
            <div className="w-full">
              <FormItem>
                <FormLabel className="text-gray-light-6 mb-2 block text-base font-normal">
                  {t("articleCreate.yourWorkplace")}
                </FormLabel>
                <AuthorWorkplaceSection />
              </FormItem>
            </div>
            <div className="w-full">
              <FormField
                control={form.control}
                name={"co_authors_ids" as any}
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel className="mb-2 block text-lg font-medium text-black">
                      {t("articleCreate.addAuthor")}
                    </FormLabel>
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
            <div className="w-full">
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
            </div>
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
            <div className="grid items-start gap-6 lg:grid-cols-2">
              <FormField
                control={form.control}
                name={"file" as any}
                render={({ field: { onChange, value } }) => (
                  <FormItem>
                    <FormLabel className="mb-2 block text-base font-normal text-black">
                      {t("articleCreate.articleFile")}
                      <span className="text-destructive ml-1">*</span>
                    </FormLabel>
                    <FormControl>
                      <FileUpload
                        key={`content_file_${journalId ?? "na"}_${mode}`}
                        value={
                          ((value as string | null | undefined) ?? existingContentFile ?? null) as
                            | string
                            | null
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
                    <FormLabel className="mb-2 block text-base font-normal text-black">
                      {t("articleCreate.expertConclusionFile")}
                    </FormLabel>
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
  );
}
