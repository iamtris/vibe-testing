---
title: Juice Shop, the demo app and DVLA
type: decision
date: 2026-12-24
---

# Juice Shop, the demo app and DVLA

Three existing open source apps give us three kinds of testing without building an app.

- [Juice Shop](../../apps/juice-shop/overview.md): a normal web shop.
- [Demo app](../../apps/demo-app/overview.md): an Android and iOS app that comes as ready files, like a company gives them to its testers.
- [DVLA](../../apps/dvla/overview.md): an AI chatbot, whose answers change from run to run.

Juice Shop and DVLA are built to be hacked.
We do not look for security holes in them.

Bluesky was the mobile app at first.
It needed its own mock server and a special build for tests, which its team builds on large paid machines.
