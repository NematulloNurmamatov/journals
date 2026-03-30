"use client";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "antd";
import { GradientButton } from "@/components/ui";

interface MetricEditDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  metric: {
    source: string;
    label: string;
    hIndex: number;
    url: string;
  } | null;
  onMetricChange: (metric: any) => void;
  onSave: () => void;
  isLoading: boolean;
  t: (key: string) => string;
}

export const MetricEditDialog = ({
  isOpen,
  onOpenChange,
  metric,
  onMetricChange,
  onSave,
  isLoading,
  t,
}: MetricEditDialogProps) => {
  if (!metric) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="p-8 sm:max-w-2xl">
        <DialogHeader className="mb-4">
          <DialogTitle className="text-2xl font-bold text-[#1E293B]">
            H-Index ({metric.label}) {t("common.edit")}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="flex gap-4 rounded-lg border border-[#FEF3C7] bg-[#FFFBEB] p-5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FCD34D]">
              <span className="text-xl font-bold text-white">!</span>
            </div>
            <div className="space-y-3">
              <h4 className="text-lg font-bold text-[#92400E]">{t("common.note")}</h4>
              <div className="space-y-2 text-[15px] leading-relaxed font-medium text-[#92400E]">
                <p>
                  Iltimos, {metric.label} profil sahifangizdagi H-index qiymatini to'g'ri kiriting.
                  Ushbu ma'lumot sizning ilmiy faoliyatingiz reytingini shakllantirishda
                  ishlatiladi.
                </p>
                <p>
                  Kiritilgan H-index {metric.label} dagi rasmiy profil bilan solishtirilganda mos
                  bo'lishi kerak.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="block text-[15px] font-semibold text-[#1E293B]">
                H-Index ({metric.label})
              </label>
              <Input
                placeholder="H-index"
                className="h-12 rounded-lg border-zinc-200 px-4 text-lg"
                type="number"
                value={metric.hIndex}
                onChange={(e) =>
                  onMetricChange({ ...metric, hIndex: parseInt(e.target.value) || 0 })
                }
              />
            </div>
            <div className="space-y-2">
              <label className="block text-[15px] font-semibold text-[#1E293B]">
                {metric.label} Profile URL
              </label>
              <Input
                placeholder="https://..."
                className="h-12 rounded-lg border-zinc-200 px-4 text-lg"
                value={metric.url}
                onChange={(e) => onMetricChange({ ...metric, url: e.target.value })}
              />
            </div>
          </div>
        </div>

        <DialogFooter className="mt-8">
          <GradientButton
            className="h-12 w-full text-lg font-medium"
            onClick={onSave}
            isLoading={isLoading}
          >
            {t("common.save")}
          </GradientButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
