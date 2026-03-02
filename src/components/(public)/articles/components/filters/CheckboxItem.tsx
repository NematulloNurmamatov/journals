"use client";

import React from "react";
import { CheckIcon } from "lucide-react";
import { cn } from "@/utils";

interface CheckboxItemProps {
  label: string;
  isSelected: boolean;
  onClick: () => void;
}

export const CheckboxItem: React.FC<CheckboxItemProps> = ({ label, isSelected, onClick }) => (
  <button onClick={onClick} className="group flex w-full items-center gap-2 transition-colors">
    <div
      className={cn(
        "border-brand flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 transition-colors",
        isSelected ? "border-brand bg-brand" : "",
      )}
    >
      {isSelected && <CheckIcon size={20} strokeWidth={3} className="" color="white" />}
    </div>
    <span className="text-brand text-base">{label}</span>
  </button>
);
