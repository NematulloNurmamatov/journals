"use client";

import { useState, ReactNode } from "react";
import { useRouter } from "next/navigation";
import { PlusIcon } from "lucide-react";
import { useTranslation } from "@/contexts/TranslationContext";
import { useAuth } from "@/contexts/AuthContext";
import { SubmissionGuidelineModal } from "./SubmissionGuidelineModal";
import { GradientButton } from "@/components/ui";

interface SubmitArticleButtonProps {
  className?: string;
  children?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
  disabled?: boolean;
}

export function SubmitArticleButton({
  className,
  children,
  rightIcon,
  fullWidth = false,
  disabled = false,
}: SubmitArticleButtonProps) {
  const { t } = useTranslation();
  const { isAuthenticated, openLoginModal } = useAuth();
  const router = useRouter();
  const [isGuidelineModalOpen, setIsGuidelineModalOpen] = useState(false);

  const handleClick = () => {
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

  return (
    <>
      <GradientButton
        onClick={handleClick}
        variant="outline"
        disabled={disabled}
        rightIcon={rightIcon ?? <PlusIcon className="h-4 w-4" />}
        className={`${fullWidth ? "w-full" : ""} ${className ?? ""}`.trim()}
      >
        {children ?? t("articles.submitButton")}
      </GradientButton>

      <SubmissionGuidelineModal
        isOpen={isGuidelineModalOpen}
        onClose={() => setIsGuidelineModalOpen(false)}
        onConfirm={handleConfirm}
      />
    </>
  );
}
