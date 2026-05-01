"use client";

import { useMemo, useState, useRef } from "react";
import { Drawer, message, Carousel, Pagination } from "antd";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";

import { useTranslation } from "@/contexts/TranslationContext";
import { useAuth } from "@/contexts/AuthContext";
import { ArticleAccess } from "@/constants";
import { ArticleJournal, JournalDetail, JournalRating } from "@/types";
import { fullDateTimeFormat, getLocalizedContent } from "@/utils";
import {
  useCreateJournalRating,
  useDeleteJournalRating,
  useJournalRatings,
  useJournalRatingStats,
} from "@/lib/api/hooks/useJournal";
import { useUserProfile } from "@/lib/api/hooks/useUser";
import { useAppSelector } from "@/redux";
import { getJournalId } from "@/redux/selectors/useJournalSelector";

import { RatingSummary } from "./RatingSummary";
import { ReviewAddModal } from "./ReviewAddModal";
import { ReviewCard } from "./ReviewCard";
import { SectionHeader } from "@/components/shared";

const PREVIEW_COUNT = 15;
const DRAWER_PAGE_SIZE = 10;

interface ReviewsSectionProps {
  journal?: ArticleJournal | JournalDetail;
}

export function ReviewsSection({ journal }: ReviewsSectionProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [drawerPage, setDrawerPage] = useState(1);
  const carouselRef = useRef<any>(null);
  const drawerScrollRef = useRef<HTMLDivElement>(null);

  const { t, locale } = useTranslation();
  const { isAuthenticated, openLoginModal } = useAuth();
  const queryClient = useQueryClient();
  const reduxJournalId = useAppSelector(getJournalId);
  const journalId = journal?.id || reduxJournalId || undefined;

  const { data: userProfile } = useUserProfile();
  const currentUserId = userProfile?.data?.user_id;

  // For Slider
  const {
    data: previewResponse,
    isLoading: isPreviewLoading,
    refetch: refetchPreview,
  } = useJournalRatings(journalId, { page: 1, page_size: PREVIEW_COUNT });

  // For Drawer (All reviews with pagination)
  const { data: drawerResponse, isLoading: isDrawerLoading } = useJournalRatings(
    isDrawerOpen ? journalId : undefined,
    { page: drawerPage, page_size: DRAWER_PAGE_SIZE },
  );

  const { data: statsResponse, refetch: refetchStats } = useJournalRatingStats(journalId);

  const { mutate: createRating, isPending: isSubmitting } = useCreateJournalRating();
  const { mutate: deleteRating, isPending: isDeleting } = useDeleteJournalRating();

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

  const journalName = getLocalizedContent(
    journal?.name,
    locale,
    t("journal.description.title") || "",
  );
  const canComment = journal?.comment_access === ArticleAccess.OPEN;

  const refetchAll = () => {
    if (!journalId) return;
    queryClient.invalidateQueries({
      queryKey: ["journal", "ratings"],
    });
    refetchPreview();
    refetchStats();
  };

  const handleSubmitReview = (rating: number, text: string) => {
    if (!journalId) return;
    createRating(
      { journal_id: journalId, stars: rating, review: text },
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
    if (!journalId) return;
    deleteRating(id, {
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

  const renderReview = (review: JournalRating, isSlider = false) => (
    <div key={review.id} className={isSlider ? "md:px-2" : "w-full md:mb-4"}>
      <ReviewCard
        userName={review.user?.full_name || t("articles.reviews.unknownUser")}
        rating={review.stars}
        date={fullDateTimeFormat(review.created_at)}
        text={review.review}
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
      <SectionHeader
        title={t("articles.reviews.title")}
        buttonText={reviewsTotal > 0 ? t("articles.reviews.viewAll") : undefined}
        onButtonClick={reviewsTotal > 0 ? handleOpenDrawer : undefined}
        rightIcon={<ArrowRight size={20} />}
      />

      {isPreviewLoading ? (
        renderInfoMessage("articles.reviews.loading")
      ) : (
        <div className="mb-6 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Rating Summary (Right side) */}
          <div className="bg-white p-4 lg:col-span-1">
            <RatingSummary
              {...stats}
              onWriteReview={handleOpenReviewModal}
              canWriteReview={canComment}
            />
          </div>
          {/* Carousel (Left side) */}
          <div className="min-w-0 lg:col-span-2">
            {previewReviews.length > 0 ? (
              <div className="group relative md:px-2">
                {previewReviews.length > 2 && (
                  <button
                    onClick={() => carouselRef.current?.prev()}
                    className="absolute top-1/2 -left-1 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 opacity-0 shadow-sm transition-all group-hover:opacity-100 hover:bg-zinc-50 sm:-left-2 sm:flex"
                  >
                    <ChevronLeft size={20} />
                  </button>
                )}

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

                {previewReviews.length > 2 && (
                  <button
                    onClick={() => carouselRef.current?.next()}
                    className="absolute top-1/2 -right-1 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 opacity-0 shadow-sm transition-all group-hover:opacity-100 hover:bg-zinc-50 sm:-right-2 sm:flex"
                  >
                    <ChevronRight size={20} />
                  </button>
                )}
              </div>
            ) : (
              <div className="flex h-full items-center justify-center rounded-xl border-2 border-dashed border-zinc-100 bg-zinc-50/30 p-8">
                {renderInfoMessage("articles.reviews.noReviews")}
              </div>
            )}
          </div>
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
      >
        <div className="h-full overflow-y-auto" ref={drawerScrollRef}>
          <div className="border-b border-zinc-200/80 px-5 py-6 dark:border-zinc-800">
            <RatingSummary
              {...stats}
              onWriteReview={handleOpenReviewModal}
              canWriteReview={canComment}
            />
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
        journalName={journalName}
        onSubmit={handleSubmitReview}
        isSubmitting={isSubmitting}
      />
    </section>
  );
}
