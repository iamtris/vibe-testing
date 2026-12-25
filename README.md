# vibe-testing

A hobby repo where people and AI agents write tests together, for three existing apps: a web shop, a mobile app and an AI chatbot.
The tests are simple on purpose.
What we try out here is the way of working.

## What works today

The repo is new.
Its tools, checks, docs and agent skills are in place, and there are no tests of the apps yet.
[docs/tools.md](docs/tools.md) shows which tools are set up and which come next.

## New here?

Tell your AI agent:

> Read https://github.com/iamtris/vibe-testing/blob/main/docs/onboarding.md and onboard me.

It checks your computer, helps with what is missing, and explains how we work.
When you already have the repo, or it is private, say "onboard me" in its folder.
To do it by hand, go on with the next part.

## Start

You need a Mac with Apple silicon, or Windows, with Git and mise. [First installs](docs/onboarding.md#first-installs) has the commands.
On Windows, use Git Bash.
WSL is not supported for development.

```sh
git clone https://github.com/iamtris/vibe-testing.git
cd vibe-testing
mise trust
mise install
mise run setup
```

mise installs every other tool at the right version.

| Command | What it does |
| --- | --- |
| `mise run setup` | Prepares the checkout. Run it again when skills change |
| `mise run check` | Runs everything a pull request must pass |
| `mise run fix` | Formats the code and fixes simple lint problems |

## Docker

Not needed yet. The apps under test will run in Docker.

- **macOS:** install [Docker Desktop](https://docs.docker.com/desktop/setup/install/mac-install/). [Colima](https://github.com/abiosoft/colima) also works, for people who prefer the command line.
- **Windows:** install [Docker Desktop](https://docs.docker.com/desktop/setup/install/windows-install/) with its WSL2 engine. That is only the engine: keep the repo on the Windows side. Hyper-V is the other option on Windows Pro.

## Work on something

Open the repo in Claude Code and ask.
It reads [AGENTS.md](AGENTS.md) by itself from version 2.1.277, and can explain the project, the workflow and the tools.

To work through a ticket, see [docs/workflow.md](docs/workflow.md).

To use this repo for your own project, copy it and ask your agent: "Set this repo up for me."
It follows [docs/new-home.md](docs/new-home.md).

## Licence

[MIT](LICENSE).
The apps under test, and the skills `grill-me` and `grilling`, have their own licences.
