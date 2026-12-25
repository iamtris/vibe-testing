# vibe-testing

## Project overview

People and AI agents write simple tests here for three existing apps.
We do not own the apps, so we never change them.
No test of an app can run yet, see [tools](docs/tools.md).

## Where things are

| Question | Read |
| --- | --- |
| I am new, "onboard me" | [docs/onboarding.md](docs/onboarding.md) |
| How does work go from idea to done? | [docs/workflow.md](docs/workflow.md) |
| How do I read or change a ticket? | [docs/board.md](docs/board.md) |
| Which tools do we use, and which are not set up yet? | [docs/tools.md](docs/tools.md) |
| How is the GitHub repo configured? | [docs/setup/github.md](docs/setup/github.md) |
| How do I set this repo up elsewhere, or use it for a real app? | [docs/new-home.md](docs/new-home.md) |
| Why was something chosen? | [docs/decisions/](docs/decisions/index.md) |
| How do I write code? | [docs/writing-code.md](docs/writing-code.md) |
| How do I write a test? | [docs/writing-tests.md](docs/writing-tests.md) |
| How do I get, add or choose a version of a mobile app? | [docs/app-files.md](docs/app-files.md) |
| How do I write a page? | [docs/writing-pages.md](docs/writing-pages.md) |
| How do I add, change or remove a rule? | [docs/writing-rules.md](docs/writing-rules.md) |
| What is Juice Shop, the demo app or DVLA? | [apps/juice-shop](apps/juice-shop/overview.md), [apps/demo-app](apps/demo-app/overview.md), [apps/dvla](apps/dvla/overview.md) |

Skills are in `.agents/skills`: `tickets-new`, `tickets-update` and `tickets-claim`, and `grill-me` to question a plan.
Do not edit `grill-me` and `grilling`, because they are [copies](docs/tools.md#set-up).
Never edit `.claude/skills`, because `mise run setup` overwrites it.

## Commands

- `mise run setup` prepares the checkout.
- `mise run check` must pass before a pull request.
- `mise run fix` formats the code.

## Rules

- Everything must work on macOS and on native Windows. No WSL, no symlinks in git, no bash-only scripts. Write scripts in TypeScript and run them with `node`.
- Change files in a [worktree](docs/workflow.md#worktrees), not in the main checkout, unless the person asks for something else.
- When docs and code disagree, the code wins. Fix the docs in the same change.
- Never weaken a test or change its expected result to make it pass.
- Do not change tests and agent instructions in the same pull request. Otherwise nobody can tell whether the new instructions work.
- Never point a test at a public site. Apps run on the machine that runs the test.
- Usernames, passwords and keys are all secrets. Never write one readable in a file, a ticket or a report. They will be kept [encrypted](docs/decisions/encrypted-secrets.md), which is not set up yet.
- Before you open a pull request, read [pull requests](docs/pull-requests.md) for its title and description.
- Never merge a pull request. A person does that.
- Read [writing code](docs/writing-code.md) before you change code. Keep it simple, and check library docs instead of your memory.

## Changing the setup

You may be asked to swap a tool, move to another board, or look for better tools.

1. Read [docs/tools.md](docs/tools.md) and the matching page in [docs/decisions/](docs/decisions/index.md), if there is one. They say why things are as they are.
2. Make the change work on macOS and Windows.
3. Add or replace the decision file, with the reason.
4. Update [docs/tools.md](docs/tools.md) and every page that names the old tool.

Shared instructions live in this file and in `.agents/skills`, so Codex can replace Claude Code later.
A file for one AI tool only connects that tool to them.
