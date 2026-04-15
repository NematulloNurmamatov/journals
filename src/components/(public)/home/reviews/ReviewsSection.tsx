"use client";

import { SectionHeader } from "@/components/shared";
import { PlusIcon } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "@/contexts/TranslationContext";
import { useAuth } from "@/contexts/AuthContext";
import { getLocalizedContent, fullDateTimeFormat } from "@/utils";
import { ArticleJournal, JournalDetail } from "@/types";
import { ArticleAccess } from "@/constants/enums";
import { ReviewCard } from "./ReviewCard";
import { ReviewAddModal } from "./ReviewAddModal";
import {
  useJournalRatings,
  useCreateJournalRating,
  useDeleteJournalRating,
  journalKeys,
} from "@/lib/api/hooks/useJournal";
import { useQueryClient } from "@tanstack/react-query";
import { useUserProfile } from "@/lib/api/hooks/useUser";
import { useAppSelector } from "@/redux";
import { getJournalId } from "@/redux/selectors/useJournalSelector";
import { message } from "antd";

export function ReviewsSection({ journal }: { journal?: ArticleJournal | JournalDetail }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { t, locale } = useTranslation();
  const { isAuthenticated, openLoginModal } = useAuth();
  const reduxJournalId = useAppSelector(getJournalId);

  const journalId = journal?.id || reduxJournalId || undefined;
  const {
    data: ratingsResponse,
    isLoading,
    refetch,
  } = useJournalRatings(journalId, { page_size: 10 });

  const { mutate: createRating, isPending } = useCreateJournalRating();
  const { mutate: deleteRating, isPending: isDeleting } = useDeleteJournalRating();
  const queryClient = useQueryClient();
  const { data: userProfile } = useUserProfile();
  const currentUserId = userProfile?.data?.user_id;

  const reviews = ratingsResponse?.data?.items || [];

  const journalName = getLocalizedContent(
    journal?.name,
    locale,
    t("journal.description.title") || "",
  );

  const handleSubmitReview = (rating: number, text: string) => {
    if (!journalId) return;
    createRating(
      { journal_id: journalId as number, stars: rating, review: text },
      {
        onSuccess: () => {
          message.success(t("articles.reviews.messages.success"));
          queryClient.invalidateQueries({ queryKey: journalKeys.ratings(journalId as number) });
          refetch();
          setIsModalOpen(false);
        },
        onError: (error: unknown) => {
          const axiosError = error as any;
          const msg = axiosError?.response?.data?.message || "";
          if (msg.toLowerCase().includes("already exists")) {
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
        queryClient.invalidateQueries({ queryKey: journalKeys.ratings(journalId as number) });
        refetch();
      },
      onError: () => {
        message.error(t("articles.reviews.messages.errorDelete"));
      },
    });
  };

  const canComment = journal?.comment_access === ArticleAccess.OPEN;

  return (
    <section>
      <SectionHeader
        title={t("articles.reviews.title")}
        buttonText={canComment ? t("articles.reviews.writeReview") : undefined}
        onButtonClick={isAuthenticated ? () => setIsModalOpen(true) : () => openLoginModal()}
        rightIcon={<PlusIcon size={20} />}
      />

      <div>
        {isLoading ? (
          <p className="font-ibm-sans py-4 text-center text-sm text-zinc-500">
            {t("articles.reviews.loading")}
          </p>
        ) : reviews.length > 0 ? (
          reviews.map((review) => {
            const formattedDate = fullDateTimeFormat(review.created_at);

            return (
              <ReviewCard
                key={review.id}
                userName={review.user?.full_name || t("articles.reviews.unknownUser")}
                rating={review.stars}
                date={formattedDate}
                text={review.review}
                avatarUrl={null}
                isOwner={!!currentUserId && review.user_id === currentUserId}
                onDelete={() => handleDeleteReview(review.id)}
                isDeleting={isDeleting}
              />
            );
          })
        ) : (
          <p className="font-ibm-sans py-4 text-center text-sm text-zinc-500">
            {t("articles.reviews.noReviews")}
          </p>
        )}
      </div>

      <ReviewAddModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        journalName={journalName}
        onSubmit={handleSubmitReview}
        isSubmitting={isPending}
      />
    </section>
  );
}
