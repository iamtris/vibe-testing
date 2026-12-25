---
title: Pull requests
type: guide
---

# Pull requests

Agents write most of our pull requests, and a person reads each one.
Write for that person: they have not seen your work, and little time.

The title and the description become the commit message on `main`, so they stay in the history.
Messages of single commits in the branch do not matter.

## Title

`<Area>: <what changed>`, in up to 70 characters.

- **Area** is the part that a reader would search for: the name of the app, such as `Juice Shop`, or `App files`, `Skills`, `Docs`, `Checks` or `Setup`.
- Say what is different now, not what you did.
- No types such as `feat:` or `fix:`, and no ticket ID.

| Good | Not good | Why not |
| --- | --- | --- |
| Juice Shop: test adding a product to the basket | test(juice-shop): add basket spec | The type says nothing new |
| App files: refuse builds for real iPhones | Update inspect.ts | Names a file, not the change |
| Docs: explain how to get a key for secrets | VT-12 docs changes | Nobody knows what VT-12 was |

## Description

Fill in every part of `.github/pull_request_template.md`.

- **Short.** The reviewer can read the diff, so do not describe it line by line. Aim for less than 20 lines.
- **Proof, not claims.** "`mise run check`: all 7 checks pass" helps. "Everything works" does not. Say what you did not run.
- **Honest.** "Not sure about" is the most useful part. Name the file, and what could be wrong.
- **No secrets** in the text, in output that you paste, or in screenshots.

## For agents

`gh pr create --body` and `--fill` skip the template.
So read the template, write the filled-in text to a file outside the repo, and pass that file:

```sh
gh pr create --title "Juice Shop: test adding a product to the basket" --body-file <file>
```

Before you open it, check that no `<!--` is left, and that the diff holds only what the ticket asks for.
When the work changes after a review, update the description too.
