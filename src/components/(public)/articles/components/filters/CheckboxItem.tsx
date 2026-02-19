'use client';

import React from 'react';
import { CheckIcon } from 'lucide-react';
import { cn } from '@/utils';

interface CheckboxItemProps {
    label: string;
    isSelected: boolean;
    onClick: () => void;
}

export const CheckboxItem: React.FC<CheckboxItemProps> = ({ label, isSelected, onClick }) => (
    <button
        onClick={onClick}
        className="flex items-center gap-2 w-full group transition-colors"
    >
        <div className={cn(
            "w-5 h-5 border-2 border-brand rounded flex items-center justify-center transition-colors shrink-0",
            isSelected ? "border-brand bg-brand" : ""
        )}>
            {isSelected && <CheckIcon size={20} strokeWidth={3} className="" color='white' />}
        </div>
        <span className="text-base text-brand">{label}</span>
    </button>
);
