import { GradientButton } from '@/components/ui/GradientButton';
import { PlusIcon } from 'lucide-react';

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
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 py-4">
      <h2 className="font-ibm-sans font-normal text-[28px] leading-[36px] tracking-normal align-middle text-brand dark:text-zinc-100">
        {title}
      </h2>
      {buttonText && (
        <GradientButton onClick={onButtonClick} rightIcon={<PlusIcon />} >
          {buttonText}
        </GradientButton>
      )}
    </div>
  );
}
