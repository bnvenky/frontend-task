'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
    theme: Theme;
    toggleTheme: () => void;
    isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = 'product-explorer-theme';

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setTheme] = useState<Theme>('light');
    const [isHydrated, setIsHydrated] = useState(false);

    // Load theme from localStorage and apply on mount
    useEffect(() => {
        try {
            const stored = localStorage.getItem(THEME_STORAGE_KEY) as Theme | null;
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            const initialTheme = stored || (prefersDark ? 'dark' : 'light');
            setTheme(initialTheme);
            document.documentElement.classList.toggle('dark', initialTheme === 'dark');
        } catch (error) {
            console.error('Error loading theme:', error);
        }
        setIsHydrated(true);
    }, []);

    // Save theme and update DOM when theme changes
    useEffect(() => {
        if (isHydrated) {
            try {
                localStorage.setItem(THEME_STORAGE_KEY, theme);
                document.documentElement.classList.toggle('dark', theme === 'dark');
            } catch (error) {
                console.error('Error saving theme:', error);
            }
        }
    }, [theme, isHydrated]);

    const toggleTheme = () => {
        setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    };

    return (
        <ThemeContext.Provider
            value={{
                theme,
                toggleTheme,
                isDark: theme === 'dark',
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
}
