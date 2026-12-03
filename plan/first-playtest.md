# First playtest: Pack the map

## Goal
Observe whether the child can choose a plane, follow narration, tap letters, ask for help, pause, and enjoy completing a mission. Target about 1–3 minutes, without a timer. This is an interaction prototype preceding the formal Phase 1 curriculum in reference/init.md.

## Scope
One airport mission, two illustrated plane choices, one demonstrated word (`map`), a three-letter tap activity, supported completion, and two collectible plane stickers. The printed model remains visible; all attempts are supported practice. No assessment, mastery, progression, phoneme instruction, or claims of decoding. This intentionally avoids selecting a curriculum implicitly. No new aviation facts need validation in this slice.

Device speech synthesis provides whole-word narration. A nearby adult verifies audio and can read instructions if needed. Do not synthesize isolated phonemes as trusted teaching assets. Choose curriculum and approve sound recordings before building sound-letter activities.

## Interaction rules
A plane choice starts a demonstration; choosing during unfinished play resumes it. The child explicitly continues to word building. Correct letters fill the next slot. Two wrong attempts at a slot highlight the correct letter. Help highlights it immediately. After 18 seconds of inactivity, offer help without counting a response or forcing completion. A 650 ms input guard absorbs repeated taps. Delivery requires all letters placed; it awards a sticker regardless of help. Pause, backgrounding, and leaving stop narration. Reload offers resume. Replaying keeps earned stickers, with one of each color.

## Evidence and persistence
Browser localStorage persists session state and attributed events together. Events have stable IDs, session and mission IDs, response, position, attempt status, correctness, prior model exposure and help. No independent-reading inference. Parent notes are separately attributed observations. Export JSON and explicit reset are available behind a simple adult gate; it prevents casual entry, not malicious access. No personal details or microphone. No backend, device sync, or guaranteed offline launch. Storage failure is reported in the adult view.

## Playtest procedure
1. Start the local server. On the actual iPad/iPhone, open the Mac’s LAN address on port 4173 while both are on the same Wi-Fi. Check portrait and landscape.
2. Open Grown-ups (code 12); test narration and volume before inviting the child.
3. Let the child try. Notice whether they can choose, follow the demonstration, tap letters, locate help, and finish. Assist when needed; record that assistance in notes.
4. Try pause/resume, reload during building, wrong answers, and replay. Confirm collection persists.
5. Record enjoyment, confusion, adult intervention, and whether they want another turn. Export the observations.

## Acceptance
Automated: state transitions, explicit model exposure, support after errors, retry attribution, duplicate-event handling, restoration validation, no premature or duplicate reward.
Browser: complete a mission with help, pause/resume, persistence on reload, hangar, parent gate, observation form and responsive layout.
Family-device validation remains required for Safari speech, tap behavior, orientation, and child usability. Do not infer improved reading from completion.

## Next slice
Use playtest observations to refine interaction; select a published curriculum and initial inventory; approve sound assets; then add recognition and carefully controlled checks. AI generation and cross-device continuity remain later work.

## Verification record — November 11, 2026
Six state-machine tests and JavaScript syntax checks pass. The local server returns HTTP 200 for the application. Browser QA could not run because the available browser runtime reported no connected browsers. Visual layout, audio, export downloads and actual touch interaction remain unverified on family devices. The inherited repository guidance requests chum validation, but neither the skill nor CLI was available; source specs were added manually.
