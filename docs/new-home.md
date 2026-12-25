---
title: Setting this repo up somewhere else
type: guide
---

# Setting this repo up somewhere else

Use this page to copy the repo, and to test your own app with it.
It is written for an AI agent that guides a person.
To join this repo as a developer, use [onboarding](onboarding.md) instead.

Do the steps in this order.
Work in the main checkout, because a new repo has no `main` on GitHub yet that a worktree could start from.

## 0. Copy

Do not fork, because a fork of a public repo can never become private.

1. **Person:** when this repo has the button **Use this template** on GitHub, use it, and clone the new repo. Then go to step 1.
2. **Otherwise, person:** create an empty repo on GitHub, without a README.
3. **Agent:** clone this repo into a folder with the new name, and run `git remote set-url origin <address of the new repo>`.

## 1. Ask

Ask these one at a time. Skip what the person already said.

1. Is the new repo public or private, and is it for work? For private or work, read [real work](#real-work) before you go on.
2. Do you work alone, or in a team? In a team, how many people must approve a pull request?
3. What does the app do, and who uses it? Where is its code, and may this repo change it?
4. Is it web, Android, iOS, or several of them? Does it have an AI feature?
5. How does it start on a developer's machine, and at which address? For mobile, where does the app file come from?
6. Which kinds of users can sign in?
7. Which three things must never break? These become the first tests.
8. Do you want Devin in the cloud, or only an agent on your own machine?
9. AI specs send screenshots of the app to an outside AI model. Is that allowed?

## 2. Change the names

| Where | What to do |
| --- | --- |
| `README.md` | The introduction, and the two addresses with `iamtris/vibe-testing` |
| `package.json` in the top folder | The `name` |
| `LICENSE` | Keep the notice, because MIT asks for it. Ask which licence the person's own work gets |

## 3. Remove what is not needed

Remove whole parts, not single sentences.
When the person is not sure, keep the part. It does nothing until someone uses it.

| Not needed | Remove | Then edit | Words to search |
| --- | --- | --- | --- |
| Mobile apps | `packages/app-files`, `docs/app-files.md`, and the decisions `app-files-in-releases` and `free-runners-for-mobile` | `mise.toml`: the three `app:` tasks, and `share-folder.ts` in `setup`. `.gitignore`: the line `apps/*/builds`. Then run `pnpm install` | app:, app files, builds, mobile, android, simulator, maestro, emulator |
| AI feature | Nothing | `docs/tools.md`: promptfoo and Ollama | promptfoo, ollama, chatbot |
| Devin | `docs/setup/devin.md` | The skill `tickets-claim`, and the decision about the agents | devin |
| AI specs | The decision `ai-specs-first` | The label `ai-test` in `docs/workflow.md` and in both ticket skills, and the format in `docs/writing-tests.md` | ai-test, ai spec, midscene, openrouter |
| Services that see your code or screenshots | Nothing | `docs/tools.md`: Argos and CodeRabbit | argos, coderabbit |

After each part:

1. Remove its rows from `docs/tools.md`, `docs/decisions/index.md` and `AGENTS.md`.
2. Search for its words, such as `git grep -iE "argos|coderabbit"`, and fix what is left. The checks do not see plain text that names a part.
3. Run `mise run check`. It finds links to pages that are gone, and code that nobody uses.

When it is not decided yet if AI specs are allowed, keep them, but make `coded-test` the default for new tests in the skill `tickets-new`.

## 4. Replace the apps

1. Remove the three folders in `apps/`, and add one for each real app, with an `overview.md` like the old ones. For a mobile app, add its first files as described in `docs/app-files.md`.
2. Replace `docs/decisions/three-apps.md` with the reason for the new apps.
3. In `AGENTS.md`, change the overview, the links to the apps, and the rule about apps that we do not own.

Examples in other pages may keep the web shop. They explain a format, not your app.

## 5. Check and push

1. `mise run setup` and `mise run check` pass.
2. `git grep -iE "vibe-testing|iamtris|juice|dvla|demo-app"` shows only examples, tests of our own scripts, and this page.
3. For a team, set `required_approving_review_count` in `.github/rulesets/main.json`, and remove the bypass.
4. Go through "Before the first push" in [setting up GitHub](setup/github.md).
5. The person reads the changes, commits and pushes.
6. Do the rest of that page. It protects `main`.

Keep this page, for the next move.

## 6. Connect the services

First find out what is already connected.
Show the person a list: ready, missing, and not needed for them.
Then go through the missing ones one at a time, in this order.
The person signs up, pays and enters passwords. You explain each click.

| Service | Needed for | How to check | What to do |
| --- | --- | --- | --- |
| GitHub Actions | Checks on every push | The "Checks" workflow has a green run on `main` | Push. The checks start by themselves |
| Linear | The board | The Linear MCP server lists a team with the statuses in [board](board.md) and the labels in [workflow](workflow.md) | Follow [setting up Linear](setup/linear.md) |
| Linear's GitHub integration | Moving tickets with pull requests | A test pull request moves its ticket | Part of the same page |
| Devin | Doing tickets in the cloud | Devin can be picked as assignee in Linear | Follow `docs/setup/devin.md`. Needs a paid plan |
| Renovate | Library updates | A pull request or issue from Renovate exists | Install the GitHub app for this repo. Its config is not written yet |
| CodeRabbit | Comments on pull requests | It comments on a new pull request | Install the GitHub app for this repo. Keep automatic fixes off. A public repo with fewer than 10 stars may need the comment `@coderabbitai review` to start one |

Come back later for GitHub Pages, keys for secrets, OpenRouter and Argos.
The repo cannot use them yet, see [tools](tools.md).
Never reuse the keys or values of the old repo.

When you cannot check something, ask the person.
Do not guess that it works.

When the board is connected, create one ticket for each of the three first tests.
Tests cannot run until the runner is built, see [tools](tools.md).

## Real work

The choices in this repo were made for a public hobby project.
Look at these again for real work:

- **Data leaves the company.** Devin, Claude Code, CodeRabbit, Argos and the model behind AI specs see code or screenshots. Ask whether the company allows each of them.
- **Reports are public** in the current design. A private product needs private ones, behind a sign-in. Do not turn on GitHub Pages without a clear yes from the owner of the data.
- **A private repo costs more.** GitHub's machines, above all macOS, CodeQL, secret scanning and CodeRabbit are free only for public repos. Rules for `main` need a paid GitHub plan.
- **To save macOS minutes,** remove `macos-latest` from both `.github/workflows/checks.yml` and `.github/rulesets/main.json`. When it is only in the second one, no pull request can be merged.
- **Pages that speak of a public repo** are still true for this one, not for yours. `git grep -i public` finds them.
- **Limits of free plans.** Linear holds 250 tickets.
- **There is one environment.** Add staging only when it exists. Never run tests that change data against production.
