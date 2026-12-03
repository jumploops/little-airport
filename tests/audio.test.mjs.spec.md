# audio.test.mjs

Tests the audio controller through an injected environment: ordered speech, cancellation settlement, replacement without stale advancement, absent speech support and failed sound fetch. Actual device audio unlock, pronunciation and playback need manual checks.

A delayed onended from a canceled clip cannot detach the currently playing replacement from cancellation.

Additional tests confirm final-clip ending precedes word speech, sequence settlement waits for word completion, and a missing final clip still attempts the whole word.
