"use client";
import { Plus } from "lucide-react";

interface NoticeSectionProps {
  onOpenModal: () => void;
  t: (key: string) => string;
}

export const NoticeSection = ({ onOpenModal, t }: NoticeSectionProps) => (
  <div className="rounded-lg border border-[#FEF3C7] bg-[#FFFBEB] p-8">
    <div className="mb-4 flex gap-4">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600">
        <span className="text-xl font-bold text-white">!</span>
      </div>
      <div className="space-y-3">
        <h4 className="text-lg font-bold text-[#1E293B]">{t("common.note")}</h4>
        <p className="text-[15px] leading-relaxed font-normal text-[#1E293B]/70">
          {t("profile.workplace.noticeDescription")}
        </p>
      </div>
    </div>
    <button
      onClick={onOpenModal}
      className="flex items-center gap-2 rounded-lg bg-[#1D61F2] px-5 py-2.5 font-semibold text-white transition-colors hover:bg-blue-700"
    >
      <Plus className="h-5 w-5" />
      <span>{t("profile.workplace.addOrganization")}</span>
    </button>
  </div>
);
