import React, { createContext, useContext, useState, useEffect } from 'react';
import { theme } from '../styles/theme';

interface ThemeContextType {
    isDarkMode: boolean;
    toggleTheme: (theme: "light" | "dark" | "system") => void;
    currentTheme: typeof theme.light | typeof theme.dark;
    themePreference: "light" | "dark" | "system";
}

const ThemeContext = createContext<ThemeContextType>({
    isDarkMode: true,
    toggleTheme: () => {},
    currentTheme: theme.dark,
    themePreference: "system",
});

const getSystemIsDark = () =>
    window.matchMedia("(prefers-color-scheme: dark)").matches;

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    const [isDarkMode, setIsDarkMode] = useState(true);
    const [themePreference, setThemePreference] = useState<
        "light" | "dark" | "system"
    >("system");
    const currentTheme = isDarkMode ? theme.dark : theme.light;

    useEffect(() => {
        const savedTheme = localStorage.getItem("theme") as
            | "light"
            | "dark"
            | "system"
            | null;

        if (savedTheme) {
            setThemePreference(savedTheme);
            setIsDarkMode(
                savedTheme === "system" ? getSystemIsDark() : savedTheme === "dark"
            );
        } else {
            setIsDarkMode(getSystemIsDark());
        }
    }, []);

    useEffect(() => {
        if (themePreference !== "system") return;

        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        const handleChange = (event: MediaQueryListEvent) =>
            setIsDarkMode(event.matches);

        setIsDarkMode(mediaQuery.matches);
        mediaQuery.addEventListener("change", handleChange);
        return () => mediaQuery.removeEventListener("change", handleChange);
    }, [themePreference]);

    useEffect(() => {
        document.documentElement.classList.toggle("dark", isDarkMode);
        localStorage.setItem("theme", themePreference);
    }, [isDarkMode, themePreference]);

    const toggleTheme = (theme: "light" | "dark" | "system") => {
        if (theme === "light") {
            setThemePreference("light");
            setIsDarkMode(false);
        } else if (theme === "dark") {
            setThemePreference("dark");
            setIsDarkMode(true);
        } else {
            setThemePreference("system");
            setIsDarkMode(getSystemIsDark());
        }
    };

    return (
        <ThemeContext.Provider
            value={{ isDarkMode, toggleTheme, currentTheme, themePreference }}
        >
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);
