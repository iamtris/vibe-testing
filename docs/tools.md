---
title: Tools
type: guide
---

# Tools

Every tool we chose, why, and whether it is set up.
Versions are in `mise.toml` and the `package.json` files.

## Set up

| Tool | Job | Why this one | Where |
| --- | --- | --- | --- |
| mise | Installs tools and runs commands | One tool for both, on Mac and Windows. `mise.lock` pins checksums, refresh it with `mise lock` | `mise.toml` |
| pnpm | Installs packages, none younger than 7 days | Strict, with good protection against bad packages | `pnpm-workspace.yaml` |
| TypeScript | Our scripts, run directly by Node | No build step, and works on Windows | `tsconfig.base.json` |
| Turborepo | Skips work that did not change | Keeps checks fast as packages grow | `turbo.json` |
| oxlint with tsgolint, oxfmt | Lint, also with types, and format | Fast enough to run before every commit | `.oxlintrc.json`, `.oxfmtrc.json` |
| hk | Git hook: checks before a commit. The hook that runs setup is our own, see [worktrees](decisions/worktrees.md) | Same author as mise, and works on Windows | `hk.pkl` |
| knip | Finds unused files, code and packages | Agents leave unused code behind | `mise run check` |
| sherif | Finds messy package settings | No configuration | `mise run check` |
| lychee | Finds broken links between pages | Our knowledge is linked pages | `mise run check` |
| agnix | Checks `AGENTS.md` and the skills | A broken skill fails silently | `mise run check` |
| Vitest | Tests our own scripts | Runs TypeScript as it is | `packages/` |
| execa, fflate | Run other programs, and look inside app files | Small, and safe on Windows | `packages/app-files` |
| grill-me, grilling | Skills that question a person until a plan is clear. Used for tickets in Backlog | By [Matt Pocock](https://github.com/mattpocock/skills), MIT. Copied unchanged from commit `688f28b`. To update, copy both folders again | `.agents/skills` |
| gh | Opens pull requests, and stores app files in GitHub Releases | GitHub's own tool | `mise.toml` |
| GitHub Actions | Runs the checks on Linux, Windows and macOS | Free for public repos | `.github/workflows/checks.yml` |
| Claude Code | Local agent | See [the decision](decisions/devin-and-claude-code.md) | `AGENTS.md`, `.mcp.json` |

## Next steps

1. Linear: the board.
2. fnox: the first secrets.
3. Docker, Playwright and Allure: Juice Shop with one coded test and one report.
4. Midscene: one AI spec in the same report.
5. The "Tests" workflow, with Maestro and the emulators.

## Chosen, not set up yet

| Tool | Job | Why |
| --- | --- | --- |
| Linear, Devin | Board, and cloud agent | See [the board](decisions/linear-board.md) and [the agents](decisions/devin-and-claude-code.md) |
| fnox | Keeps secrets encrypted in the repo | See [the decision](decisions/encrypted-secrets.md) |
| Docker | Runs the apps under test | Same app version on every machine |
| Playwright, playwright-cli | Web tests, and a browser for agents | One maker for both |
| Midscene, OpenRouter | Runs AI specs on web, Android and iOS, and pays for the AI model | See [the decision](decisions/ai-specs-first.md) |
| Maestro | Coded mobile tests | One simple format for Android and iOS |
| android-emulator-runner | Android in GitHub Actions | See [the decision](decisions/free-runners-for-mobile.md) |
| Allure Report 3, GitHub Pages | One report for all tests, on a web page | Reads results of every test tool here |
| axe-core | Accessibility checks | Runs inside the web tests |
| Argos | Screenshot comparison | Free plan, and a page to approve changes |
| XState | Tests generated from a map of an app | To practise it, with one small example |
| k6 | Load test | To practise it, with one small example |
| promptfoo, Ollama | Check the chatbot's answers, and run its model for free | promptfoo needs no Python |
| CodeRabbit | Comments on pull requests | A second opinion, free for public repos |
| Renovate | Opens pull requests for library updates | Also updates mise tools and GitHub actions |
| Safe Chain | Blocks malicious packages in GitHub Actions | Checks each download |

Move a tool to the first table when it has one working example.

## Decided against

See [tools we left out](decisions/tools-we-left-out.md).
