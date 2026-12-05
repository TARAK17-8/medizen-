# Medizen AI Feature Code Index

Paths are relative to the repository root. Frontend API calls use the shared Axios client at `client/src/lib/api.ts`; its base URL is `VITE_API_URL` or `/api`. The backend route modules are mounted by `server/src/index.js`.

## Symptom Checker

- **Frontend:** `client/src/features/symptom-checker/SymptomCheckerPage.tsx` orchestrates steps; `BodyDiagram.tsx` selects body regions; `QuestionFlow.tsx` presents adaptive questions; `SeveritySelector.tsx` collects severity; `AnalysisResults.tsx` displays findings and emergency guidance.
- **State and types:** `client/src/stores/symptomStore.ts`; `client/src/types/symptom.ts`.
- **API integration:** `QuestionFlow.tsx` calls `POST /api/symptom/question`; `SymptomCheckerPage.tsx` calls `POST /api/symptom/analyze`; both use `client/src/lib/api.ts`.
- **Backend:** `server/src/routes/symptom.js` implements question generation, analysis, and contradiction-validation endpoints.
- **AI processing:** The route uses `server/src/services/groqService.js` and its `ADAPTIVE_QUESTION`, `EMERGENCY_AND_ANALYSIS`, and `CONTRADICTION_DETECTION` prompts.
- **Related support:** `client/src/lib/animations.ts`, `client/src/hooks/`, `client/src/hooks/useTranslation.ts`, and `client/src/types/common.ts`.
- **Database:** No Firestore save/read call for symptom assessments was found in the current feature flow. `supabase/schema.sql` contains a `symptom_checks` table definition but no application connection was found.
- **Connection note:** `/api/symptom/validate` is implemented on the backend, but no current frontend call to it was found.

## AI Assistant / Health Chat

- **Frontend:** `client/src/features/ai-assistant/AIAssistantPage.tsx`.
- **API integration:** Sends messages to `POST /api/chat` through `client/src/lib/api.ts`; the page can include nearby-hospital context cached by the maps page in local storage.
- **Backend:** `server/src/routes/chat.js`.
- **AI processing:** `server/src/services/groqService.js` (`chatGroq` and `PROMPTS.HEALTH_CHAT`); voice-oriented prompt adjustments are in `server/src/services/voiceSession.js`.
- **State and voice support:** `client/src/stores/voiceStore.ts`, `client/src/lib/voice/SpeechRecognition.ts`, and `client/src/lib/voice/SpeechSynthesis.ts`.
- **Database:** No chat-history Firestore call was found in the chat page. `supabase/schema.sql` defines a `chat_history` table, but it is not connected by application code.

## Medicine Scan and Lookup

- **Frontend:** `client/src/features/medicine-scanner/MedicineScannerPage.tsx`.
- **API integration:** `POST /api/medicine/scan` for image analysis and `POST /api/medicine/lookup` for a medicine-name lookup.
- **Backend:** `server/src/routes/medicine.js`.
- **AI and image handling:** `server/src/services/groqService.js` (medicine prompts and vision call); `server/src/services/imageInput.js` validates image payloads.
- **Database and image storage:** The page uploads images with `client/src/lib/cloudinary.ts` and writes scan metadata to Firestore using `client/src/lib/firebase.ts`; the collection path is under `users/{uid}/reports`.
- **Types and voice:** `client/src/types/medicine.ts`; `client/src/lib/voice/SpeechRecognition.ts`; `client/src/lib/voice/SpeechSynthesis.ts`; `client/src/stores/voiceStore.ts`.
- **Connection note:** `POST /api/medicine/interactions` is implemented by the backend, but no current frontend request to that endpoint was found.

## Prescription Scan and Translation

- **Frontend:** `client/src/features/prescription-translator/PrescriptionTranslatorPage.tsx`.
- **API integration:** Calls `POST /api/prescription-translator/translate`.
- **Backend:** `server/src/routes/prescriptionTranslator.js`.
- **AI and image handling:** `server/src/services/groqService.js` (prescription-image prompt and vision call); `server/src/services/imageInput.js`.
- **Database and image storage:** The page uploads files through `client/src/lib/cloudinary.ts` and saves/loads translation history in Firestore through `client/src/lib/firebase.ts`.
- **Types:** `client/src/types/prescriptionTranslator.ts`.
- **Related endpoint:** `server/src/routes/prescription.js` also implements `POST /api/prescription/translate`; no frontend call to that route was found in the current source.

