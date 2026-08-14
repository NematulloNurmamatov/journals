"use client";

import { useEffect, useState } from "react";
import {
  useArticleUpdate,
  useLanguages,
  useMyApplicationDetail,
  useStudyFields,
  useUserProfile,
  useMainAuthor,
  useAuthorAffiliationMutate,
} from "@/lib/api";
import { articleEditFormSchema } from "@/lib/validations";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { message } from "antd";
import {
  useAppSelector,
  getSelectedAuthors,
  useAppDispatch,
  clearAuthors,
  setSelectedAuthors,
} from "@/redux";
import { useRouter } from "next/navigation";
import { ArticleSubmissionModal } from "@/components/modals";
import { ArticleSubmissionForm } from "@/components/(profile)/article-create/ArticleSubmissionForm";
import { Skeleton } from "@/components/shared";
import type { Article } from "@/types/article-type/articleType";
import type { ResubmitApplicationType } from "@/types";
import { buildAffiliationIds, normalizeArticleTags } from "@/utils";
import { useTranslation } from "@/contexts/TranslationContext";

type AppAuthor = Article["co_authors"] extends (infer A)[] | null ? A : never;

function mapCoAuthorForRedux(author: AppAuthor): {
  id: number;
  full_name: string;
  science_id: string;
  organization?: { id: number; name: string };
  position_name?: string;
  affiliation_id?: number;
  organization_entered_manually?: boolean;
} {
  const job = author && typeof author === "object" && "job" in author ? (author as any).job : null;
  return {
    id: author.id,
    full_name: author.full_name,
    science_id: author.science_id,
    organization:
      job?.organization_id != null
        ? { id: job.organization_id, name: job.organization_name ?? "" }
        : undefined,
    position_name: job?.position_name,
    organization_entered_manually: job?.organization_id != null,
  };
}

interface ArticleEditProps {
  applicationId: number;
}

