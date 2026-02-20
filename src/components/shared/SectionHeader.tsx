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
        <div className="flex flex-wrap items-center justify-between gap-3 py-2 sm:py-4">
            <h2 className="font-ibm-sans font-normal text-lg sm:text-xl md:text-2xl lg:text-[28px] leading-tight sm:leading-9 tracking-normal text-brand">
                {title}
            </h2>
            {buttonText && (
                <GradientButton onClick={onButtonClick} href={href} rightIcon={rightIcon}>
                    {buttonText}
                </GradientButton>
            )}
        </div>
    );
}
