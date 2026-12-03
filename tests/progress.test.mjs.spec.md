# progress.test.mjs

Node built-in tests of the four-mission progression domain: all targets and reward links, exact event provenance, job switching, reload with support, replay without duplicate rewards, original-save migration including a blue plane in flight, malformed saves, deterministic varied letter banks and catalog identity. Uses actual missions, session and progress modules. Does not test DOM rendering, speech synthesis or device input.

Full-catalog completion and restoration now cover all 54 missions. Letter-bank expectations use unique letters so repeated letters share one reusable key.

Bank variation is expected only when there are more than two distinct letters: with two letters and word order excluded, there is exactly one permissible layout.

Catalog and legacy completion helpers explicitly finish playback before delivery, exercising the saved finishing stage.
