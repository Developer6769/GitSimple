import type { Metadata } from "next";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { BookOpen, Braces, Command, Database, FileText, GitBranch, Layers3, Package, ShieldCheck, TerminalSquare } from "lucide-react";
import { commands, problems } from "@/lib/content";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "About GitSimple",
  description: "Project structure, stack, content counts, and license details for GitSimple.",
};

const sourceExtensions = new Set([".ts", ".tsx", ".css", ".mjs", ".json", ".svg"]);
const documentExtensions = new Set([".md", ".txt"]);
const sourceDirectories = ["app", "components", "lib", "scripts"];
const rootConfigFiles = ["package.json", "tsconfig.json", "next.config.ts", "tailwind.config.ts", "postcss.config.mjs", ".gitignore"];
const projectDocuments = ["README.md", "LICENSE", "THIRD_PARTY_NOTICES.txt"];
const stackPackages = [
  { name: "next", label: "Next.js", role: "App Router and static generation" },
  { name: "react", label: "React", role: "UI components" },
  { name: "typescript", label: "TypeScript", role: "Strict application types" },
  { name: "tailwindcss", label: "Tailwind CSS", role: "Utility styling" },
  { name: "lucide-react", label: "Lucide React", role: "Interface icons" },
];

async function findFiles(directory: string, extensions: Set<string>): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map(async (entry) => {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return findFiles(entryPath, extensions);
    return extensions.has(path.extname(entry.name)) ? [entryPath] : [];
  }));
  return nested.flat();
}

async function countLines(files: string[]) {
  const counts = await Promise.all(files.map(async (file) => {
    const contents = await readFile(file, "utf8");
    const lines = contents.split(/\r\n|\n|\r/);
    return contents.length > 0 && /(?:\r\n|\n|\r)$/.test(contents) ? lines.length - 1 : lines.length;
  }));
  return counts.reduce((total, count) => total + count, 0);
}

async function readInstalledVersion(packageName: string) {
  const metadataPath = path.join(process.cwd(), "node_modules", packageName, "package.json");
  const metadata = JSON.parse(await readFile(metadataPath, "utf8")) as { version: string };
  return metadata.version;
}

async function getProjectStats() {
  const root = process.cwd();
  const folderCounts = await Promise.all(sourceDirectories.map(async (directory) => {
    const files = await findFiles(path.join(root, directory), sourceExtensions);
    return { name: directory, lines: await countLines(files) };
  }));
  const configLines = await countLines(rootConfigFiles.map((file) => path.join(root, file)));
  const projectMetadata = JSON.parse(await readFile(path.join(root, "package.json"), "utf8")) as { version: string };
  const documentFiles = [
    ...projectDocuments.map((file) => path.join(root, file)),
    ...await findFiles(path.join(root, "licenses"), documentExtensions),
  ];
  const documentLines = await countLines(documentFiles);
  const versions = await Promise.all(stackPackages.map(async (item) => ({
    ...item,
    version: await readInstalledVersion(item.name),
  })));
  const notices = await readFile(path.join(root, "THIRD_PARTY_NOTICES.txt"), "utf8");
  const noticePackages = Array.from(notices.matchAll(/^Package: /gm)).length;
  const lineCount = folderCounts.reduce((total, item) => total + item.lines, configLines);
  return { folderCounts, configLines, lineCount, documentLines, projectTextLines: lineCount + documentLines, projectVersion: projectMetadata.version, versions, noticePackages };
}

const projectFacts = [
  { label: "Maintainer", value: "Angel Angelov" },
  { label: "Project license", value: "MIT · 2026" },
  { label: "Persistence", value: "Browser localStorage" },
  { label: "Backend", value: "None required" },
];

