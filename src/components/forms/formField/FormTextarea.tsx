"use client";

import React from "react";
import { FormControl, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";

interface FormTextareaProps {
  label: string;
  required?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  rows?: number;
  maxLength?: number;
}

const FormTextarea: React.FC<FormTextareaProps> = ({
  label,
  required,
  value,
  onChange,
  placeholder,
  disabled = false,
  className,
  rows = 4,
  maxLength,
}) => {
  return (
    <FormItem className={className || "flex-1"}>
      <FormLabel className="text-gray-light-6 mb-2 block text-base font-normal">
        {label}
        {required && <span className="text-destructive ml-1">*</span>}
      </FormLabel>
      <FormControl>
        <div className="relative">
          <Textarea
            value={value === undefined || value === null ? "" : String(value)}
            className="border-input min-h-[120px] w-full px-[14px] py-3 text-base"
            style={{
              borderRadius: "1px",
              fontSize: "16px",
              height: "120px",
              width: "100%",
              backgroundColor: "white",
            }}
            placeholder={placeholder}
            disabled={disabled}
            onChange={(e) => onChange?.(e.target.value)}
            rows={rows}
            maxLength={maxLength}
          />
          {maxLength && (
            <div className="flex items-end justify-end rounded px-2 py-1 text-xs text-black">
              {value?.length ?? 0}/{maxLength}
            </div>
          )}
        </div>
      </FormControl>
      <FormMessage />
    </FormItem>
  );
};

export default FormTextarea;