## Authentication, Login, and Signup

- **Frontend UI:** `client/src/features/auth/AuthLayout.tsx`, `LoginPage.tsx`, and `SignupPage.tsx`.
- **State and Firebase integration:** `client/src/stores/authStore.ts` uses Firebase Authentication and Firestore; `client/src/lib/firebase.ts` initializes Firebase Auth, Firestore, and optional Analytics.
- **API authentication:** `client/src/lib/api.ts` attaches a Firebase ID token to backend requests when a user is signed in.
- **Supporting files:** `client/src/lib/firebaseErrors.ts`; `client/src/types/auth.ts`; `client/src/types/common.ts`.
- **Firebase configuration/security:** `client/.firebaserc`, `client/firebase.json`, `deployment/firebase/`, and `server/firebase/`.
- **Database:** Firestore user documents are read/written by the auth store. The Firestore rules are in `server/firebase/firestore.rules`.

## Onboarding

- **Frontend:** `client/src/features/onboarding/OnboardingFlow.tsx`.
- **State and types:** `client/src/stores/onboardingStore.ts`; `client/src/types/auth.ts`.
- **API integration:** The flow sends `POST /api/onboarding` using `client/src/lib/api.ts`.
- **Backend:** `server/src/routes/onboarding.js` validates required fields and acknowledges receipt. Its current implementation logs the payload; it does not persist onboarding data to Firestore.
- **Related support:** `client/src/lib/constants.ts`, `client/src/types/common.ts`, and the authentication store.

## Health Records and Lab Analysis

- **Frontend:** `client/src/features/health-records/HealthRecordsPage.tsx`.
- **Database and image storage:** Firestore through `client/src/lib/firebase.ts`; uploads through `client/src/lib/cloudinary.ts`. The page uses user-scoped `reports` records.
- **AI/API integration:** Document image analysis currently calls `POST /api/prescription-translator/translate`; it does not call the lab-analysis endpoint in the current code.
- **Backend lab API:** `server/src/routes/lab.js` implements `POST /api/health-records/analyze-lab` with `server/src/services/groqService.js`.
- **Types and speech:** Health record structures are declared in the page; read-aloud uses `client/src/lib/voice/SpeechSynthesis.ts` and `client/src/stores/voiceStore.ts`.
- **Connection note:** No frontend call to `POST /api/health-records/analyze-lab` was found.

## Emergency Care

- **Frontend:** `client/src/features/emergency-care/EmergencyCarePage.tsx` presents emergency calling, helplines, first-aid guides, and a link to nearby hospitals.
- **Shared configuration:** `client/src/lib/constants.ts` provides the emergency call target.
- **Backend AI endpoint:** `server/src/routes/emergency.js` implements `POST /api/emergency/check` using the emergency analysis prompt in `server/src/services/groqService.js`.
- **Connection note:** The current emergency-care page does not call `/api/emergency/check`; the symptom analysis route also produces emergency results.
- **Types:** `client/src/types/emergency.ts`.

## Maps and Nearby Hospitals

- **Frontend:** `client/src/features/nearby-hospitals/NearbyHospitalsPage.tsx`.
- **Map UI:** Leaflet and React Leaflet render OpenStreetMap tiles.
- **External integrations:** Overpass API supplies nearby places; OSRM supplies route geometry; Google Maps is opened for turn-by-turn directions.
- **Related feature:** `client/src/features/ai-assistant/AIAssistantPage.tsx` can use nearby-hospital data cached by this page.
- **Backend/API:** No Medizen backend route is used for maps; the page calls the external map services directly.

## Voice Assistant, Speech Recognition, and Speech Output

- **Shared UI:** `client/src/components/shared/VoiceAssistantOverlay.tsx` and `VoiceSettingsModal.tsx`.
- **Recognition and transcription:** `client/src/lib/voice/SpeechRecognition.ts` manages browser recognition and can submit audio to `POST /api/voice/transcribe`; `client/src/stores/voiceStore.ts` stores voice state.
- **Backend transcription:** `server/src/routes/voiceTranscription.js` → `server/src/services/speechService.js` → `server/src/services/groqService.js`.
- **Speech output:** `client/src/lib/voice/SpeechSynthesis.ts` uses the browser Web Speech API.
- **Chat voice support:** `client/src/features/ai-assistant/AIAssistantPage.tsx`, `server/src/routes/chat.js`, and `server/src/services/voiceSession.js`.
- **Phrase mapping:** `server/src/routes/voice.js` implements `POST /api/voice/map` with the `VOICE_PHRASE_MAP` prompt. No current frontend request to this endpoint was found.
- **Backend TTS stub:** `server/src/services/ttsService.js`; actual speech synthesis is client-side.

