# phonics.js

Exports AUDIO_VERSION, soundGroups, letterCallout, wordSoundSteps and letterSoundSteps. Audio model v3 uses phoneme clips only for taps; full modeling plays sound groups then speaks the whole word. No alphabet names or “the letter” prefix are sent to speech synthesis. Explicit context-dependent groups cover digraphs, doubled letters and vowel variants, with printed positions for highlights. The mat vowel uses /audio/a.mp3. Clip pronunciation remains subject to family-device review.

Audio model v4 routes p to /audio/p-single.wav, a first-burst excerpt of the original triply articulated clip. Other sound URLs are unchanged.
