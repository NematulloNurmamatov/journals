'use client';

import { createContext, useContext, useState, useEffect, ReactNode, useTransition } from 'react';
import { Locale, locales, defaultLocale, localeNames, localeFlags } from '@/lib/locale-config';

interface LocaleContextType {
    locale: Locale;
    setLocale: (locale: Locale) => void;
    locales: readonly Locale[];
    localeNames: Record<Locale, string>;
    localeFlags: Record<Locale, string>;
    isChanging: boolean;
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

export function LocaleProvider({ children }: { children: ReactNode }) {
    const [locale, setLocaleState] = useState<Locale>(defaultLocale);
    const [isChanging, startTransition] = useTransition();

    useEffect(() => {
        // Get locale from cookie on mount
        const savedLocale = document.cookie
            .split('; ')
            .find(row => row.startsWith('locale='))
            ?.split('=')[1] as Locale | undefined;

        if (savedLocale && locales.includes(savedLocale)) {
            setLocaleState(savedLocale);
        }
    }, []);

    const setLocale = (newLocale: Locale) => {
        startTransition(() => {
            // Set cookie
            document.cookie = `locale=${newLocale};path=/;max-age=31536000`;
            setLocaleState(newLocale);
            // Reload to apply new locale
            window.location.reload();
        });
    };

    return (
        <LocaleContext.Provider
            value={{
                locale,
                setLocale,
                locales,
                localeNames,
                localeFlags,
                isChanging,
            }}
        >
            {children}
        </LocaleContext.Provider>
    );
}

export function useLocale() {
    const context = useContext(LocaleContext);
    if (context === undefined) {
        throw new Error('useLocale must be used within a LocaleProvider');
    }
    return context;
}
