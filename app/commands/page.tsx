import { CommandsBrowser } from "@/components/commands-browser";

export default async function CommandsPage({ searchParams }: { searchParams: Promise<{ search?: string }> }) {
  const { search = "" } = await searchParams;
  return <div>
    <div className="mb-7"><div className="eyebrow">Quick reference</div><h1 className="mt-2 text-2xl font-semibold tracking-tight">Command library</h1><p className="mt-2 max-w-2xl text-sm text-[var(--muted)]">Find the command or GitHub feature you need, understand its arguments, and learn when it is useful.</p></div>
    <CommandsBrowser initialSearch={search} />
  </div>;
}
