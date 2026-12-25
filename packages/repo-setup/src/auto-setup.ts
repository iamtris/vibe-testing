// Runs setup by itself in a new worktree and after a pull, but only for code that is in main on GitHub.
// Anyone can open a pull request, and looking at their branch must not run their code.
// So the hook is in the local git settings, where a branch cannot change it. In hk.pkl a branch could.
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { delimiter, join, resolve } from "node:path";

/** `setup` is a shell command. Git runs hooks with sh, on Windows too. */
export function installAutoSetup(checkout: string, setup: string): void {
  const git = (...args: string[]) => execFileSync("git", ["config", "--local", ...args], { cwd: checkout });
  const command = [
    "auto_setup() {",
    '[ "$3" = 0 ] && return 0;', // git restored single files, the branch is the same
    `if git merge-base --is-ancestor HEAD origin/main 2>/dev/null; then ${setup};`,
    'else echo "This branch has code that is not in main yet. If you trust it, run: mise run setup" >&2; fi;',
    "}; auto_setup",
  ].join(" ");
  git("--replace-all", "hook.auto-setup.command", command);
  git("--replace-all", "hook.auto-setup.event", "post-checkout");
  git("--add", "hook.auto-setup.event", "post-merge");
}

/** The full path, because apps that make worktrees may not know the PATH of your terminal. */
function findMise(): string {
  const folders = (process.env["PATH"] ?? "").split(delimiter);
  const files = folders.flatMap((folder) => [join(folder, "mise"), join(folder, "mise.exe")]);
  return files.find((file) => existsSync(file))?.replaceAll("\\", "/") ?? "mise";
}

if (import.meta.main) installAutoSetup(resolve(import.meta.dirname, "../../.."), `'${findMise()}' run setup`);
