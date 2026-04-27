"use client";

import { useMemo, useState } from "react";
import { Drawer, message } from "antd";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowRight, PlusIcon, X } from "lucide-react";

import { SectionHeader } from "@/components/shared";
import { GradientButton } from "@/components/ui";
import { useTranslation } from "@/contexts/TranslationContext";
import { useAuth } from "@/contexts/AuthContext";
import { ArticleAccess } from "@/constants";
import { ArticleJournal, JournalDetail, JournalRating } from "@/types";
import { fullDateTimeFormat, getLocalizedContent } from "@/utils";
import {
  journalKeys,
  useCreateJournalRating,
  useDeleteJournalRating,
  useJournalRatings,
  useJournalRatingStats,
} from "@/lib/api/hooks/useJournal";
import { useUserProfile } from "@/lib/api/hooks/useUser";
import { useAppSelector } from "@/redux";
import { getJournalId } from "@/redux/selectors/useJournalSelector";

import { Pagination } from "../../articles/components/Pagination";
import { RatingSummary } from "./RatingSummary";
import { ReviewAddModal } from "./ReviewAddModal";
import { ReviewCard } from "./ReviewCard";

const PREVIEW_COUNT = 2;
const DRAWER_PAGE_SIZE = 10;

interface ReviewsSectionProps {
  journal?: ArticleJournal | JournalDetail;
}

export function ReviewsSection({ journal }: ReviewsSectionProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [drawerPage, setDrawerPage] = useState(1);

  const { t, locale } = useTranslation();
  const { isAuthenticated, openLoginModal } = useAuth();
  const queryClient = useQueryClient();
  const reduxJournalId = useAppSelector(getJournalId);
  const journalId = journal?.id || reduxJournalId || undefined;

  const { data: userProfile } = useUserProfile();
  const currentUserId = userProfile?.data?.user_id;

  const {
    data: previewResponse,
    isLoading: isPreviewLoading,
    refetch: refetchPreview,
  } = useJournalRatings(journalId, { page: 1, page_size: PREVIEW_COUNT });
  const { data: drawerResponse, refetch: refetchDrawer } = useJournalRatings(
    isDrawerOpen ? journalId : undefined,
    { page: drawerPage, page_size: DRAWER_PAGE_SIZE },
  );
  const { data: statsResponse, refetch: refetchStats } = useJournalRatingStats(journalId);

  const { mutate: createRating, isPending: isSubmitting } = useCreateJournalRating();
  const { mutate: deleteRating, isPending: isDeleting } = useDeleteJournalRating();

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

  const journalName = getLocalizedContent(
    journal?.name,
    locale,
    t("journal.description.title") || "",
  );
  const canComment = journal?.comment_access === ArticleAccess.OPEN;

  const refetchAll = () => {
    if (!journalId) return;
    queryClient.invalidateQueries({
      queryKey: ["journal", "ratings", journalId],
    });
    queryClient.invalidateQueries({
      queryKey: journalKeys.ratingStats(journalId),
    });
    refetchPreview();
    refetchStats();
    if (isDrawerOpen) refetchDrawer();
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
    setDrawerPage(1);
    setIsDrawerOpen(true);
  };

  const renderReview = (review: JournalRating) => (
    <ReviewCard
      key={review.id}
      userName={review.user?.full_name || t("articles.reviews.unknownUser")}
      rating={review.stars}
      date={fullDateTimeFormat(review.created_at)}
      text={review.review}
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
        buttonText={t("articles.reviews.viewAll")}
        onButtonClick={handleOpenDrawer}
        rightIcon={<ArrowRight size={20} />}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {reviewsTotal > 0 && (
          <aside className="lg:col-span-1 lg:h-full">
            <div className="flex flex-col justify-center border border-zinc-200/80 bg-white p-4 dark:border-zinc-700/50 dark:bg-zinc-800">
              <div className="mb-4 flex items-center justify-between gap-2">
                <h3 className="font-ibm-sans text-primary text-lg font-semibold dark:text-zinc-100">
                  {t("articles.reviews.rateJournal")}
                </h3>
                <GradientButton
                  onClick={handleOpenReviewModal}
                  rightIcon={<PlusIcon size={16} />}
                  className="h-8! px-3! text-xs!"
                  disabled={!canComment}
                >
                  {t("articles.reviews.writeReview")}
                </GradientButton>
              </div>
              <RatingSummary {...stats} />
            </div>
          </aside>
        )}
        <div className="lg:col-span-2">
          {isPreviewLoading
            ? renderInfoMessage("articles.reviews.loading")
            : previewReviews.length > 0
              ? previewReviews.map(renderReview).slice(0, 1)
              : renderInfoMessage("articles.reviews.noReviews")}
        </div>
      </div>

      <Drawer
        open={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        placement="right"
        size={576}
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
        journalName={journalName}
        onSubmit={handleSubmitReview}
        isSubmitting={isSubmitting}
      />
    </section>
  );
}
