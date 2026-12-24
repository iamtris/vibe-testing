---
title: AI specs first, code later
type: decision
date: 2026-12-23
---

# AI specs first, code later

There is often no time to write a coded test before a release.
So a test case can start as plain text that AI runs, and become code later.

- One command will start the right runner for each test, and Allure joins the results into one report. This is not proven yet.
- AI specs run through Midscene, which looks at the screen and asks an AI model what to do. This needs a paid API key with a spending limit.
- An AI verdict is an opinion. A person looks at the evidence before a release.
- Coded tests run on pull requests. AI specs run only on request, because they cost money.
- Converting a spec deletes it, so one case never exists twice.

| | AI spec | Coded test |
| --- | --- | --- |
| Web | Playwright with Midscene | Playwright |
| Mobile | Vitest with Midscene, as its docs recommend | Maestro |
