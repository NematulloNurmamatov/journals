"use client";

import React, { useState, KeyboardEvent, ChangeEvent, useEffect } from "react";
import { X } from "lucide-react";
import { useTranslation } from "@/contexts/TranslationContext";

interface TagFieldProps {
  value?: string[];
  onChange?: (tags: string[]) => void;
}

const TagField: React.FC<TagFieldProps> = ({ value = [], onChange }) => {
  const { t } = useTranslation();
  const [inputValue, setInputValue] = useState("");
  const [tags, setTags] = useState<string[]>(value);

  // Katta-kichik harf saqlanadi: kalit so'zlar orasida atoqli nomlar va
  // qisqartmalar bor ("Big Data", "DOI") — ularni majburan kichik harfga
  // o'tkazish maqola sahifasida xunuk ko'rinardi. Takrorlanish esa baribir
  // registrga qaramay tekshiriladi.
  const normalizeTag = (tagText: string) =>
    tagText
      .replace(/\s+/g, " ")
      .trim()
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

    const isDuplicate = sourceTags.some((tag) => tag.toLowerCase() === normalizedTag.toLowerCase());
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

  // Probel emas, Enter yoki vergul tegni yakunlaydi — kalit so'zlar ko'pincha
  // ko'p so'zli bo'ladi ("innovatsion marketing", "artificial intelligence"),
  // probelda bo'linsa ularni umuman kiritib bo'lmasdi.
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "," || e.key === "Enter") {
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

    // Faqat ajratgich belgilar bo'yicha bo'linadi — probel bo'yicha emas,
    // aks holda ko'p so'zli kalit so'z bo'laklarga parchalanardi.
    const words = pastedText.split(/[,;\n\r]+/).filter((word) => word.trim().length > 0);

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
    // Teglar gorizontal aylanmaydi, balki yangi qatorga o'tadi — uchta til
    // maydoni yonma-yon turganda ustun tor bo'ladi va aylantirishda teglar
    // ko'rinmay qolardi.
    <div className="border-gray-input flex min-h-11.5 w-full flex-wrap items-center gap-2 rounded-[1px] border bg-white px-3.5 py-2.75">
      {tags.map((tag, index) => (
        <div
          key={`${tag}-${index}`}
          className="bg-input flex max-w-full items-center gap-2 rounded px-3 py-px"
        >
          <span className="truncate text-sm font-semibold text-black" title={tag}>
            {tag}
          </span>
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
        placeholder={tags.length === 0 ? t("articleCreate.enterKeywords") : ""}
        className="min-w-30 flex-1 border-none text-base outline-none focus:ring-0"
      />
    </div>
  );
};

export default TagField;
