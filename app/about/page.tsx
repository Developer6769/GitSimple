import type { Metadata } from "next";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { BookOpen, Braces, Command, Database, GitBranch, Layers3, ShieldCheck, TerminalSquare } from "lucide-react";
import { commands, problems } from "@/lib/content";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "About this site — GitSimple",
  description: "Technical details, project specifications, and source-line count for GitSimple.",
};

const sourceExtensions = new Set([".ts", ".tsx", ".css", ".mjs", ".json"]);
const rootConfigFiles = ["package.json", "tsconfig.json", "next.config.ts", "tailwind.config.ts", "postcss.config.mjs"];
const sourceDirectories = ["app", "components", "lib"];

async function findSourceFiles(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map(async (entry) => {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return findSourceFiles(entryPath);
    return sourceExtensions.has(path.extname(entry.name)) ? [entryPath] : [];
  }));
  return nested.flat();
}

async function countProjectLines() {
  const root = process.cwd();
  const sourceFiles = (await Promise.all(sourceDirectories.map((directory) => findSourceFiles(path.join(root, directory))))).flat();
  const configFiles = rootConfigFiles.map((file) => path.join(root, file));
  const lineCounts = await Promise.all([...sourceFiles, ...configFiles].map(async (file) => {
    const contents = await readFile(file, "utf8");
    const lines = contents.split(/\r\n|\n|\r/);
    return contents.length > 0 && /(?:\r\n|\n|\r)$/.test(contents) ? lines.length - 1 : lines.length;
  }));
  return lineCounts.reduce((total, count) => total + count, 0);
}

const specifications = [
  { title: "Framework", detail: "Next.js 15 with the App Router", icon: Layers3 },
  { title: "Language", detail: "TypeScript with strict type checking", icon: Braces },
  { title: "UI styling", detail: "Tailwind CSS 3 and theme-aware CSS variables", icon: Layers3 },
  { title: "Icons", detail: "Lucide React", icon: Command },
  { title: "Content", detail: `${problems.length} guides and ${commands.length} command / GitHub references, stored in typed source data`, icon: BookOpen },
  { title: "Persistence", detail: "Bookmarks, lesson progress, and theme stored in browser localStorage", icon: Database },
  { title: "Backend", detail: "No account, database, paid API, or API key required", icon: ShieldCheck },
  { title: "Terminal", detail: "Allowlisted Git command simulation; never executes a system command", icon: TerminalSquare },
];

export default async function AboutPage() {
  const lineCount = await countProjectLines();
  return <div className="mx-auto max-w-[920px]">
    <div className="mb-8">
      <div className="eyebrow">Project notes</div>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight">About this site</h1>
      <p className="mt-2 max-w-2xl text-sm leading-7 text-[var(--muted)]">GitSimple is a practical handbook for people learning Git and GitHub. It starts with the real question you have, then explains the commands and concepts in plain language.</p>
    </div>

    <section className="surface relative overflow-hidden rounded-2xl p-6 sm:p-8">
      <div className="absolute -right-12 -top-14 h-52 w-52 rounded-full border border-[color-mix(in_srgb,var(--accent)_15%,transparent)]" />
      <div className="relative flex flex-wrap items-center justify-between gap-6">
        <div><div className="eyebrow">Project source size</div><div className="mt-2 flex items-baseline gap-2"><span className="text-5xl font-semibold tracking-[-.05em] text-[var(--accent)]">{lineCount.toLocaleString("en-US")}</span><span className="text-sm text-[var(--muted)]">lines of code</span></div><p className="mt-3 max-w-xl text-xs leading-relaxed text-[var(--muted)]">Counted automatically during the build from the app, components, content, and root configuration files. Generated files, dependency folders, and lockfiles are excluded.</p></div>
        <span className="grid h-14 w-14 place-items-center rounded-xl border border-[var(--border)] bg-[var(--code)] text-[var(--accent)]"><GitBranch size={26} /></span>
      </div>
    </section>

    <section className="mt-9">
      <div className="mb-4"><div className="eyebrow">Under the hood</div><h2 className="mt-1 text-lg font-semibold">Technical specifications</h2></div>
      <div className="grid gap-3 sm:grid-cols-2">{specifications.map(({ title, detail, icon: Icon }) => <div key={title} className="surface flex items-start gap-3 rounded-xl p-4">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[var(--border)] bg-[var(--code)] text-[var(--accent)]"><Icon size={16} /></span>
        <div><h3 className="text-xs font-semibold">{title}</h3><p className="mb-0 mt-1 text-[11px] leading-relaxed text-[var(--muted)]">{detail}</p></div>
      </div>)}</div>
    </section>

    <section className="surface mt-9 rounded-xl p-5">
      <div className="mb-3 flex items-center gap-2"><BookOpen size={16} className="text-[var(--accent)]" /><h2 className="text-sm font-semibold">How it works</h2></div>
      <ul className="m-0 list-none space-y-2 p-0 text-xs leading-relaxed text-[var(--muted)]">
        <li>• Guides are pre-rendered from reusable, typed content data for fast navigation.</li>
        <li>• Search and command filters run in your browser; the practice terminal only handles its documented Git examples.</li>
        <li>• Your theme, bookmarks, and learning progress stay in this browser and are not sent to a server.</li>
      </ul>
    </section>
  </div>;
}
