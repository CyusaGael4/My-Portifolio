"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type Theme = "light" | "dark";
type ThemeContextValue = { theme: Theme; setTheme: (theme: Theme) => void; toggleTheme: () => void };
const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  const [theme, setThemeState] = useState<Theme>("light");
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = window.sessionStorage.getItem("theme");
    } catch {
      saved = null;
    }
    const next = saved === "dark" || saved === "light" ? saved : "light";
    setThemeState(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    document.documentElement.style.colorScheme = next;
  }, []);
  const setTheme = (next: Theme) => {
    setThemeState(next);
    try {
      window.sessionStorage.setItem("theme", next);
    } catch {
      // Storage can be unavailable (private mode or restricted iframes); keep the in-memory theme.
    }
    document.documentElement.classList.toggle("dark", next === "dark");
    document.documentElement.style.colorScheme = next;
  };
  const value = { theme, setTheme, toggleTheme: () => setTheme(theme === "dark" ? "light" : "dark") };
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() { const context = useContext(ThemeContext); if (!context) throw new Error("useTheme must be used within ThemeProvider"); return context; }
