# Phonics Learning Game — Implementation Specification

*Product and engineering specification · Version 1.0 · November 10, 2026*

## 1 Product goal and starting assumptions

Build an AI-operated web learning game that helps a beginning reader connect speech sounds to print and combine taught sounds into new words. Short missions place reading practice inside subjects he enjoys. The first setting is an airport with recognizable aircraft, supporting vehicles, a growing collection, and factual discoveries.

The initial learner is 3.5 years old. He knows a few letter shapes and sounds, can recite the alphabet, and recognizes some repeatedly seen words by association. He will operate the game himself with an adult nearby to help with progression or practical issues. Familiar labels and alphabet recitation are useful context; the game must establish which specific skills he can demonstrate.

Initial implementation defaults are one family, one child profile, US English pronunciation, and an online service accessed from iPad and iPhone. These are proposed scope choices. The system should support a wider set of interests without requiring a new teaching engine.

The learning objective is increasing ability to apply taught sound-spelling relationships to new print, with less assistance over time. Enjoyment and voluntary return are product outcomes. A family pilot can establish usefulness for this child; it does not establish the educational effectiveness of an AI tutor for children generally. Early literacy guidance supports playful sound and letter work, while direct evidence for formal phonics at ages three and four is more limited. [1, 2]

## 2 First release scope

| **Area** | **Included in the first release** |
|---|---|
| Child experience | Narrated airport missions, simple touch activities, automatic help, pause and resume, a hangar collection, and short facts. |
| Instruction | A small initial segment of one explicit phonics progression, with sound-letter work, blending, word building, and review. |
| AI operation | Selection among eligible learning targets, generated mission variations, images, narration, and explanations of approved facts. |
| Progress | Durable learning observations, task-specific skill estimates, collection progress, and occasional adult confirmation. |
| Parent experience | Setup, a concise progress view, suggested reading checks, interest controls, and correction of observations. |
| Delivery | A responsive web app with shared progress across iPad and iPhone and prepared fallback missions. |

Later releases may add construction, boats, trains, germs and the human body; downloadable mission packs; additional child profiles; and validated speech assessment. A native app, unrestricted child chat, a large set of unrelated minigames, and simultaneous play across devices are outside the initial scope.

The first release must remain fully usable with the microphone disabled. It must also remain useful while an optional adult reading check is pending.

## 3 Child and adult experience

### Mission flow

A mission has a clear beginning and ending. Start with roughly three to five minutes as a product hypothesis, then adjust after observing the child. There is no visible countdown and no required session duration.

- Choose: offer a small number of aircraft or missions. The child chooses the subject; the teaching policy determines the eligible skill and level of support.
- Listen and learn: introduce the scene, review something familiar, and demonstrate any new skill or interaction before expecting success.
- Act: present a few short activities using the same familiar controls. Teaching, practice, and checks have different purposes even when their appearance is similar.
- Get help: offer a relevant hint, demonstrate if needed, and allow supported completion. Revisit the skill in a later activity or session.
- Discover: animate the mission outcome, award the collection item, and narrate a short checked fact. Offer replay, further explanation, or a clear exit.

Collection rewards are available after supported participation. They do not assert that a reading skill has been mastered. Facts are also available through curiosity, such as a narrated request for more information. Feedback must describe what the system actually observed.

### Touch and audio behavior

Use spoken instructions, large readable print, generous touch targets, a consistent replay control, and a consistent help control. Every required action must work by tapping; typing and precise dragging are unnecessary. Present one main task at a time. Keep speech and relevant sound cues clear by reducing background effects during instruction.

Begin a session with an explicit Play action, and verify audio startup, interruption, and resume behavior on the family devices. Pause must be available at any time. Repeated taps must not submit several answers or skip instructional steps. Support both portrait and landscape without hiding controls or shrinking reading text excessively.

### Adult involvement

Adult setup establishes preferences and optionally records familiar letters. Opening play activities verify the useful parts of that information. The parent view shows specific observations, current practice targets, and a short explanation of why a check is suggested.

Suggest an adult check when it can resolve uncertainty: inconsistent results, repeated difficulty, or apparent readiness for a substantial next step. The adult sees a small number of appropriate printed words and records independent, with help, or not yet. Checks are optional at that moment; suitable practice and exploration remain available.

