# completion.js

Exports completionSteps and createWordCompletion. Final-letter sound precedes a bare whole-word utterance; clip failure may continue to the word. The controller permits one active sequence, deduplicates starts by session, supports cancel without advancing, and advances through onReady only after playback, mute, failure or a 15-second deadline. Late completion callbacks and highlight callbacks are ignored after cancel/replacement. Injected audio player and callbacks enable deterministic tests. Saved learning state is owned by app/session modules.
