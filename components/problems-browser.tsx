"use client";

import { useMemo, useState } from "react";
import { Filter, Search, X } from "lucide-react";
import { categoryList, problems } from "@/lib/content";
import { ProblemCard } from "@/components/ui";

export function ProblemsBrowser({ initialSearch, initialCategory }: { initialSearch: string; initialCategory: string }) {
  const [query, setQuery] = useState(initialSearch);
  const [category, setCategory] = useState(initialCategory);
  const filtered = useMemo(() => problems.filter((item) => {
    const text = `${item.title} ${item.description} ${item.category} ${item.steps.map((step) => `${step.command} ${step.explanation}`).join(" ")}`.toLowerCase();
    return (category === "All guides" || item.category === category) && text.includes(query.toLowerCase().trim());
  }), [category, query]);
  return <div>
    <div className="surface mb-5 rounded-xl p-3">
      <div className="flex flex-col gap-3 md:flex-row">
        <label className="flex h-10 flex-1 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--code)] px-3"><Search size={15} className="text-[var(--muted)]" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search problems, commands, or a situation..." className="min-w-0 flex-1 bg-transparent text-xs outline-none placeholder:text-[var(--muted)]" />{query && <button aria-label="Clear search" onClick={() => setQuery("")}><X size={14} className="text-[var(--muted)]" /></button>}</label>
        <label className="flex h-10 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--code)] px-3 text-[var(--muted)]"><Filter size={14} /><select aria-label="Filter by category" value={category} onChange={(event) => setCategory(event.target.value)} className="max-w-[185px] bg-transparent text-xs text-[var(--text)] outline-none"><option>All guides</option>{categoryList.map((item) => <option key={item}>{item}</option>)}</select></label>
      </div>
      <div className="px-1 pt-3 text-[11px] text-[var(--muted)]">Showing <span className="font-medium text-[var(--text)]">{filtered.length}</span> of {problems.length} guides</div>
    </div>
    {filtered.length ? <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{filtered.map((problem) => <ProblemCard key={problem.slug} problem={problem} />)}</div> : <div className="surface rounded-xl py-14 text-center"><div className="text-sm font-medium">No guides match that search.</div><p className="mt-1 text-xs text-[var(--muted)]">Try another phrase or clear your filters.</p><button className="mt-4 text-xs text-[var(--accent)]" onClick={() => { setQuery(""); setCategory("All guides"); }}>Clear filters</button></div>}
  </div>;
}
