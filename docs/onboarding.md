---
title: Joining this repo
type: guide
---

# Joining this repo

For a developer who is new here, guided by an AI agent.
To copy the repo to another account or team, use [new home](new-home.md) instead.

## How the agent guides

1. Run every check in the table that you can run, before you ask anything.
2. Show a short list: ready, missing, and not needed yet.
3. Fix the missing ones one at a time, in the order of the table. Say why each is needed, and check it again before the next one.
4. The person creates accounts, signs in, and types passwords. Do not ask for a password or a private key, and do not open a file that holds one.
5. When you cannot check something, ask. Do not guess that it works.

Steps marked "later" cannot be done yet, because the repo does not use the tool so far.
Say so and go on.

## Steps

| Step | How to check | What to do when it is missing |
| --- | --- | --- |
| Computer | A Mac with Apple silicon, or Windows with Git Bash | Other systems are not supported. On Windows, do not use WSL |
| Git | `git --version` is at least 2.54, and `git config user.name` and `user.email` have a value | [Install or update Git](https://git-scm.com), and set both. Also when it is set: show the email and ask if it is the right one, because it is public in every commit |
| mise | `mise --version` is at least the `min_version` in `mise.toml` | [Install mise](https://mise.jdx.dev/getting-started.html), activate it in the shell, and open a new terminal |
| The repo and its tools | `mise run check` passes | Follow "Start" in the [README](../README.md#start) |
| GitHub | `gh repo view --json viewerPermission` says `WRITE`, `MAINTAIN` or `ADMIN` | Run `gh auth login`. `gh auth status` shows which accounts are signed in. Ask which one is for this repo, and let the person run `gh auth switch`. If the permission is still missing, ask the owner of the repo for access |
| Linear, later | The Linear MCP server can list the tickets of the team | Ask the owner for an invitation. Then, in Claude Code, run `/mcp`, choose `linear` and sign in |
| Your key for secrets, later | `fnox provider test age` passes | See [your key](#your-key-for-secrets) |
| Docker, later | `docker info` shows a server | See "Docker" in the [README](../README.md#docker) |
| Mobile app files, only for mobile tests | `mise run app:list` shows files on this machine | `mise run app:download` |

Devin needs nothing from a new developer.

## Your key for secrets

Not set up yet, see [tools](tools.md).
These are the steps from fnox's guide, to be corrected when we set it up.
mise will then install `fnox` and `age-keygen` too.

Everyone has a pair of keys.
The **public key** locks a secret, and everyone may see it.
The **private key** opens it, and never leaves your computer.

The new developer runs the `age-keygen` commands in their own terminal, not through the agent, because they use the private key.

1. **New developer:** create the pair with `age-keygen -o ~/.config/fnox/age.txt`. When that file already exists, use it, because a new one would lock you out of other projects.
2. **New developer:** show the public key with `age-keygen -y ~/.config/fnox/age.txt`. Add it to the list of recipients in `fnox.toml`, under your name, and open a pull request.
3. **Someone who already has access:** check with the new developer that the key is really theirs. Then run `fnox reencrypt -p age` on that branch, push, and merge.
4. **New developer:** pull, and run `fnox provider test age`.

Step 3 cannot be skipped.
The old secrets are not locked with the new key yet, and only someone who can open them can lock them again.

## After the setup

Explain the way of working in a few sentences, from [the workflow](workflow.md): ticket, claim, worktree, pull request, and a person merges.
Then offer a small ticket from Todo as a first one.
When the board is not connected yet, offer to explain one of the apps instead.

If a step was wrong or missing, fix this page in the first pull request.

## For the owner

- **Someone joins:** give write access on GitHub, invite them to the Linear team, and do step 3 above.
- **Someone leaves:** remove both, remove their public key from `fnox.toml`, and run `fnox reencrypt -p age`. Then change the passwords and keys themselves, because the old versions in git still open with the old key.
