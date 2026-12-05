# Medizen AI Project File Mapping

This index maps the files present in the project when this document was prepared. Paths are relative to the repository root and use `/` separators. Environment-file values are deliberately not reproduced here.

## Scope and organization status

- **Source-file moves:** None. The existing frontend already groups pages in `client/src/features/`, shared UI in `client/src/components/`, and backend APIs in `server/src/routes/`; moving files would risk import aliases, routing, and deployment configuration without improving the current feature grouping.
- **Code changes for this task:** None. Only `README.md` was expanded and this mapping plus `FEATURE_CODE_INDEX.md` were added. Existing worktree changes in application/configuration files were left as found.
- **Backup:** No file movement was performed, so no duplicate project backup was created. This avoids copying local environment files or secrets unnecessarily.
- **Tracked deletion:** `server/src/services/visionService.js` is marked deleted in the pre-existing Git worktree and is absent on disk. It was not restored or otherwise changed by this task.
- **Generated files:** Existing Firebase deployment caches and current frontend build output are included below. The map intentionally does not enumerate Git internals (`.git/`) or installed dependency trees (`client/node_modules/`, `server/node_modules/`); those are tool/repository metadata and installed packages, not application-maintained source files.
- **Related paths:** The final column gives the main relationships/imports or integration points verified from the current source. It is not a full transitive dependency graph.

## Folder tree

```text
.
├── .firebase/
├── client/
│   ├── .firebase/
│   ├── dist/
│   │   └── assets/
│   ├── public/
│   ├── scripts/
│   └── src/
│       ├── components/
│       │   ├── layout/
│       │   └── shared/
│       ├── contexts/
│       ├── features/
│       │   ├── ai-assistant/
│       │   ├── auth/
│       │   ├── emergency-care/
│       │   ├── health-records/
│       │   ├── landing/
│       │   ├── medicine-scanner/
│       │   ├── nearby-hospitals/
│       │   ├── onboarding/
│       │   ├── prescription-translator/
│       │   └── symptom-checker/
│       ├── hooks/
│       ├── i18n/
│       ├── lib/
│       │   └── voice/
│       ├── stores/
│       └── types/
├── deployment/
│   ├── firebase/
│   └── render/
├── docs/
├── server/
│   ├── firebase/
│   ├── src/
│   │   ├── routes/
│   │   └── services/
│   └── test/
└── supabase/
```

The tables below enumerate the files in that tree, including root-level environment/configuration files, generated frontend assets, caches, and the diagnostic log currently present. Newly added documentation files are marked as new; all other listed files remain at their original paths.

## Root files and documentation

| File name | Complete relative path | File type | Feature/module | Purpose | Category | Related files / dependencies / integration |
|---|---|---|---|---|---|---|
| `.env` | `.env` | Environment file | Local full-stack configuration | Local variable definitions for client, API, AI, and service configuration; values intentionally not listed | Configuration / sensitive local config | `client/.env`; `server/.env`; do not commit or copy values into docs |
| `hosting.Y2xpZW50XGRpc3Q.cache` | `.firebase/hosting.Y2xpZW50XGRpc3Q.cache` | Firebase cache | Hosting deploy | Firebase CLI hosting deployment cache | Generated configuration | Root `firebase.json`; generated, not application source |
| `.firebaserc` | `.firebaserc` | JSON-like Firebase config | Firebase deployment | Firebase project alias selection | Configuration | Root `firebase.json`; deployment project |
| `.gitignore` | `.gitignore` | Ignore rules | Repository | Excludes generated/local files from Git | Configuration | Applies across the repository |
| `DEPLOY_RENDER.md` | `DEPLOY_RENDER.md` | Markdown | Deployment | Root Render deployment notes | Documentation | `render.yaml`; `server/package.json`; `docs/deployment.md` |
| `fetch-service.mjs` | `fetch-service.mjs` | JavaScript module | Deployment/diagnostics | Root utility script for fetching a configured service | Utility | Deployment/service URLs and environment are determined by its current source |
| `firebase.json` | `firebase.json` | JSON | Firebase hosting and functions | Root Firebase Hosting and Functions deployment configuration | Configuration | `client/dist`; `server/`; `.firebaserc` |
| `POST_DEPLOYMENT_FIXES.md` | `POST_DEPLOYMENT_FIXES.md` | Markdown | Deployment | Existing post-deployment notes | Documentation | Root deployment configuration and `docs/deployment.md` |
| `README.md` | `README.md` | Markdown | Project overview | Architecture, stack, feature navigation, run/build guidance | Documentation | `FEATURE_CODE_INDEX.md`; `PROJECT_FILE_MAPPING.md`; deployment guide |
| `render.yaml` | `render.yaml` | YAML | Backend deployment | Root Render service configuration | Configuration | `server/`; Render environment variables; `docs/deployment.md` |
| `trigger-deploy.mjs` | `trigger-deploy.mjs` | JavaScript module | Deployment | Root deployment-trigger helper | Utility | Current deployment configuration |
| `update-render.mjs` | `update-render.mjs` | JavaScript module | Deployment | Root Render configuration/update helper | Utility | `render.yaml`; `deployment/render/render.yaml` |
| `FEATURE_CODE_INDEX.md` | `FEATURE_CODE_INDEX.md` | Markdown | Feature navigation | Frontend/backend/API/AI/database file references grouped by feature | Documentation | Feature pages, backend routes, shared services |
| `PROJECT_FILE_MAPPING.md` | `PROJECT_FILE_MAPPING.md` | Markdown | Whole-project file index | Inventory, role, category, and main relationships for each project file | Documentation | All file paths listed in this document |

