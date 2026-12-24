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

The rules are in `.github/rulesets/main.json`: no direct pushes, no deleting, only squash merges, and the three checks must pass.
There is no required approval, because GitHub does not let people approve their own pull request.
With a team, set `required_approving_review_count` to 1.

1. Go to **Settings, Rules, Rulesets, New ruleset, Import a ruleset**, and choose that file. It arrives switched off.
2. Push the first commit, and wait until all three checks are green.
3. Open the ruleset, and set the enforcement status to **Active**.

Active rules would block that first push, so keep this order.

## After the first push

- **Advanced Security, CodeQL analysis:** choose the default setup. It needs code to look at.
- **Pages:** not needed until reports exist.
