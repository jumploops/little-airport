# Finish the word before changing screens

## Behavior
The last correct letter immediately saves a `finishing` session with the completed word and its single observation. The UI keeps the building screen and filled slots visible, disables answers and replay/help, then plays one final sound clip followed by the full word. When both finish, `finish-audio` changes the saved stage to ready and the “You built it!” view appears. Delivery remains a separate action and is the only reward trigger.

Muted play advances immediately. Pause, backgrounding, exit and navigation cancel playback without advancing; returning explicitly restarts the short sequence. Reload resumes from the saved finishing stage rather than repeating the final answer. Old ready sessions remain valid. A failed final clip still attempts the full word. Failure or a 15-second overall deadline advances with a saved-word notice, and stale callbacks cannot advance another session.

## Repeated p investigation
PCM activity analysis of the source p.mp3 showed three separate bursts at roughly 0.12–0.24, 0.70–0.82 and 1.28–1.40 seconds in a 1.437-second file. The playback loop itself schedules one clip per tap. p-single.wav retains the first 0.35 seconds, including the first burst with leading/trailing silence. The original MP3 remains intact; the derived clip and checksum are recorded in provenance.json. This is a waveform finding, not a perceptual pronunciation certification. Phonicademy's license permits edits within the game; attribution remains in Grown-ups.

## Verification
37 tests pass, including map and bell completion sequences, final sound before whole-word speech, no advance before speech ends, duplicate starts/taps, pause/resume, mute, late callbacks, failed/hung playback, saved finishing restoration and no early or duplicate reward. Syntax and local asset serving are checked. Audible Safari playback and the final in-browser layout still require family-device verification if no connected browser is available. Chum tooling is unavailable; source specs are updated manually.
