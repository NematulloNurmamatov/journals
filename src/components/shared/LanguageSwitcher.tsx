"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { useTranslation } from "@/contexts/TranslationContext";
import earthLine from "@/assets/image/icon/earth-line.svg";
import Image from "next/image";

interface LanguageSwitcherProps {
  className?: string;
  iconClassName?: string;
  popupAlign?: "left" | "right";
}

export function LanguageSwitcher({
  className,
  iconClassName,
  popupAlign = "right",
}: LanguageSwitcherProps = {}) {
  const { locale, setLocale, locales, localeNames, localeFlags } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex h-[40px] items-center gap-2 bg-zinc-100 px-3 py-2 text-zinc-700 transition-all duration-200 hover:bg-[#F4F4F4] dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700 ${className ?? ""}`}
      >
        <Image src={earthLine} alt="" className="h-5 w-5" />
        <span className="text-sm font-medium">{localeNames[locale]}</span>
        <ChevronDown
          size={16}
          className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""} ${iconClassName ?? ""}`}
        />
      </button>

      {isOpen && (
        <div
          className={`absolute ${popupAlign === "right" ? "right-0" : "left-0"} animate-in fade-in slide-in-from-top-2 z-50 mt-2 w-48 overflow-hidden rounded-xl border border-zinc-200 bg-white py-2 shadow-xl shadow-zinc-900/10 duration-200 dark:border-zinc-700 dark:bg-zinc-800 dark:shadow-black/30`}
        >
          {locales.map((loc) => (
            <button
              key={loc}
              onClick={() => {
                setLocale(loc);
                setIsOpen(false);
              }}
              className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors duration-150 ${
                locale === loc
                  ? "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
                  : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-700"
              } `}
            >
              <span className="text-xl">{localeFlags[loc]}</span>
              <span className="font-medium">{localeNames[loc]}</span>
              {locale === loc && (
                <span className="ml-auto">
                  <svg
                    className="h-5 w-5 text-blue-600 dark:text-blue-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
