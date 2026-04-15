"use client";
import { Plus } from "lucide-react";
import { GradientButton } from "@/components/ui";

interface NoticeSectionProps {
  onOpenModal: () => void;
  t: (key: string) => string;
}

export const NoticeSection = ({ onOpenModal, t }: NoticeSectionProps) => (
  <div className="border border-[#FEF3C7] bg-[#FFFBEB] px-8 py-6">
    <div className="mb-4 flex gap-4">
      <div className="bg-primary flex h-8 w-8 shrink-0 items-center justify-center rounded-full">
        <span className="text-xl font-bold text-white">!</span>
      </div>
      <div className="space-y-3">
        <h4 className="text-lg font-bold text-[#1E293B]">{t("common.note")}</h4>
        <p className="text-[15px] leading-relaxed font-normal text-[#1E293B]/70">
          {t("profile.workplace.noticeDescription")}
        </p>
      </div>
    </div>
    <GradientButton onClick={onOpenModal} leftIcon={<Plus className="h-5 w-5" />}>
      {t("profile.workplace.addOrganization")}
    </GradientButton>
  </div>
);
