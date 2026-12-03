"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, BookMarked, BookOpen, Search, Terminal, X } from "lucide-react";
import { commands } from "@/lib/content";
import { CodeBlock } from "@/components/ui";

const topics = ["All topics", "Setup & inspect", "Stage & save", "History & branches", "Undo & recovery", "Remote & collaboration", "GitHub features"];

function getTopic(command: (typeof commands)[number]) {
  if (command.kind === "GitHub feature") return "GitHub features";
  if (/^(git clean|git reset|git revert|git restore|git stash|git merge --abort|git rebase --abort|git cherry-pick --abort)/.test(command.name)) return "Undo & recovery";
  if (/^(git init|git status|git config|git check-ignore|git ls-files|git archive)/.test(command.name)) return "Setup & inspect";
  if (/^(git add|git commit|git diff|git rm|git mv)/.test(command.name)) return "Stage & save";
  if (/^(git clone|git push|git pull|git fetch|git remote|git submodule)/.test(command.name)) return "Remote & collaboration";
  return "History & branches";
}

export function CommandsBrowser({ initialSearch }: { initialSearch: string }) {
  const [query, setQuery] = useState(initialSearch);
  const [kind, setKind] = useState("All");
  const [topic, setTopic] = useState("All topics");
  const filtered = useMemo(() => commands.filter((command) => {
    const text = `${command.name} ${command.description} ${command.syntax} ${command.example} ${command.args.join(" ")} ${command.when} ${command.related.join(" ")} ${command.mistakes}`.toLowerCase();
    return text.includes(query.trim().toLowerCase())
      && (kind === "All" || command.kind === kind)
      && (topic === "All topics" || getTopic(command) === topic);
  }), [query, kind, topic]);
  return <>
    <div className="surface mb-5 rounded-xl p-3"><div className="flex flex-col gap-3 md:flex-row">
      <label className="flex h-10 flex-1 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--code)] px-3"><Search size={15} className="text-[var(--muted)]" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search command, argument, or task..." className="min-w-0 flex-1 bg-transparent text-xs outline-none placeholder:text-[var(--muted)]" />{query && <button aria-label="Clear search" onClick={() => setQuery("")}><X size={14} className="text-[var(--muted)]" /></button>}</label>
      <select aria-label="Filter by topic" value={topic} onChange={(event) => setTopic(event.target.value)} className="h-10 rounded-lg border border-[var(--border)] bg-[var(--code)] px-3 text-xs">{topics.map((item) => <option key={item}>{item}</option>)}</select>
      <select aria-label="Filter by kind" value={kind} onChange={(event) => setKind(event.target.value)} className="h-10 rounded-lg border border-[var(--border)] bg-[var(--code)] px-3 text-xs"><option>All</option><option>Git command</option><option>GitHub feature</option></select>
    </div><div className="px-1 pt-3 text-[11px] text-[var(--muted)]">{filtered.length} of {commands.length} references · Git commands run locally; GitHub features live on GitHub.com.</div></div>
    <div className="space-y-3">{filtered.map((command) => <details key={command.name} className="surface group rounded-xl p-4 open:border-[color-mix(in_srgb,var(--accent)_40%,var(--border))]">
      <summary className="flex cursor-pointer list-none items-start gap-3"><span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[var(--border)] bg-[var(--code)] text-[var(--accent)]">{command.kind === "Git command" ? <Terminal size={15} /> : <BookMarked size={15} />}</span>
        <span className="min-w-0 flex-1"><span className="flex flex-wrap items-center gap-2"><code className="mono text-[13px] font-medium">{command.name}</code><span className={`rounded-full border px-2 py-0.5 text-[9px] ${command.kind === "Git command" ? "border-[var(--border)] text-[var(--muted)]" : "border-[color-mix(in_srgb,var(--accent)_35%,transparent)] text-[var(--accent)]"}`}>{command.kind}</span></span><span className="mt-1 block text-xs text-[var(--muted)]">{command.description}</span></span>
        <span className="px-1 text-[var(--muted)] transition group-open:rotate-90">›</span>
      </summary>
      <div className="ml-0 mt-4 border-t border-[var(--border)] pt-4 md:ml-11">
        <div className="grid gap-5 md:grid-cols-2">
          <div><div className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]"><Terminal size={12} />Syntax</div><CodeBlock code={command.syntax} /><div className="mt-3 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]">Example</div><CodeBlock code={command.example} /></div>
          <div className="space-y-4">
            <div><div className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]">Arguments</div><ul className="space-y-1.5">{command.args.map((arg) => <li key={arg} className="flex gap-2 text-[11px] text-[var(--muted)]"><span className="text-[var(--accent)]">•</span>{arg}</li>)}</ul></div>
            <div><div className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]">When to use it</div><p className="m-0 text-[11px] text-[var(--muted)]">{command.when}</p></div>
            <div><div className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]"><AlertTriangle size={11} />Common mistake</div><p className="m-0 text-[11px] text-[var(--muted)]">{command.mistakes}</p></div>
            <div><div className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]">Related</div><div className="flex flex-wrap gap-1.5">{command.related.map((item) => <span key={item} className="rounded border border-[var(--border)] px-2 py-1 text-[10px] text-[var(--accent)]">{item}</span>)}</div></div>
          </div>
        </div>
      </div>
    </details>)}</div>
    {!filtered.length && <div className="surface rounded-xl py-12 text-center"><BookOpen size={22} className="mx-auto text-[var(--muted)]" /><p className="mt-2 text-sm">No commands found</p><p className="text-xs text-[var(--muted)]">Try a shorter search or clear the filter.</p></div>}
  </>;
}
