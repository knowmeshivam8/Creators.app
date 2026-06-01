# CreatorOS — 2-Day Hackathon Sprint Plan

This sprint plan is designed for a high-intensity **48-hour hackathon** to build and demo **CreatorOS**—your AI-powered digital twin for social media. 

The plan is divided into two distinct roles:
1. **App Developer** (React Native / Expo)
2. **Backend & AI Engineer** (Node.js / Express / Claude API / PostgreSQL)

---

## 🎯 Hackathon Objective
Deliver a bulletproof, high-fidelity **60-second live demo flow**:
1. **Onboarding & Analysis**: Show 3 of a creator's real past Instagram posts being analyzed to construct their "Voice Mirror" profile.
2. **Content Generation**: Enter a simple prompt (e.g., *"morning routine for my fitness audience"*) and output 3 highly-personalized captions/scripts.
3. **Trend Radar**: Detect a trending audio or topic (e.g., *"sunset aesthetic" +340%*) and generate content for it with a single tap.
4. **Engagement & Leads**: View a unified inbox showing 3 auto-identified high-intent leads extracted from comments/DMs with suggested replies.
5. **iQOO Office Kit**: Show a wireframe or simple split-screen layout simulating the large screen content calendar.

---

## 📅 Day 1: Foundation & Frontend UI (Hours 0 – 24)

### 📱 App Developer (React Native / Expo)
**Focus:** Build all screens, navigation, layout styling, and local state management with dummy data.

| Timeframe | Milestone / Goal | Detailed Tasks |
| :--- | :--- | :--- |
| **08:00 - 11:00**<br>(Hours 0-3) | **Project Setup & Design System** | <ul><li>Initialize Expo project (`npx create-expo-app`) with TypeScript.</li><li>Set up routing with Expo Router or React Navigation.</li><li>Install NativeWind (Tailwind CSS) or React Native Paper.</li><li>Define the color palette in code (Dark premium slate, neon cyan/purple accents to fit the iQOO aesthetic).</li></ul> |
| **11:00 - 14:00**<br>(Hours 3-6) | **Onboarding & Voice Mirror UI** | <ul><li>Build **Welcome screen** with social account connection simulation buttons (Instagram, YouTube, X).</li><li>Build **Voice Learning progress screen** containing a clean analysis progress bar and animated scanning effect.</li><li>Create the **Calibration screen** where the user rates 3 sample posts generated from their voice profile.</li></ul> |
| **14:00 - 18:00**<br>(Hours 6-10) | **Home & Content Draft Engine UI** | <ul><li>Design **Home Dashboard** displaying the status of the Digital Twin (e.g., *"Twin is active — trained on 92 posts"*).</li><li>Build **Draft Engine screen** featuring:<ul><li>Input text box for user prompts (e.g. *“morning routine”*).</li><li>Tabbed layout to switch between platforms (Instagram, Shorts, X, LinkedIn).</li><li>Card layout showing 3 generated variations with predicted engagement scores.</li></ul></li></ul> |
| **18:00 - 21:00**<br>(Hours 10-13) | **Trend Radar & Engagement UI** | <ul><li>Build **Trend Radar screen** displaying trending audios/topics with velocity badges (e.g., `+340%`).</li><li>Create the **Engagement Inbox UI** separating DMs and comments.</li><li>Build the **Lead Identifier CRM view** showcasing scored leads (1-10) with intent tags (e.g., `Purchase Intent`, `Collab Enquiry`).</li></ul> |
| **21:00 - Midnight**<br>(Hours 13-16) | **Office Kit Wireframe & Local Storage** | <ul><li>Build a dedicated screen layout representing the **iQOO Office Kit** multi-column dashboard (Calendar view, Draft preview side-by-side).</li><li>Integrate state management (e.g., Context API or Zustand) to hold mock states.</li></ul> |
| **Midnight - Late**<br>(Hours 16-24) | **First Mock Integration Run** | <ul><li>Tie all screens together into a seamless clickable prototype.</li><li>Test performance on an Android emulator or physical device.</li></ul> |

---

### 💻 Backend & AI Engineer (You)
**Focus:** Database schema, Express server, Claude API prompt engineering, and the core Voice Mirror analysis engine.

