# Little Airfield

A local, dependency-free airport reading-game prototype for the reading game in `reference/init.md`.

```sh
npm run dev
```

Open http://localhost:4173. For iPad/iPhone testing on the same Wi-Fi, use your Mac’s LAN IP with port 4173. The development server listens on all interfaces and serves only the app files. No hosting or account is required.

```sh
npm test
npm run check
```

Choose from **54 airport jobs** in six areas: First flights, Crew kit, Airport café, Airport garden, Ground crew, and Rest lounge. The original map, cap, bag and tag jobs remain, with 50 additional words such as hat, cup, sun, jet, book and drum. Each word is modeled before supported building and delivery.

Browse six jobs at a time using narrated area and page buttons. The original airport treasures are joined by 50 collectible word stamps. Four-letter words and repeated-letter keys are supported. See the [complete word inventory](plan/fifty-more-words.md).

Switch jobs freely: unfinished letters and help are saved. Completed jobs can be replayed; collectibles are awarded once. Existing saves, original planes and parent observations are preserved. Grown-ups opens with code `12`, with per-job participation, narration testing, observations, JSON export, and reset.

Progress lives in this browser’s localStorage. There is no backend or cross-device sync. Narration uses browser speech; phonics demonstrations use bundled sound clips. Each lesson models sound groups and the whole word, with tappable letter callouts and Hear sounds replay. The reading font distinguishes j/i/l. Letter banks never match word order, including restored saves. Audio and pronunciation need verification on the actual family devices; these supported activities do not assess independent reading.

See [50-word expansion](plan/fifty-more-words.md) for the current scope and [airport expansion](plan/airport-expansion.md) for the device test procedure; [first playtest](plan/first-playtest.md) records the original slice. No third-party runtime packages, analytics, network AI calls, or microphone access. Bundled Phonicademy sound clips and the Andika font have attribution and license records in `public/`.

After the last letter, the full word stays on screen while its final sound and whole-word pronunciation finish. Then “You built it!” appears. Pause/resume and reload preserve the completed word; mute skips playback. See [completion behavior](plan/word-completion-audio.md).
