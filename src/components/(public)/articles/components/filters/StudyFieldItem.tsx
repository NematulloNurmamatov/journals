"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronRight, CheckIcon } from "lucide-react";
import { StudyField } from "@/types";
import { cn } from "@/utils";
import { getLocalizedContent } from "@/utils/formatters";

interface StudyFieldItemProps {
  field: StudyField;
  selectedFields: number[];
  toggleField: (id: number) => void;
  locale: string;
  level?: number;
}

export const StudyFieldItem: React.FC<StudyFieldItemProps> = ({
  field,
  selectedFields,
  toggleField,
  locale,
  level = 0,
}) => {
  const isSelected = selectedFields.includes(field.id);
  const hasChildren = field.children && field.children.length > 0;
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="space-y-1">
      <div className="group flex w-full items-center gap-2">
        {hasChildren ? (
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded p-1 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            {isOpen ? (
              <ChevronDown className="h-3.5 w-3.5 text-zinc-500" />
            ) : (
              <ChevronRight className="h-3.5 w-3.5 text-zinc-500" />
            )}
          </button>
        ) : (
          <div className="w-5.5" /> // spacer
        )}

        <button
          onClick={() => toggleField(field.id)}
          className="group flex w-full flex-1 items-center gap-2 text-left transition-colors"
        >
          <div
            className={cn(
              "border-brand flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 transition-colors",
              isSelected ? "border-brand bg-brand" : "border-brand/40 bg-white dark:bg-zinc-800",
            )}
          >
            {isSelected && <CheckIcon size={20} strokeWidth={3} className="" color="white" />}
          </div>
          <span
            className={cn(
              "text-base transition-colors",
              isSelected ? "text-brand font-medium" : "text-brand/80 group-hover:text-brand",
            )}
          >
            {getLocalizedContent(field.name, locale)}
          </span>
        </button>
      </div>

      {isOpen && hasChildren && (
        <div className="mt-1 ml-4 space-y-1 border-l border-zinc-100 pl-2 dark:border-zinc-800">
          {field.children?.map((child) => (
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
