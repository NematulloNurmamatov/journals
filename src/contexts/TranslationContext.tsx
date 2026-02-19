'use client';

import { createContext, useContext, useState, useEffect, ReactNode, useCallback, useMemo } from 'react';
import { Locale, locales, defaultLocale, localeNames, localeFlags } from '@/lib/locale-config';

// Import all translations
import uzTranslations from '@/locales/uz.json';
import ruTranslations from '@/locales/ru.json';
import enTranslations from '@/locales/en.json';

const translations: Record<Locale, typeof uzTranslations> = {
    uz: uzTranslations,
    ru: ruTranslations,
    en: enTranslations,
};

interface TranslationContextType {
    locale: Locale;
    setLocale: (locale: Locale) => void;
    t: (key: string) => string;
    locales: readonly Locale[];
    localeNames: Record<Locale, string>;
    localeFlags: Record<Locale, string>;
    isHydrated: boolean;
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

// Helper function to get nested translation value
function getNestedValue(obj: Record<string, unknown>, path: string): string {
    const keys = path.split('.');
    let result: unknown = obj;

    for (const key of keys) {
        if (result && typeof result === 'object' && key in result) {
            result = (result as Record<string, unknown>)[key];
        } else {
            return path; // Return key if not found
        }
    }

    return typeof result === 'string' ? result : path;
}

// Get initial locale from cookie (works on both server and client)
function getInitialLocale(): Locale {
    if (typeof window === 'undefined') {
        return defaultLocale;
    }

    // Try to get from localStorage first (client-side only)
    try {
        const savedLocale = localStorage.getItem('locale') as Locale | null;
        if (savedLocale && locales.includes(savedLocale)) {
            return savedLocale;
        }
    } catch {
        // localStorage not available
    }

    return defaultLocale;
}

export function TranslationProvider({ children }: { children: ReactNode }) {
    // Always start with defaultLocale to match server render
    const [locale, setLocaleState] = useState<Locale>(defaultLocale);
    const [isHydrated, setIsHydrated] = useState(false);

    // Sync locale from localStorage after hydration
    useEffect(() => {
        const savedLocale = getInitialLocale();
        if (savedLocale !== defaultLocale) {
            setLocaleState(savedLocale);
        }
        setIsHydrated(true);
    }, []);

    // Update HTML lang attribute when locale changes
    useEffect(() => {
        if (isHydrated) {
            document.documentElement.lang = locale;
        }
    }, [locale, isHydrated]);

    const setLocale = useCallback((newLocale: Locale) => {
        setLocaleState(newLocale);
        // Save to localStorage
        try {
            localStorage.setItem('locale', newLocale);
        } catch {
            // localStorage not available
        }
        // Also set cookie for potential server-side use
        document.cookie = `locale=${newLocale};path=/;max-age=31536000;SameSite=Lax`;
    }, []);

    const t = useCallback((key: string): string => {
        return getNestedValue(translations[locale] as Record<string, unknown>, key);
    }, [locale]);

    const value = useMemo(() => ({
        locale,
        setLocale,
        t,
        locales,
        localeNames,
        localeFlags,
        isHydrated,
    }), [locale, setLocale, t, isHydrated]);

    return (
        <TranslationContext.Provider value={value}>
            {children}
        </TranslationContext.Provider>
    );
}

export function useTranslation() {
    const context = useContext(TranslationContext);
    if (context === undefined) {
        throw new Error('useTranslation must be used within a TranslationProvider');
    }
    return context;
}

// Alias for compatibility
export const useLocale = useTranslation;
