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

function readStringList(key: string): string[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [completed, setCompleted] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("gitsimple-theme");
    if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);
    setBookmarks(readStringList("gitsimple-bookmarks"));
    setCompleted(readStringList("gitsimple-progress"));
    setLoaded(true);
  }, []);

  useEffect(() => {
    // Wait until the saved theme has been read, otherwise the default would overwrite it.
    if (!loaded) return;
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("gitsimple-theme", theme);
  }, [theme, loaded]);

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
