"use client";

import Link from "next/link";
import { ArrowDownRight, ArrowRight, BookOpen, CheckCircle2, ChevronRight, Command, GitBranch, MoveRight, Sparkles, TerminalSquare } from "lucide-react";
import { SearchBox } from "@/components/search-box";
import { CategoryIcon, ProblemCard, ProgressBar } from "@/components/ui";
import { categoryList, problems, roadmap } from "@/lib/content";
import { useAppState } from "@/components/app-state";

const categoryDescriptions: Record<string, string> = {
  "Getting Started": "Learn what Git does and set up your first repository.",
  "Saving Your Work": "Turn everyday edits into useful checkpoints.",
  "Working With GitHub": "Connect your local project to the wider world.",
  "Branches": "Try ideas safely, then bring good work together.",
  "Undoing Mistakes": "Recover carefully when a change goes sideways.",
  "Collaboration": "Share work, review changes, and resolve conflicts.",
};

export default function HomePage() {
  const { completed } = useAppState();
  const progress = Math.round(completed.filter((slug) => roadmap.some((item) => item.slug === slug)).length / roadmap.length * 100);
  const popular = ["how-to-initialize-a-repository", "how-to-stage-changes", "how-to-commit-changes", "how-to-push-your-project", "how-to-clone-a-repository", "how-to-resolve-a-merge-conflict"].map((slug) => problems.find((item) => item.slug === slug)!).filter(Boolean);
  return <div className="space-y-12">
    <section className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--panel)] px-6 py-10 md:px-10 md:py-12">
      <div className="pointer-events-none absolute -right-10 -top-14 h-64 w-64 rounded-full border border-[color-mix(in_srgb,var(--accent)_12%,transparent)]" />
      <div className="pointer-events-none absolute -right-2 top-[-22px] h-48 w-48 rounded-full border border-[color-mix(in_srgb,var(--accent)_10%,transparent)]" />
      <div className="relative max-w-[690px]">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--code)] px-3 py-1.5 text-[10px] text-[var(--muted)]"><Sparkles size={12} className="text-[var(--accent)]" /> A practical handbook for your first projects</div>
        <h1 className="max-w-[620px] text-[34px] font-semibold leading-[1.14] tracking-[-.045em] sm:text-[44px]">Git &amp; GitHub,<br className="hidden sm:block" /> finally explained.</h1>
        <p className="mt-4 max-w-[540px] text-[14px] leading-7 text-[var(--muted)]">Real answers for the moments that trip up new developers. Learn by solving the problem in front of you — one clear step at a time.</p>
        <div className="mt-7 max-w-[570px]"><SearchBox compact /></div>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-[var(--muted)]"><span>Try searching:</span>{["save changes", "push to GitHub", "merge conflict"].map((term) => <Link key={term} href={`/problems?search=${encodeURIComponent(term)}`} className="text-[var(--accent)] hover:underline">{term}</Link>)}</div>
      </div>
    </section>

    <section>
      <div className="mb-4 flex items-end justify-between gap-4"><div><div className="eyebrow">Start here</div><h2 className="mt-1 text-[19px] font-semibold tracking-tight">Popular beginner problems</h2></div><Link href="/problems" className="inline-flex items-center gap-1 text-xs text-[var(--accent)] hover:underline">All problem guides <ArrowRight size={14} /></Link></div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{popular.map((problem) => <ProblemCard key={problem.slug} problem={problem} />)}</div>
    </section>

    <section>
      <div className="mb-4"><div className="eyebrow">Browse by situation</div><h2 className="mt-1 text-[19px] font-semibold tracking-tight">Find the right place to start</h2></div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{categoryList.map((category) => {
        const count = problems.filter((item) => item.category === category).length;
        return <Link key={category} href={`/problems?category=${encodeURIComponent(category)}`} className="surface surface-hover flex items-start gap-3 rounded-xl p-4">
          <CategoryIcon category={category} /><div className="min-w-0 flex-1"><h3 className="text-[13px] font-semibold">{category}</h3><p className="mt-1 text-[11px] leading-relaxed text-[var(--muted)]">{categoryDescriptions[category]}</p><div className="mt-2 text-[10px] text-[var(--muted)]">{count} guides</div></div><ChevronRight size={15} className="mt-1 text-[var(--muted)]" />
        </Link>;
      })}</div>
    </section>

    <section className="grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
      <div className="surface rounded-xl p-5 md:p-6">
        <div className="flex items-start justify-between gap-4"><div><div className="eyebrow">Your learning path</div><h2 className="mt-1 text-[18px] font-semibold">Start small. Build confidence.</h2><p className="mt-2 max-w-md text-xs leading-relaxed text-[var(--muted)]">A guided route from your first Git setup to collaborating on a real project.</p></div><span className="grid h-10 w-10 place-items-center rounded-lg border border-[var(--border)] bg-[var(--code)] text-[var(--accent)]"><GitBranch size={19} /></span></div>
        <div className="mt-5 flex items-center justify-between text-[11px]"><span className="text-[var(--muted)]">{completed.filter((slug) => roadmap.some((item) => item.slug === slug)).length} of {roadmap.length} lessons complete</span><span className="font-medium text-[var(--accent)]">{progress}%</span></div><div className="mt-2"><ProgressBar value={progress} /></div>
        <div className="mt-5 space-y-3">{roadmap.slice(0, 3).map((lesson, index) => <Link href={`/problems/${lesson.slug}`} key={lesson.slug} className="flex items-center gap-3 text-xs hover:text-[var(--accent)]"><span className="grid h-6 w-6 place-items-center rounded-full border border-[var(--border)] text-[10px] text-[var(--muted)]">{completed.includes(lesson.slug) ? <CheckCircle2 size={13} className="text-[var(--green)]" /> : `0${index + 1}`}</span><span className="flex-1">{lesson.title}</span><MoveRight size={13} className="text-[var(--muted)]" /></Link>)}</div>
        <Link href="/roadmap" className="mt-5 inline-flex items-center gap-1 text-[11px] font-medium text-[var(--accent)]">Explore the full roadmap <ArrowRight size={13} /></Link>
      </div>
      <div className="surface relative overflow-hidden rounded-xl p-5 md:p-6">
        <div className="eyebrow">Try it yourself</div><h2 className="mt-1 text-[18px] font-semibold">A terminal with training wheels.</h2><p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">Practice basic Git commands in a safe simulation. Nothing runs on your computer.</p>
        <div className="mt-5 rounded-lg border border-[var(--border)] bg-[var(--code)] p-3"><div className="mb-2 flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#ff7b72]" /><span className="h-2 w-2 rounded-full bg-[#e3b341]" /><span className="h-2 w-2 rounded-full bg-[var(--green)]" /></div><div className="mono text-[11px] leading-6"><div><span className="text-[var(--green)]">$</span> git status</div><div className="text-[var(--muted)]">On branch main<br />Nothing to commit, working tree clean</div></div></div>
        <Link href="/terminal" className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-3 py-2 text-xs font-medium hover:border-[var(--accent)]"><TerminalSquare size={14} className="text-[var(--accent)]" />Open terminal playground <ArrowDownRight size={13} /></Link>
      </div>
    </section>

    <section>
      <div className="mb-4 flex items-end justify-between"><div><div className="eyebrow">Fresh from the handbook</div><h2 className="mt-1 text-[19px] font-semibold tracking-tight">Keep the momentum going</h2></div><Link href="/commands" className="inline-flex items-center gap-1 text-xs text-[var(--accent)] hover:underline">Browse commands <Command size={13} /></Link></div>
      <div className="grid gap-3 sm:grid-cols-3">{["how-to-pull-the-latest-changes", "how-to-create-a-branch", "how-to-write-a-good-commit-message"].map((slug) => { const problem = problems.find((item) => item.slug === slug)!; return <ProblemCard key={slug} problem={problem} compact />; })}</div>
    </section>
  </div>;
}