## 4 Instructional system

### Curriculum and vocabulary

Use one coherent, versioned scope and sequence. Define the sound-spelling relationships, prerequisite relationships, explicitly taught exception words, and supported operations such as recognition, blending, and word building. Select the initial program before authoring assessed content, and align with preschool teaching when applicable. A specific program and its full letter order remain an implementation decision.

Track specific relationships and operations rather than one flag that a letter is learned. The same letter can represent different sounds. Record uppercase and lowercase observations where relevant. Begin combining suitable taught sounds into words before the whole alphabet is secure. [3]

Use an approved vocabulary inventory with pronunciation and sound-spelling annotations. Eligibility depends on the patterns in a word and the task being attempted. It cannot be inferred from word length, familiarity with the topic, or whether each individual letter has appeared before.

All child-read targets and written alternatives must fit the taught inventory, except for a clearly identified new pattern being explicitly taught. A check of existing knowledge must not introduce an untaught pattern. Exceptions receive explicit instruction. These constraints follow the principle of cumulative reading practice matched to taught correspondences. [4]

### Rich narration and achievable print

Narration can immediately discuss A380s, landing gear, engines, or other interesting concepts. The child-read portion may be a sound, a word such as map, or a short phrase. The interface must distinguish words the narrator supplies from words the child is expected to read. Shared reading records only the portion actually attempted by the child.

Interest and factual understanding are tracked separately from reading ability. Hearing or identifying A380, recognizing a familiar label, or learning a fact must not automatically raise the decoding estimate.

### Activity contract

| **Activity** | **Purpose and evidence** |
|---|---|
| Hear a sound and choose a letter | Practice or check recognition of a particular sound-letter relationship. Record the alternatives and any cues. |
| Hear a word and build its spelling | Practice linking the sounds in a familiar spoken word to letters. The spoken target is part of the task; guidance and answer reveals are recorded separately. |
| See a word and choose a match | Match print to a familiar picture or spoken alternative. This provides evidence about a constrained reading task, with its alternatives and cues recorded. |

Every activity is designated Teach, Practice, or Check. Teach demonstrates a new skill. Practice supports attempts and help. Check records performance under declared conditions. Speaking a word is necessary in a spelling task, while supplying the correct spoken word before a decoding check can give away its answer. Assistance must therefore be interpreted relative to the task.

Choices must be familiar and unambiguous. Across checks, vary answer position and examples, and include alternatives that require attention beyond the initial letter. Avoid a scene in which only one option could plausibly fit. A retry after seeing an answer remains a retry; it is not a fresh independent success. [4]

## 5 Progress and adaptation

### Learning evidence

Persist observations and derive the learner model from them. An AI conversation transcript is not the authoritative progress record. Separate adventure progress, reading evidence, and topic interests.

Each observation has a stable event identity, a play-session identity, and timing information. It records the skill and task, the exact mission version, the response, whether it was the first attempt, supplied hints or demonstrations, relevant answer exposure, and whether the example was familiar or new. Identify the evidence source, including touch interaction, adult observation, or any future speech assessment. Preserve event identity across delivery retries and distinguish immediate practice from later retention checks.

The parent view should describe the evidence accurately: recognizes a sound-letter relationship, builds a word with help, selects a match independently, or reads a new printed word independently. Touch selection must not automatically become a claim of independent oral reading.

### Progression policy

Use a simple configurable rules-based policy for the first release. It selects review, new instruction, or additional support using the observations. AI may choose among eligible targets and explain the selection; it may not independently redefine prerequisites or declare mastery.

- After a successful unassisted response, seek additional evidence across examples and later occasions. A single correct selection is insufficient for broad advancement.
- After a hint or model, record supported practice and schedule a later opportunity without the same answer exposure.
- After repeated difficulty, reduce the immediate demand, return to a useful prerequisite, or offer supported completion. Do not loop indefinitely on the same failed prompt.
- When evidence is inconsistent, preserve the uncertainty and optionally suggest an adult check. Continue suitable play while that check is pending.
- Distinguish readiness to try the next skill from confirmation of independent reading. An advance in practice difficulty must remain reversible without removing earned collection items.

