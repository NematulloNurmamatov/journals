"use client";

import React from "react";
import { FormControl, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input, Button } from "antd";
import { PlusIcon, Trash2 } from "lucide-react";

interface FormReferencesProps {
  label?: string;
  required?: boolean;
  value?: string[];
  onChange?: (value: string[]) => void;
  placeholder?: string;
  addButtonText?: string;
  disabled?: boolean;
  className?: string;
  size?: "small" | "middle" | "large";
}

const FormReferences: React.FC<FormReferencesProps> = ({
  label,
  required,
  value = [],
  onChange,
  placeholder,
  addButtonText = "Qo'shish",
  disabled = false,
  className,
  size = "large",
}) => {
  const handleAddReference = () => {
    const currentValues = value || [];
    onChange?.([...currentValues, ""]);
  };

  const handleRemoveReference = (index: number) => {
    const newReferences = [...(value || [])];
    newReferences.splice(index, 1);
    onChange?.(newReferences);
  };

  const handleChangeReference = (index: number, newValue: string) => {
    const newReferences = [...(value || [])];
    newReferences[index] = newValue;
    onChange?.(newReferences);
  };

  return (
    <FormItem className={`w-full ${className || ""}`}>
      {label && (
        <FormLabel className="text-gray-light-6 mb-2 block text-base font-normal">
          {label}
          {required && <span className="text-destructive ml-1">*</span>}
        </FormLabel>
      )}
      <FormControl>
        <div className="space-y-3">
          {(value || []).map((reference, index) => (
            <div key={index} className="flex items-center gap-2">
              <Input
                value={reference}
                onChange={(e) => handleChangeReference(index, e.target.value)}
                placeholder={placeholder}
                className="border-input flex-1 px-[14px] py-3 text-base"
                style={{
                  borderRadius: "1px",
                  fontSize: "16px",
                  height: "48px",
                  width: "100%",
                }}
                size={size}
                disabled={disabled}
              />
              <Button
                type="text"
                danger
                icon={<Trash2 size={16} />}
                onClick={() => handleRemoveReference(index)}
                size={size}
                disabled={disabled}
              />
            </div>
          ))}
          <Button
            type="dashed"
            icon={<PlusIcon size={16} />}
            onClick={handleAddReference}
            className="w-full"
            size={size}
            disabled={disabled}
          >
            {addButtonText}
          </Button>
        </div>
      </FormControl>
      <FormMessage />
    </FormItem>
  );
};

export default FormReferences;