const ArticleEdit = ({ applicationId }: ArticleEditProps) => {
  const { t } = useTranslation();
  const router = useRouter();
  const {
    data: detailResponse,
    isLoading: isDetailLoading,
    isError: isDetailError,
  } = useMyApplicationDetail(applicationId);
  const application = detailResponse?.data;

  const journalId = application?.journal_id;
  const { data: languagesData, isLoading: isLanguagesLoading } = useLanguages();
  const { data: studyFieldsData, isLoading: isStudyFieldsLoading } = useStudyFields(journalId);
  const { data: mainAuthor } = useUserProfile();
  const { data: mainAuthorData } = useMainAuthor(mainAuthor?.data?.science_id || "");
  const addedAuthors = useAppSelector(getSelectedAuthors());
  const { mutate: updateArticle, isPending: isUpdating } = useArticleUpdate();
  const { mutateAsync: createAffiliationAsync } = useAuthorAffiliationMutate();
  const dispatch = useAppDispatch();

  const [isSubmissionModalOpen, setIsSubmissionModalOpen] = useState(false);
  const [isSubmissionSuccess, setIsSubmissionSuccess] = useState(false);
  const [isSubmissionError, setIsSubmissionError] = useState(false);
  const [submissionErrorMessage, setSubmissionErrorMessage] = useState<string | undefined>(
    undefined,
  );
  const [isPreparingAffiliations, setIsPreparingAffiliations] = useState(false);

  const isValidJournalId = !!journalId && !isNaN(Number(journalId));

  /**
   * Yuboruvchi (asosiy muallif) uchun ish joyi (tashkilot + lavozim) va
   * author id mavjudligini tekshiradi. Bu bo'lmasa affiliation yaratib
   * bo'lmaydi, shu sabab submit oldida to'xtatamiz.
   */
  const isSubmitterReadyForAffiliation = () => {
    const job = mainAuthor?.data?.job;
    return mainAuthorData?.data?.id != null && job?.organization_id != null && !!job?.position_name;
  };

  const schema = articleEditFormSchema;

  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: {
      journalId: 0,
      study_fields_ids: [],
      language_id: undefined,
      name: { uz: "", ru: "", en: "" },
      tags: { uz: [], ru: [], en: [] },
      co_authors_count: 0,
      co_authors_ids: [],
      article_author_affiliation_ids: [],
      annotation: { uz: "", ru: "", en: "" },
      references: [],
      file: undefined,
      expert_conclusion_file: undefined,
      existingContentFile: undefined,
      existingExpertConclusionFile: undefined,
    },
    mode: "onBlur",
  });

  useEffect(() => {
    dispatch(clearAuthors());
  }, [applicationId, dispatch]);

  useEffect(() => {
    if (!application?.article || !mainAuthorData?.data?.id) return;

    const article = application.article;
    const mainId = mainAuthorData.data.id;

    const childrenIds = new Set<number>();
    studyFieldsData?.data?.forEach((sf) => {
      sf.children?.forEach((c) => childrenIds.add(c.id));
    });

    const rawStudyIds = (article.study_fields || []).map((f) => f.id);
    const study_fields_ids =
      childrenIds.size > 0 ? rawStudyIds.filter((id) => childrenIds.has(id)) : rawStudyIds;

    const refs =
      article.references?.map((r) => (typeof r === "object" && r && "name" in r ? r.name : "")) ||
      [];

    const coAuthorsFromApi = (article.co_authors || []).filter((a) => a.id !== mainId);

    form.reset({
      journalId: application.journal_id,
      study_fields_ids,
      language_id: article.language_id,
      name: {
        uz: article.name?.uz ?? "",
        ru: article.name?.ru ?? "",
        en: article.name?.en ?? "",
      },
      tags: normalizeArticleTags(article.tags),
      co_authors_count: coAuthorsFromApi.length + 1,
      co_authors_ids: coAuthorsFromApi.map((a) => a.id),
      article_author_affiliation_ids: [],
      annotation: {
        uz: article.annotation?.uz ?? "",
        ru: article.annotation?.ru ?? "",
        en: article.annotation?.en ?? "",
      },
      references: refs.filter(Boolean),
      file: undefined,
      expert_conclusion_file: undefined,
      existingContentFile: article.content_file ?? "",
      existingExpertConclusionFile: article.expert_conclusion_file ?? "",
    });

    dispatch(setSelectedAuthors(coAuthorsFromApi.map((a) => mapCoAuthorForRedux(a as AppAuthor))));
  }, [application, mainAuthorData?.data?.id, studyFieldsData?.data, form, dispatch]);

  const onSubmit = async (data: z.infer<typeof schema>) => {
    try {
      if (!mainAuthor?.data?.job?.id) {
        message.error(t("articleCreate.addWorkplaceFirst"));
        return;
      }

      if (!isValidJournalId) {
        message.error(t("articleCreate.journalNotFound"));
        return;
      }

      if (!isSubmitterReadyForAffiliation()) {
        message.warning(t("articleCreate.workplaceIncomplete"));
        return;
      }

      const contentFile =
        (data.file && data.file.trim() !== "" ? data.file : null) ||
        (data.existingContentFile && data.existingContentFile.trim() !== ""
          ? data.existingContentFile
          : null);

      if (!contentFile) {
        form.setError("file", { type: "manual", message: t("articleCreate.fileRequired") });
        return;
      }

      const resolvedExpert =
        (data.expert_conclusion_file && data.expert_conclusion_file.trim() !== ""
          ? data.expert_conclusion_file
          : null) ||
        (data.existingExpertConclusionFile && data.existingExpertConclusionFile.trim() !== ""
          ? data.existingExpertConclusionFile
          : null);

      const coAuthorIds = addedAuthors.map((author) => author.id);

      const hadExpertBefore = !!application?.article?.expert_conclusion_file?.trim();
      const expert_conclusion_file =
        resolvedExpert && resolvedExpert.trim() !== "" ? resolvedExpert : null;
      const expert_conclusion_file_clear = hadExpertBefore && !expert_conclusion_file;

      const rawDoi = application?.article?.doi;
      const doi = typeof rawDoi === "string" && rawDoi.trim() !== "" ? rawDoi : null;

      setIsSubmissionModalOpen(true);
      setIsSubmissionSuccess(false);
      setIsSubmissionError(false);
      setSubmissionErrorMessage(undefined);

      // Resubmit'da ham asosiy muallif va barcha hammuallif uchun
      // article-author-affiliation id larini quramiz (bir xil buildAffiliationIds
      // logikasi bilan) — shu bilan affiliation'lar texnik qayta yuborishda ham
      // saqlanib qoladi.
      setIsPreparingAffiliations(true);
      let allAffiliationIds: number[];
      try {
        allAffiliationIds = await buildAffiliationIds(
          {
            id: mainAuthorData?.data?.id,
            organization_id: mainAuthor?.data?.job?.organization_id,
            position_name: mainAuthor?.data?.job?.position_name,
          },
          addedAuthors,
          createAffiliationAsync,
        );
      } finally {
        setIsPreparingAffiliations(false);
      }

      const submissionPayload: ResubmitApplicationType = {
        annotation: data.annotation,
        co_authors_count: addedAuthors.length + 1,
        co_authors_ids: [mainAuthorData?.data?.id as number, ...coAuthorIds],
        article_author_affiliation_ids: allAffiliationIds,
        doi,
        doi_clear: false,
        expert_conclusion_file,
        expert_conclusion_file_clear,
        file: contentFile,
        language_id: data.language_id,
        name: data.name,
        study_fields_ids: data.study_fields_ids,
        tags: data.tags,
        references: data.references.filter((ref) => ref && ref.trim() !== ""),
      };

      updateArticle(
        { body: submissionPayload, applicationId },
        {
          onSuccess: () => {
            setIsSubmissionSuccess(true);
            setIsSubmissionError(false);
          },
          onError: (error: unknown) => {
            setIsSubmissionSuccess(false);
            setIsSubmissionError(true);
            const axiosError = error as { response?: { data?: { message?: string } } };
            setSubmissionErrorMessage(
              axiosError?.response?.data?.message || t("articleCreate.updateError"),
            );
          },
        },
      );
    } catch {
      setIsSubmissionModalOpen(true);
      setIsSubmissionSuccess(false);
      setIsSubmissionError(true);
    }
  };

  const article = application?.article;

  const handleFormError = () => {
    message.error(t("articleCreate.fillRequiredFields"));
  };

  const handleModalOk = () => {
    setIsSubmissionModalOpen(false);
    if (isSubmissionSuccess) {
      router.push(`/my-applications/${applicationId}`);
    }
  };

  const handleModalErrorOk = () => {
    setIsSubmissionModalOpen(false);
    setIsSubmissionError(false);
    setSubmissionErrorMessage(undefined);
  };

  if (isDetailLoading) {
    return (
      <div className="space-y-4 py-5">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  if (isDetailError || !application || !article) {
    return (
      <div className="py-10 text-center text-zinc-600">
        Ariza topilmadi yoki yuklashda xatolik yuz berdi.
      </div>
    );
  }

  return (
    <>
      <ArticleSubmissionForm
        form={form}
        mode="edit"
        journalId={journalId}
        isValidJournalId={isValidJournalId}
        languagesData={languagesData}
        isLanguagesLoading={isLanguagesLoading}
        studyFieldsData={studyFieldsData}
        isStudyFieldsLoading={isStudyFieldsLoading}
        mainAuthorData={mainAuthorData}
        onSubmit={onSubmit}
        onInvalid={handleFormError}
        isSubmitting={isUpdating || isPreparingAffiliations}
        submitLabel={t("articleCreate.saveChanges")}
        title={t("articleCreate.editArticle")}
        onBack={() => router.push(`/my-applications/${applicationId}`)}
        articleIdForPresignedPreview={article.id}
      />

      <ArticleSubmissionModal
        variant="edit"
        open={
          isUpdating ||
          isPreparingAffiliations ||
          isSubmissionModalOpen ||
          isSubmissionSuccess ||
          isSubmissionError
        }
        isLoading={
          (isUpdating || isPreparingAffiliations) && !isSubmissionSuccess && !isSubmissionError
        }
        isSuccess={isSubmissionSuccess}
        isError={isSubmissionError}
        errorMessage={submissionErrorMessage}
        onOk={handleModalOk}
        onErrorOk={handleModalErrorOk}
      />
    </>
  );
};

export default ArticleEdit;