Exact review intervals and advancement thresholds are tunable pilot decisions, not established scientific cutoffs. Before rollout, define and test them against representative response histories. They must require repeated, varied evidence and account for hints, answer exposure, retention, and transfer to new examples.

Adult corrections are stored as attributed corrections rather than silently replacing history. Curriculum and policy changes are versioned so that old observations are not reinterpreted without an explicit migration or recalculation.

## 6 AI content production

### Generation unit and responsibilities

Generate a complete playable mission as structured content. Its contract includes the curriculum version, target and review skills, activity purposes, prompts, answers and alternatives, help behavior, narration, required assets, reward, factual material, and source references. The interaction engine executes this content; generated text does not become executable application code.

The system runs the following sequence: select eligible targets, choose a subject, select suitable vocabulary, generate the mission, validate its instructional content, generate or reuse assets, verify the assembled mission, and publish it to the ready queue. The current mission remains fixed during play so that records refer to the actual content presented.

Recheck a prepared mission against the current learner state and curriculum when assigning or resuming it. A parent correction or curriculum change may make previously prepared content unsuitable. Preserve recorded work and offer an appropriate replacement or clearly supported practice; do not continue collecting independent-check evidence from an unsuitable mission.

### Content validation

| **Check** | **Required behavior** |
|---|---|
| Structure and curriculum | Check the mission contract, prerequisites, permitted patterns, declared new instruction, exception words, and task-specific eligibility. |
| Answers and choices | Check correctness, sound grouping, plausible alternatives, familiar picture names, and answer leakage through text, narration, scene, or styling. |
| Pronunciation | Use checked foundational sound examples and a trusted pronunciation inventory. Verify narration and target-word pronunciation for the selected dialect. |
| Facts and visuals | Preserve the meaning of approved facts and retain sources. Validate educational image details; use approved reference assets where accuracy is important. |
| Playback | Confirm required assets exist, audio and text agree, controls can complete the activity, and help and fallback paths are available. |

Use programmatic checks for structure and curriculum eligibility wherever possible. A second model opinion can help flag semantic or visual problems, but it is not proof that an item is correct. Keep an approved vocabulary, sound library, fact collection, and reference assets for the first release. New content uses those foundations; rejected candidates are repaired or replaced before delivery.

Render instructional text in the interface rather than embedding it in generated images. Preserve recognizable aircraft and recurring characters. Treat instructional anatomy and mechanical details as educational content that requires validation; decorative backgrounds can vary more freely.

### Facts and generation timing

For the first release, generate short explanations from an approved, source-backed fact collection. Keep the original claim and source with each explanation. Sources are available in the parent view. Expanding the approved collection is a separate content operation from ordinary play.

Prepare upcoming missions in the background and reuse accepted artwork and audio. A child response must produce immediate local feedback without waiting for a model or image generator. Keep reviewed starter missions and curriculum-appropriate fallback activities ready. Generation failure, quota limits, or rejected assets must not erase progress or leave the child waiting indefinitely.

Track generation failures, validation failures, cost per prepared mission, and asset reuse. Apply configurable generation budgets and bounded retries. Provider choice is replaceable; prompts, model versions, and validation outcomes are retained with mission provenance.

## 7 Application architecture

Implement these as logical components in a small application with a shared backend and background jobs. Separate services are unnecessary for the family pilot. The architecture should keep the teaching policy, content generation, and playback responsibilities distinct.

| **Component** | **Responsibility** |
|---|---|
| Web client | Child and parent views, mission playback, touch handling, audio, animation, local event queue, and interrupted-session state. |
| Application backend | Parent-controlled access, child profiles, mission assignment, canonical progress, event ingestion, reward accounting, and device continuity. |
| Curriculum and progression | Versioned skill graph, eligible vocabulary, review policy, advancement rules, and selection of suitable next activities. |
| Content jobs and validation | AI calls, asset generation or reuse, factual constraints, instructional checks, retries, and ready-mission publishing. |
| Persistent records | Learning observations, derived skill estimates, parent observations, mission versions, source records, and collection state. |
| Asset delivery | Approved images, narration, sound examples, animation assets, ready missions, and fallback content. |

Use ordinary durable application storage plus object storage for media, and a background-job mechanism for content preparation. Provider credentials and privileged generation calls stay on the server. Select the specific frontend framework, database, hosting service, queue, and AI providers during technical design; the required behavior is independent of those choices.

