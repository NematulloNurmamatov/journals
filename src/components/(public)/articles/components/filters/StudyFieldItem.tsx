'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronRight, CheckIcon } from 'lucide-react';
import { StudyField } from '@/types';
import { cn } from '@/utils';
import { getLocalizedContent } from '@/utils/formatters';

interface StudyFieldItemProps {
    field: StudyField;
    selectedFields: number[];
    toggleField: (id: number) => void;
    locale: string;
    level?: number;
}

export const StudyFieldItem: React.FC<StudyFieldItemProps> = ({ field, selectedFields, toggleField, locale, level = 0 }) => {
    const isSelected = selectedFields.includes(field.id);
    const hasChildren = field.children && field.children.length > 0;
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="space-y-1">
            <div className="flex items-center gap-2 group w-full">
                {hasChildren ? (
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="p-1 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded transition-colors"
                    >
                        {isOpen ? (
                            <ChevronDown className="w-3.5 h-3.5 text-zinc-500" />
                        ) : (
                            <ChevronRight className="w-3.5 h-3.5 text-zinc-500" />
                        )}
                    </button>
                ) : (
                    <div className="w-5.5" /> // spacer
                )}

                <button
                    onClick={() => toggleField(field.id)}
                    className="flex items-center gap-2 flex-1 text-left w-full group transition-colors"
                >
                    <div className={cn(
                        "w-5 h-5 border-2 border-brand rounded flex items-center justify-center transition-colors shrink-0",
                        isSelected ? "border-brand bg-brand" : "border-brand/40 bg-white dark:bg-zinc-800"
                    )}>
                        {isSelected && <CheckIcon size={20} strokeWidth={3} className="" color='white' />}
                    </div>
                    <span className={cn(
                        "text-base transition-colors",
                        isSelected ? "text-brand font-medium" : "text-brand/80 group-hover:text-brand"
                    )}>
                        {getLocalizedContent(field.name, locale)}
                    </span>
                </button>
            </div>

            {isOpen && hasChildren && (
                <div className="ml-4 pl-2 border-l border-zinc-100 dark:border-zinc-800 space-y-1 mt-1">
                    {field.children?.map(child => (
                        <StudyFieldItem
                            key={child.id}
                            field={child}
                            selectedFields={selectedFields}
                            toggleField={toggleField}
                            locale={locale}
                            level={level + 1}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};
