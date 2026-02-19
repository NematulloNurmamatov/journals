"use client";

import React from 'react';
import { FormControl, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';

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
        <FormItem className={className || 'flex-1'}>
            <FormLabel className="text-base font-normal text-gray-light-6 block mb-2">
                {label}
                {required && <span className="text-destructive ml-1">*</span>}
            </FormLabel>
            <FormControl>
                <div className="relative">
                    <Textarea
                        value={value === undefined || value === null ? '' : String(value)}
                        className="w-full text-base px-[14px] py-3 border-input min-h-[120px]"
                        style={{
                            borderRadius: '1px',
                            fontSize: '16px',
                            height: '120px',
                            width: '100%',
                            backgroundColor: 'white',
                        }}
                        placeholder={placeholder}
                        disabled={disabled}
                        onChange={(e) => onChange?.(e.target.value)}
                        rows={rows}
                        maxLength={maxLength}
                    />
                    {maxLength && (
                        <div className="flex items-end justify-end text-xs text-black px-2 py-1 rounded">
                            {(value?.length ?? 0)}/{maxLength}
                        </div>
                    )}
                </div>
            </FormControl>
            <FormMessage />
        </FormItem>
    );
};

export default FormTextarea;
