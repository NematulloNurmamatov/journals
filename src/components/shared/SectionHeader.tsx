import { GradientButton } from "@/components/ui/GradientButton";
import { ReactNode } from "react";

export interface SectionHeaderProps {
  title: string;
  buttonText?: string;
  onButtonClick?: () => void;
  rightIcon?: ReactNode;
  href?: string;
  disabled?: boolean;
}

export function SectionHeader({
  title,
  buttonText,
  onButtonClick,
  rightIcon,
  href,
  disabled,
}: SectionHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 py-2 sm:py-4">
      <h2 className="font-ibm-sans text-brand text-lg leading-tight font-normal tracking-normal sm:text-xl sm:leading-9 md:text-2xl lg:text-[28px]">
        {title}
      </h2>
      {buttonText && (
        <GradientButton
          onClick={onButtonClick}
          href={href}
          rightIcon={rightIcon}
          disabled={disabled}
          className="px-3! sm:px-4!"
        >
          <span className="hidden sm:inline">{buttonText}</span>
        </GradientButton>
      )}
    </div>
  );
}
