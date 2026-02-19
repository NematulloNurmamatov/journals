"use client";

import React from 'react';
import { CalendarIcon } from 'lucide-react';
import { FormControl, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/utils';
import moment from 'moment';


interface FormDateProps {
    label: string;
    required?: boolean;
    value?: Date | string;
    onChange?: (date: Date | undefined) => void;
    placeholder?: string;
    disabled?: boolean;
    className?: string;
}

const FormDate: React.FC<FormDateProps> = ({
    label,
    required,
    value,
    onChange,
    placeholder = 'Sanani tanlang',
    disabled = false,
    className,
}) => {
    const date = value ? new Date(value) : undefined;

    return (
        <FormItem className={className || 'flex-1'}>
            <FormLabel className="text-base font-normal text-gray-light-6 block mb-2">
                {label}
                {required && <span className="text-red-500 ml-1">*</span>}
            </FormLabel>
            <Popover>
                <PopoverTrigger asChild>
                    <FormControl>
                        <Button
                            variant={'outline'}
                            className={cn(
                                'w-full h-12 px-4 text-left font-normal text-base',
                                !date && 'text-muted-foreground'
                            )}
                            disabled={disabled}
                        >
                            {date ? (
                                moment(date).format('DD.MM.YYYY')
                            ) : (
                                <span>{placeholder}</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                    </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={onChange}
                        disabled={(date) =>
                            date < new Date('1900-01-01')
                        }
                        initialFocus
                    />
                </PopoverContent>
            </Popover>
            <FormMessage />
        </FormItem>
    );
};

export default FormDate;