## Client configuration, assets, scripts, and generated output

| File name | Complete relative path | File type | Feature/module | Purpose | Category | Related files / dependencies / integration |
|---|---|---|---|---|---|---|
| `.env` | `client/.env` | Environment file | Frontend configuration | Local Vite/Firebase/Cloudinary/API variables; values intentionally omitted | Configuration / sensitive local config | `client/.env.example`; `client/src/lib/firebase.ts`; `client/src/lib/api.ts`; `client/src/lib/cloudinary.ts` |
| `.env.example` | `client/.env.example` | Environment template | Frontend configuration | Names/placeholders for frontend environment settings | Configuration | `client/.env`; `client/src/lib/firebase.ts`; `client/src/lib/cloudinary.ts` |
| `.env.production` | `client/.env.production` | Environment file | Frontend production configuration | Production Vite variables; values intentionally omitted | Configuration / sensitive local config | Vite build; Firebase; API; Cloudinary |
| `.env.template` | `client/.env.template` | Environment template | Frontend configuration | Alternate frontend environment template | Configuration | `client/.env`; `client/.env.example` |
| `hosting.ZGlzdA.cache` | `client/.firebase/hosting.ZGlzdA.cache` | Firebase cache | Hosting deploy | Client Firebase CLI hosting cache | Generated configuration | `client/firebase.json`; `client/dist/` |
| `.firebaserc` | `client/.firebaserc` | JSON-like Firebase config | Client Firebase deployment | Client Firebase project alias selection | Configuration | `client/firebase.json` |
| `.gitignore` | `client/.gitignore` | Ignore rules | Frontend repository | Client-specific ignored files | Configuration | Applies within `client/` |
| `favicon.svg` | `client/dist/favicon.svg` | SVG | Built frontend | Generated copy of public favicon | Generated frontend asset | `client/public/favicon.svg`; `client/index.html` |
| `icons.svg` | `client/dist/icons.svg` | SVG | Built frontend | Generated copy of public icons | Generated frontend asset | `client/public/icons.svg` |
| `index.html` | `client/dist/index.html` | HTML | Built frontend | Vite production entry document | Generated frontend asset | `client/index.html`; hashed `client/dist/assets/` bundles |
| `hi-D-XKiz-1.js` | `client/dist/assets/hi-D-XKiz-1.js` | JavaScript bundle | Built Hindi translations | Generated Hindi language chunk | Generated frontend asset | `client/src/i18n/hi.ts`; Vite build |
| `index-BG--9bYk.js` | `client/dist/assets/index-BG--9bYk.js` | JavaScript bundle | Built frontend | Generated application bundle | Generated frontend asset | `client/src/`; Vite build |
| `index-C3PzBZ16.css` | `client/dist/assets/index-C3PzBZ16.css` | CSS bundle | Built frontend | Generated production styles | Generated frontend asset | `client/src/index.css`; `client/src/App.css`; Vite build |
| `kn-qciBEWwc.js` | `client/dist/assets/kn-qciBEWwc.js` | JavaScript bundle | Built Kannada translations | Generated Kannada language chunk | Generated frontend asset | `client/src/i18n/kn.ts`; Vite build |
| `ml-BDnHECD4.js` | `client/dist/assets/ml-BDnHECD4.js` | JavaScript bundle | Built Malayalam translations | Generated Malayalam language chunk | Generated frontend asset | `client/src/i18n/ml.ts`; Vite build |
| `ta-DHXqGFax.js` | `client/dist/assets/ta-DHXqGFax.js` | JavaScript bundle | Built Tamil translations | Generated Tamil language chunk | Generated frontend asset | `client/src/i18n/ta.ts`; Vite build |
| `te-CGKvpBoN.js` | `client/dist/assets/te-CGKvpBoN.js` | JavaScript bundle | Built Telugu translations | Generated Telugu language chunk | Generated frontend asset | `client/src/i18n/te.ts`; Vite build |
| `eslint.config.js` | `client/eslint.config.js` | JavaScript module | Frontend lint | ESLint configuration | Configuration | `client/package.json`; TypeScript/React source |
| `firebase.json` | `client/firebase.json` | JSON | Frontend hosting | Client Firebase Hosting configuration and SPA rewrite | Configuration | `client/dist/`; `client/.firebaserc` |
| `index.html` | `client/index.html` | HTML | Frontend entry | Vite HTML entry point | Frontend | `client/src/main.tsx`; public icons |
| `netlify.toml` | `client/netlify.toml` | TOML | Frontend deployment | Netlify build/deploy configuration | Configuration | `client/package.json`; `client/dist/` |
| `package-lock.json` | `client/package-lock.json` | npm lockfile | Frontend dependencies | Exact npm dependency resolution | Configuration / dependency manifest | `client/package.json` |
| `package.json` | `client/package.json` | JSON manifest | Frontend | React/Vite dependencies and dev/build/lint/preview scripts | Configuration / dependencies | `client/src/`; `client/vite.config.ts` |
| `README.md` | `client/README.md` | Markdown | Frontend documentation | Existing client README (Vite template guidance) | Documentation | `client/package.json`; Vite setup |
| `favicon.svg` | `client/public/favicon.svg` | SVG | Frontend branding | Public favicon copied into build output | Frontend asset | `client/index.html`; `client/dist/favicon.svg` |
| `icons.svg` | `client/public/icons.svg` | SVG | Frontend icons | Public SVG icon collection | Frontend asset | Frontend pages; generated copy in `client/dist/` |
| `apply_mock_translations.mjs` | `client/scripts/apply_mock_translations.mjs` | JavaScript module | Translation maintenance | Existing translation editing/maintenance script | Utility | `client/src/i18n/` |
| `apply_symptom_translations.mjs` | `client/scripts/apply_symptom_translations.mjs` | JavaScript module | Translation maintenance | Existing symptom translation script | Utility | `client/src/i18n/` |
| `apply_te_translations.mjs` | `client/scripts/apply_te_translations.mjs` | JavaScript module | Translation maintenance | Existing Telugu translation script | Utility | `client/src/i18n/te.ts` |
| `apply_translations.mjs` | `client/scripts/apply_translations.mjs` | JavaScript module | Translation maintenance | Existing translation update script | Utility | `client/src/i18n/` |
| `fix_ts_files.mjs` | `client/scripts/fix_ts_files.mjs` | JavaScript module | Maintenance | Existing TypeScript-file maintenance helper | Utility | Client TypeScript files |
| `scratch_translator.mjs` | `client/scripts/scratch_translator.mjs` | JavaScript module | Translation maintenance | Existing scratch translation helper | Utility | Translation packs; inspect before running |