export default async function AboutPage() {
  const stats = await getProjectStats();
  const gitCommandCount = commands.filter((item) => item.kind === "Git command").length;
  const githubFeatureCount = commands.filter((item) => item.kind === "GitHub feature").length;
  const metrics = [
    { value: problems.length, label: "problem guides", icon: BookOpen },
    { value: gitCommandCount, label: "Git commands", icon: Command },
    { value: githubFeatureCount, label: "GitHub features", icon: GitBranch },
    { value: stats.projectTextLines.toLocaleString("en-US"), label: "project text lines", icon: Braces },
  ];

  return <div className="mx-auto max-w-[960px] space-y-8">
    <header className="flex flex-wrap items-start justify-between gap-5 border-b border-[var(--border)] pb-6">
      <div>
        <div className="eyebrow">Project / GitSimple</div>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight">About GitSimple</h1>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-[var(--muted)]">A problem-first Git and GitHub handbook for people building their first projects. Content is kept in source, the guides are statically generated, and personal progress stays in the browser.</p>
      </div>
      <div className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--panel)] px-3 py-2 text-xs">
        <span className="h-2 w-2 rounded-full bg-[var(--green)]" />
        <span className="text-[var(--muted)]">Current version</span>
        <code className="mono">v{stats.projectVersion}</code>
      </div>
    </header>

    <section aria-label="Project metrics" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {metrics.map(({ value, label, icon: Icon }) => <div key={label} className="surface rounded-xl p-4">
        <div className="flex items-center justify-between"><Icon size={15} className="text-[var(--accent)]" /><span className="eyebrow !text-[9px]">GitSimple</span></div>
        <div className="mt-4 text-2xl font-semibold tracking-tight">{value}</div>
        <div className="mt-1 text-[11px] text-[var(--muted)]">{label}</div>
      </div>)}
    </section>

    <section className="grid gap-4 lg:grid-cols-[1.05fr_.95fr]">
      <div className="surface rounded-xl p-5">
        <div className="mb-4 flex items-center gap-2"><Layers3 size={16} className="text-[var(--accent)]" /><h2 className="text-sm font-semibold">Stack</h2></div>
        <div className="divide-y divide-[var(--border)]">
          {stats.versions.map(({ name, label, role, version }) => <div key={name} className="grid grid-cols-[1fr_auto] gap-x-3 py-3 first:pt-0 last:pb-0 sm:grid-cols-[1fr_auto_1.2fr]">
            <span className="text-xs font-medium">{label}</span>
            <code className="mono text-[10px] text-[var(--accent)]">{version}</code>
            <span className="col-span-2 mt-1 text-[10px] text-[var(--muted)] sm:col-span-1 sm:mt-0 sm:text-right">{role}</span>
          </div>)}
        </div>
      </div>

      <div className="surface rounded-xl p-5">
        <div className="mb-4 flex items-center gap-2"><FileText size={16} className="text-[var(--accent)]" /><h2 className="text-sm font-semibold">Project details</h2></div>
        <dl className="divide-y divide-[var(--border)]">
          {projectFacts.map(({ label, value }) => <div key={label} className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
            <dt className="text-[11px] text-[var(--muted)]">{label}</dt>
            <dd className="m-0 text-right text-xs">{value}</dd>
          </div>)}
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-[11px] text-[var(--muted)]">Dependency notices</dt>
            <dd className="m-0 text-right text-xs">{stats.noticePackages} npm packages</dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3 last:pb-0">
            <dt className="text-[11px] text-[var(--muted)]">Font licenses</dt>
            <dd className="m-0 text-right text-xs">SIL OFL 1.1</dd>
          </div>
        </dl>
        <p className="mb-0 mt-4 border-t border-[var(--border)] pt-3 text-[10px] leading-relaxed text-[var(--muted)]">The project MIT license applies to first-party work only. Third-party terms and notices are kept separately in the repository.</p>
      </div>
    </section>

    <section className="surface rounded-xl p-5">
      <div className="mb-4 flex items-center gap-2"><Braces size={16} className="text-[var(--accent)]" /><h2 className="text-sm font-semibold">Source accounting</h2></div>
      <div className="grid gap-5 md:grid-cols-[.8fr_1.2fr]">
        <div>
          <div className="mono text-3xl font-medium tracking-tight">{stats.lineCount.toLocaleString("en-US")} <span className="text-sm text-[var(--muted)]">LOC</span></div>
          <p className="mb-0 mt-2 text-[11px] leading-relaxed text-[var(--muted)]">First-party source, scripts, assets, and configuration. Documentation and third-party notices add {stats.documentLines.toLocaleString("en-US")} lines.</p>
        </div>
        <div className="grid grid-cols-2 gap-x-5 gap-y-3">
          {[...stats.folderCounts, { name: "root config", lines: stats.configLines }].map(({ name, lines }) => <div key={name} className="flex items-center justify-between gap-3 border-b border-[var(--border)] pb-2">
            <code className="mono text-[10px] text-[var(--muted)]">{name === "root config" ? name : `${name}/`}</code>
            <span className="mono text-[11px]">{lines.toLocaleString("en-US")}</span>
          </div>)}
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3 text-[10px] text-[var(--muted)]">
        <span>Project text total: <strong className="text-[var(--text)]">{stats.projectTextLines.toLocaleString("en-US")}</strong> lines</span>
        <span>Updated when the About page is built</span>
      </div>
      <p className="mb-0 mt-2 text-[10px] leading-relaxed text-[var(--muted)]">LOC counts .ts, .tsx, .css, .mjs, .json, and .svg files under app/, components/, lib/, and scripts/, plus root config. Project text total also includes README.md, LICENSE, THIRD_PARTY_NOTICES.txt, and licenses/*.txt. Excludes package-lock, dependencies, and build output.</p>
    </section>

    <section className="grid gap-4 md:grid-cols-2">
      <div className="surface rounded-xl p-5">
        <div className="mb-3 flex items-center gap-2"><Database size={16} className="text-[var(--accent)]" /><h2 className="text-sm font-semibold">Data and runtime</h2></div>
        <ul className="m-0 list-none space-y-2 p-0 text-[11px] leading-relaxed text-[var(--muted)]">
          <li>• Guide and command data: <code className="mono text-[var(--text)]">lib/content.ts</code>.</li>
          <li>• Bookmarks, theme, and lesson progress: localStorage on this device.</li>
          <li>• No account, database, external API, or API key is needed.</li>
        </ul>
      </div>
      <div className="surface rounded-xl p-5">
        <div className="mb-3 flex items-center gap-2"><ShieldCheck size={16} className="text-[var(--green)]" /><h2 className="text-sm font-semibold">Terminal safety</h2></div>
        <p className="mb-0 text-[11px] leading-relaxed text-[var(--muted)]">The practice terminal matches a small allowlist of Git examples and updates in-memory demo state only. It never invokes a shell, reads project files, or sends commands to a server.</p>
        <div className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] px-2 py-1 text-[9px] text-[var(--green)]"><TerminalSquare size={11} /> SIMULATED · NO SHELL ACCESS</div>
      </div>
    </section>

    <p className="flex items-center gap-2 text-[10px] text-[var(--muted)]"><Package size={13} /> License copies and dependency notices are maintained alongside the project source.</p>
  </div>;
}
