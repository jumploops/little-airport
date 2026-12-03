# Airport jobs expansion

The user selected more missions, words and airport rewards. Extend the demonstrated word-building loop with four jobs: map, cap, bag and tag. Each has its own scene, narration and collectible. All words remain explicitly modeled and visible during play; this is supported practice, not a phonics progression or reading assessment.

Use a static mission catalog separate from playback. Sessions pin a mission ID and version, retain a letter bank order, and record exact target and alternatives with each new event. A different job may be chosen at any time; its unfinished session is parked and can later resume. Completed sessions remain in history. Unique collectible IDs prevent replay from duplicating rewards while preserving all participation history.

Keep the existing localStorage key. A pure storage adapter validates and upgrades the previous shape, maps coral/blue collection entries to legacy plane collectibles, and preserves old mission versions and events without rewriting their educational interpretation. Do not auto-reset invalid saves: report the problem and allow exporting the original saved text before an explicit reset.

No backend, sound assessment, generated content, externally sourced facts, or curriculum claims in this slice. Browser speech remains whole-word narration. Use existing CSS and code-native SVG illustrations.
