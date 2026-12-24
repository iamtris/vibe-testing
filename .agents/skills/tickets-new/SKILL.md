---
name: tickets-new
description: Creates one or more tickets on the project board from a request or a discussion. Use when someone asks to create, add or write a ticket, or to turn an idea or a conversation into tickets.
---

# Create tickets

1. Read [docs/board.md](../../../docs/board.md) for how to reach the board, and [docs/workflow.md](../../../docs/workflow.md) for the labels.
2. Search the board for a ticket that already covers the request. If there is one, say so and offer to update it.
3. Split the request so that each ticket fits in one pull request.
4. If one short question would make a ticket ready, ask it. Ask only what changes the ticket.
5. Create the tickets with exactly one label each. A new test gets `ai-test`, unless the person asks for code. Use Todo when the ticket is ready, as described in [the board](../../../docs/board.md#statuses). Otherwise use Backlog: it is only an idea, still unclear, or too big to split without decisions. When still in doubt, use Backlog.
6. Reply with a link to each ticket and its status. For one in Backlog, say what is missing, and that claiming it starts the talk to clear it up.

## What a ticket says

- **Title:** the result, such as "Test: add a product to the basket".
- **Why:** one or two sentences.
- **Done when:** a short list that someone can check.
- **Open questions**, only in Backlog: what a person still has to decide.
- **Test case**, for `ai-test` and `coded-test`: the app, the platform, the role of the user, the steps and the expected results.

Never put a username, a password or a key in a ticket. Name the role instead.
