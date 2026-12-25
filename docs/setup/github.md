---
title: Setting up GitHub
type: guide
---

# Setting up GitHub

The settings of the GitHub repo, and why.
An agent can compare a repo with this page, and click through the settings with the person in a browser.

## Before the first push

All under **Settings** of the repo.

| Page | Setting | Why |
| --- | --- | --- |
| General | Wikis and Projects: off | The docs are in the repo, and the board is in Linear |
| General | Template repository: on | People get a copy without our history, see [new home](../new-home.md) |
| General | Issues: on | Renovate uses one for its overview |
| General | Allow squash merging only, with "Pull request title and description" | One commit per pull request, with a useful message |
| General | Automatically delete head branches: on | No old branches |
| General | Always suggest updating pull request branches: on | Shows when a branch is behind |
| Actions | Allow the owner's actions, actions by GitHub, and `jdx/mise-action@*, reactivecircus/android-emulator-runner@*` | An unknown action cannot run |
| Actions | Require a full-length commit SHA: on | A changed tag cannot bring in bad code |
| Actions | Workflow permissions: read only | A workflow asks for more when it needs it |
| Actions | Approval for all external contributors | Strangers cannot use our machines without a yes. Public repos only |
| Advanced Security | Private vulnerability reporting, Dependabot alerts, malware alerts, secret scanning and push protection: on | Free for public repos |
| Advanced Security | Dependabot security updates: off | Renovate opens these pull requests |

Leave **release immutability** off, because `mise run app:upload` adds files to an existing release.

When a workflow needs a new action, add it to the list on the Actions page and to this page.

## Protect the main branch

| File in `.github/rulesets/` | Rules | Who can bypass it |
| --- | --- | --- |
| `main-history.json` | Nobody deletes or overwrites `main` | Nobody |
| `main.json` | Changes come through a pull request, only squash merges, and the three checks must pass | Admins of the repo |

There is no required approval, because GitHub does not let people approve their own pull request.

The admins' bypass lets the owner push straight to `main` while the setup still changes a lot.
It includes the checks: GitHub runs them only after a push, so requiring them would block every direct push.
An agent that uses the owner's account can bypass the rules too.
Remove the bypass when the setup is stable. With a team, also set `required_approving_review_count` to 1.

Go to **Settings, Rules, Rulesets, New ruleset, Import a ruleset**, and import both files.
When you removed the bypass, push the first commit before you import `main.json`. It would block that push.

## After the first push

- **Advanced Security, CodeQL analysis:** choose **Set up, Default**, and keep the suggested values. GitHub then scans the code on every push to `main`, on pull requests and once a week. It needs code to look at.
- GitHub may ask the person to confirm access when saving settings. The page then loses what was filled in, so check that it was saved.
- **Pages:** not needed until reports exist.
