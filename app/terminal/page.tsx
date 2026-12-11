"use client";

import { FormEvent, useMemo, useRef, useState } from "react";
import { RotateCcw, TerminalSquare, ShieldCheck, Lightbulb, Play } from "lucide-react";

type TerminalLine = { input?: string; output: string; tone?: "muted" | "green" | "yellow" };
type SimState = { initialized: boolean; staged: boolean; commits: string[]; branches: string[]; current: string };
const initialState: SimState = { initialized: false, staged: false, commits: [], branches: [], current: "" };
const examples = ["git init", "git status", "git add .", 'git commit -m "Add homepage"', "git log", "git branch"];

function runCommand(raw: string, state: SimState): { output: string; state: SimState; tone?: TerminalLine["tone"] } {
  const command = raw.trim();
  if (command === "git help" || command === "git --help") return { output: "GitSimple practice terminal\nSupported: git init, git status, git add ., git commit -m \"message\", git log, git branch, git switch [ -c ] <name>, git help\nThis is a simulation. No system commands are executed.", state };
  if (command === "git init") {
    // Re-initializing an existing repository keeps its branches, commits, and staged changes.
    if (state.initialized) return { output: "Reinitialized existing Git repository in ./my-project/.git/", state, tone: "green" };
    return { output: "Initialized empty Git repository in ./my-project/.git/\nTry `git status` to see what Git is tracking.", state: { ...state, initialized: true, staged: false, branches: ["main"], current: "main" }, tone: "green" };
  }
  if (command === "git status") {
    if (!state.initialized) return { output: "fatal: not a git repository (or any of the parent directories): .git\nTip: run `git init` to start tracking this project.", state, tone: "yellow" };
    const status = state.staged
      ? `\nChanges to be committed:\n  (use "git restore --staged <file>..." to unstage)\n\t${state.commits.length ? "modified" : "new file"}:   index.html`
      : state.commits.length
        ? "\nnothing to commit, working tree clean"
        : "\nUntracked files:\n  (use \"git add <file>...\" to include in what will be committed)\n\tindex.html";
    return { output: `On branch ${state.current}${status}`, state };
  }
  if (command === "git add ." || command === "git add index.html") {
    if (!state.initialized) return { output: "fatal: not a git repository. Run `git init` first.", state, tone: "yellow" };
    return { output: "Staged changes in the current folder.\nRun `git status` to review what will be included in the next commit.", state: { ...state, staged: true }, tone: "green" };
  }
  const commitMatch = command.match(/^git commit -m\s+("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')$/);
  if (commitMatch) {
    if (!state.initialized) return { output: "fatal: not a git repository. Run `git init` first.", state, tone: "yellow" };
    if (!state.staged) return { output: "On branch " + state.current + "\nnothing to commit\nTip: stage changes with `git add .` before committing.", state };
    const message = commitMatch[1].slice(1, -1).replace(/\\(.)/g, "$1");
    if (!message.trim()) return { output: "Aborting commit due to empty commit message.\nTip: describe what changed, e.g. `git commit -m \"Add homepage\"`.", state, tone: "yellow" };
    const hash = Math.random().toString(16).slice(2, 9);
    const commits = [`${hash} ${message}`, ...state.commits];
    return { output: `[${state.current} ${hash}] ${message}\n 1 file changed, 1 insertion(+)\nYour checkpoint is saved locally.`, state: { ...state, staged: false, commits }, tone: "green" };
  }
  if (command === "git commit" || command.startsWith("git commit ")) return { output: 'Use `git commit -m "Describe your change"` and stage files first with `git add .`.', state, tone: "yellow" };
  if (command === "git log" || command === "git log --oneline") {
    if (!state.initialized || state.commits.length === 0) return { output: "No commits yet.\nTip: stage a change and create your first commit.", state };
    if (command === "git log --oneline") return { output: state.commits.join("\n"), state };
    return {
      output: state.commits.map((commit) => {
        const [hash, ...words] = commit.split(" ");
        return `commit ${hash}\n\n    ${words.join(" ")}`;
      }).join("\n\n"),
      state,
    };
  }
  if (command === "git branch") {
    if (!state.initialized) return { output: "fatal: not a git repository. Run `git init` first.", state, tone: "yellow" };
    return { output: state.branches.map((branch) => `${branch === state.current ? "* " : "  "}${branch}`).join("\n") || "No branches found.", state };
  }
  const switchMatch = command.match(/^git switch (?:(-c) )?([A-Za-z0-9._/-]+)$/);
  if (switchMatch) {
    if (!state.initialized) return { output: "fatal: not a git repository. Run `git init` first.", state, tone: "yellow" };
    const [, create, name] = switchMatch;
    if (create) {
      if (state.branches.includes(name)) return { output: `fatal: a branch named '${name}' already exists.`, state, tone: "yellow" };
      return { output: `Switched to a new branch '${name}'`, state: { ...state, branches: [...state.branches, name], current: name }, tone: "green" };
    }
    if (name === state.current) return { output: `Already on '${name}'`, state };
    if (!state.branches.includes(name)) return { output: `fatal: invalid reference: ${name}\nTip: create it with \`git switch -c ${name}\`.`, state, tone: "yellow" };
    return { output: `Switched to branch '${name}'`, state: { ...state, current: name }, tone: "green" };
  }
  const firstWord = command.split(/\s+/)[0] || "(empty)";
  return { output: `That command is not supported in this practice terminal: ${firstWord}\nThis simulator only understands a small set of Git examples. Type \`git help\` to see them, or try \`git status\`.`, state, tone: "yellow" };
}

export default function TerminalPage() {
  const [state, setState] = useState(initialState);
  const [lines, setLines] = useState<TerminalLine[]>([{ output: "Welcome to the GitSimple practice terminal.\nThis is a safe simulation — no commands run on your computer.\nType `git help` to see what you can try.", tone: "muted" }]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const commandCount = useMemo(() => lines.filter((line) => line.input).length, [lines]);
  function submit(event: FormEvent) {
    event.preventDefault();
    const command = input.trim();
    if (!command) return;
    const result = runCommand(command, state);
    setLines((current) => [...current, { input: command, output: result.output, tone: result.tone }]);
    setState(result.state);
    setInput("");
    requestAnimationFrame(() => bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
  }
  function reset() { setState(initialState); setInput(""); setLines([{ output: "Simulation reset. Start with `git init`.\nNothing has been changed on your computer.", tone: "muted" }]); }
  return <div className="mx-auto max-w-[900px]">
    <div className="mb-7"><div className="eyebrow">Practice safely</div><h1 className="mt-2 text-2xl font-semibold tracking-tight">Terminal playground</h1><p className="mt-2 max-w-2xl text-sm text-[var(--muted)]">Try basic Git commands and see what they do. This is a small simulation — it does not execute system commands or access your files.</p></div>
    <div className="mb-4 grid gap-3 sm:grid-cols-3">
      {[["Repository", state.initialized ? "Initialized" : "Not initialized"], ["Branch", state.current || "—"], ["Commits", String(state.commits.length)]].map(([label, value]) => <div key={label} className="surface rounded-xl px-4 py-3"><div className="text-[10px] uppercase tracking-wider text-[var(--muted)]">{label}</div><div className="mt-1 text-sm font-medium">{value}</div></div>)}
    </div>
    <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[#0b0f14]">
      <div className="flex items-center justify-between border-b border-[#30363d] px-4 py-3"><div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-[#ff7b72]" /><span className="h-2.5 w-2.5 rounded-full bg-[#e3b341]" /><span className="h-2.5 w-2.5 rounded-full bg-[#3fb950]" /><span className="ml-2 flex items-center gap-2 text-xs text-[#8b949e]"><TerminalSquare size={14} /> GitSimple — practice shell</span></div><button onClick={reset} className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[10px] text-[#8b949e] hover:bg-[#161b22] hover:text-[#e6edf3]"><RotateCcw size={12} />Reset</button></div>
      <div className="h-[390px] overflow-y-auto p-4 font-mono text-[12px] leading-6 sm:p-5">
        {lines.map((line, index) => <div key={`${index}-${line.input || "welcome"}`} className="mb-3 whitespace-pre-wrap break-words">
          {line.input && <div className="flex gap-2"><span className="text-[#3fb950]">you@practice:~/my-project$</span><span className="text-[#e6edf3]">{line.input}</span></div>}
          <div className={line.tone === "green" ? "text-[#3fb950]" : line.tone === "yellow" ? "text-[#e3b341]" : "text-[#8b949e]"}>{line.output}</div>
        </div>)}
        <div ref={bottomRef} />
      </div>
      <form onSubmit={submit} className="flex items-center gap-2 border-t border-[#30363d] px-4 py-3 font-mono text-[12px]"><span className="shrink-0 text-[#3fb950]">$</span><input ref={inputRef} autoComplete="off" spellCheck={false} aria-label="Enter a simulated Git command" value={input} onChange={(event) => setInput(event.target.value)} className="min-w-0 flex-1 bg-transparent text-[#e6edf3] outline-none placeholder:text-[#59636e]" placeholder="type a supported Git command..." /><button disabled={!input.trim()} className="grid h-8 w-8 place-items-center rounded-md bg-[#a78bfa] text-[#0d1117] disabled:opacity-40" aria-label="Run simulated command"><Play size={13} fill="currentColor" /></button></form>
    </div>
    <div className="mt-3 flex items-start gap-2 rounded-lg border border-[color-mix(in_srgb,var(--green)_25%,var(--border))] bg-[color-mix(in_srgb,var(--green)_5%,var(--panel))] p-3 text-[11px] text-[var(--muted)]"><ShieldCheck size={14} className="mt-0.5 shrink-0 text-[var(--green)]" /><span><strong className="text-[var(--text)]">Safe by design:</strong> only the supported Git patterns are interpreted; everything else gets a teaching tip. No shell, filesystem, or network access.</span></div>
    <div className="mt-7 grid gap-5 md:grid-cols-[1fr_260px]">
      <div><h2 className="text-sm font-semibold">Try these commands</h2><p className="mt-1 text-xs text-[var(--muted)]">Click a suggestion to fill it in, then press Enter or Run.</p><div className="mt-3 flex flex-wrap gap-2">{examples.map((example) => <button key={example} onClick={() => { setInput(example); inputRef.current?.focus(); }} className="rounded-lg border border-[var(--border)] bg-[var(--panel)] px-3 py-2 font-mono text-[10px] text-[var(--accent)] hover:border-[var(--accent)]">{example}</button>)}</div>
        <div className="mt-5 flex items-center gap-2 text-[11px] text-[var(--muted)]"><Lightbulb size={14} className="text-[#e3b341]" />Commands entered: {commandCount}. Try the sequence init → status → add → commit → log.</div>
      </div>
      <div className="surface rounded-xl p-4"><div className="text-xs font-semibold">Supported commands</div><div className="mt-2 space-y-1.5 font-mono text-[10px] text-[var(--muted)]">{["git init", "git status", "git add .", 'git commit -m "message"', "git log", "git branch", "git switch <name>", "git switch -c <name>", "git help"].map((item) => <div key={item}>· {item}</div>)}</div></div>
    </div>
  </div>;
}
