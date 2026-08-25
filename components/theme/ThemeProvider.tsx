"use client";
import { useEffect, useState } from "react";

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const next = saved === "dark" || (!saved && matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light";
    setTheme(next);
    document.documentElement.dataset.theme = next;
  }, []);
  const toggle = () => { const next = theme === "light" ? "dark" : "light"; setTheme(next); localStorage.setItem("theme", next); document.documentElement.dataset.theme = next; };
  return <div className="theme-root">{children}<button className="theme-toggle-mobile" type="button" onClick={toggle} aria-label={`Switch to ${theme === "light" ? "night" : "day"} mode`}>{theme === "light" ? "Night" : "Day"}</button></div>;
}
