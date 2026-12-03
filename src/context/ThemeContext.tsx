import React, {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
} from 'react';
import { theme } from '../styles/theme';

type ThemePreference = "light" | "dark" | "system";

interface ThemeContextType {
    isDarkMode: boolean;
    toggleTheme: (theme: ThemePreference) => void;
    currentTheme: typeof theme.light | typeof theme.dark;
    themePreference: ThemePreference;
}

const ThemeContext = createContext<ThemeContextType>({
    isDarkMode: true,
    toggleTheme: () => {},
    currentTheme: theme.dark,
    themePreference: "system",
});

const getSystemIsDark = () =>
    window.matchMedia("(prefers-color-scheme: dark)").matches;

const isThemePreference = (value: string | null): value is ThemePreference =>
    value === "light" || value === "dark" || value === "system";

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    const [isDarkMode, setIsDarkMode] = useState(true);
    const [themePreference, setThemePreference] =
        useState<ThemePreference>("system");
    const [isHydrated, setIsHydrated] = useState(false);
    const currentTheme = isDarkMode ? theme.dark : theme.light;

    useEffect(() => {
        const savedTheme = localStorage.getItem("theme");

        if (isThemePreference(savedTheme)) {
            setThemePreference(savedTheme);
            setIsDarkMode(
                savedTheme === "system" ? getSystemIsDark() : savedTheme === "dark"
            );
        } else {
            setIsDarkMode(getSystemIsDark());
        }

        setIsHydrated(true);
    }, []);

    useEffect(() => {
        if (!isHydrated || themePreference !== "system") return;

        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        const handleChange = (event: MediaQueryListEvent) =>
            setIsDarkMode(event.matches);

        setIsDarkMode(mediaQuery.matches);
        mediaQuery.addEventListener("change", handleChange);
        return () => mediaQuery.removeEventListener("change", handleChange);
    }, [isHydrated, themePreference]);

    useEffect(() => {
        if (!isHydrated) return;

        document.documentElement.classList.toggle("dark", isDarkMode);
        localStorage.setItem("theme", themePreference);
    }, [isDarkMode, isHydrated, themePreference]);

    const toggleTheme = useCallback((theme: ThemePreference) => {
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
    }, []);

    const value = useMemo(
        () => ({ isDarkMode, toggleTheme, currentTheme, themePreference }),
        [isDarkMode, toggleTheme, currentTheme, themePreference]
    );

    return (
        <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);
