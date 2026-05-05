"use client";

import React, { useState, KeyboardEvent, ChangeEvent, useEffect } from "react";
import { X } from "lucide-react";

interface TagFieldProps {
  value?: string[];
  onChange?: (tags: string[]) => void;
}

const TagField: React.FC<TagFieldProps> = ({ value = [], onChange }) => {
  const [inputValue, setInputValue] = useState("");
  const [tags, setTags] = useState<string[]>(value);

  const normalizeTag = (tagText: string) =>
    tagText
      .trim()
      .toLowerCase()
      .replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");

  useEffect(() => {
    if (JSON.stringify(value) !== JSON.stringify(tags)) {
      setTags(value);
    }
  }, [value]);

  const appendTagIfValid = (sourceTags: string[], tagText: string): string[] => {
    const normalizedTag = normalizeTag(tagText);

    if (!normalizedTag) return sourceTags;
    if (normalizedTag.length < 2 || normalizedTag.length > 50) return sourceTags;

    const isDuplicate = sourceTags.some((tag) => tag.toLowerCase() === normalizedTag);
    if (isDuplicate) return sourceTags;

    return [...sourceTags, normalizedTag];
  };

  const addTag = (tagText: string) => {
    const nextTags = appendTagIfValid(tags, tagText);
    if (nextTags !== tags) {
      setTags(nextTags);
      onChange?.(nextTags);
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      if (inputValue.trim()) {
        addTag(inputValue);
        setInputValue("");
      }
    } else if (e.key === "Backspace" && !inputValue && tags.length > 0) {
      const newTags = tags.slice(0, -1);
      setTags(newTags);
      onChange?.(newTags);
    }
  };

  const handleBlur = () => {
    const trimmedInput = inputValue.trim();
    if (trimmedInput) {
      addTag(trimmedInput);
      setInputValue("");
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedText = e.clipboardData.getData("text");

    const words = pastedText
      .split(/[\s,.;:!?(){}[\]"'`]+/)
      .filter((word) => word.trim().length > 0);

    if (words.length > 0) {
      const nextTags = words.reduce((acc, word) => appendTagIfValid(acc, word), tags);
      if (nextTags !== tags) {
        setTags(nextTags);
        onChange?.(nextTags);
      }
      setInputValue("");
    }
  };

  const removeTag = (indexToRemove: number) => {
    const newTags = tags.filter((_, index) => index !== indexToRemove);
    setTags(newTags);
    onChange?.(newTags);
  };

  return (
    <div className="border-gray-input flex w-full items-center gap-2 overflow-x-auto rounded-[1px] border bg-white px-3.5 py-2.75">
      {tags.map((tag, index) => (
        <div key={index} className="bg-input flex shrink-0 items-center gap-2 rounded px-3 py-px">
          <span className="text-sm font-semibold whitespace-nowrap text-black">{tag}</span>
          <button
            type="button"
            onClick={() => removeTag(index)}
            className="shrink-0 transition-opacity hover:opacity-70"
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
        placeholder={tags.length === 0 ? "Kalit so'zlarni kiriting (space yoki enter bosing)" : ""}
        className="mr-2 min-w-50 flex-1 border-none text-base outline-none focus:ring-0"
      />
    </div>
  );
};

export default TagField;
