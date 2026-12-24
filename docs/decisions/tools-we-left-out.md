---
title: Tools we left out
type: decision
date: 2026-12-23
---

# Tools we left out

Read this before suggesting one of them again.

| Tool | Reason |
| --- | --- |
| OpenSpec | Describes how your own app should behave. We test other people's apps |
| Jev | Picks an AI model per ticket. The assignee already decides |
| Paseo | Runs local agents. A personal choice, not part of the repo |
| Shannon | Looks for security holes, and needs WSL on Windows |
| cubic, open-code-review | CodeRabbit is enough |
| Codex, pi, Crush | One local agent is enough for now |
| Graphify | Our pages are Markdown, and it needs an AI run to refresh those |
| Inspect AI | promptfoo does the job, without adding Python |
| MSW | Playwright can fake API replies itself |
| agent-browser | playwright-cli does the job |
| Socket | Safe Chain does the job |
| docker-android | android-emulator-runner is simpler in GitHub Actions |
| Testomat.io | Test cases live in the repo. Its Linear link is not in the free plan |
