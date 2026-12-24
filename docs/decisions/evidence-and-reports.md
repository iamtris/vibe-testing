---
title: Evidence stays out of git
type: decision
date: 2026-12-23
---

# Evidence stays out of git

- Each run gets its own Allure report, with both kinds of test in it.
- In the cloud, reports go to GitHub Pages. Videos and traces are kept with the run in GitHub Actions, for 90 days at most.
- Locally, everything goes into `reports/`, which git ignores.

Evidence in git would make the repo huge, and Linear [limits the size of files](../board.md#limits).
Reports are public once the repo is, so tests use only made-up accounts and data.
