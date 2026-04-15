"use client";

import { MostReadArticleCard } from "./MostReadArticleCard";
import { SectionHeader, FilePreviewModal } from "@/components/shared";
import { PlusIcon } from "lucide-react";
import { useArticles } from "@/lib/api/hooks";
import { useAuth } from "@/contexts/AuthContext";
import { Article } from "@/types";
import { useAppSelector } from "@/redux";
import { getJournalId } from "@/redux/selectors/useJournalSelector";
import { SubmissionGuidelineModal } from "@/components/shared";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "@/contexts/TranslationContext";
import { useArticleFilePreview } from "@/components/(public)/articles/hooks/useArticleFilePreview";

interface MostReadArticlesProps {
  journalId?: number;
}

export function MostReadArticles({ journalId: propJournalId }: MostReadArticlesProps) {
  const reduxJournalId = useAppSelector(getJournalId);
  const journalId = propJournalId || reduxJournalId;
  const { isAuthenticated, openLoginModal } = useAuth();
  const [isGuidelineModalOpen, setIsGuidelineModalOpen] = useState(false);
  const router = useRouter();
  const { t } = useTranslation();

  const { handleViewFile, previewModalProps } = useArticleFilePreview();

  const handleSubmissionClick = () => {
    if (!isAuthenticated) {
      openLoginModal();
    } else {
      setIsGuidelineModalOpen(true);
    }
  };

  const handleConfirm = () => {
    setIsGuidelineModalOpen(false);
    router.push("/article-create");
  };

  const {
    data: response,
    isLoading,
    isError,
  } = useArticles({
    journal: journalId || undefined,
    sort: "-rating_sum",
    page_size: 5,
  });

  const articles = response?.data?.items || [];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-10">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#004953] border-t-transparent" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex items-center justify-center py-10">
        <p className="font-medium text-red-500">{t("articles.errorLoading")}</p>
      </div>
    );
  }

  if (articles.length === 0) {
    return null;
  }

  return (
    <section className="bg-zinc-100 dark:bg-zinc-900/30">
      <SectionHeader
        title={t("articles.mostReadTitle")}
        buttonText={t("articles.submitButton")}
        onButtonClick={handleSubmissionClick}
        rightIcon={<PlusIcon size={20} />}
      />
      <SubmissionGuidelineModal
        isOpen={isGuidelineModalOpen}
        onClose={() => setIsGuidelineModalOpen(false)}
        onConfirm={handleConfirm}
      />
      <ul className="flex flex-col gap-5">
        {articles.map((article: Article) => (
          <li key={article.id}>
            <MostReadArticleCard
              article={article}
              onViewFileClick={() => handleViewFile(article)}
            />
          </li>
        ))}
      </ul>

      <FilePreviewModal {...previewModalProps} />
    </section>
  );
}