| Timeframe | Milestone / Goal | Detailed Tasks |
| :--- | :--- | :--- |
| **08:00 - 11:00**<br>(Hours 0-3) | **Server & Database Setup** | <ul><li>Initialize Node.js + Express + TypeScript project.</li><li>Spin up PostgreSQL database (local or hosted e.g., Neon/Supabase).</li><li>Set up database connection using Prisma or pg-client.</li><li>Define schemas for: `users`, `creator_voice_profiles` (JSON), `posts` (scraped/mock), `leads`.</li></ul> |
| **11:00 - 14:00**<br>(Hours 3-6) | **Claude AI Client & Voice Mirror Engine** | <ul><li>Set up Anthropic Claude API client.</li><li>Design the **Voice Analyzer prompt**: creates a structured JSON profile describing a creator's style (sentence length, emoji density, CTA style, vocabulary, tone) from a list of past posts.</li><li>Implement `/api/voice/analyze` endpoint.</li></ul> |
| **14:00 - 18:00**<br>(Hours 6-10) | **Content Draft Engine API** | <ul><li>Create the `/api/generate` endpoint.</li><li>Implement the prompt injection system: merges the generated **Voice Profile JSON** and the user's brief into the system prompt for Claude to write customized text drafts.</li><li>Return 3 variants of the content (Instagram Caption, YouTube Shorts Script, X Thread).</li></ul> |
| **18:00 - 21:00**<br>(Hours 10-13) | **Trend Radar & Lead API** | <ul><li>Create `/api/trends` endpoint to fetch trending topics and audios (pre-scraped or populated with high-quality mock data of current trends).</li><li>Build `/api/leads` and `/api/inbox` endpoints.</li><li>Write a prompt for Claude to parse comment text, categorize intent (FAQ, Collab, Purchase, Spam), and draft automated responses.</li></ul> |
| **21:00 - Midnight**<br>(Hours 13-16) | **Mock Data Seed & Testing** | <ul><li>Seed PostgreSQL with realistic mock posts of popular creators (for the demo) and mock comments containing hidden leads.</li><li>Thoroughly test endpoints using Postman / Thunder Client.</li></ul> |
| **Midnight - Late**<br>(Hours 16-24) | **API Documentation & Deployment** | <ul><li>Create a simple API document (endpoints, request/response payloads) for the App Developer.</li><li>Deploy backend to a public hosting platform (e.g., Render, Railway) or set up `ngrok` for early frontend communication.</li></ul> |

---

## 📅 Day 2: Integration, Polish & Rehearsal (Hours 24 – 48)

### 📱 App Developer (React Native / Expo)
**Focus:** Connect frontend screens to the backend APIs, fix styling quirks, polish animations, and build the APK.

| Timeframe | Milestone / Goal | Detailed Tasks |
| :--- | :--- | :--- |
| **09:00 - 13:00**<br>(Hours 25-29) | **API Integration Phase 1** | <ul><li>Replace local dummy state in **Onboarding** and **Voice Mirror** with actual HTTP requests to `/api/voice/analyze`.</li><li>Connect the **Content Draft Engine** to the `/api/generate` endpoint and load live AI streaming text if possible, or support a clean loading indicator.</li></ul> |
| **13:00 - 17:00**<br>(Hours 29-33) | **API Integration Phase 2** | <ul><li>Connect the **Trend Radar** and **Engagement Inbox** to `/api/trends` and `/api/leads`.</li><li>Hook up the action buttons (e.g., *"Draft post for this trend"* or *"Send AI reply"*) to execute backend actions.</li></ul> |
| **17:00 - 20:00**<br>(Hours 33-36) | **UI/UX Polish & Transitions** | <ul><li>Implement high-quality micro-interactions: card swipe transitions, pulse animations for trend alerts, and satisfying success checks.</li><li>Adjust fonts, padding, and alignments to look extremely premium (using Google Fonts like *Inter* or *Outfit*).</li></ul> |
| **20:00 - 22:00**<br>(Hours 36-38) | **Office Kit Showcase Setup** | <ul><li>Optimize the App for large screen layout simulation or implement simple cast-to-screen CSS optimizations.</li></ul> |
| **22:00 - Late**<br>(Hours 38-48) | **APK Packaging & Verification** | <ul><li>Run `eas build --platform android` to generate an installable APK.</li><li>Sideload the APK onto an Android device (iQOO if available) to verify layout rendering, hardware responsiveness, and native behaviors.</li></ul> |