## Client application source

| File name | Complete relative path | File type | Feature/module | Purpose | Category | Related files / dependencies / integration |
|---|---|---|---|---|---|---|
| `App.css` | `client/src/App.css` | CSS | Application shell | App-level stylesheet | Frontend | `client/src/App.tsx`; `client/src/index.css` |
| `App.tsx` | `client/src/App.tsx` | TSX | Routing/application shell | Providers, router, route table, dashboard placeholder, shared shell | Frontend / routing | Feature pages; `client/src/main.tsx`; shared layout |
| `hero.png` | `client/src/assets/hero.png` | PNG | Landing page | Existing landing/hero image asset | Frontend asset | Landing page components |
| `react.svg` | `client/src/assets/react.svg` | SVG | Frontend asset | Existing React SVG asset | Frontend asset | No feature-specific import confirmed |
| `vite.svg` | `client/src/assets/vite.svg` | SVG | Frontend asset | Existing Vite SVG asset | Frontend asset | No feature-specific import confirmed |
| `Footer.tsx` | `client/src/components/layout/Footer.tsx` | TSX | Shared layout | Shared site footer/navigation links | Shared component | `App.tsx`; `client/src/lib/constants.ts`; i18n |
| `Navbar.tsx` | `client/src/components/layout/Navbar.tsx` | TSX | Shared layout | Shared navigation header and language selector | Shared component | `App.tsx`; `LanguageSelector.tsx`; constants/i18n |
| `AnimatedCounter.tsx` | `client/src/components/shared/AnimatedCounter.tsx` | TSX | Shared UI | Animated numeric display | Shared component | Landing and shared presentation |
| `ECGWaveform.tsx` | `client/src/components/shared/ECGWaveform.tsx` | TSX | Shared UI | ECG waveform visual component | Shared component | Health-themed presentation |
| `ErrorBoundary.tsx` | `client/src/components/shared/ErrorBoundary.tsx` | TSX | Application shell | React error boundary | Shared component | `client/src/App.tsx` |
| `FloatingCard.tsx` | `client/src/components/shared/FloatingCard.tsx` | TSX | Shared UI | Reusable floating card visual | Shared component | Landing and feature presentation |
| `LanguageSelector.tsx` | `client/src/components/shared/LanguageSelector.tsx` | TSX | Language UI | Selects the active supported language | Shared component | `LanguageProvider.tsx`; `client/src/types/common.ts` |
| `ParticleCanvas.tsx` | `client/src/components/shared/ParticleCanvas.tsx` | TSX | Shared UI | Canvas-based decorative particles | Shared component | Landing presentation |
| `SectionReveal.tsx` | `client/src/components/shared/SectionReveal.tsx` | TSX | Shared UI | Scroll/reveal presentation wrapper | Shared component | Landing sections |
| `VoiceAssistantOverlay.tsx` | `client/src/components/shared/VoiceAssistantOverlay.tsx` | TSX | Voice assistant | Global voice controls and assistant status | Shared component | Voice store; recognition/synthesis services; `App.tsx` |
| `VoiceSettingsModal.tsx` | `client/src/components/shared/VoiceSettingsModal.tsx` | TSX | Voice assistant | Voice settings UI | Shared component | `VoiceAssistantOverlay.tsx`; voice store |
| `LanguageProvider.tsx` | `client/src/contexts/LanguageProvider.tsx` | TSX | Language/i18n | Provides language state and translation access | Context | `client/src/App.tsx`; `client/src/i18n/`; `useTranslation.ts` |
| `AIAssistantPage.tsx` | `client/src/features/ai-assistant/AIAssistantPage.tsx` | TSX | AI Assistant | Health chat interface, optional voice, nearby-hospital context | Frontend feature | `POST /api/chat`; voice services/store; `server/src/routes/chat.js` |
| `AuthLayout.tsx` | `client/src/features/auth/AuthLayout.tsx` | TSX | Authentication | Shared authentication page layout | Frontend feature | Login/Signup pages |
| `LoginPage.tsx` | `client/src/features/auth/LoginPage.tsx` | TSX | Authentication | Email/Google login UI | Frontend feature | Auth store; Firebase; auth errors |
| `SignupPage.tsx` | `client/src/features/auth/SignupPage.tsx` | TSX | Authentication | Signup UI | Frontend feature | Auth store; Firebase; auth errors |
| `EmergencyCarePage.tsx` | `client/src/features/emergency-care/EmergencyCarePage.tsx` | TSX | Emergency care | Emergency calling, first-aid guides, helplines, hospital link | Frontend feature | `client/src/lib/constants.ts`; nearby hospitals |
| `HealthRecordsPage.tsx` | `client/src/features/health-records/HealthRecordsPage.tsx` | TSX | Health records | Lists/uploads/deletes health records and analyzes document images | Frontend feature | Firestore; Cloudinary; `POST /api/prescription-translator/translate`; speech output |
| `FeaturesShowcase.tsx` | `client/src/features/landing/FeaturesShowcase.tsx` | TSX | Landing page | Landing feature showcase section | Frontend feature | Landing components; routes/constants |
| `HeroSection.tsx` | `client/src/features/landing/HeroSection.tsx` | TSX | Landing page | Landing hero section | Frontend feature | `hero.png`; shared UI |
| `LandingPage.tsx` | `client/src/features/landing/LandingPage.tsx` | TSX | Landing page | Composes landing sections | Frontend feature | Other files in `client/src/features/landing/` |
| `LandingSections.tsx` | `client/src/features/landing/LandingSections.tsx` | TSX | Landing page | Landing page content sections | Frontend feature | `LandingPage.tsx`; shared UI/i18n |
| `WhySection.tsx` | `client/src/features/landing/WhySection.tsx` | TSX | Landing page | Landing rationale/benefits section | Frontend feature | `LandingPage.tsx`; shared UI |
| `MedicineScannerPage.tsx` | `client/src/features/medicine-scanner/MedicineScannerPage.tsx` | TSX | Medicine scan | Camera/file scan, medicine lookup, results and scan metadata | Frontend feature | `/api/medicine/scan`; `/api/medicine/lookup`; Firebase; Cloudinary |
| `NearbyHospitalsPage.tsx` | `client/src/features/nearby-hospitals/NearbyHospitalsPage.tsx` | TSX | Maps/hospitals | Nearby places, map, routes, directions | Frontend feature | Leaflet; OpenStreetMap; Overpass; OSRM; Google Maps links |
| `OnboardingFlow.tsx` | `client/src/features/onboarding/OnboardingFlow.tsx` | TSX | Onboarding | Multi-step profile onboarding flow | Frontend feature | Onboarding/auth stores; `POST /api/onboarding` |
| `PrescriptionTranslatorPage.tsx` | `client/src/features/prescription-translator/PrescriptionTranslatorPage.tsx` | TSX | Prescription scan/translation | Uploads prescription image, shows translation, manages history | Frontend feature | `/api/prescription-translator/translate`; Firestore; Cloudinary |
| `AnalysisResults.tsx` | `client/src/features/symptom-checker/AnalysisResults.tsx` | TSX | Symptom Checker | Assessment results and emergency result UI | Frontend feature | Symptom store/types; nearby hospitals; emergency constants |
| `BodyDiagram.tsx` | `client/src/features/symptom-checker/BodyDiagram.tsx` | TSX | Symptom Checker | Selectable body-region diagram | Frontend feature | Symptom types; translation |
| `QuestionFlow.tsx` | `client/src/features/symptom-checker/QuestionFlow.tsx` | TSX | Symptom Checker | Adaptive questions and spoken answer handling | Frontend feature | `/api/symptom/question`; symptom/voice stores |
| `SeveritySelector.tsx` | `client/src/features/symptom-checker/SeveritySelector.tsx` | TSX | Symptom Checker | Severity input UI | Frontend feature | Symptom types/store; responsive hook |
| `SymptomCheckerPage.tsx` | `client/src/features/symptom-checker/SymptomCheckerPage.tsx` | TSX | Symptom Checker | Orchestrates symptom flow and submits analysis | Frontend feature | `/api/symptom/analyze`; symptom store; components in this feature |
| `index.ts` | `client/src/hooks/index.ts` | TypeScript | Shared hooks | Shared hook exports/implementations | Utility | Feature pages; React/Framer Motion |
| `useTranslation.ts` | `client/src/hooks/useTranslation.ts` | TypeScript | Language/i18n | Hook to consume language context | Utility | `LanguageProvider.tsx`; feature UI |
| `en.ts` | `client/src/i18n/en.ts` | TypeScript | English language pack | English translation values | Localization | `client/src/i18n/index.ts`; translation types |
| `hi.ts` | `client/src/i18n/hi.ts` | TypeScript | Hindi language pack | Hindi translation values | Localization | `client/src/i18n/index.ts`; translation types |
| `index.ts` | `client/src/i18n/index.ts` | TypeScript | Language/i18n | Lazy language loader, cache, fallback, optional API translation | Localization / API integration | Language packs; `POST /api/translate/ui`; API client |
| `kn.ts` | `client/src/i18n/kn.ts` | TypeScript | Kannada language pack | Kannada translation values | Localization | `client/src/i18n/index.ts`; translation types |
| `ml.ts` | `client/src/i18n/ml.ts` | TypeScript | Malayalam language pack | Malayalam translation values | Localization | `client/src/i18n/index.ts`; translation types |
| `ta.ts` | `client/src/i18n/ta.ts` | TypeScript | Tamil language pack | Tamil translation values | Localization | `client/src/i18n/index.ts`; translation types |
| `te.ts` | `client/src/i18n/te.ts` | TypeScript | Telugu language pack | Telugu translation values | Localization | `client/src/i18n/index.ts`; translation types |
| `types.ts` | `client/src/i18n/types.ts` | TypeScript | Language/i18n | Translation-key types | Type definitions | Language packs; translation loader |
| `index.css` | `client/src/index.css` | CSS | Global styles | Global CSS and design tokens | Frontend styling | `client/src/main.tsx`; components/pages |
| `animations.ts` | `client/src/lib/animations.ts` | TypeScript | Shared UI utilities | Shared Framer Motion variants | Utility | Components and feature pages |
| `api.ts` | `client/src/lib/api.ts` | TypeScript | Backend API integration | Axios instance, base URL, Firebase token and language headers | API integration | Firebase auth; all frontend API callers; Vite proxy |
| `cloudinary.ts` | `client/src/lib/cloudinary.ts` | TypeScript | Image/file upload | Browser upload helper and response typing | Integration utility | Medicine scanner; prescription translator; health records |
| `constants.ts` | `client/src/lib/constants.ts` | TypeScript | Shared configuration | Brand, emergency, condition, allergy, navigation, feature constants | Shared utility | Landing/layout; onboarding; emergency UI |
| `firebase.ts` | `client/src/lib/firebase.ts` | TypeScript | Firebase/Firestore | Initializes Firebase app, Auth, Firestore, optional Analytics | Database/config integration | Auth store; health records; medicine/prescription pages |
| `firebaseErrors.ts` | `client/src/lib/firebaseErrors.ts` | TypeScript | Authentication | Maps Firebase auth error codes to UI messages | Utility | Login and Signup pages |
| `SpeechRecognition.ts` | `client/src/lib/voice/SpeechRecognition.ts` | TypeScript | Voice assistant | Browser recognition/audio transcription and option matching | Voice utility / API integration | Voice store; `POST /api/voice/transcribe`; symptom/chat/medicine UI |
| `SpeechSynthesis.ts` | `client/src/lib/voice/SpeechSynthesis.ts` | TypeScript | Voice assistant | Browser text-to-speech playback controls | Voice utility | Voice store; assistant, records, medicine pages |
| `main.tsx` | `client/src/main.tsx` | TSX | Frontend entry | Creates the React root and loads global CSS | Frontend entry point | `App.tsx`; `index.css`; `client/index.html` |
| `authStore.ts` | `client/src/stores/authStore.ts` | TypeScript | Authentication | Zustand auth/profile state and Firebase Auth/Firestore operations | State / database integration | Firebase; auth pages; API client |
| `onboardingStore.ts` | `client/src/stores/onboardingStore.ts` | TypeScript | Onboarding | Zustand multi-step onboarding data/state | State | `OnboardingFlow.tsx`; auth types |
| `symptomStore.ts` | `client/src/stores/symptomStore.ts` | TypeScript | Symptom Checker | Zustand symptom interview and analysis state | State | Symptom pages; symptom types |
| `uiStore.ts` | `client/src/stores/uiStore.ts` | TypeScript | Shared UI | Zustand state for menu, emergency flag, online status, scrolling | State | Shared components/features |
| `voiceStore.ts` | `client/src/stores/voiceStore.ts` | TypeScript | Voice assistant | Zustand voice state, transcript, and user preferences | State | Voice UI and recognition/synthesis services |
| `auth.ts` | `client/src/types/auth.ts` | TypeScript | Authentication/onboarding | Auth/profile/onboarding data types | Type definitions | Auth and onboarding stores/pages |
| `common.ts` | `client/src/types/common.ts` | TypeScript | Shared types | User, language, and common feature types/helpers | Type definitions | Firebase/auth; language; feature pages |
| `emergency.ts` | `client/src/types/emergency.ts` | TypeScript | Emergency care | Emergency feature types | Type definitions | Emergency UI/backend response consumers |
| `medicine.ts` | `client/src/types/medicine.ts` | TypeScript | Medicine scan | Medicine and interaction result types | Type definitions | Medicine scanner and API results |
| `prescriptionTranslator.ts` | `client/src/types/prescriptionTranslator.ts` | TypeScript | Prescription translation | Translation/result/history types | Type definitions | Prescription translator page |
| `symptom.ts` | `client/src/types/symptom.ts` | TypeScript | Symptom Checker | Body regions, questions, severity, and analysis types | Type definitions | Symptom UI/store/API |
| `test-browser.mjs` | `client/test-browser.mjs` | JavaScript module | Frontend diagnostics | Existing browser test/diagnostic script | Test/utility | Client runtime; inspect script before use |
| `test-dom.mjs` | `client/test-dom.mjs` | JavaScript module | Frontend diagnostics | Existing DOM test/diagnostic script | Test/utility | Client runtime; inspect script before use |
| `test-dom2.mjs` | `client/test-dom2.mjs` | JavaScript module | Frontend diagnostics | Existing DOM test/diagnostic script | Test/utility | Client runtime; inspect script before use |
| `tsconfig.app.json` | `client/tsconfig.app.json` | JSON | TypeScript configuration | App TypeScript compiler settings | Configuration | `client/tsconfig.json`; frontend TS/TSX |
| `tsconfig.json` | `client/tsconfig.json` | JSON | TypeScript configuration | Root TypeScript project references/settings | Configuration | App and node TypeScript configs |
| `tsconfig.node.json` | `client/tsconfig.node.json` | JSON | TypeScript configuration | Node/tooling TypeScript settings | Configuration | `vite.config.ts`; `client/tsconfig.json` |
| `vite.config.ts` | `client/vite.config.ts` | TypeScript | Frontend build/dev server | Vite plugins, `@` alias, port 5173, `/api` proxy | Configuration | `client/package.json`; `client/src/`; backend port 3001 |

