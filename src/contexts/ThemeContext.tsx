'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

type ThemeContextType = {
    primaryColor: string;
    setPrimaryColor: (color: string) => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [primaryColor, setPrimaryColor] = useState<string>('#004953');

    useEffect(() => {
        // Load from localStorage on mount to sync React state with what the head script did
        const savedColor = localStorage.getItem('primaryColor');
        if (savedColor && savedColor.startsWith('#')) {
            setPrimaryColor(savedColor);
        }
    }, []);

    useEffect(() => {
        // Apply colors to CSS variables
        if (primaryColor.startsWith('#')) {
            document.documentElement.style.setProperty('--primary', primaryColor);
            // Save to localStorage
            localStorage.setItem('primaryColor', primaryColor);
        }
    }, [primaryColor]);

    return (
        <ThemeContext.Provider value={{ primaryColor, setPrimaryColor }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};
