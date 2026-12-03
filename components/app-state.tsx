"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

type AppStateValue = {
  theme: "dark" | "light";
  toggleTheme: () => void;
  bookmarks: string[];
  toggleBookmark: (slug: string) => void;
  completed: string[];
  markCompleted: (slug: string) => void;
};

const AppState = createContext<AppStateValue | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [completed, setCompleted] = useState<string[]>([]);

  useEffect(() => {
    const savedTheme = localStorage.getItem("gitsimple-theme");
    const savedBookmarks = localStorage.getItem("gitsimple-bookmarks");
    const savedCompleted = localStorage.getItem("gitsimple-progress");
    if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);
    if (savedBookmarks) setBookmarks(JSON.parse(savedBookmarks) as string[]);
    if (savedCompleted) setCompleted(JSON.parse(savedCompleted) as string[]);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("gitsimple-theme", theme);
  }, [theme]);

  const value = useMemo<AppStateValue>(() => ({
    theme,
    toggleTheme: () => setTheme((current) => current === "dark" ? "light" : "dark"),
    bookmarks,
    toggleBookmark: (slug) => setBookmarks((current) => {
      const next = current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug];
      localStorage.setItem("gitsimple-bookmarks", JSON.stringify(next));
      return next;
    }),
    completed,
    markCompleted: (slug) => setCompleted((current) => {
      if (current.includes(slug)) return current;
      const next = [...current, slug];
      localStorage.setItem("gitsimple-progress", JSON.stringify(next));
      return next;
    }),
  }), [theme, bookmarks, completed]);

  return <AppState.Provider value={value}>{children}</AppState.Provider>;
}

export function useAppState() {
  const state = useContext(AppState);
  if (!state) throw new Error("useAppState must be used inside AppStateProvider");
  return state;
}
