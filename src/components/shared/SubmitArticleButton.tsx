"use client";

import { useState, ReactNode } from "react";
import { useRouter } from "next/navigation";
import { PlusIcon } from "lucide-react";
import { useTranslation } from "@/contexts/TranslationContext";
import { useAuth } from "@/contexts/AuthContext";
import { SubmissionGuidelineModal } from "./SubmissionGuidelineModal";
import { GradientButton } from "@/components/ui";
import type { GradientButtonProps } from "@/components/ui/GradientButton";

interface SubmitArticleButtonProps {
  className?: string;
  children?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
  disabled?: boolean;
  /** Passed straight through to GradientButton so a design variant can restyle the shell. */
  variant?: GradientButtonProps["variant"];
  containerClassName?: GradientButtonProps["containerClassName"];
}

export function SubmitArticleButton({
  className,
  children,
  rightIcon,
  fullWidth = false,
  disabled = false,
  variant = "outline",
  containerClassName,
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
        variant={variant}
        containerClassName={containerClassName}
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
