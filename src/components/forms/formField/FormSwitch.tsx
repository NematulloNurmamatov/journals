"use client";

import React from 'react';
import { FormControl, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Switch } from '@/components/ui/switch';

interface FormSwitchProps {
    label: string;
    required?: boolean;
    value?: boolean;
    onChange?: (value: boolean) => void;
    disabled?: boolean;
    className?: string;
}

const FormSwitch: React.FC<FormSwitchProps> = ({
    label,
    required,
    value,
    onChange,
    disabled = false,
    className,
}) => {
    return (
        <FormItem className={`flex items-center justify-between rounded-lg border p-4 shadow-sm ${className || ''}`}>
            <div className="space-y-0.5">
                <FormLabel className="text-base font-medium">
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </FormLabel>
            </div>
            <FormControl>
                <Switch
                    checked={value}
                    onCheckedChange={onChange}
                    disabled={disabled}
                />
            </FormControl>
            <FormMessage />
        </FormItem>
    );
};

export default FormSwitch;
