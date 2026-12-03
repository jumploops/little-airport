# server.mjs

Node HTTP development server. Serves an explicit allowlist of app HTML, CSS and six JavaScript modules with MIME types, no-cache and nosniff headers. Uses port 4173 unless PORT is set; listens on all interfaces for family-device testing. Documentation, tests and all other paths return 404. No dependencies or production hosting behavior.

Adds explicit audio/phonics module routes, the bundled Andika font, and an allowlist of local audio/*.mp3 files enumerated at startup. Serves audio/mpeg and font/ttf. Source license and provenance records are not public routes.

Adds completion.js and allows local audio/*.wav files alongside MP3 files, with audio/wav MIME type.