### Conceptual records

The implementation needs a ChildProfile, CurriculumVersion, SkillDefinition, WordEntry, FactEntry, MissionVersion, PlaySession, LearningObservation, ParentObservation, and CollectionRecord. These describe the domain rather than prescribe a database schema. Every mission refers to stable skill identifiers and exact asset versions so that a skill can be practiced across different subjects.

The backend is authoritative for saved progress. The client acknowledges an action immediately and queues its event for durable recording. Retries must be idempotent so a reload or reconnection cannot count one answer or reward twice. Update progress and rewards consistently from accepted events.

Support normal device switching and interrupted sessions. Keep one active mission per child in the first release; starting it on another device offers a clear resume or takeover path. Distinguish duplicated event delivery from genuine separate attempts. Do not silently merge conflicting simultaneous mission state.

## 8 Reliability and data boundaries

Target the family iPad and iPhone in Safari and, where used, as a Home Screen web app. Apple documents Home Screen web-app use on both device types. Record the tested operating-system and device versions for each release. [6, 7]

Before a mission starts, fetch its required content and media. A brief connectivity loss should allow that prepared mission to continue, queue responses locally, and synchronize later. If required content is unavailable, use a prepared suitable fallback or return to the collection with a clear retry path. Full offline launch, downloaded packs, and guaranteed operation across browser storage eviction are later scope decisions.

Keep the learner profile minimal: a nickname or internal identifier, relevant preferences, and learning records. Use parent-controlled access and an adult area for settings, corrections, and data management. Do not include advertising, social messaging, or unrelated tracking in the initial product. Support parent export, reset, and deletion of the child profile and records.

Voice input is optional and raw recordings are not retained by default. Any later speech assessment must be evaluated with this child and normal household conditions. Uncertain recognition is recorded as uncertainty rather than an incorrect reading response. Published preschool voice-assistant research motivates this validation requirement but does not establish the performance of every contemporary model. [5]

Keep operational logs separate from child learning records. Log enough to diagnose content and synchronization problems without collecting unnecessary personal data. Define retention and backup behavior before the pilot, including how deletion applies to retained copies.

## 9 Example mission

This example illustrates the implementation contract after m, short a, and p have been introduced. It is not the opening lesson or the full curriculum order.

| **Step** | **Child experience** | **Learning interpretation** |
|---|---|---|
| Choose | Select an aircraft for an airport mission. | Interest choice; no reading credit. |
| Review | Hear a familiar sound and select its letter. | Record task-specific recognition and any help. |
| Teach or practice | See map as the guide follows the letters, models the sounds, and blends the word. | A demonstration or supported practice event. |
| Build | Hear map and tap letters into place, with guidance if needed. | Word-building evidence; assistance remains visible in the record. |
| Complete | See the mission outcome, receive a collection entry, and hear a checked aircraft fact. | Adventure progress and factual exposure. |
| Later check | Attempt suitable print in a different activity before the correct answer is supplied. | A separate observation under recorded check conditions. |

A later new word can be used when all its patterns have been taught. The app must not treat immediate repetition after modeling map as proof that the child can independently decode new words.

## 10 Delivery plan and acceptance criteria

### Delivery phases

Phase 1 establishes the complete interaction with a small reviewed content set: the three activities, narration, help, observations, collection rewards, device continuity, and parent checks. This phase provides the reference behavior that generated missions must match.

Phase 2 adds AI content production, validation, reusable assets, source-backed facts, preparation queues, and usable fallbacks. The completed first release includes this AI operation; the reviewed content set remains available for reliability.

Phase 3 is a family pilot on the actual devices. Observe independent navigation, help requests, frustration, willingness to return, and changes in skill across new examples and later occasions. Adjust mission length and progression settings from those observations.

Phase 4 expands subjects while retaining the same curriculum, activities, and progress model. Speech assessment and downloadable mission packs are separate additions with their own acceptance checks.

### Required acceptance checks

