"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, BookOpen, Command, Search, X } from "lucide-react";
import { commands, matchesSearch, problems } from "@/lib/content";

export function SearchBox({ compact = false }: { compact?: boolean }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Close the suggestions when clicking or focusing anywhere outside this search box.
  useEffect(() => {
    if (!open) return;
    function handleOutside(event: Event) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", handleOutside);
    document.addEventListener("focusin", handleOutside);
    return () => {
      document.removeEventListener("pointerdown", handleOutside);
      document.removeEventListener("focusin", handleOutside);
    };
  }, [open]);

  // The header search box advertises a "/" shortcut: focus it unless the user is already typing somewhere.
  useEffect(() => {
    if (compact) return;
    function handleShortcut(event: KeyboardEvent) {
      if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))) return;
      if (!inputRef.current || inputRef.current.offsetParent === null) return;
      event.preventDefault();
      inputRef.current.focus();
    }
    document.addEventListener("keydown", handleShortcut);
    return () => document.removeEventListener("keydown", handleShortcut);
  }, [compact]);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const guides = problems.filter((item) => matchesSearch(`${item.title} ${item.description} ${item.category} ${item.steps.map((step) => step.command).join(" ")}`, query)).slice(0, 5);
    const refs = commands.filter((item) => matchesSearch(`${item.name} ${item.description} ${item.syntax} ${item.when}`, query)).slice(0, 4);
    return [...guides.map((item) => ({ title: item.title, subtitle: item.category, href: `/problems/${item.slug}`, type: "guide" as const })), ...refs.map((item) => ({ title: item.name, subtitle: item.kind, href: `/commands?search=${encodeURIComponent(item.name)}`, type: "command" as const }))].slice(0, 7);
  }, [query]);

  function submit() {
    if (!query.trim()) return;
    router.push(`/problems?search=${encodeURIComponent(query.trim())}`);
    setOpen(false);
  }

  return (
    <div ref={rootRef} className={`relative ${compact ? "w-full" : "w-full max-w-[410px]"}`}>
      <form className={`flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--code)] px-3 focus-within:border-[var(--accent)] ${compact ? "h-12" : "h-9"}`} onSubmit={(event) => { event.preventDefault(); submit(); }}>
        <Search size={16} className="shrink-0 text-[var(--muted)]" />
        <input ref={inputRef} value={query} onChange={(event) => { setQuery(event.target.value); setOpen(true); }} onFocus={() => setOpen(true)} onKeyDown={(event) => { if (event.key === "Escape") setOpen(false); }} placeholder={compact ? "Search guides, problems, commands..." : "Search guides & commands..."} aria-label="Search guides and commands" className="min-w-0 flex-1 bg-transparent text-[13px] text-[var(--text)] outline-none placeholder:text-[var(--muted)]" />
        {query ? <button type="button" onClick={() => { setQuery(""); setOpen(false); inputRef.current?.focus(); }} aria-label="Clear search"><X size={14} className="text-[var(--muted)]" /></button> : !compact && <kbd className="hidden rounded border border-[var(--border)] px-1.5 py-0.5 text-[10px] text-[var(--muted)] sm:block">/</kbd>}
      </form>
      {open && query.trim() && <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-40 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--panel)] shadow-2xl">
        {results.length ? <div className="p-2">
          <div className="px-2 py-1.5 text-[10px] font-semibold uppercase tracking-[.13em] text-[var(--muted)]">Search results</div>
          {results.map((result) => <Link key={`${result.type}-${result.title}`} href={result.href} onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-lg px-2 py-2.5 hover:bg-[var(--panel-hover)]">
            <span className="grid h-8 w-8 place-items-center rounded-md border border-[var(--border)] text-[var(--accent)]">{result.type === "guide" ? <BookOpen size={15} /> : <Command size={15} />}</span>
            <span className="min-w-0 flex-1"><span className="block truncate text-[13px] font-medium">{result.title}</span><span className="block text-[11px] text-[var(--muted)]">{result.subtitle}</span></span><ArrowRight size={14} className="text-[var(--muted)]" />
          </Link>)}
          <button type="button" onClick={submit} className="w-full border-t border-[var(--border)] px-2 py-2.5 text-left text-xs text-[var(--accent)] hover:bg-[var(--panel-hover)]">See all results for “{query}”</button>
        </div> : <div className="p-4 text-sm text-[var(--muted)]">No matches yet. Try “commit”, “branch”, or “push”.</div>}
      </div>}
    </div>
  );
}
