---
title: Setting up Linear
type: guide
---

# Setting up Linear

Nobody has followed this page yet.
Correct it while you do.

| Word | Meaning |
| --- | --- |
| Workspace | The space of your account |
| Team | One board. This repo needs one |
| Issue | A ticket |
| Label | The kind of work |

1. **Person:** sign up at [linear.app](https://linear.app) and create a workspace. The free plan is enough.
2. **Person:** create a team for this repo. Its short key, such as `VT`, starts every ticket ID.
3. **Person:** in Claude Code, run `/mcp`, choose `linear`, and sign in.
4. **Agent:** compare the statuses with [the board](../board.md), and the labels with [the workflow](../workflow.md). Create the missing labels. Ask the person to add missing statuses in the team's settings.
5. **Person:** in Linear's settings, open **Integrations, GitHub**, and connect this repo only.
6. **Person:** in the team's workflow settings, set: pull request opened to In Review, and merged to Done.
7. **Together:** create a small ticket with `tickets-new`, do it, and see it move to Done after the merge.
