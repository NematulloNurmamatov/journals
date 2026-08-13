"use client";

import { useEffect, useState } from "react";
import {
  useArticleCreate,
  useStudyFields,
  useUserProfile,
  useMainAuthor,
  useAuthorAffiliationMutate,
} from "@/lib/api";
import { useJournalById } from "@/lib/api/hooks/useJournal";
import { articleCreateFormSchema } from "@/lib/validations";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { message } from "antd";
import {
  useAppSelector,
  getSelectedAuthors,
  useAppDispatch,
  clearAuthors,
  getJournalId,
} from "@/redux";
import { useRouter } from "next/navigation";
import { ArticleSubmissionModal } from "@/components/modals";
import { ArticleSubmissionForm } from "@/components/(profile)/article-create/ArticleSubmissionForm";
import { PageLoading } from "@/components/shared";
import { buildAffiliationIds } from "@/utils";
import { useTranslation } from "@/contexts/TranslationContext";

interface ArticleCreateProps {
  id: number;
}

const ArticleCreate = ({ id }: ArticleCreateProps) => {
  const { t } = useTranslation();
  const router = useRouter();
  const reduxJournalId = useAppSelector(getJournalId);
  const journalId = id || reduxJournalId || undefined;

  const { data: journalDetail, isLoading: isJournalDetailLoading } = useJournalById(journalId);
  const journalLanguages = journalDetail?.data?.languages?.length
    ? journalDetail.data.languages
    : journalDetail?.data?.language
      ? [journalDetail.data.language]
      : [];
  const languagesData = {
    status: 200,
    code: null,
    message: null,
    data: journalLanguages,
  };
  const { data: studyFieldsData, isLoading: isStudyFieldsLoading } = useStudyFields(journalId);
  const { data: mainAuthor } = useUserProfile();
  const { data: mainAuthorData } = useMainAuthor(mainAuthor?.data?.science_id || "");
  const addedAuthors = useAppSelector(getSelectedAuthors());
  const { mutate: createArticle, isPending: isCreatingArticle } = useArticleCreate();
  const { mutateAsync: createAffiliationAsync } = useAuthorAffiliationMutate();
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(clearAuthors());
  }, [journalId, dispatch]);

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

  const schema = articleCreateFormSchema;

  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: {
      journalId: id,
      study_fields_ids: [],
      language_id: undefined,
      name: {
        uz: "",
        ru: "",
        en: "",
      },
      tags: { uz: [], ru: [], en: [] },
      co_authors_count: 0,
      co_authors_ids: [],
      article_author_affiliation_ids: [],
      annotation: {
        uz: "",
        ru: "",
        en: "",
      },
      references: [],
      file: undefined,
      expert_conclusion_file: undefined,
    },
    mode: "onBlur",
  });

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

      if (journalDetail?.data && journalDetail.data.submission_access !== 10) {
        message.warning(t("articleCreate.submissionNotAllowed"));
        return;
      }

      if (!isSubmitterReadyForAffiliation()) {
        message.warning(t("articleCreate.workplaceIncomplete"));
        return;
      }

      const coAuthorIds = addedAuthors.map((author) => author.id);

      setIsSubmissionModalOpen(true);
      setIsSubmissionSuccess(false);
      setIsSubmissionError(false);
      setSubmissionErrorMessage(undefined);

      // Asosiy muallif va barcha hammuallif uchun article-author-affiliation
      // id larini quramiz: ish joyi o'zgarmagan bo'lsa mavjud id qayta
      // ishlatiladi, aks holda yangisi yaratiladi.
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

      const submissionPayload = {
        language_id: data.language_id,
        study_fields_ids: data.study_fields_ids,
        name: data.name,
        tags: data.tags,
        co_authors_count: addedAuthors.length + 1,
        co_authors_ids: [mainAuthorData?.data?.id as number, ...coAuthorIds],
        article_author_affiliation_ids: allAffiliationIds,
        annotation: data.annotation,
        file: data.file,
        expert_conclusion_file:
          data.expert_conclusion_file && data.expert_conclusion_file.trim() !== ""
            ? data.expert_conclusion_file
            : null,
        doi: null,
        references: data.references.filter((ref) => ref && ref.trim() !== ""),
      };

      createArticle(
        {
          body: submissionPayload,
          journalId: data.journalId,
        },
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
              axiosError?.response?.data?.message || t("articleCreate.submitError"),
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

  const handleFormError = () => {
    message.error(t("articleCreate.fillRequiredFields"));
  };

  const handleModalOk = () => {
    setIsSubmissionModalOpen(false);
    if (isSubmissionSuccess) {
      router.push(`/profile/my-applications`);
    }
  };

  const handleModalErrorOk = () => {
    setIsSubmissionModalOpen(false);
    setIsSubmissionError(false);
    setSubmissionErrorMessage(undefined);
  };

  // Journal detail hali yuklanayotgan bo'lsa formani ko'rsatmaymiz — aks
  // holda submission_access tekshiruvi hali ma'lumot kelmagani uchun
  // o'tkazib yuborilishi (race) va yopiq jurnalga tez submit qilish mumkin
  // bo'lib qolishi mumkin edi.
  if (isValidJournalId && isJournalDetailLoading) {
    return <PageLoading />;
  }

  return (
    <>
      <ArticleSubmissionForm
        form={form}
        mode="create"
        journalId={journalId}
        isValidJournalId={isValidJournalId}
        languagesData={languagesData}
        isLanguagesLoading={isJournalDetailLoading}
        studyFieldsData={studyFieldsData}
        isStudyFieldsLoading={isStudyFieldsLoading}
        mainAuthorData={mainAuthorData}
        onSubmit={onSubmit}
        onInvalid={handleFormError}
        isSubmitting={isCreatingArticle || isPreparingAffiliations}
        submitLabel={t("articleCreate.submitArticle")}
        title={t("articleCreate.submitArticle")}
      />
      <ArticleSubmissionModal
        open={
          isCreatingArticle ||
          isPreparingAffiliations ||
          isSubmissionModalOpen ||
          isSubmissionSuccess ||
          isSubmissionError
        }
        isLoading={
          (isCreatingArticle || isPreparingAffiliations) &&
          !isSubmissionSuccess &&
          !isSubmissionError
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

export default ArticleCreate;
