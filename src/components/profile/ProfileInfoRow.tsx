import React from 'react';
import { cn } from '@/utils';

interface ProfileInfoRowProps {
    label: string;
    value: string | number | React.ReactNode;
    isLast?: boolean;
    className?: string;
    valueClassName?: string;
}

export function ProfileInfoRow({
    label,
    value,
    isLast = false,
    className,
    valueClassName
}: ProfileInfoRowProps) {
    return (
        <div className={cn(
            "p-4 grid grid-cols-1 md:grid-cols-3 gap-4 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors",
            !isLast && "border-b border-zinc-200 dark:border-zinc-800",
            className
        )}>
            <div className="font-medium text-zinc-500">{label}</div>
            <div className={cn(
                "md:col-span-2 text-zinc-900 dark:text-zinc-100",
                valueClassName
            )}>
                {value}
            </div>
        </div>
    );
}
