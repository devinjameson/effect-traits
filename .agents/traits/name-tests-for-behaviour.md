---
name: name-tests-for-behaviour
subject: Test names in application and library suites.
requirement: >-
  Start with a verb and describe an observable result in the language of
  the product or API. Include the condition that distinguishes the case.
  Claim only what the assertions show. When a name needs several clauses,
  check whether the test has more than one purpose.
applicability: >-
  Read the name with its enclosing suite. A race or a retry can require
  several steps to show one result. Keep that sequence together.
purpose: A failing test tells the reader what broke before they open the file.
---

```diff
- "an unanswered create stays locked and retries the same Issue id"
+ "retries with the same Issue ID after losing the response"

- "a refusal shows the winning Stage until a newer live move supersedes it"
+ "clears the warning when another member moves the Issue again"
```
