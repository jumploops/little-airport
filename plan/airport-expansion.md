# Airport jobs: second playtest

## Delivered scope
Four openly selectable jobs: Pack the map, Find the cap, Load the bag, and Tag the luggage. Each demonstrates a single word, offers supported letter building, then lets the child deliver the item and collect an airport treasure. The word remains visible throughout building. Letter order varies between sessions but stays fixed during a session and is recorded with each new event.

Rewards: sunrise plane, pilot wings, baggage cart, and cargo plane. Original blue planes remain in the collection. The hangar shows earned items and previews of items still to collect. Earned items open a larger illustration and a replay option. Replay retains all completion history without duplicating rewards.

Job switching parks unfinished sessions; choosing a job again resumes its letters, errors and help. Completed sessions start a new replay. No learning prerequisites or locked jobs are implied. The parent view gives per-job participation, help counts, recent attempts, visible notes and JSON export.

## Save compatibility
Keep the original browser storage key. Validate before loading, map original plane color IDs to collectible IDs, and leave old event evidence and mission versions unchanged. New observations on an old in-flight mission retain that mission version. Preserve malformed saves for original-data export; block replacement until an explicit reset. Store mission completion and collectible changes in one localStorage write.

## Family-device walkthrough
1. Open Grown-ups with code 12 and test narration.
2. Complete each job with the microphone unused. Make four incorrect taps at a letter; check that the correct letter glows. Try Help, Hear again, pause and resume.
3. Leave a partly built word, choose a different job, and return. Reload during another job and return again. Both should retain their own letters and help.
4. Deliver each item. Confirm its unique reward appears in the hangar. Inspect it, replay the job, and confirm there is still only one of that collectible.
5. Check the parent per-job counts and record what was fun or confusing. Export observations.
6. Test phone and tablet portrait and landscape. Verify all controls remain reachable and audio interrupts cleanly when backgrounding.

## Verification
Fourteen automated tests pass, covering all missions, evidence provenance, help/retries, idempotency, job switching, restoration, original save migration, reward uniqueness and catalog integrity. JavaScript syntax checks pass. All served modules and excluded documentation paths are checked through local HTTP.

The browser runtime reports no connected browsers in this session; visual/touch/audio QA is still a family-device step. Chum CLI/skill remain unavailable, so source specifications are maintained manually without chum validation.

## Boundaries
Local browser saves only; no concurrent-tab coordination or cross-device sync. Browser voices supply whole-word narration. New words are modeled for supported copying/building; this is not a selected phonics curriculum, independent decoding assessment or mastery progression. Curriculum selection and approved sound assets precede that next teaching slice.
