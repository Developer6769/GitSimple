"use client";

import Link from "next/link";
import { Bookmark, BookmarkX } from "lucide-react";
import { useAppState } from "@/components/app-state";
import { ProblemCard } from "@/components/ui";
import { problems } from "@/lib/content";

export default function BookmarksPage() {
  const { bookmarks } = useAppState();
  const saved = bookmarks.map((slug) => problems.find((problem) => problem.slug === slug)).filter((item) => item !== undefined);
  return <div>
    <div className="mb-7"><div className="eyebrow">Your saved guides</div><h1 className="mt-2 text-2xl font-semibold tracking-tight">Bookmarks</h1><p className="mt-2 text-sm text-[var(--muted)]">Keep the guides you want to come back to close at hand. Bookmarks stay in this browser.</p></div>
    {saved.length ? <><div className="mb-3 text-xs text-[var(--muted)]">{saved.length} saved {saved.length === 1 ? "guide" : "guides"}</div><div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{saved.map((problem) => <ProblemCard key={problem.slug} problem={problem} />)}</div></> : <div className="surface rounded-xl px-5 py-14 text-center"><span className="mx-auto grid h-12 w-12 place-items-center rounded-xl border border-[var(--border)] bg-[var(--code)] text-[var(--accent)]"><BookmarkX size={20} /></span><h2 className="mt-4 text-sm font-semibold">Nothing saved just yet</h2><p className="mx-auto mt-1 max-w-sm text-xs text-[var(--muted)]">Open any guide and choose “Save guide” to build a personal reading list.</p><Link href="/problems" className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-3 py-2 text-xs hover:border-[var(--accent)]"><Bookmark size={13} className="text-[var(--accent)]" />Browse problem guides</Link></div>}
  </div>;
}
