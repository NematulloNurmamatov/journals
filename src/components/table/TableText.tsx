import React from 'react';
import { cn } from '@/lib/utils';

interface TableTextProps {
    text: string;
    onClick?: () => void;
    disabled?: boolean;
    className?: string;
}

const TableText: React.FC<TableTextProps> = ({ text, onClick, disabled = false, className }) => {
    return (
        <button
            type="button"
            onClick={onClick}
            disabled={disabled}
            className={cn(
                "flex-1 text-left text-[14px] sm:text-base font-medium text-zinc-900 dark:text-zinc-100 line-clamp-2 hover:text-brand hover:underline disabled:pointer-events-none disabled:text-zinc-900 dark:disabled:text-zinc-100",
                className
            )}
        >
            {text ?? '-'}
        </button>
    );
};

export default TableText;