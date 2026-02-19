import { GradientButton } from '@/components/ui/GradientButton';
import { ReactNode } from 'react';

export interface SectionHeaderProps {
    title: string;
    buttonText?: string;
    onButtonClick?: () => void;
    rightIcon?: ReactNode;
    href?: string;
}

export function SectionHeader({
    title,
    buttonText,
    onButtonClick,
    rightIcon,
    href,
}: SectionHeaderProps) {
    return (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 py-4">
            <h2 className="font-ibm-sans font-normal text-[28px] leading-[36px] tracking-normal align-middle text-brand dark:text-zinc-100">
                {title}
            </h2>
            {buttonText && (
                <GradientButton onClick={onButtonClick} href={href} rightIcon={rightIcon} >
                    {buttonText}
                </GradientButton>
            )}
        </div>
    );
}
