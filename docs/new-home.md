---
title: Setting this repo up somewhere else
type: guide
---

# Setting this repo up somewhere else

Use this page after copying the repo to a new account or team, or to replace the three practice apps with real ones.
It is written for an AI agent that guides a person.
To join this repo as a developer, use [onboarding](onboarding.md) instead.

1. Find out what is already connected, with the checks in the table below.
2. Show the person a list: ready, missing, and not needed for them.
3. Go through the missing ones one at a time, in the order of the table.
4. The person signs up, pays and enters passwords. You do the files and explain each click.

Ask first whether this is a private or a public repo, and whether it is for work.
If it is private or for work, read [real work](#real-work) before connecting anything.

## Services

| Service | Needed for | How to check | What to do |
| --- | --- | --- | --- |
| GitHub repo | Everything | `git remote -v` points to the new owner | Create an empty repo and set the remote. Change the addresses in `README.md` |
| GitHub settings | Safe defaults, and rules for `main` | Compare with the page | Follow [setting up GitHub](setup/github.md) |
| GitHub Actions | Checks on pull requests | The "Checks" workflow has a green run on `main` | Push. The checks start by themselves |
| Linear | The board | The Linear MCP server lists a team with the statuses in [board](board.md) and the labels in [workflow](workflow.md) | Follow [setting up Linear](setup/linear.md) |
| Linear's GitHub integration | Moving tickets with pull requests | A test pull request moves its ticket | Part of the same page |
| Devin | Doing tickets in the cloud | Devin can be picked as assignee in Linear | Follow [setting up Devin](setup/devin.md). Needs a paid plan |
| Renovate | Library updates | A pull request or issue from Renovate exists | Install the GitHub app for this repo. Its config is not written yet |
| CodeRabbit | Comments on pull requests | It comments on a new pull request | Install the GitHub app for this repo. Keep automatic fixes off. A public repo with fewer than 10 stars may need the comment `@coderabbitai review` to start one |

Come back later for GitHub Pages, keys for secrets, OpenRouter and Argos.
The repo cannot use them yet, see [tools](tools.md).
Never reuse the keys or values of the old repo.

When you cannot check something, ask the person.
Do not guess that it works.

## Replacing the apps

These parts work for any app: the tools, the checks, the skills, [workflow](workflow.md), [writing tests](writing-tests.md) and [writing pages](writing-pages.md).
These parts are about the practice apps:

| Part | What to do |
| --- | --- |
| `apps/` | Remove the three folders and add one per real app, with an `overview.md` |
| [three-apps](decisions/three-apps.md) | Replace it with the reason for the new apps |
| `README.md` and `AGENTS.md` | Change the introduction, the links to the apps, and the rules about apps we do not own |
| [Tools](tools.md) | Drop what the new apps do not need. Maestro and the emulators are for mobile apps, promptfoo and Ollama for AI features |
| `LICENSE` | Keep the notice, because MIT asks for it. For a private or work repo, ask the person which licence their own work gets |
| Package names | Search the repo for `vibe-testing` and `iamtris` |

Ask the person these questions, one at a time:

1. What does the app do, and who uses it?
2. Is it web, Android, iOS, or several of them?
3. How does it start on a developer's machine? For mobile, where does the app file come from?
4. Which kinds of users can sign in?
5. Which three things must never break? These become the first tests.

Then write the overview, replace the parts above, run `mise run check`, and create one ticket in Backlog for each first test.
Tests cannot run until the runner is built, see [tools](tools.md).

## Real work

The choices in this repo were made for a public hobby project.
Look at these again for real work:

- **Data leaves the company.** Devin, Claude Code, CodeRabbit, Argos and the model behind AI specs see code or screenshots. Ask whether the company allows each of them.
- **Reports are public** in the current design. A private product needs private ones, behind a sign-in. Do not turn on GitHub Pages without a clear yes from the owner of the data.
- **A private repo costs more.** GitHub's machines, above all macOS, and CodeRabbit are free only for public repos.
- **Limits of free plans.** Linear holds 250 tickets.
- **There is one environment.** Add staging only when it exists. Never run tests that change data against production.
