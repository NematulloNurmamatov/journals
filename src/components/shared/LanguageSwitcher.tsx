'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { useTranslation } from '@/contexts/TranslationContext';
import earthLine from '@/assets/image/icon/earth-line.svg';
import Image from 'next/image';

interface LanguageSwitcherProps {
    className?: string;
    iconClassName?: string;
    popupAlign?: 'left' | 'right';
}

export function LanguageSwitcher({
    className,
    iconClassName,
    popupAlign = 'right',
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

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`flex items-center gap-2 px-3 py-2 h-[40px] bg-zinc-100 dark:bg-zinc-800 hover:bg-[#F4F4F4] dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 transition-all duration-200 ${className ?? ''}`}
            >
                <Image src={earthLine} alt="" className='w-5 h-5' />
                <span className="text-sm font-medium">
                    {localeNames[locale]}
                </span>
                <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''} ${iconClassName ?? ''}`}
                />
            </button>

            {isOpen && (
                <div className={`absolute ${popupAlign === 'right' ? 'right-0' : 'left-0'} mt-2 w-48 py-2 bg-white dark:bg-zinc-800 rounded-xl shadow-xl shadow-zinc-900/10 dark:shadow-black/30 border border-zinc-200 dark:border-zinc-700 z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200`}>
                    {locales.map((loc) => (
                        <button
                            key={loc}
                            onClick={() => {
                                setLocale(loc);
                                setIsOpen(false);
                            }}
                            className={`
                w-full flex items-center gap-3 px-4 py-3 text-left
                transition-colors duration-150
                ${locale === loc
                                    ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                                    : 'hover:bg-zinc-100 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300'
                                }
              `}
                        >
                            <span className="text-xl">{localeFlags[loc]}</span>
                            <span className="font-medium">{localeNames[loc]}</span>
                            {locale === loc && (
                                <span className="ml-auto">
                                    <svg className="w-5 h-5 text-blue-600 dark:text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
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
