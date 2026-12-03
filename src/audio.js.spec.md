# audio.js

Exports createAudioPlayer with injected browser environment for tests. Owns one speech/audio sequence, resumes Web Audio on interaction, caches decoded local sound clips and uses US-English browser speech for letter names and narration. Cancellation increments a generation token and settles pending operations so stale playback cannot advance a new sequence. Speech and clips have bounded timeouts; failure returns false. Does not silently substitute speech synthesis for phoneme clips. Tested with fake audio environments; Safari playback remains unverified.

Source identity is checked before clearing active playback, so stale onended callbacks cannot clear a newer clip.

Steps may declare continueOnError; failed clips then allow the following whole word to run while the overall result remains false. Cancellation still stops all remaining steps. This is used only by final-word completion.
