"use client";

import Link from "next/link";
import { ArrowRight, Bookmark, BookmarkCheck, Check, Clock3, Copy, GitBranch, Layers3 } from "lucide-react";
import { useState } from "react";
import type { Problem } from "@/lib/content";
import { useAppState } from "@/components/app-state";

export function CodeBlock({ code, label }: { code: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch (error) {
      console.error("Could not copy code to clipboard", error);
    }
  }
  function renderLine(line: string) {
    const tokens = line.split(/("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\s+)/).filter(Boolean);
    let firstCommand = true;
    return tokens.map((token, index) => {
      if (/^\s+$/.test(token)) return <span key={index}>{token}</span>;
      let color = "text-[#79c0ff]";
      if (firstCommand && token === "git") {
        color = "text-[#3fb950]";
        firstCommand = false;
      } else if (token.startsWith("-")) color = "text-[#e3b341]";
      else if (/^["']/.test(token)) color = "text-[#d2a8ff]";
      return <span className={color} key={index}>{token}</span>;
    });
  }
  return <div className="code-block my-3">
    <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-2">
      <span className="mono text-[10px] text-[var(--muted)]">{label || "terminal"}</span>
      <button onClick={copy} className="inline-flex items-center gap-1.5 rounded px-2 py-1 text-[10px] text-[var(--muted)] hover:bg-[var(--panel-hover)] hover:text-[var(--text)]" aria-label={copied ? "Copied code" : "Copy code"}>{copied ? <Check size={12} className="text-[var(--green)]" /> : <Copy size={12} />}{copied ? "Copied" : "Copy"}</button>
    </div>
    <pre><code>{code.split("\n").map((line, index) => <span className="block" key={`${index}-${line}`}><span className="mr-4 inline-block w-4 select-none text-right text-[var(--muted)]">{index + 1}</span>{renderLine(line) || " "}</span>)}</code></pre>
  </div>;
}

export function LevelBadge({ level }: { level: Problem["level"] }) {
  const style = level === "Beginner" ? "text-[var(--green)] border-[color-mix(in_srgb,var(--green)_35%,transparent)] bg-[color-mix(in_srgb,var(--green)_8%,transparent)]" : level === "Intermediate" ? "text-[#e3b341] border-[color-mix(in_srgb,#e3b341_35%,transparent)] bg-[color-mix(in_srgb,#e3b341_8%,transparent)]" : "text-[#ff7b72] border-[color-mix(in_srgb,#ff7b72_35%,transparent)] bg-[color-mix(in_srgb,#ff7b72_8%,transparent)]";
  return <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${style}`}>{level}</span>;
}

export function ProblemCard({ problem, compact = false }: { problem: Problem; compact?: boolean }) {
  return <Link href={`/problems/${problem.slug}`} className={`surface surface-hover group flex flex-col rounded-xl p-4 ${compact ? "min-h-[145px]" : "min-h-[176px] p-5"}`}>
    <div className="flex items-start justify-between gap-3"><span className="eyebrow !text-[10px]">{problem.category}</span><ArrowRight size={15} className="mt-0.5 text-[var(--muted)] transition group-hover:translate-x-1 group-hover:text-[var(--accent)]" /></div>
    <h3 className="mt-3 text-[14px] font-semibold tracking-[-.01em] group-hover:text-[var(--accent)]">{problem.title}</h3>
    {!compact && <p className="mt-2 line-clamp-2 text-[12px] leading-relaxed text-[var(--muted)]">{problem.description}</p>}
    <div className="mt-auto flex items-center gap-3 pt-4"><LevelBadge level={problem.level} /><span className="inline-flex items-center gap-1 text-[10px] text-[var(--muted)]"><Clock3 size={12} />{problem.minutes} min</span></div>
  </Link>;
}

export function BookmarkButton({ slug }: { slug: string }) {
  const { bookmarks, toggleBookmark } = useAppState();
  const saved = bookmarks.includes(slug);
  return <button onClick={() => toggleBookmark(slug)} className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs transition ${saved ? "border-[color-mix(in_srgb,var(--accent)_45%,var(--border))] bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] text-[var(--accent)]" : "border-[var(--border)] text-[var(--muted)] hover:bg-[var(--panel)] hover:text-[var(--text)]"}`} aria-label={saved ? "Remove bookmark" : "Save guide"}>{saved ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}{saved ? "Saved" : "Save guide"}</button>;
}

export function ProgressBar({ value }: { value: number }) {
  return <div className="h-1.5 overflow-hidden rounded-full bg-[var(--border)]"><div className="h-full rounded-full bg-[var(--accent)] transition-all duration-500" style={{ width: `${Math.min(100, Math.max(0, value))}%` }} /></div>;
}

export function CategoryIcon({ category }: { category: string }) {
  return <span className="grid h-9 w-9 place-items-center rounded-lg border border-[var(--border)] bg-[var(--code)] text-[var(--accent)]"><Layers3 size={16} /></span>;
}
