# session.test.mjs

Node built-in tests for practice evidence, incorrect attempts and help, event idempotency, guarded completion, restoration and corrupt-state rejection. Pure state tests do not verify browser speech or Safari behavior.

Also rejects empty, multi-letter, and unknown letter responses.

Automatic-help coverage verifies no highlight on the first three errors, a highlight on the fourth, supported retry attribution, and resetting the error count for the next letter.

Completed word assertions now expect finishing before finish-audio advances to ready and permits delivery.
