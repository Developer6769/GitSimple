"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Bookmark, ChevronRight, Command, GitBranch, GitFork, Github, Home, Info, Map, Menu, Moon, Sun, TerminalSquare, X } from "lucide-react";
import { useEffect, useState } from "react";
import { AppStateProvider, useAppState } from "@/components/app-state";
import { SearchBox } from "@/components/search-box";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/problems", label: "Problem guides", icon: BookOpen },
  { href: "/commands", label: "Command library", icon: Command },
  { href: "/terminal", label: "Terminal playground", icon: TerminalSquare },
  { href: "/roadmap", label: "Learning roadmap", icon: Map },
  { href: "/bookmarks", label: "Bookmarks", icon: Bookmark },
  { href: "/about", label: "About this site", icon: Info },
];

function ShellContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useAppState();
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => setMobileOpen(false), [pathname]);
  return <div className="min-h-screen">
    <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--bg)_95%,transparent)] backdrop-blur">
      <div className="page-wrap flex h-[62px] items-center gap-4">
        <button className="mr-1 rounded-md p-2 text-[var(--muted)] hover:bg-[var(--panel)] lg:hidden" onClick={() => setMobileOpen((value) => !value)} aria-label={mobileOpen ? "Close menu" : "Open menu"}>{mobileOpen ? <X size={19} /> : <Menu size={19} />}</button>
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg border border-[color-mix(in_srgb,var(--accent)_40%,var(--border))] bg-[color-mix(in_srgb,var(--accent)_13%,transparent)] text-[var(--accent)]"><GitBranch size={18} /></span>
          <span className="text-[15px] font-bold tracking-tight">Git<span className="text-[var(--accent)]">Simple</span></span>
        </Link>
        <div className="hidden flex-1 justify-center md:flex"><SearchBox /></div>
        <nav className="ml-auto flex items-center gap-2">
          <Link href="/commands" className="hidden rounded-md px-2 py-1.5 text-xs text-[var(--muted)] hover:text-[var(--text)] xl:block">Command reference</Link>
          <button onClick={toggleTheme} title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} className="grid h-9 w-9 place-items-center rounded-lg border border-[var(--border)] text-[var(--muted)] hover:bg-[var(--panel)] hover:text-[var(--text)]">{theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}</button>
          <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub" className="grid h-9 w-9 place-items-center rounded-lg border border-[var(--border)] text-[var(--muted)] hover:bg-[var(--panel)] hover:text-[var(--text)]"><Github size={16} /></a>
        </nav>
      </div>
    </header>
    <div className="page-wrap flex min-h-[calc(100vh-62px)] gap-8">
      <aside className={`${mobileOpen ? "fixed inset-x-0 top-[62px] z-20 block max-h-[calc(100vh-62px)] overflow-y-auto border-b border-[var(--border)] bg-[var(--bg)] px-4 pb-5 pt-4 shadow-xl lg:max-h-none lg:overflow-visible" : "hidden"} w-full shrink-0 lg:sticky lg:top-[62px] lg:block lg:h-[calc(100vh-62px)] lg:w-[210px] lg:border-r lg:border-[var(--border)] lg:bg-transparent lg:px-0 lg:pt-8 lg:shadow-none`}>
        <div className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[.14em] text-[var(--muted)]">Learn Git</div>
        <div className="space-y-1">
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
            return <Link key={href} href={href} onClick={() => setMobileOpen(false)} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] transition ${active ? "bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] font-medium text-[var(--accent)]" : "text-[var(--muted)] hover:bg-[var(--panel)] hover:text-[var(--text)]"}`}><Icon size={16} /><span className="flex-1">{label}</span>{active && <ChevronRight size={14} />}</Link>;
          })}
        </div>
        <div className="mt-8 rounded-xl border border-[var(--border)] bg-[var(--panel)] p-4">
          <div className="flex items-center gap-2 text-xs font-semibold"><GitFork size={14} className="text-[var(--accent)]" /> New to Git?</div>
          <p className="mt-2 text-[11px] leading-relaxed text-[var(--muted)]">Start with the guided path. Short lessons take you from your first repo to collaboration.</p>
          <Link href="/roadmap" className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-[var(--accent)]">View learning path <ChevronRight size={13} /></Link>
        </div>
        <div className="mt-7 hidden px-3 text-[10px] text-[var(--muted)] lg:block">Made for your first commit <span className="text-[var(--green)]">●</span></div>
      </aside>
      <main className="min-w-0 flex-1 py-7 md:py-9">
        <div className="mb-5 md:hidden"><SearchBox compact /></div>
        {children}
        <footer className="mt-16 border-t border-[var(--border)] py-5 text-[var(--muted)]">
          <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
            <p className="m-0 text-[11px]">GitSimple <span className="px-1 text-[var(--border)]">·</span> A practical handbook for your next Git problem. For educational purposes only.</p>
            <div className="flex flex-col gap-1 text-[10px] sm:items-end">
            
              <span>Made by Angel Angelov · 2026</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  </div>;
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  return <AppStateProvider><ShellContent>{children}</ShellContent></AppStateProvider>;
}
