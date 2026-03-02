"use client";

import React from "react";
import { FormControl, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import TagField from "@/components/ui/TagField";

interface FormTagProps {
  label: string;
  required?: boolean;
  value?: string[];
  onChange?: (tags: string[]) => void;
  disabled?: boolean;
  className?: string;
}

const FormTag: React.FC<FormTagProps> = ({ label, required, value = [], onChange, className }) => {
  return (
    <FormItem className={className || "w-full"}>
      <FormLabel className="text-gray-light-6 mb-2 block text-base font-normal">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </FormLabel>
      <FormControl>
        <TagField value={value} onChange={onChange} />
      </FormControl>
      <FormMessage />
    </FormItem>
  );
};

export default FormTag;
