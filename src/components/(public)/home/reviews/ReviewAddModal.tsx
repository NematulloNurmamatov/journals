"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { GradientButton } from "@/components/ui/GradientButton";

import { useTranslation } from "@/contexts/TranslationContext";

interface ReviewAddModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  journalName?: string;
  onSubmit?: (rating: number, text: string) => void;
  isSubmitting?: boolean;
}

export function ReviewAddModal({
  open,
  onOpenChange,
  journalName,
  onSubmit,
  isSubmitting = false,
}: ReviewAddModalProps) {
  const { t } = useTranslation();
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [text, setText] = useState("");

  const maxChars = 1000;

  const handleSubmit = () => {
    if (onSubmit) {
      onSubmit(rating, text);
    }
    handleClose();
  };

  const handleClose = () => {
    onOpenChange(false);
    setTimeout(() => {
      setRating(0);
      setText("");
    }, 200);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-none p-6 sm:max-w-xl">
        <DialogHeader className="mb-4">
          <DialogTitle className="px-6 text-center text-xl font-bold text-[#1E293B] dark:text-gray-100">
            {journalName}
          </DialogTitle>
        </DialogHeader>

        <div className="mb-6 flex justify-center gap-3">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              className="transition-transform outline-none hover:scale-110"
              onMouseEnter={() => setHoveredRating(star)}
              onMouseLeave={() => setHoveredRating(0)}
              onClick={() => setRating(star)}
            >
              <svg
                xmlns="http://www.2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className={`h-10 w-10 transition-colors ${
                  star <= (hoveredRating || rating)
                    ? "fill-yellow-400 text-yellow-400"
                    : "fill-gray-100 text-gray-100 dark:fill-zinc-800 dark:text-zinc-800"
                }`}
              >
                <path
                  fillRule="evenodd"
                  d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.006z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          ))}
        </div>

        <div className="mb-8 space-y-3">
          <label className="block text-[15px] font-medium text-[#1E293B] dark:text-gray-100">
            {t("articles.reviews.ratingLabel")}
          </label>
          <div className="relative">
            <Textarea
              value={text}
              onChange={(e) => setText(e.target.value.slice(0, maxChars))}
              placeholder={t("articles.reviews.textareaPlaceholder")}
              className="min-h-35 resize-none rounded-none border-gray-200 text-[15px] placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-blue-400 dark:border-zinc-700"
            />
            <div className="absolute right-0 -bottom-6 text-sm font-medium text-gray-500">
              {text.length} / {maxChars}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <GradientButton type="button" variant="outline" onClick={handleClose}>
            {t("common.cancel")}
          </GradientButton>
          <GradientButton
            type="button"
            onClick={handleSubmit}
            disabled={rating === 0 || isSubmitting}
            className="w-full"
          >
            {isSubmitting ? t("articles.reviews.submitting") : t("articles.reviews.submit")}
          </GradientButton>
        </div>
      </DialogContent>
    </Dialog>
  );
}
