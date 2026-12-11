import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, CircleHelp, Clock3, Lightbulb, ListTree, ShieldAlert, Sparkles } from "lucide-react";
import { BookmarkButton, CodeBlock, LevelBadge, ProblemCard } from "@/components/ui";
import { problems, getProblem } from "@/lib/content";
import { LessonCompleteButton } from "@/components/lesson-complete";

function describeToken(token: string, command: string, explanation: string) {
  if (token === "git") return "Runs Git, the version-control tool.";
  if (token === "-m") return "Adds the following text as the commit message.";
  if (token === "-u") return "Sets upstream tracking so future pushes know their destination.";
  if (token === "-c") return "Creates the named branch before switching to it.";
  if (token === "--staged") return "Targets the staging area rather than discarding working-file edits.";
  if (token === "--source=COMMIT_ID") return "Uses the specified commit as the version to restore from.";
  if (token === ".") return "Means the current folder and its contents.";
  if (/^["']/.test(token)) return "A quoted message. Quotes keep words with spaces together as one argument.";
  if (/^https?:/.test(token)) return "The URL of the remote GitHub repository.";
  if (token === "path/to/file" || token === "README.md") return "The path/name of the file you want Git to work with.";
  if (token === "main" || token === "feature-name" || token === "origin") return token === "origin" ? "The conventional nickname for a remote repository." : "A branch name; use the branch name from your project.";
  if (command.split(/\s+/).indexOf(token) === 1) return `The Git action for this step. ${explanation}`;
  if (token.startsWith("--")) return "An option that modifies the Git command; its name describes the selected behavior.";
  return "An argument supplied to the Git action. Replace example values with the path, branch, URL, or ID you need.";
}

export function generateStaticParams() {
  return problems.map((problem) => ({ slug: problem.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const problem = getProblem(slug);
  if (!problem) return {};
  return { title: `${problem.title} — GitSimple`, description: problem.description };
}

export default async function ProblemPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const problem = getProblem(slug);
  if (!problem) notFound();
  const index = problems.findIndex((item) => item.slug === slug);
  const previous = problems[index - 1];
  const next = problems[index + 1];
  const related = problem.related.map((relatedSlug) => getProblem(relatedSlug)).filter((item) => item && item.slug !== slug).slice(0, 3);
  return <article className="mx-auto max-w-[850px]">
    <Link href="/problems" className="mb-5 inline-flex items-center gap-1.5 text-xs text-[var(--muted)] hover:text-[var(--accent)]"><ArrowLeft size={13} /> All problem guides</Link>
    <div className="mb-7 border-b border-[var(--border)] pb-6">
      <div className="eyebrow">{problem.category}</div>
      <h1 className="mt-3 max-w-[760px] text-[27px] font-semibold leading-tight tracking-[-.035em] sm:text-[34px]">{problem.title}</h1>
      <p className="mt-3 max-w-[700px] text-sm leading-7 text-[var(--muted)]">{problem.description}</p>
      <div className="mt-5 flex flex-wrap items-center gap-3"><LevelBadge level={problem.level} /><span className="inline-flex items-center gap-1.5 text-[11px] text-[var(--muted)]"><Clock3 size={13} />{problem.minutes} min read</span><span className="inline-flex items-center gap-1.5 text-[11px] text-[var(--muted)]"><BookOpen size={13} />Practical guide</span><span className="ml-auto"><BookmarkButton slug={slug} /></span></div>
    </div>
    <div className="mb-8 grid gap-3 md:grid-cols-[1fr_235px]">
      <div className="rounded-xl border border-[color-mix(in_srgb,var(--accent)_28%,var(--border))] bg-[color-mix(in_srgb,var(--accent)_5%,var(--panel))] p-4">
        <div className="flex items-center gap-2 text-xs font-semibold"><CircleHelp size={15} className="text-[var(--accent)]" />The problem</div><p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">{problem.description}</p>
      </div>
      <nav className="surface rounded-xl p-4" aria-label="Table of contents">
        <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold"><ListTree size={13} className="text-[var(--accent)]" />On this page</div>
        {[["simple-explanation", "Simple explanation"], ["solution", "The solution"], ["breakdown", "Command breakdown"], ["real-example", "Real-life example"], ["expected-result", "Expected result"], ["common-mistakes", "Common mistakes"], ["related-guides", "Learn next"]].map(([href, label]) => <a key={href} href={`#${href}`} className="block py-1 text-[10px] text-[var(--muted)] hover:text-[var(--accent)]">{label}</a>)}
      </nav>
    </div>
    <div className="content-copy">
      <section id="simple-explanation"><h2 className="flex items-center gap-2"><Lightbulb size={18} className="text-[var(--accent)]" />The simple explanation</h2><p>{problem.analogy}</p><details className="surface mt-4 rounded-lg p-4"><summary className="cursor-pointer text-xs font-medium">What does “{problem.category === "Saving Your Work" ? "staging" : problem.category === "Branches" ? "branch" : "repository"}” mean?</summary><p className="mb-0 mt-2 text-xs">{problem.category === "Saving Your Work" ? "Staging is selecting the exact changes to include in your next commit. It is separate from editing files and from creating the commit." : problem.category === "Branches" ? "A branch is a named pointer to a line of commits. Switching branches changes which version of the project is checked out." : "A repository is a project folder plus Git's hidden history and configuration, stored in the .git directory."}</p></details></section>
      <section id="solution"><h2>The solution</h2><p>Run these steps from the folder containing your project. Read each command before you run it; paths and branch names may need to match your project.</p>
        <div className="mt-5 space-y-6">{problem.steps.map((step, stepIndex) => <div key={`${step.title}-${stepIndex}`}><div className="mb-2 flex items-center gap-2"><span className="grid h-6 w-6 place-items-center rounded-full border border-[var(--border)] text-[10px] text-[var(--accent)]">{stepIndex + 1}</span><h3 className="text-[13px] font-semibold">{step.title}</h3></div><CodeBlock code={step.command} /><p className="ml-8 text-xs leading-relaxed text-[var(--muted)]">{step.explanation}</p></div>)}</div>
      </section>
      <section id="breakdown"><h2>Command breakdown</h2><p>Here is how to read the command structure used in this guide. Replace example paths, URLs, names, and messages with your own values.</p><div className="mt-4 space-y-3">
        {problem.steps.map((step) => <div key={step.title} className="surface rounded-xl p-4"><div className="mb-2 text-[11px] font-semibold">{step.title}</div><ul className="m-0 list-none p-0">{Array.from(new Set(step.command.match(/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\S+/g) || [])).map((part) => <li key={part} className="flex gap-3 border-b border-[var(--border)] py-2 last:border-0"><code className="mono min-w-[105px] break-all text-[10px] text-[var(--green)]">{part}</code><span className="text-[11px] text-[var(--muted)]">{describeToken(part, step.command, step.explanation)}</span></li>)}</ul></div>)}
      </div></section>
      <section id="real-example"><h2>Real-life example</h2><div className="surface rounded-xl p-4"><div className="mb-2 flex items-center gap-2 text-xs font-semibold"><Sparkles size={14} className="text-[var(--accent)]" />A situation you might run into</div><p className="mb-0">{problem.example}</p></div></section>
      <section id="expected-result"><h2>Expected result</h2><p>{problem.result}</p></section>
      <section id="common-mistakes"><h2 className="flex items-center gap-2"><ShieldAlert size={18} className="text-[#e3b341]" />Common mistakes</h2><div className="mt-4 space-y-3">{problem.mistakes.map((mistake) => <div key={mistake.issue} className="surface rounded-xl p-4"><div className="text-xs font-semibold">{mistake.issue}</div><p className="mb-0 mt-1 text-xs"><strong>Try this:</strong> {mistake.fix}</p></div>)}</div>
        {(slug.includes("undo") || slug.includes("push") || slug.includes("reset")) && <div className="mt-4 rounded-xl border border-[color-mix(in_srgb,#e3b341_40%,var(--border))] bg-[color-mix(in_srgb,#e3b341_7%,var(--panel))] p-4 text-xs leading-relaxed text-[var(--muted)]"><strong className="text-[#e3b341]">Careful with destructive commands.</strong> Commands such as git reset --hard, git clean, and force pushes can permanently discard work or overwrite shared history. Check git status and understand what will be removed before using them.</div>}
      </section>
    </div>
    <div id="related-guides" className="mt-10 border-t border-[var(--border)] pt-7">
      <div className="mb-4 flex items-center gap-2"><CheckCircle2 size={16} className="text-[var(--green)]" /><h2 className="text-[16px] font-semibold">What to learn next</h2></div>
      <div className="mb-5 flex items-start justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--panel)] p-4"><div><div className="text-xs font-semibold">{getProblem(problem.next)?.title || "Explore the problem library"}</div><p className="mt-1 text-[11px] text-[var(--muted)]">A natural next step after this guide.</p></div><Link href={getProblem(problem.next) ? `/problems/${problem.next}` : "/problems"} className="shrink-0 rounded-lg bg-[var(--accent)] px-3 py-2 text-[11px] font-semibold text-[#0d1117] hover:opacity-90">Continue <ArrowRight size={12} className="ml-1 inline" /></Link></div>
      {related.length > 0 && <div className="grid gap-3 sm:grid-cols-2">{related.map((item) => item && <ProblemCard key={item.slug} problem={item} compact />)}</div>}
      <LessonCompleteButton slug={slug} />
    </div>
    <div className="mt-8 flex justify-between gap-3 border-t border-[var(--border)] pt-5">
      {previous ? <Link href={`/problems/${previous.slug}`} className="max-w-[48%] text-xs text-[var(--muted)] hover:text-[var(--accent)]"><span className="mb-1 flex items-center gap-1 text-[10px]"><ArrowLeft size={12} />Previous lesson</span><span className="line-clamp-1">{previous.title}</span></Link> : <span />}
      {next && <Link href={`/problems/${next.slug}`} className="max-w-[48%] text-right text-xs text-[var(--muted)] hover:text-[var(--accent)]"><span className="mb-1 flex items-center justify-end gap-1 text-[10px]">Next lesson <ArrowRight size={12} /></span><span className="line-clamp-1">{next.title}</span></Link>}
    </div>
  </article>;
}
