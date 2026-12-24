---
title: Writing tests
type: guide
---

# Writing tests

The runner is not built yet, so nothing on this page can run today.
It describes what the first tests must follow.

## Where files go

| File | Path |
| --- | --- |
| Coded web test | `apps/<app>/tests/web/<name>.spec.ts` |
| Coded mobile test | `apps/<app>/tests/mobile/<name>.yaml` |
| AI spec, web or mobile | The same folder, named `<name>.ai.md` |

The coded test keeps the name of the AI spec that it replaces.

## AI spec format

```markdown
---
title: Add a product to the basket
app: juice-shop
feature: basket
platforms: [web]
role: customer
---

## Steps

1. Add "Apple Juice" to the basket
2. Open the basket

## Expected

- The basket shows 1 item
- The item is "Apple Juice"
```

- `platforms` is `[web]`, or one or both of `android` and `ios`. The same steps then run on each phone.
- `feature` is the name of a page in the app's `features/` folder.
- `role` names a kind of user, never a username. The app's overview lists its roles. Normal code signs that user in before the steps start, so the AI model never sees a password.
- Each expected line is checked separately. Write what a person can see on the screen.

## All tests

- A test creates the data it needs and does not depend on another test.
- Check what a user sees, not how the app is built.
- For a chatbot this is not designed yet. Decide the format before the first DVLA test.
- Before a test relies on a business rule, check [where the rule comes from](writing-pages.md#business-rules).