## Backend, deployment, database, and remaining files

| File name | Complete relative path | File type | Feature/module | Purpose | Category | Related files / dependencies / integration |
|---|---|---|---|---|---|---|
| `.firebaserc` | `deployment/firebase/.firebaserc` | JSON-like Firebase config | Firebase deployment | Firebase project alias config for deployment directory | Configuration | `deployment/firebase/firebase.json` |
| `firebase.json` | `deployment/firebase/firebase.json` | JSON | Firebase deployment | Points Firebase CLI at Firestore/Storage rules and indexes | Configuration | `server/firebase/firestore.rules`; `firestore.indexes.json`; `storage.rules` |
| `render.yaml` | `deployment/render/render.yaml` | YAML | Backend deployment | Additional Render service configuration | Configuration | `server/`; root `render.yaml` |
| `deployment.md` | `docs/deployment.md` | Markdown | Deployment | Existing local run and hosting/deploy guide | Documentation | Root/client Firebase configs; Render; client/server manifests |
| `.env` | `server/.env` | Environment file | Backend configuration | Local backend variables; values intentionally omitted | Configuration / sensitive local config | `server/.env.example`; `server/src/index.js`; AI and service integrations |
| `.env.example` | `server/.env.example` | Environment template | Backend configuration | Backend variable names/placeholders | Configuration | `server/.env`; `server/package.json` |
| `.env.production` | `server/.env.production` | Environment file | Backend production configuration | Production backend variables; values intentionally omitted | Configuration / sensitive local config | Render/Firebase Functions; backend services |
| `.env.template` | `server/.env.template` | Environment template | Backend configuration | Alternate backend environment template | Configuration | `server/.env`; AI/Firebase/provider configuration |
| `firestore.indexes.json` | `server/firebase/firestore.indexes.json` | JSON | Firestore | Firestore composite index definitions | Database configuration | `deployment/firebase/firebase.json`; Firestore query collections |
| `firestore.rules` | `server/firebase/firestore.rules` | Firebase rules | Firestore | Firestore access rules | Database/security configuration | `client/src/lib/firebase.ts`; `deployment/firebase/firebase.json` |
| `storage.rules` | `server/firebase/storage.rules` | Firebase rules | Firebase Storage | Storage access rules | Database/security configuration | `deployment/firebase/firebase.json`; Firebase Storage |
| `package-lock.json` | `server/package-lock.json` | npm lockfile | Backend dependencies | Exact npm dependency resolution | Configuration / dependency manifest | `server/package.json` |
| `package.json` | `server/package.json` | JSON manifest | Backend | Node 20 engine, Express dependencies, start/dev scripts | Configuration / dependencies | `server/src/index.js`; backend routes/services |
| `index.js` | `server/src/index.js` | JavaScript module | Backend API | Express setup, middleware, API mounts, Firebase Functions export, local/Render listener | Backend entry point | All files in `server/src/routes/`; `groqService.js`; Firebase Functions |
| `chat.js` | `server/src/routes/chat.js` | JavaScript module | AI Assistant / chat | `POST /api/chat` conversation endpoint | Backend API | `groqService.js`; `voiceSession.js`; frontend assistant |
| `emergency.js` | `server/src/routes/emergency.js` | JavaScript module | Emergency assessment | `POST /api/emergency/check` AI risk assessment | Backend API | `groqService.js`; emergency prompt |
| `factcheck.js` | `server/src/routes/factcheck.js` | JavaScript module | Health fact check | `POST /api/factcheck` health-claim endpoint | Backend API | `groqService.js`; fact-check prompt |
| `lab.js` | `server/src/routes/lab.js` | JavaScript module | Health records/lab analysis | `POST /api/health-records/analyze-lab` endpoint | Backend API | `groqService.js`; lab prompt |
| `medicine.js` | `server/src/routes/medicine.js` | JavaScript module | Medicine scan | Scan, lookup, and interaction endpoints under `/api/medicine` | Backend API | `imageInput.js`; `groqService.js`; frontend medicine scanner |
| `onboarding.js` | `server/src/routes/onboarding.js` | JavaScript module | Onboarding | `POST /api/onboarding` input validation/acknowledgment | Backend API | Onboarding frontend; mounted in `index.js` |
| `prescription.js` | `server/src/routes/prescription.js` | JavaScript module | Prescription translation | `POST /api/prescription/translate` image/text translation endpoint | Backend API | `imageInput.js`; `groqService.js`; no current frontend caller found |
| `prescriptionTranslator.js` | `server/src/routes/prescriptionTranslator.js` | JavaScript module | Prescription scan/translation | `POST /api/prescription-translator/translate` image-analysis pipeline | Backend API | `imageInput.js`; `groqService.js`; prescription/records frontend |
| `symptom.js` | `server/src/routes/symptom.js` | JavaScript module | Symptom Checker | Question, analyze, and validate endpoints under `/api/symptom` | Backend API | `groqService.js`; symptom frontend |
| `translate.js` | `server/src/routes/translate.js` | JavaScript module | UI language translation | `POST /api/translate/ui` dynamic translation endpoint | Backend API | `groqService.js`; `client/src/i18n/index.ts` |
| `voice.js` | `server/src/routes/voice.js` | JavaScript module | Voice phrase mapping | `POST /api/voice/map` medical phrase mapping endpoint | Backend API | `groqService.js`; no current frontend caller found |
| `voiceTranscription.js` | `server/src/routes/voiceTranscription.js` | JavaScript module | Speech recognition/transcription | `POST /api/voice/transcribe` audio upload route | Backend API | `speechService.js`; client `SpeechRecognition.ts` |
| `grokService.js` | `server/src/services/grokService.js` | JavaScript module | AI provider service | xAI/Grok client and prompt definitions | Backend service | Uses OpenAI-compatible client; not imported by current route modules |
| `groqService.js` | `server/src/services/groqService.js` | JavaScript module | Shared AI processing | Groq text, vision, chat, and transcription helpers plus prompts | Backend service | Imported by current routes and `speechService.js` |
| `imageInput.js` | `server/src/services/imageInput.js` | JavaScript module | Image validation | Validates image base64, size, detected MIME type, and supplied MIME type | Backend utility | Medicine and prescription routes; `server/test/imageInput.test.js` |
| `speechService.js` | `server/src/services/speechService.js` | JavaScript module | Speech transcription | Wraps audio file transcription and temporary-file cleanup | Backend service | `voiceTranscription.js`; `groqService.js` |
| `ttsService.js` | `server/src/services/ttsService.js` | JavaScript module | Text-to-speech | Backend TTS placeholder; actual synthesis is client-side | Backend service | Client `SpeechSynthesis.ts` |
| `voiceSession.js` | `server/src/services/voiceSession.js` | JavaScript module | Voice chat | Applies concise voice-response instructions to chat prompt | Backend service | `chat.js`; AI Assistant |
| `imageInput.test.js` | `server/test/imageInput.test.js` | JavaScript test | Image validation | Tests accepted/rejected image payloads and size limit | Test | `server/src/services/imageInput.js`; Node test runner |
| `vision_debug.log` | `server/vision_debug.log` | Log | Backend diagnostics | Existing diagnostic log file | Diagnostic/generated | Not loaded by the current application entry point |
| `schema.sql` | `supabase/schema.sql` | SQL | Database schema reference | PostgreSQL tables, triggers, and RLS policy definitions | Database | Supabase schema only; no application Supabase client integration found |