## Login Landing Page and Dashboard Placeholder

- **Landing UI:** `client/src/features/landing/LandingPage.tsx`, `HeroSection.tsx`, `WhySection.tsx`, `FeaturesShowcase.tsx`, and `LandingSections.tsx`.
- **Routing and dashboard:** `client/src/App.tsx` declares routes and contains `DashboardPlaceholder` for `/dashboard`.
- **Shared shell:** `client/src/components/layout/Navbar.tsx` and `Footer.tsx`; `client/src/lib/constants.ts`.
- **Assets/styles:** `client/src/assets/`, `client/src/App.css`, and `client/src/index.css`.

## Language and UI Translation

- **Frontend context and hooks:** `client/src/contexts/LanguageProvider.tsx`; `client/src/hooks/useTranslation.ts`.
- **Translation loader and packs:** `client/src/i18n/index.ts`, `types.ts`, `en.ts`, `hi.ts`, `kn.ts`, `ml.ts`, `ta.ts`, and `te.ts`.
- **Backend dynamic translation:** `server/src/routes/translate.js` exposes `POST /api/translate/ui`; AI prompt and call are in `server/src/services/groqService.js`.
- **API client:** Dynamic translation requests use `client/src/lib/api.ts`.
- **Supporting language types:** `client/src/types/common.ts`.

## Backend API and Shared AI Services

- **Server entry/mounts:** `server/src/index.js` configures Express, middleware, health response, API routes, and Firebase Functions export.
- **Route modules:** `server/src/routes/chat.js`, `emergency.js`, `factcheck.js`, `lab.js`, `medicine.js`, `onboarding.js`, `prescription.js`, `prescriptionTranslator.js`, `symptom.js`, `translate.js`, `voice.js`, and `voiceTranscription.js`.
- **Shared Groq processing:** `server/src/services/groqService.js` contains configured Groq calls, prompts, chat, vision, and transcription helpers.
- **Image support:** `server/src/services/imageInput.js`.
- **Other AI/voice services:** `server/src/services/grokService.js` is an xAI/Grok client module but is not imported by the current route modules; `speechService.js`, `ttsService.js`, and `voiceSession.js` support speech and voice flows.
- **Current backend-only endpoints:** `/api/health`, `/api/symptom/validate`, `/api/medicine/interactions`, `/api/prescription/translate`, `/api/factcheck`, `/api/voice/map`, `/api/health-records/analyze-lab`, and `/api/emergency/check` have no matching frontend request in the current source. `/api/health` is the server health check.

## Firebase, Firestore, Cloudinary, and SQL Schema

- **Firebase client:** `client/src/lib/firebase.ts`; client identity state: `client/src/stores/authStore.ts`.
- **Firestore configuration/security:** `server/firebase/firestore.rules`, `server/firebase/firestore.indexes.json`, and `server/firebase/storage.rules`; deployment pointers are in `deployment/firebase/firebase.json`.
- **Firebase project/deploy config:** Root `firebase.json` configures hosting and functions; `client/firebase.json` configures client hosting; `.firebaserc` files select Firebase project aliases.
- **Cloudinary client:** `client/src/lib/cloudinary.ts`, used by medicine scanning, prescription translation, and health records.
- **Supabase schema:** `supabase/schema.sql` defines PostgreSQL tables, triggers, and RLS policies; no Supabase SDK/client use was found in application source.

## Project-wide shared files

- **Components:** `client/src/components/layout/` and `client/src/components/shared/`.
- **Hooks:** `client/src/hooks/index.ts` and `client/src/hooks/useTranslation.ts`.
- **State:** `client/src/stores/`.
- **API, Firebase, Cloudinary, constants, and animation utilities:** `client/src/lib/`.
- **Environment/configuration:** root, client, and server `.env*` files, package manifests/lockfiles, Firebase/Render/Netlify config, and Vite/TypeScript/ESLint configuration. File names are documented without environment values in `PROJECT_FILE_MAPPING.md`.
