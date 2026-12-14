"use client";

import SwitchButton from "../../components/kokonutui/switch-button";
import { useTheme } from "./ThemeProvider";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  return <SwitchButton className="theme-toggle" aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} showLabel={false} size="lg" theme={theme} onThemeChange={setTheme} reveal />;
}
