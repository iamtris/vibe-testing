---
title: Secrets are encrypted in the repo
type: decision
date: 2026-12-23
---

# Secrets are encrypted in the repo

fnox keeps every secret in one committed file, encrypted.
Each developer, GitHub Actions and Devin has its own private key.
One change in git then reaches all of them.

Test usernames count as secrets too.

The history of a public repo cannot be taken back.
When a private key leaks, change the real passwords and keys, not only the encryption.