- Independent use: the child can complete a representative mission using touch and narration with the microphone off. Repeat, help, pause, and exit are reachable.
- Curriculum fit: every assessed target and written option satisfies its declared taught inventory. An injected unsuitable word is rejected or replaced before delivery.
- Evidence integrity: first attempts, retries, models, hints, and relevant answer exposure produce the appropriate observation type. A demonstration followed by repetition never becomes an independent decoding claim.
- Choice quality: checks cannot be solved consistently from fixed answer position, a uniquely obvious scene cue, or only the initial letter. Ambiguous pictures are removed.
- Progression: representative histories of success, guessing, supported practice, repeated difficulty, delayed success, and adult correction produce explainable next activities. A pending adult check never blocks useful play.
- Rewards: supported completion can award the collection item without falsely raising the reading estimate. Repeated event delivery does not duplicate the reward or evidence.
- Continuity: reload, device switching, interruption, and brief connectivity loss preserve the accepted session state and reconcile queued events without duplication.
- Generation failure: provider timeout, budget exhaustion, failed validation, and missing media each lead to a usable prepared fallback or a clear retry path.
- Factual content: every delivered fact has an accessible source record, and instructional visuals and sound examples have passed the chosen validation process.
- Parent controls: an adult can inspect meaningful progress, record or correct a check, and export, reset, or delete the child records.

Before the family pilot, the technical, instructional-content, data-integrity, and recovery checks must pass on the tested devices. Independent navigation, useful help, and satisfying mission completion are the first pilot acceptance outcomes. Increased reading skill is an outcome to observe over subsequent sessions. Use adult-confirmed attempts on new print as one source of learning evidence. Completion counts and time spent do not establish that outcome.

## 11 Decisions to finalize during technical design

| **Decision** | **Working default or next action** |
|---|---|
| Curriculum and initial vocabulary | Choose a published progression, confirm pronunciation conventions, and define the small initial inventory before assessed content is authored. |
| Advancement and review policy | Specify configurable evidence requirements and review intervals; validate them with representative histories and tune during the pilot. |
| Visual and factual references | Use consistent illustrated aircraft with approved references and a small checked aviation fact collection. |
| Technical stack and providers | Choose a simple web stack, durable storage, background jobs, and replaceable text, image, and narration providers. |
| Generation budget | Set per-mission and daily preparation limits, queue depth, and bounded retry behavior without interrupting active play. |
| Offline use | Include brief-interruption recovery now; add downloadable packs if travel use becomes a requirement. |
| Data lifecycle | Set operational retention, backup deletion, and export behavior for the family deployment. |

## 12 Evidence and references

The teaching principles below inform the specification. The particular game loop, AI workflow, rewards, session length, and progression settings are product proposals to validate. References were reviewed during planning in November 2026.

**[1] Education Endowment Foundation.** [Teaching letter-sound correspondence](https://educationendowmentfoundation.org.uk/early-years/evidence-store/early-literacy/letter-sound-correspondence). Supports combining sound awareness and letter learning in playful contexts.

**[2] Education Endowment Foundation.** [The importance of reading in early years education](https://educationendowmentfoundation.org.uk/early-years/literacy/the-importance-of-reading-in-early-years-education). Discusses comprehension and decoding and the limited direct phonics evidence at ages three and four.

**[3] Institute of Education Sciences.** [Supporting Your Child's Reading at Home](https://ies.ed.gov/use-work/resource-library/resource/other-resource/supporting-your-childs-reading-home). Describes early blending and word building using a few suitable letter sounds.

**[4] UK Department for Education.** [Validation of systematic synthetic phonics programmes](https://www.gov.uk/government/publications/phonics-teaching-materials-core-criteria-and-self-assessment/validation-of-systematic-synthetic-phonics-programmes-supporting-documentation). Provides cumulative teaching and decodable practice criteria and addresses contextual guessing.

**[5] Bradley, Yu, and Johnson 2025.** [Voice assistant technology continues to underperform on children's speech](https://pubmed.ncbi.nlm.nih.gov/40029172/). Primary research on the tested Siri and Alexa systems with children aged two, three, and five.

**[6] Apple.** [Turn a website into an app in Safari on iPhone](https://support.apple.com/guide/iphone/open-as-web-app-iphea86e5236/27/ios/27). Documents the iPhone Home Screen web-app option.

**[7] Apple.** [Turn a website into an app in Safari on iPad](https://support.apple.com/en-gb/guide/ipad/ipad8f1f7a29/27/ipados/27). Documents the iPad Home Screen web-app option.
