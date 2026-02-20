import { cn } from '@/lib/utils';

interface HeroTitleProps {
    title: string;
    className?: string;
}

export function HeroTitle({ title, className }: HeroTitleProps) {
    return (
        <h1 className={cn("font-ibm-sans font-normal text-xl sm:text-2xl md:text-3xl lg:text-4xl text-white tracking-wide text-center px-4", className)}>
            {title}
        </h1>
    );
}
