"use client";

import React, { useState } from 'react';
import { FormControl, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { cn } from '@/utils';
import { Image as ImageIcon, X, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface FormImagesProps {
    label: string;
    required?: boolean;
    value?: string | string[];
    onChange?: (value: string | string[] | null) => void;
    disabled?: boolean;
    className?: string;
    accept?: string;
    maxSizeMB?: number;
    multiple?: boolean;
    preview?: boolean;
}

const FormImages: React.FC<FormImagesProps> = ({
    label,
    required,
    value,
    onChange,
    disabled = false,
    className,
    accept = 'image/*',
    maxSizeMB = 5,
    multiple = false,
    preview = true,
}) => {
    const [dragActive, setDragActive] = useState(false);

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        const files = e.dataTransfer.files;
        handleFiles(files);
    };

    const handleFiles = (files: FileList) => {
        if (!files || files.length === 0 || !onChange) return;

        const file = files[0];
        if (file.size > maxSizeMB * 1024 * 1024) {
            // Usually we would set form error here, but as a controlled component 
            // we might need a better way. For now, just logging/returning
            console.error(`Fayl hajmi ${maxSizeMB}MB dan oshmasligi kerak`);
            return;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
            const result = reader.result as string;
            if (multiple && Array.isArray(value)) {
                onChange([...value, result]);
            } else if (multiple) {
                onChange([result]);
            } else {
                onChange(result);
            }
        };
        reader.readAsDataURL(file);
    };

    const handleRemove = (index: number | null) => {
        if (!onChange) return;
        if (multiple && Array.isArray(value) && index !== null) {
            const newValue = value.filter((_, i) => i !== index);
            onChange(newValue.length > 0 ? newValue : null);
        } else {
            onChange(null);
        }
    };

    const fileArray = multiple && Array.isArray(value) ? value : value ? [value as string] : [];

    return (
        <FormItem className={className || 'w-full'}>
            <FormLabel className="text-lg font-medium text-zinc-900 dark:text-zinc-100 block mb-2">
                {label}
                {required && <span className="text-red-500 ml-1">*</span>}
            </FormLabel>
            <FormControl>
                <div className="space-y-4">
                    {/* Upload area */}
                    <div
                        className={cn(
                            'relative border-2 border-dashed rounded-lg p-6 transition-colors',
                            dragActive && 'border-primary bg-primary/5',
                            disabled && 'opacity-50 cursor-not-allowed',
                            !disabled && 'hover:border-primary/50 cursor-pointer'
                        )}
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={(e) => !disabled && handleDrop(e)}
                    >
                        <input
                            type="file"
                            accept={accept}
                            multiple={multiple}
                            disabled={disabled}
                            onChange={(e) => e.target.files && handleFiles(e.target.files)}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />

                        <div className="flex flex-col items-center justify-center gap-2 text-center">
                            <Upload className="h-10 w-10 text-muted-foreground" />
                            <div className="space-y-1">
                                <p className="text-sm font-medium">
                                    Faylni yuklash uchun bosing yoki sudrab keling
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    Maksimal hajm: {maxSizeMB}MB
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Preview */}
                    {preview && fileArray.length > 0 && (
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {fileArray.map((file, index) => (
                                <div key={index} className="relative group">
                                    <div className="aspect-square rounded-lg overflow-hidden border bg-muted">
                                        {file.startsWith('data:image') || file.includes('image') ? (
                                            <img
                                                src={file}
                                                alt={`Preview ${index + 1}`}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center">
                                                <ImageIcon className="h-12 w-12 text-muted-foreground" />
                                            </div>
                                        )}
                                    </div>
                                    {!disabled && (
                                        <Button
                                            type="button"
                                            variant="destructive"
                                            size="icon"
                                            className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                                            onClick={() => handleRemove(multiple ? index : null)}
                                        >
                                            <X className="h-4 w-4" />
                                        </Button>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </FormControl>
            <FormMessage />
        </FormItem>
    );
};

export default FormImages;
