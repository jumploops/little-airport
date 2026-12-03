# Letter and sound feedback

## Requested changes
Introduce letter names and word sounds before the child tries, call out tapped letters, distinguish lowercase j from i/l, and never present suggested letters in word order.

## Implementation
Each lesson automatically models letter names, then explicit sound groups, then the whole word. Printed letters can be tapped for their names. Hear sounds is available during instruction and building. Every building tap says the selected letter name then plays its sound in the target word, including the whole group sound for a letter within a digraph. The visual model remains available and all evidence is supported practice. The child can proceed or pause without being trapped by audio failure.

Clip sequences use context-dependent mappings: book/boot use different oo clips, coat uses oa, sock uses ck, egg uses gg and bell/ball use ll. Whole-word narration and names use browser speech; sound examples use bundled Phonicademy MP3s. These are sound-group demonstrations, not claims of continuous natural coarticulation. Dialect and perceptual suitability still require listening on family devices.

Audio has one owner, cancellation tokens, bounded failure and caches. Leaving, pausing, replaying or muting cancels outstanding playback. Successful/incomplete sound-model outcomes are recorded with an audio version. Media and fonts are local, with attribution in Grown-ups and license/provenance files in public/.

Andika replaces platform-dependent reading fonts. A local font specimen confirmed visible j dot, hook and descender. Word-order exclusion applies both to seeded new games and restored sessions, comparing the unique-letter order for words with repeated letters. Past observations retain their original alternatives.

## Verification
27 tests pass. The ordering property checks 500 seeds for each of 54 words (27,000 layouts). Tests cover sound groups, all required assets, saved-bank repair, audio sequence replacement/cancellation/failure and prior gameplay behavior. HTTP checks pass for 29 sound files, the font and new modules. No connected browser was available; in-browser visual, touch and audible pronunciation checks remain required. Chum is unavailable, so source documentation is maintained manually.

## Device check
Try jet (j shape and callout), map (simple sounds), book versus boot, coat and bell. Interrupt the demonstration with pause, repeat, mute and home. Tap correct and incorrect letters. Check that playback stops cleanly, the letter bank is still usable, and Hear sounds does not erase progress. Resume an old saved mission and confirm its choices are not in word order.

## Sources
- Phonics sounds: https://phonicademy.com/phonemes (audio license v2.1: https://phonicademy.com/audio-license).
- Andika: https://software.sil.org/andika/ (bundled under SIL Open Font License; public/fonts/OFL.txt).