---

### 💻 Backend & AI Engineer (You)
**Focus:** Fine-tune AI outputs, optimize latency, configure caching, and support integration bugs.

| Timeframe | Milestone / Goal | Detailed Tasks |
| :--- | :--- | :--- |
| **09:00 - 13:00**<br>(Hours 25-29) | **AI Output Calibration** | <ul><li>Refine Claude system prompts based on frontend test results. Ensure the generated captions sound organic and not repetitive.</li><li>Verify that the voice analyzer extracts nuances like *“uses many exclamation marks”* or *“ends with a question”* and that the generator reflects these.</li></ul> |
| **13:00 - 17:00**<br>(Hours 29-33) | **Latency Optimization & Caching** | <ul><li>Integrate Redis caching for trend data to avoid unnecessary scraping or third-party rate limits.</li><li>Optimize database queries for fast loading of inbox items.</li><li>Add logging to monitor API requests.</li></ul> |
| **17:00 - 20:00**<br>(Hours 33-36) | **Integration Support** | <ul><li>Debug CORS issues, payload mismatches, and parsing errors side-by-side with the App Developer.</li><li>Ensure smooth error handling in case the Claude API rate limit is reached during testing.</li></ul> |
| **20:00 - 22:00**<br>(Hours 36-38) | **Seed Production Database** | <ul><li>Clear out dev junk and set up clean, realistic demo accounts with high-quality content.</li><li>Ensure the database state is ready for the demo run.</li></ul> |
| **22:00 - Late**<br>(Hours 38-48) | **Pitch Deck & Demo Support** | <ul><li>Prepare technical architecture diagrams for the presentation slide deck.</li><li>Participate in end-to-end dry runs of the demo to ensure zero-lag workflows.</li></ul> |

---

## 🤝 Collaborative Milestones & Checkpoints

### 📌 Checkpoint 1: Hour 12 (Day 1 - 20:00)
- **Goal:** Static UI screens finalized on the app side; main backend API endpoints (`/analyze` and `/generate`) working via Postman.
- **Action:** Backend developer shares sample payload JSONs with the App developer to ensure keys match.

### 📌 Checkpoint 2: Hour 24 (Day 2 - 09:00)
- **Goal:** Backend is deployed and accessible via HTTPS. Database seeded. The frontend is ready to swap local mocks with network fetches.

### 📌 Checkpoint 3: Hour 36 (Day 2 - 20:00)
- **Goal:** Integration complete. End-to-end user flow is fully functional from onboarding → content generation → lead viewing.
- **Action:** Conduct the first complete mock demo run. Note down latency times and visual hitches.

### 📌 Checkpoint 4: Hour 44 (Day 2 - 04:00)
- **Goal:** APK built successfully. App sideloaded and fully verified on target devices. Slides ready.

---

## ⚡ Hackathon Shortcuts & Mitigations
Since a hackathon is about showing the **"magic moment"**, use these strategies to mitigate high-risk items:

1. **Live Social Media APIs (Risk: High)**
   - *Shortcut:* Avoid live OAuth and write access to Instagram/YouTube for the demo.
   - *Mitigation:* Hardcode a realistic set of posts/comments in your database. Simulate the "connect account" button to immediately pull these seeded posts.
2. **Claude API Latency (Risk: Medium)**
   - *Shortcut:* AI calls can take 3-5 seconds.
   - *Mitigation:* Implement a sleek typing simulator / skeleton loading state in the mobile UI. Pre-warm or cache standard prompts if possible, or stream the token response.
3. **Trend Radar Scrapers (Risk: High)**
   - *Shortcut:* Building live Instagram/TikTok trend scrapers is complex and prone to blocks.
   - *Mitigation:* Create a backend script that pulls from pre-selected feeds or serves static, curated "trending" JSON. Focus on showing how the app *handles* trends rather than real-time search.
