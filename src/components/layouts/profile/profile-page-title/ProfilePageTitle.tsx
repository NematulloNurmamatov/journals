"use client";

import { cn } from '@/lib/utils';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface ProfilePageTitleProps {
    title: string;
    className?: string;
    showBackButton?: boolean;
}

export function ProfilePageTitle({ title, className, showBackButton }: ProfilePageTitleProps) {
    const router = useRouter();

    const handleBack = () => {
        if (showBackButton) {
            router.back();
        }
    };

    return (
        <div
            onClick={handleBack}
            className={cn(
                "flex items-center gap-4 transition-colors w-fit",
                showBackButton && "cursor-pointer hover:opacity-80 group",
                !showBackButton && "cursor-default"
            )}
        >
            {showBackButton && (
                <div className="p-2 bg-zinc-100 rounded-full group-hover:bg-zinc-200 transition-colors">
                    <ArrowLeft className="w-5 h-5 text-zinc-600" />
                </div>
            )}
            <h1 className={cn("text-xl md:text-[28px] font-normal text-primary", className)}>
                {title}
            </h1>
        </div>
    );
}
