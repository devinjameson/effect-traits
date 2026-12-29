---
name: name-repository-lookups-by-result
subject: Application-owned repository methods that look up one record or check existence.
requirement: >-
  Name the domain fact or record and make the result clear after the caller
  runs the Effect. Ask a yes/no question for a boolean. Use find for a lookup
  returning an Option and get when absence is a typed failure. Name the key
  when several lookups could fit, as in findUserByEmail. A bare past
  participle like reserved leaves the caller guessing what is reserved and
  whether the call changes anything.
applicability: >-
  Keep names supplied by a library or protocol. Commands that change state
  use verbs for the change. For collections name what is listed.
purpose: A caller can tell whether to branch, handle absence or recover from a failure.
---

```ts
const hasReservation = yield* messageRepository.hasRunReplyReservation(messageId)
const maybeReply = yield* messageRepository.findReplyByMessageId(messageId)
const reply = yield* messageRepository.getReplyByMessageId(messageId)
```
