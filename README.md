<p align="center">
  <img src="https://github.com/user-attachments/assets/b8a90d9d-1d2d-4ff4-9caa-d597dac354d9" alt="Eclipsium logo" width="300">
</p>

<h1 align="center">eclipsium</h1>

<p align="center">
  <strong>The Ultimate Offline-First Fitness Tracker</strong>
</p>

---

🌑 **Eclipsium** is a privacy-focused, offline-first personal fitness tracker built for iOS, Android, and web. No accounts, no cloud sync, and zero internet required — your data stays entirely on your device.

💪 **Key Features:**
* 📊 **Dashboard:** Streaks, progress rings, 7-day volume charts, and instant AI insights.
* 📈 **Progress Tracking:** Log weight, body fat, muscle mass, and 6 key body measurements with 1-year timeline charts.
* 🏋️ **Workout Builder:** Create custom routines by muscle groups. Active session mode with precise rest timers and haptic feedback.
* 🤖 **AI Coach:** The current offline coach uses keyword-based, templated replies and local profile/progress data; it does not run a trained language model.
* 🔒 **Security & Freedom:** Native storage encrypts persisted values with AES and keeps the key in Expo SecureStore (iOS Keychain / Android Keystore). Web persistence is not verified. JSON exports contain readable personal data: share them only with trusted recipients.

---
⚠️ **WARNING:** The app is in v1.0.0 (some features are in beta). If you find any bugs, please write an email to: francyx613@gmail.com

## Getting started

### Requirements

- A current Node.js 22 LTS release with npm (the streak self-check requires Node.js 22.6 or newer).
- Expo Go on a physical phone, or an iOS Simulator / Android Emulator

### Installation

The application source currently lives on [`master`](https://github.com/fraa33/eclipsium/tree/master), not `main`.

```sh
git clone --branch master https://github.com/fraa33/eclipsium.git
cd eclipsium
npm ci
npm start
```

After Expo starts, scan the QR code on a physical device, press `i` for the iOS Simulator (macOS with Xcode), `a` for Android Emulator, or `w` for the browser. The browser build is useful for UI checks, but native encrypted storage should be verified on a device.

### Useful commands

```sh
npm run typecheck
```

Run the streak logic self-check with Node.js 22.6+ (Node 22 LTS recommended):

```sh
npm run test:streak
```

## Project structure

```text
  src/
  +-- app/
  |   +-- (tabs)/        Main screens: Dashboard, Progress, Workout, Profile
  |   +-- onboarding/    First-run flow (5 steps)
  |   +-- ai-coach.tsx   AI Coach modal
  |   +-- _layout.tsx    Root layout, onboarding/tab gating
  +-- components/
  |   +-- ui/            Reusable primitives: Button, Card, BottomSheet, ProgressRing...
  |   +-- layout/        ScreenWrapper, Header, TabBar
  |   +-- charts/        Data-agnostic charts: LineChart, BarChart, Sparkline, Heatmap
  +-- store/             Zustand stores by domain: user, stats, workout, ai
  +-- constants/         Design system (theme.ts), animations, exercise database
  +-- hooks/             Shared hooks: useTheme, useHaptics, useAnimatedEntry
  +-- utils/             Utilities: encrypted-storage.ts
```
