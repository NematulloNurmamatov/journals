"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

import { useTranslation } from "@/contexts/TranslationContext";

interface SubmissionGuidelineModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function SubmissionGuidelineModal({
  isOpen,
  onClose,
  onConfirm,
}: SubmissionGuidelineModalProps) {
  const [agreed, setAgreed] = useState(false);
  const { t } = useTranslation();

  const handleConfirm = () => {
    if (agreed) {
      onConfirm();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl border-none p-8 outline-none md:min-w-2xl">
        <DialogHeader className="mb-6">
          <DialogTitle className="font-ibm-sans text-brand text-2xl font-bold tracking-tight uppercase">
            {t("submissionModal.title")}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-8">
          <div className="rounded-2xl border border-[#FFE7A5] bg-[#FFFBEB] p-6 md:p-8">
            <div className="flex gap-4 md:gap-6">
              <AlertCircle className="mt-1 h-8 w-8 shrink-0 text-[#F59E0B] md:h-10 md:w-10" />
              <div className="space-y-3">
                <h3 className="text-xl font-bold text-zinc-900 md:text-2xl">
                  {t("submissionModal.infoTitle")}
                </h3>
                <p className="text-base leading-relaxed text-zinc-700 md:text-lg">
                  {t("submissionModal.infoText")}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 py-2">
            <div className="relative flex h-6 w-6 items-center justify-center">
              <input
                type="checkbox"
                id="agreed"
                className="peer h-6 w-6 cursor-pointer appearance-none rounded border-2 border-zinc-300 transition-all checked:border-blue-500 checked:bg-blue-500"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
              />
              <svg
                className="pointer-events-none absolute h-4 w-4 text-white opacity-0 transition-opacity peer-checked:opacity-100"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <label
              htmlFor="agreed"
              className="cursor-pointer text-lg font-medium text-zinc-900 md:text-xl"
            >
              {t("submissionModal.checkboxText")}
              <Link
                href="#"
                className="text-blue-600 underline decoration-1 underline-offset-4 hover:text-blue-700"
                onClick={(e) => {
                  e.preventDefault();
                }}
              >
                {t("submissionModal.checkboxLink")}
              </Link>
              {t("submissionModal.checkboxSuffix")}
            </label>
          </div>

          <Button
            onClick={handleConfirm}
            disabled={!agreed}
            className="h-14 w-full rounded-lg text-lg font-bold transition-all md:w-auto md:px-12 md:text-xl"
            style={{
              backgroundColor: agreed ? "#93C5FD" : "#BFDBFE",
              color: "white",
              boxShadow: agreed ? "0 4px 14px 0 rgba(147, 197, 253, 0.39)" : "none",
            }}
          >
            {t("submissionModal.button")}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
