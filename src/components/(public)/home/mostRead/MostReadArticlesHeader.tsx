import { GradientButton } from "@/components/ui/GradientButton";
import { PlusIcon } from "lucide-react";

export interface MostReadArticlesHeaderProps {
  title: string;
  buttonText?: string;
  onButtonClick?: () => void;
}

export function MostReadArticlesHeader({
  title,
  buttonText,
  onButtonClick,
}: MostReadArticlesHeaderProps) {
  return (
    <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
      <h2 className="font-ibm-sans text-brand align-middle text-[28px] leading-[36px] font-normal tracking-normal dark:text-zinc-100">
        {title}
      </h2>
      {buttonText && (
        <GradientButton onClick={onButtonClick} rightIcon={<PlusIcon />}>
          {buttonText}
        </GradientButton>
      )}
    </div>
  );
}
