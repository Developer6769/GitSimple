"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Circle, LockKeyhole, Map, Sparkles } from "lucide-react";
import { roadmap } from "@/lib/content";
import { ProgressBar, LevelBadge } from "@/components/ui";
import { useAppState } from "@/components/app-state";

export default function RoadmapPage() {
  const { completed } = useAppState();
  const doneCount = roadmap.filter((lesson) => completed.includes(lesson.slug)).length;
  const percent = Math.round(doneCount / roadmap.length * 100);
  const current = roadmap.find((lesson) => !completed.includes(lesson.slug));
  return <div className="mx-auto max-w-[900px]">
    <div className="mb-7"><div className="eyebrow">Guided learning path</div><h1 className="mt-2 text-2xl font-semibold tracking-tight">From first repo to collaboration.</h1><p className="mt-2 max-w-2xl text-sm text-[var(--muted)]">Follow the lessons in order, or jump to the problem you have today. Your progress is saved in this browser.</p></div>
    <div className="surface mb-7 rounded-xl p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4"><div><div className="text-xs text-[var(--muted)]">YOUR PROGRESS</div><div className="mt-1 text-2xl font-semibold">{percent}<span className="text-base text-[var(--muted)]">%</span></div></div><div className="flex items-center gap-3"><div className="text-right"><div className="text-xs font-medium">{doneCount} of {roadmap.length} lessons complete</div><div className="text-[10px] text-[var(--muted)]">{current ? "Keep building your Git skills" : "You finished the beginner path!"}</div></div><span className="grid h-10 w-10 place-items-center rounded-lg border border-[var(--border)] bg-[var(--code)] text-[var(--accent)]"><Map size={19} /></span></div></div>
      <div className="mt-4"><ProgressBar value={percent} /></div>
      {current && <Link href={`/problems/${current.slug}`} className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-3 py-2 text-xs font-semibold text-[#0d1117] hover:opacity-90"><Sparkles size={14} />Continue: {current.title}<ArrowRight size={13} /></Link>}
    </div>
    <div className="relative">
      <div className="absolute bottom-8 left-[36px] top-8 w-px bg-[var(--border)]" />
      <div className="space-y-3">{roadmap.map((lesson, index) => {
        const done = completed.includes(lesson.slug);
        const isCurrent = current?.slug === lesson.slug;
        const upcoming = !done && !isCurrent;
        return <div key={lesson.slug} className={`relative flex gap-4 rounded-xl border p-4 transition ${isCurrent ? "border-[color-mix(in_srgb,var(--accent)_45%,var(--border))] bg-[color-mix(in_srgb,var(--accent)_5%,var(--panel))]" : "border-[var(--border)] bg-[var(--panel)]"}`}>
          <span className={`relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border ${done ? "border-[color-mix(in_srgb,var(--green)_40%,var(--border))] bg-[var(--panel)] text-[var(--green)]" : isCurrent ? "border-[color-mix(in_srgb,var(--accent)_50%,var(--border))] bg-[var(--panel)] text-[var(--accent)]" : "border-[var(--border)] bg-[var(--panel)] text-[var(--muted)]"}`}>{done ? <CheckCircle2 size={17} /> : upcoming ? <LockKeyhole size={15} /> : <span className="text-xs font-medium">{String(index + 1).padStart(2, "0")}</span>}</span>
          <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><span className="text-[10px] uppercase tracking-wider text-[var(--muted)]">Lesson {index + 1} · {lesson.category}</span>{isCurrent && <span className="rounded-full bg-[color-mix(in_srgb,var(--accent)_15%,transparent)] px-2 py-0.5 text-[9px] font-medium text-[var(--accent)]">CURRENT</span>}{done && <span className="text-[9px] text-[var(--green)]">COMPLETED</span>}</div><h2 className="mt-1 text-sm font-semibold">{lesson.title}</h2><p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[var(--muted)]">{lesson.description}</p><div className="mt-3 flex items-center gap-3"><LevelBadge level={lesson.level} /><span className="text-[10px] text-[var(--muted)]">{lesson.minutes} min</span>{!upcoming && <Link href={`/problems/${lesson.slug}`} className="ml-auto inline-flex items-center gap-1 text-[10px] text-[var(--accent)] hover:underline">{done ? "Review lesson" : "Start lesson"} <ArrowRight size={12} /></Link>}</div></div>
        </div>;
      })}</div>
    </div>
    <p className="mt-5 flex items-center gap-2 text-[10px] text-[var(--muted)]"><BookOpen size={13} />Completed lessons are stored only in this browser and can be revisited any time.</p>
  </div>;
}
