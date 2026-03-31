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
import type { FieldValues, UseFormReturn } from "react-hook-form";
import type {
  JournalRequirementResponse,
  LanguageListResponse,
  StudyFieldListResponse,
} from "@/types";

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
  requirementsData?: JournalRequirementResponse;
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
  requirementsData,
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
  articleFileHelperText = "Maqola fayli formati: (.docx 20mb)",
  articleIdForPresignedPreview,
}: ArticleSubmissionFormProps<T>) {
  const showExpertConclusion = requirementsData?.data?.some(
    (req) => req.requirement === "EXPERT_CONCLUSION",
  );

  const existingContentFile =
    mode === "edit"
      ? (form.watch("existingContentFile" as never) as unknown as string | undefined)
      : undefined;
  const existingExpertFile =
    mode === "edit"
      ? (form.watch("existingExpertConclusionFile" as never) as unknown as string | undefined)
      : undefined;

  return (
    <div className="py-5">
      <div className="flex w-full items-start justify-start">
        <h2 className="text-primary text-3xl font-normal">{title}</h2>
      </div>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit, onInvalid)}
          className="mt-6 w-full"
          noValidate
        >
          <div className="w-full space-y-4">
            <div className="grid w-full grid-cols-1 items-start gap-6 sm:grid-cols-3">
              <FormField
                control={form.control}
                name={"name.uz" as any}
                render={({ field }) => (
                  <FormInput
                    label="Maqola nomi (uzbek)"
                    placeholder="Maqola nomi (uzbek)"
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
                    label="Maqola nomi (russian)"
                    placeholder="Maqola nomi (russian)"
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
                    label="Maqola nomi (english)"
                    placeholder="Maqola nomi (english)"
                    value={field.value}
                    onChange={field.onChange}
                    required
                  />
                )}
              />
            </div>
            <div className="grid w-full grid-cols-1 items-start gap-6 sm:grid-cols-2">
              <div className="grid w-full grid-cols-1 items-start gap-6 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name={"language_id" as any}
                  render={({ field }) => (
                    <FormSelect
                      label="Til"
                      placeholder="Til"
                      value={field.value}
                      onChange={field.onChange}
                      options={
                        languagesData?.data?.map((language) => ({
                          label: language?.name?.uz ?? "",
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
                        label="Fan yo'nalishlari"
                        placeholder="Fan yo'nalishlari"
                        value={field.value}
                        onChange={(selectedIds) => {
                          const filteredIds = selectedIds.filter((id) => childrenIds.has(id));
                          field.onChange(filteredIds);
                        }}
                        loading={isStudyFieldsLoading}
                        disabled={isStudyFieldsLoading}
                        treeData={
                          studyFieldsData?.data?.map((studyField) => ({
                            title: studyField?.name?.uz || "",
                            value: studyField?.id,
                            key: studyField?.id,
                            children: studyField?.children?.map((child) => ({
                              title: child?.name?.uz || "",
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
              <FormField
                control={form.control}
                name={"tags" as any}
                render={({ field }) => (
                  <FormTag
                    label="Kalit so'zlar"
                    value={field.value}
                    onChange={field.onChange}
                    required
                  />
                )}
              />
            </div>
            <div className="w-full">
              <FormItem>
                <FormLabel className="text-gray-light-6 mb-2 block text-base font-normal">
                  Sizning ish yoki o‘qish joyingiz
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
                      Hammuallif qo&apos;shish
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
                    label="Adabiyotlar"
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Adabiyot manbasini kiriting"
                    addButtonText="Adabiyot qo'shish"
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
                    label="Annotatsiya (uzbek)"
                    placeholder="Annotatsiya kiriting"
                    value={field.value}
                    onChange={field.onChange}
                    required
                    rows={4}
                    maxLength={1500}
                  />
                )}
              />
              <FormField
                control={form.control}
                name={"annotation.ru" as any}
                render={({ field }) => (
                  <FormTextarea
                    label="Annotatsiya (russian)"
                    placeholder="Annotatsiya kiriting"
                    value={field.value}
                    onChange={field.onChange}
                    required
                    rows={4}
                    maxLength={1500}
                  />
                )}
              />
              <FormField
                control={form.control}
                name={"annotation.en" as any}
                render={({ field }) => (
                  <FormTextarea
                    label="Annotatsiya (english)"
                    placeholder="Annotatsiya kiriting"
                    value={field.value}
                    onChange={field.onChange}
                    required
                    rows={4}
                    maxLength={1500}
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
                      Maqola fayli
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
                            ? `${articleFileHelperText} Yangi fayl yuklamasangiz, joriy fayl saqlanadi.`
                            : articleFileHelperText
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
              {showExpertConclusion && (
                <FormField
                  control={form.control}
                  name={"expert_conclusion_file" as any}
                  render={({ field: { onChange, value } }) => (
                    <FormItem>
                      <FormLabel className="mb-2 block text-base font-normal text-black">
                        Ekspert xulosasini yuklash
                        <span className="text-destructive ml-1">*</span>
                      </FormLabel>
                      <FormControl>
                        <FileUpload
                          key={`expert_conclusion_${journalId ?? "na"}_${mode}`}
                          value={
                            ((value as string | null | undefined) ?? existingExpertFile ?? null) as
                            | string
                            | null
                          }
                          onChange={onChange}
                          bucket="PUBLIC"
                          filename="expert-conclusion"
                          helperText={
                            mode === "edit"
                              ? "Ekspert xulosasini yuklash formati: (.pdf 20mb). Yangi fayl yuklamasangiz, joriy fayl saqlanadi."
                              : "Ekspert xulosasini yuklash formati: (.pdf 20mb)"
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
              )}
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
                {isSubmitting ? "Yuklanmoqda..." : submitLabel}
              </GradientButton>
            </div>
          </div>
        </form>
      </Form>
    </div>
  );
}
