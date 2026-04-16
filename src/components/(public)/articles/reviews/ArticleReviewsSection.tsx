"use client";

import { useMemo, useState } from "react";
import { Drawer, message } from "antd";
import { useQueryClient } from "@tanstack/react-query";
import { PlusIcon, X } from "lucide-react";

import { SectionHeader } from "@/components/shared";
import { GradientButton } from "@/components/ui";
import { useTranslation } from "@/contexts/TranslationContext";
import { useAuth } from "@/contexts/AuthContext";
import { ArticleAccess } from "@/constants";
import { Article, ArticleComment } from "@/types";
import { fullDateTimeFormat, getLocalizedContent } from "@/utils";
import { useUserProfile } from "@/lib/api/hooks/useUser";
import {
  articleKeys,
  useArticleComments,
  useArticleCommentStats,
  useCreateArticleComment,
  useDeleteArticleComment,
} from "@/lib/api/hooks/useArticle";

import { Pagination } from "../components/Pagination";
import { RatingSummary, ReviewAddModal, ReviewCard } from "@/components/(public)/home/reviews";

const PREVIEW_COUNT = 2;
const DRAWER_PAGE_SIZE = 10;

interface ArticleReviewsSectionProps {
  article?: Article;
}

export function ArticleReviewsSection({ article }: ArticleReviewsSectionProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [drawerPage, setDrawerPage] = useState(1);

  const { t, locale } = useTranslation();
  const { isAuthenticated, openLoginModal } = useAuth();
  const queryClient = useQueryClient();

  const articleId = article?.id;

  const { data: userProfile } = useUserProfile();
  const currentUserId = userProfile?.data?.user_id;

  const {
    data: previewResponse,
    isLoading: isPreviewLoading,
    refetch: refetchPreview,
  } = useArticleComments(articleId, { page: 1, page_size: PREVIEW_COUNT });
  const { data: drawerResponse, refetch: refetchDrawer } = useArticleComments(
    isDrawerOpen ? articleId : undefined,
    { page: drawerPage, page_size: DRAWER_PAGE_SIZE },
  );
  const { data: statsResponse, refetch: refetchStats } = useArticleCommentStats(articleId);

  const { mutate: createComment, isPending: isSubmitting } = useCreateArticleComment();
  const { mutate: deleteComment, isPending: isDeleting } = useDeleteArticleComment();

  const previewReviews = previewResponse?.data?.items ?? [];
  const reviewsTotal = previewResponse?.data?.total ?? 0;
  const drawerReviews = drawerResponse?.data?.items ?? [];
  const drawerTotal = drawerResponse?.data?.total ?? reviewsTotal;
  const drawerTotalPages = Math.max(1, Math.ceil(drawerTotal / DRAWER_PAGE_SIZE));

  const stats = useMemo(() => {
    const data = statsResponse?.data;
    const distribution: Record<number, number> = {
      1: data?.rating1 ?? 0,
      2: data?.rating2 ?? 0,
      3: data?.rating3 ?? 0,
      4: data?.rating4 ?? 0,
      5: data?.rating5 ?? 0,
    };
    const total = data?.total ?? 0;
    const sum =
      distribution[1] +
      distribution[2] * 2 +
      distribution[3] * 3 +
      distribution[4] * 4 +
      distribution[5] * 5;
    return {
      avg: total ? sum / total : 0,
      total,
      distribution,
    };
  }, [statsResponse]);

  const articleName = getLocalizedContent(article?.name, locale, "");
  const canComment = article?.journal?.comment_access === ArticleAccess.OPEN;

  const refetchAll = () => {
    if (!articleId) return;
    queryClient.invalidateQueries({
      queryKey: [...articleKeys.all, "comments", articleId],
    });
    queryClient.invalidateQueries({
      queryKey: articleKeys.commentStats(articleId),
    });
    queryClient.invalidateQueries({
      queryKey: articleKeys.details(),
    });
    refetchPreview();
    refetchStats();
    if (isDrawerOpen) refetchDrawer();
  };

  const handleSubmitReview = (rating: number, text: string) => {
    if (!articleId) return;
    createComment(
      { article_id: articleId, content: text, rating },
      {
        onSuccess: () => {
          message.success(t("articles.reviews.messages.success"));
          refetchAll();
          setIsModalOpen(false);
        },
        onError: (error: unknown) => {
          const apiMessage =
            (error as { response?: { data?: { message?: string } } })?.response?.data?.message ||
            "";
          if (apiMessage.toLowerCase().includes("already exists")) {
            message.warning(t("articles.reviews.messages.alreadyExists"));
          } else {
            message.error(t("articles.reviews.messages.errorAdd"));
          }
        },
      },
    );
  };

  const handleDeleteReview = (id: number) => {
    if (!articleId) return;
    deleteComment(id, {
      onSuccess: () => {
        message.success(t("articles.reviews.messages.successDelete"));
        refetchAll();
      },
      onError: () => {
        message.error(t("articles.reviews.messages.errorDelete"));
      },
    });
  };

  const handleOpenReviewModal = () => {
    if (isAuthenticated) setIsModalOpen(true);
    else openLoginModal();
  };

  const handleOpenDrawer = () => {
    setDrawerPage(1);
    setIsDrawerOpen(true);
  };

  const renderReview = (review: ArticleComment) => (
    <ReviewCard
      key={review.id}
      userName={review.user?.full_name || t("articles.reviews.unknownUser")}
      rating={review.rating}
      date={fullDateTimeFormat(review.created_at)}
      text={review.content}
      avatarUrl={null}
      isOwner={!!currentUserId && review.user_id === currentUserId}
      onDelete={() => handleDeleteReview(review.id)}
      isDeleting={isDeleting}
    />
  );

  const renderInfoMessage = (key: string) => (
    <p className="font-ibm-sans py-4 text-center text-sm text-zinc-500">{t(key)}</p>
  );

  return (
    <section>
      <SectionHeader
        title={t("articles.reviews.title")}
        buttonText={canComment ? t("articles.reviews.writeReview") : undefined}
        onButtonClick={handleOpenReviewModal}
        rightIcon={<PlusIcon size={20} />}
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="md:col-span-2">
          {isPreviewLoading
            ? renderInfoMessage("articles.reviews.loading")
            : previewReviews.length > 0
              ? previewReviews.map(renderReview)
              : renderInfoMessage("articles.reviews.noReviews")}
        </div>

        {reviewsTotal > 0 && (
          <aside className="md:col-span-1 md:h-full">
            <div className="flex flex-col justify-center border border-zinc-200/80 bg-white p-4 dark:border-zinc-700/50 dark:bg-zinc-800">
              <div className="mb-4 flex items-center justify-between gap-2">
                <h3 className="font-ibm-sans text-primary text-lg font-semibold dark:text-zinc-100">
                  {t("articles.reviews.rateJournal")}
                </h3>
                <GradientButton onClick={handleOpenDrawer} className="h-8! px-3! text-xs!">
                  {t("articles.reviews.viewAll")}
                </GradientButton>
              </div>
              <RatingSummary {...stats} />
            </div>
          </aside>
        )}
      </div>

      <Drawer
        open={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        placement="right"
        width={576}
        title={
          <span className="text-white">
            {t("articles.reviews.allReviews")} ({drawerTotal})
          </span>
        }
        closeIcon={<X className="h-5 w-5 text-white" />}
        styles={{
          header: { background: "var(--color-primary, #054C54)", borderBottom: "none" },
          body: { padding: 0 },
        }}
      >
        <div className="border-b border-zinc-200/80 px-5 py-6 dark:border-zinc-800">
          <RatingSummary {...stats} />
        </div>
        <div className="px-5 py-4">
          {drawerReviews.length > 0
            ? drawerReviews.map(renderReview)
            : renderInfoMessage("articles.reviews.noReviews")}
          <Pagination page={drawerPage} setPage={setDrawerPage} totalPages={drawerTotalPages} />
        </div>
      </Drawer>

      <ReviewAddModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        journalName={articleName}
        onSubmit={handleSubmitReview}
        isSubmitting={isSubmitting}
      />
    </section>
  );
}
