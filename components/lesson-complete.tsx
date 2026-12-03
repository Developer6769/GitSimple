"use client";

import { CheckCircle2, Circle } from "lucide-react";
import { useAppState } from "@/components/app-state";

export function LessonCompleteButton({ slug }: { slug: string }) {
  const { completed, markCompleted } = useAppState();
  const done = completed.includes(slug);
  return <button onClick={() => markCompleted(slug)} disabled={done} className={`mt-5 inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs transition ${done ? "border-[color-mix(in_srgb,var(--green)_35%,var(--border))] text-[var(--green)]" : "border-[var(--border)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]"}`}><span>{done ? <CheckCircle2 size={15} /> : <Circle size={15} />}</span>{done ? "Lesson completed" : "Mark lesson complete"}</button>;
}