## Environment and integration reference (names only)

The project has local and template environment files at `.env`, `client/.env*`, and `server/.env*`. This mapping deliberately does not include values. The code/config references include `VITE_API_URL`, `VITE_FIREBASE_*`, `VITE_CLOUDINARY_*`, `PORT`, `CLIENT_URL`, `NODE_ENV`, `GROQ_API_KEY`, and `GROQ_MODEL`, plus additional provider/service variables represented in the existing templates. Use the actual template file for the exact variable names required by a local setup; keep secrets in the local environment or deployment secret manager.

## API endpoint cross-reference

The backend mount table in `server/src/index.js` exposes the following route families. The route implementation files are listed above; entries marked **backend route only** had no corresponding request found in current frontend source.

| Endpoint | Implemented in | Current frontend caller |
|---|---|---|
| `GET /api/health` | `server/src/index.js` | Backend health check; no frontend caller found |
| `POST /api/symptom/question` | `server/src/routes/symptom.js` | `client/src/features/symptom-checker/QuestionFlow.tsx` |
| `POST /api/symptom/analyze` | `server/src/routes/symptom.js` | `client/src/features/symptom-checker/SymptomCheckerPage.tsx` |
| `POST /api/symptom/validate` | `server/src/routes/symptom.js` | Backend route only |
| `POST /api/medicine/scan` | `server/src/routes/medicine.js` | `client/src/features/medicine-scanner/MedicineScannerPage.tsx` |
| `POST /api/medicine/lookup` | `server/src/routes/medicine.js` | `client/src/features/medicine-scanner/MedicineScannerPage.tsx` |
| `POST /api/medicine/interactions` | `server/src/routes/medicine.js` | Backend route only |
| `POST /api/prescription/translate` | `server/src/routes/prescription.js` | Backend route only |
| `POST /api/prescription-translator/translate` | `server/src/routes/prescriptionTranslator.js` | Prescription translator and health records pages |
| `POST /api/factcheck` | `server/src/routes/factcheck.js` | Backend route only |
| `POST /api/chat` | `server/src/routes/chat.js` | `client/src/features/ai-assistant/AIAssistantPage.tsx` |
| `POST /api/voice/map` | `server/src/routes/voice.js` | Backend route only |
| `POST /api/voice/transcribe` | `server/src/routes/voiceTranscription.js` | `client/src/lib/voice/SpeechRecognition.ts` |
| `POST /api/health-records/analyze-lab` | `server/src/routes/lab.js` | Backend route only |
| `POST /api/emergency/check` | `server/src/routes/emergency.js` | Backend route only |
| `POST /api/onboarding` | `server/src/routes/onboarding.js` | `client/src/features/onboarding/OnboardingFlow.tsx` |
| `POST /api/translate/ui` | `server/src/routes/translate.js` | `client/src/i18n/index.ts` |
