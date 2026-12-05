# Medizen AI

Medizen AI is a healthcare-assistance web application with a React frontend and a Node.js/Express API. Its existing modules include symptom assessment, medicine scanning, prescription translation, health records, health chat, voice interaction, emergency guidance, and nearby-hospital discovery.

This repository is split into independently configured frontend and backend applications. This guide describes the code currently present; it does not imply that every backend endpoint is called by a frontend screen.

## Architecture

```text
Browser
  client/  React + TypeScript + Vite
    Feature pages, shared UI, Zustand state, Firebase client
    Axios API client ───────────────────────────┐
    Maps: OpenStreetMap / Overpass / OSRM       │ /api
    Image uploads: Cloudinary                    │
                                                 ▼
  server/  Node.js + Express API
    Routes → shared Groq AI service → Groq API
    Firebase Functions HTTP export / Render listener
                                                 │
  Firebase Authentication + Cloud Firestore ◄───┘
  Supabase SQL schema is also present, but no Supabase client integration
  was found in the application source.
```

### Technology in the repository

- **Frontend:** React, TypeScript, Vite, React Router, Zustand, TanStack Query, Axios, Tailwind CSS, Framer Motion, and Leaflet/React Leaflet.
- **Backend:** Node.js (the server manifest specifies Node 20), Express, CORS, Helmet, express-rate-limit, dotenv, and the OpenAI-compatible JavaScript client.
- **AI and speech:** Backend Groq API calls for text, vision, chat, and transcription; browser Web Speech API for speech synthesis. An xAI/Grok service module is present but is not imported by the current backend routes.
- **Identity and data:** Firebase Authentication and Cloud Firestore in the frontend. Cloudinary is used for image uploads. A standalone Supabase SQL schema is also included.
- **Maps:** Leaflet with OpenStreetMap tiles, Overpass API for places, OSRM for routes, and Google Maps directions links.

## Folder structure

```text
.
├── client/                 React + TypeScript frontend
│   ├── public/             Static public assets
│   ├── scripts/            Translation and maintenance scripts
│   └── src/
│       ├── components/     Shared layout and UI components
│       ├── contexts/       React contexts
│       ├── features/       Feature-oriented pages and components
│       ├── hooks/          Shared React hooks
│       ├── i18n/           Translation packs and loader
│       ├── lib/            API, Firebase, Cloudinary, voice, and helpers
│       ├── stores/         Zustand application state
│       └── types/          Shared frontend types
├── server/
│   ├── firebase/           Firestore and Storage rules/indexes
│   ├── src/
│   │   ├── routes/         Express API route modules
│   │   └── services/       AI, image, speech, and voice services
│   └── test/               Node test-runner tests
├── deployment/             Firebase and Render deployment configuration
├── docs/                   Deployment documentation
├── supabase/               Supabase SQL schema
└── *.md / *.mjs / *.yaml   Root documentation and deployment helpers
```

The checked-out project also contains local environment files and generated deployment/build artifacts. They are mapped in [PROJECT_FILE_MAPPING.md](PROJECT_FILE_MAPPING.md); generated `node_modules/` and Git internals are intentionally not treated as application source. No source files were moved for this organization task: the existing `client/src/features/` and `server/src/routes/` layout already groups the code by feature.

## Feature navigation

| Feature | Start here |
|---|---|
| Symptom Checker | `client/src/features/symptom-checker/SymptomCheckerPage.tsx`; backend `server/src/routes/symptom.js` |
| AI Assistant | `client/src/features/ai-assistant/AIAssistantPage.tsx`; backend `server/src/routes/chat.js` |
| Medicine Scan | `client/src/features/medicine-scanner/MedicineScannerPage.tsx`; backend `server/src/routes/medicine.js` |
| Prescription Scan / Translator | `client/src/features/prescription-translator/PrescriptionTranslatorPage.tsx`; backend `server/src/routes/prescriptionTranslator.js` |
| Login and Signup | `client/src/features/auth/`; Firebase state/configuration in `client/src/stores/authStore.ts` and `client/src/lib/firebase.ts` |
| Health Records | `client/src/features/health-records/HealthRecordsPage.tsx`; Firestore and Cloudinary integrations are used by that page |
| Maps and Nearby Hospitals | `client/src/features/nearby-hospitals/NearbyHospitalsPage.tsx` |
| Voice Assistant | `client/src/components/shared/VoiceAssistantOverlay.tsx`, `client/src/lib/voice/`, and `server/src/routes/voiceTranscription.js` |
| Backend API | `server/src/index.js` mounts the route modules in `server/src/routes/` |
| Firebase / Firestore | `client/src/lib/firebase.ts`, `client/src/stores/authStore.ts`, and `server/firebase/` |
| Database schema reference | `supabase/schema.sql` (not connected to the application source) |

See [FEATURE_CODE_INDEX.md](FEATURE_CODE_INDEX.md) for feature-by-feature frontend, API, database, AI, and supporting-file paths. See [PROJECT_FILE_MAPPING.md](PROJECT_FILE_MAPPING.md) for the full file inventory, file roles, and related integrations.

## API and data flow

The frontend API client in `client/src/lib/api.ts` uses `VITE_API_URL` (or `/api` by default), adds a Firebase ID token when a user is signed in, and sends the selected language header. During local Vite development, `client/vite.config.ts` proxies `/api` requests to `http://localhost:3001`.

The server mounts its APIs under `/api`; route implementations and the mounted endpoint inventory are listed in the feature index. Firebase Authentication and Firestore calls are made directly from frontend code. User images/documents are uploaded to Cloudinary by the client, while image analysis is sent to the backend. `supabase/schema.sql` defines SQL tables and row-level-security policies but is not wired into the current client or server code.

## Run locally

Use the existing deployment guide for environment setup and deployment details: [docs/deployment.md](docs/deployment.md).

1. Configure the frontend and backend environment variables using the respective `.env.example` files. Keep real credentials in local environment files or deployment secret settings; do not copy them into documentation.
2. In `server/`, install the server dependencies and run `npm start` (or `npm run dev`).
3. In `client/`, install the frontend dependencies and run `npm run dev`.
4. Open the Vite URL shown in the terminal. The Vite `/api` proxy expects the local server on port `3001`.

## Build and tests

```powershell
Push-Location client; npm run build; Pop-Location
Push-Location server; node --test test/imageInput.test.js; Pop-Location
```

`client/package.json` also provides `npm run lint`. The server currently has no `test` script; the focused test above uses Node's built-in test runner.

## Lecturer navigation

1. Start with the requested feature's row in [FEATURE_CODE_INDEX.md](FEATURE_CODE_INDEX.md).
2. Open the listed frontend page, its state/types, then the associated route in `server/src/routes/`.
3. Follow route imports into `server/src/services/` for prompts, AI calls, image validation, or transcription.
4. Follow database and external-service references to `client/src/lib/`, `client/src/stores/`, and `server/firebase/`.
5. To locate any other file, search [PROJECT_FILE_MAPPING.md](PROJECT_FILE_MAPPING.md) by exact relative path or filename.

## Scope and implementation notes

- `/dashboard` currently renders the `DashboardPlaceholder` defined inside `client/src/App.tsx`; it is not a separate dashboard feature folder.
- Some backend routes are mounted but do not have a matching frontend request in the current source. The feature index marks those cases rather than implying an integration.
- `server/src/services/grokService.js` exists as a separate xAI/Grok client module; current route modules import `groqService.js`.
- The existing structure was retained to preserve imports, routing, and deployment assumptions. This task changes documentation only; existing source/configuration edits in the worktree were left untouched.
