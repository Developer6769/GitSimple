import { CommandsBrowser } from "@/components/commands-browser";

export default async function CommandsPage({ searchParams }: { searchParams: Promise<{ search?: string }> }) {
  const { search = "" } = await searchParams;
  return <div>
    <div className="mb-7"><div className="eyebrow">Developer toolkit</div><h1 className="mt-2 text-2xl font-semibold tracking-tight">Command library</h1><p className="mt-2 max-w-2xl text-sm text-[var(--muted)]">A broad practical reference for everyday Git work, collaboration, and recovery. Search by task or filter by topic; risky commands include explicit cautions. This focuses on useful developer workflows rather than every low-level Git plumbing command.</p></div>
    <CommandsBrowser key={search} initialSearch={search} />
  </div>;
}
