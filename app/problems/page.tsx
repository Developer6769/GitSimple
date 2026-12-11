import { ProblemsBrowser } from "@/components/problems-browser";
import { isCategory } from "@/lib/content";

export default async function ProblemsPage({ searchParams }: { searchParams: Promise<{ search?: string; category?: string }> }) {
  const params = await searchParams;
  const search = params.search || "";
  const category = params.category && isCategory(params.category) ? params.category : "All guides";
  return <div><div className="mb-7"><div className="eyebrow">The problem library</div><h1 className="mt-2 text-2xl font-semibold tracking-tight">What are you trying to do?</h1><p className="mt-2 max-w-2xl text-sm text-[var(--muted)]">Browse practical guides organized around real situations — not just a list of commands.</p></div><ProblemsBrowser key={`${search}|${category}`} initialSearch={search} initialCategory={category} /></div>;
}
