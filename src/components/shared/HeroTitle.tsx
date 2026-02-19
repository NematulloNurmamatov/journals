import { cn } from '@/lib/utils';

interface HeroTitleProps {
    title: string;
    className?: string;
}

export function HeroTitle({ title, className }: HeroTitleProps) {
    return (
        <h1 className={cn("font-ibm-sans font-normal text-3xl md:text-4xl text-white tracking-wide", className)}>
            {title}
        </h1>
    );
}
