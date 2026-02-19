'use client';

import React, { useState, KeyboardEvent, ChangeEvent, useEffect } from 'react';
import { X } from 'lucide-react';

interface TagFieldProps {
    value?: string[];
    onChange?: (tags: string[]) => void;
}

const TagField: React.FC<TagFieldProps> = ({ value = [], onChange }) => {
    const [inputValue, setInputValue] = useState('');
    const [tags, setTags] = useState<string[]>(value);

    useEffect(() => {
        if (JSON.stringify(value) !== JSON.stringify(tags)) {
            setTags(value);
        }
    }, [value]);

    const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value);
    };

    const addTag = (tagText: string) => {
        const trimmedTag = tagText.trim();

        if (!trimmedTag) {
            return;
        }

        if (trimmedTag.length < 2) {
            return;
        }

        if (trimmedTag.length > 50) {
            return;
        }

        const isDuplicate = tags.some(
            (tag) => tag.toLowerCase() === trimmedTag.toLowerCase()
        );

        if (isDuplicate) {
            return;
        }

        const newTags = [...tags, trimmedTag];
        setTags(newTags);
        onChange?.(newTags);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            if (inputValue.trim()) {
                addTag(inputValue);
                setInputValue('');
            }
        } else if (e.key === 'Backspace' && !inputValue && tags.length > 0) {
            const newTags = tags.slice(0, -1);
            setTags(newTags);
            onChange?.(newTags);
        }
    };

    const handleBlur = () => {
        const trimmedInput = inputValue.trim();
        if (trimmedInput) {
            addTag(trimmedInput);
            setInputValue('');
        }
    };

    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault();
        const pastedText = e.clipboardData.getData('text');

        const words = pastedText
            .split(/\s+/)
            .filter((word) => word.trim().length > 0);

        if (words.length > 0) {
            words.forEach((word) => {
                addTag(word);
            });
            setInputValue('');
        }
    };

    const removeTag = (indexToRemove: number) => {
        const newTags = tags.filter((_, index) => index !== indexToRemove);
        setTags(newTags);
        onChange?.(newTags);
    };

    return (
        <div className="w-full flex items-center gap-2 px-[14px] py-[11px] border border-gray-input bg-white rounded-[1px] overflow-x-auto">
            {tags.map((tag, index) => (
                <div
                    key={index}
                    className="flex items-center gap-2 px-3 py-[1px] bg-input rounded flex-shrink-0"
                >
                    <span className="text-sm font-semibold text-black whitespace-nowrap">
                        {tag}
                    </span>
                    <button
                        type="button"
                        onClick={() => removeTag(index)}
                        className="flex-shrink-0 hover:opacity-70 transition-opacity"
                    >
                        <X size={16} className="text-gray-light-6" />
                    </button>
                </div>
            ))}

            <input
                type="text"
                value={inputValue}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                onBlur={handleBlur}
                onPaste={handlePaste}
                placeholder={
                    tags.length === 0
                        ? 'Kalit so\'zlarni kiriting (space yoki enter bosing)'
                        : ''
                }
                className="flex-1 min-w-[200px] outline-none text-base border-none focus:ring-0 mr-2"
            />
        </div>
    );
};

export default TagField;
