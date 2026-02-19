"use client";

import React from 'react';
import { FormControl, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import TagField from '@/components/ui/TagField';

interface FormTagProps {
    label: string;
    required?: boolean;
    value?: string[];
    onChange?: (tags: string[]) => void;
    disabled?: boolean;
    className?: string;
}

const FormTag: React.FC<FormTagProps> = ({
    label,
    required,
    value = [],
    onChange,
    className,
}) => {
    return (
        <FormItem className={className || 'w-full'}>
            <FormLabel className="text-base font-normal text-gray-light-6 block mb-2">
                {label}
                {required && <span className="text-red-500 ml-1">*</span>}
            </FormLabel>
            <FormControl>
                <TagField
                    value={value}
                    onChange={onChange}
                />
            </FormControl>
            <FormMessage />
        </FormItem>
    );
};

export default FormTag;
