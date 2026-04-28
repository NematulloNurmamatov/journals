"use client";

import { useMemo, useState, useRef } from "react";
import { Drawer, message, Carousel, Pagination } from "antd";
import { useQueryClient } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, PlusIcon, X } from "lucide-react";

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
  const carouselRef = useRef<any>(null);
  const drawerScrollRef = useRef<HTMLDivElement>(null);

  const { t, locale } = useTranslation();
  const { isAuthenticated, openLoginModal } = useAuth();
  const queryClient = useQueryClient();

  const articleId = article?.id;

  const { data: userProfile } = useUserProfile();
  const currentUserId = userProfile?.data?.user_id;

  // For Slider
  const {
    data: previewResponse,
    isLoading: isPreviewLoading,
    refetch: refetchPreview,
  } = useArticleComments(articleId, { page: 1, page_size: PREVIEW_COUNT });

  // For Drawer (All reviews with pagination)
  const { data: drawerResponse, isLoading: isDrawerLoading } = useArticleComments(
    isDrawerOpen ? articleId : undefined,
    { page: drawerPage, page_size: DRAWER_PAGE_SIZE },
  );

  const { data: statsResponse, refetch: refetchStats } = useArticleCommentStats(articleId);

  const { mutate: createComment, isPending: isSubmitting } = useCreateArticleComment();
  const { mutate: deleteComment, isPending: isDeleting } = useDeleteArticleComment();

  const previewReviews = previewResponse?.data?.items ?? [];
  const reviewsTotal = statsResponse?.data?.total ?? 0;

  const drawerReviews = drawerResponse?.data?.items ?? [];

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
      queryKey: [...articleKeys.all, "comments"],
    });
    refetchPreview();
    refetchStats();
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
    setIsDrawerOpen(true);
  };

  const handleScroll = () => {};

  const renderReview = (review: ArticleComment, isSlider = false) => (
    <div key={review.id} className={isSlider ? "md:px-2" : "w-full md:mb-4"}>
      <ReviewCard
        userName={review.user?.full_name || t("articles.reviews.unknownUser")}
        rating={review.rating}
        date={fullDateTimeFormat(review.created_at)}
        text={review.content}
        avatarUrl={review.user?.photo || null}
        isOwner={!!currentUserId && review.user_id === currentUserId}
        onDelete={() => handleDeleteReview(review.id)}
        isDeleting={isDeleting}
      />
    </div>
  );

  const renderInfoMessage = (key: string) => (
    <p className="font-ibm-sans py-4 text-center text-sm text-zinc-500">{t(key)}</p>
  );

  return (
    <section>
      {reviewsTotal > 0 && (
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-ibm-sans text-xl font-bold text-zinc-900 sm:text-2xl dark:text-zinc-100">
            {t("articles.reviews.title") || "Sharhlar"}
          </h2>
          <GradientButton
            onClick={handleOpenReviewModal}
            rightIcon={<PlusIcon size={18} />}
            disabled={!canComment}
            className="h-10! px-5! text-sm!"
          >
            {t("articles.reviews.writeReview") || "Sharh yozish"}
          </GradientButton>
        </div>
      )}

      {isPreviewLoading ? (
        renderInfoMessage("articles.reviews.loading")
      ) : previewReviews.length > 0 ? (
        <div className="mb-6 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Carousel (Left side) */}
          <div className="min-w-0 lg:col-span-2">
            <div className="group relative md:px-2">
              <button
                onClick={() => carouselRef.current?.prev()}
                className="absolute top-1/2 -left-1 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 opacity-0 shadow-sm transition-all group-hover:opacity-100 hover:bg-zinc-50 sm:-left-2 sm:flex"
              >
                <ChevronLeft size={20} />
              </button>

              <Carousel
                ref={carouselRef}
                dots={true}
                infinite={previewReviews.length > 3}
                draggable={true}
                swipe={true}
                slidesToShow={2}
                slidesToScroll={1}
                responsive={[
                  {
                    breakpoint: 768,
                    settings: { slidesToShow: 1, dots: true },
                  },
                ]}
              >
                {previewReviews.map((review) => renderReview(review, true))}
              </Carousel>

              <button
                onClick={() => carouselRef.current?.next()}
                className="absolute top-1/2 -right-1 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 opacity-0 shadow-sm transition-all group-hover:opacity-100 hover:bg-zinc-50 sm:-right-2 sm:flex"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* Rating Summary (Right side) */}
          <div className="rounded-xl border border-zinc-200/50 bg-zinc-50/50 p-4 lg:col-span-1 dark:border-zinc-700/50 dark:bg-zinc-800/50">
            <RatingSummary {...stats} />
          </div>
        </div>
      ) : (
        renderInfoMessage("articles.reviews.noReviews")
      )}

      {reviewsTotal > 0 && (
        <button
          onClick={handleOpenDrawer}
          className="font-ibm-sans w-full rounded-xl bg-zinc-200/60 py-3.5 text-center text-[16px] font-medium text-zinc-900 transition-colors hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
        >
          {t("articles.reviews.viewAll") || "Hamma sharhlarni ko'rish"}
        </button>
      )}

      {reviewsTotal === 0 && (
        <div className="flex justify-center">
          <GradientButton
            onClick={handleOpenReviewModal}
            rightIcon={<PlusIcon size={16} />}
            disabled={!canComment}
          >
            {t("articles.reviews.writeReview")}
          </GradientButton>
        </div>
      )}

      <Drawer
        open={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        placement="right"
        width={576}
        className="w-full sm:w-[576px]"
        title={
          <span className="text-white">
            {t("articles.reviews.allReviews")} ({reviewsTotal})
          </span>
        }
        closeIcon={<X className="h-5 w-5 text-white" />}
        styles={{
          header: { background: "var(--color-primary, #054C54)", borderBottom: "none" },
          body: { padding: 0 },
        }}
        extra={
          <GradientButton
            onClick={handleOpenReviewModal}
            rightIcon={<PlusIcon size={16} />}
            variant="outline"
            className="h-8! px-3! text-xs!"
            disabled={!canComment}
          >
            {t("articles.reviews.writeReview")}
          </GradientButton>
        }
      >
        <div className="h-full overflow-y-auto" onScroll={handleScroll} ref={drawerScrollRef}>
          <div className="border-b border-zinc-200/80 px-5 py-6 dark:border-zinc-800">
            <RatingSummary {...stats} />
          </div>
          <div className="px-5 py-4">
            {drawerReviews.length > 0
              ? drawerReviews.map((r) => renderReview(r, false))
              : !isDrawerLoading && renderInfoMessage("articles.reviews.noReviews")}

            {isDrawerLoading && renderInfoMessage("articles.reviews.loading")}

            {reviewsTotal > DRAWER_PAGE_SIZE && (
              <div className="mt-4 flex justify-center border-t border-zinc-100 py-6 dark:border-zinc-800">
                <Pagination
                  current={drawerPage}
                  total={reviewsTotal}
                  pageSize={DRAWER_PAGE_SIZE}
                  onChange={(page) => setDrawerPage(page)}
                  showSizeChanger={false}
                  size="small"
                />
              </div>
            )}
          </div>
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
