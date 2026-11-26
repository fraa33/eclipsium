<p align="center">
  <img src="https://github.com/user-attachments/assets/b8a90d9d-1d2d-4ff4-9caa-d597dac354d9" width="300">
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
* 🤖 **AI Coach:** Chat 100% offline with an AI trained to answer questions about workouts, progress, nutrition, and recovery.
* 🔒 **Security & Freedom:** Data shielded by AES-256 encryption via iOS Keychain/Android Keystore. Full ownership with JSON export.

---
The current implementation is an Expo starter screen. The features above describe the planned app.

## Development

Use Node.js 22.13+, 24.3+, or 26+ (with npm).

```sh
npm ci
npm start
```

Press `w` to open the web app, `a` for an Android emulator, or `i` for an iOS simulator on macOS. For a compatible Expo Go client, scan the QR code. Run `npm run web` to start directly in web mode.

```sh
npm run typecheck
```

The startup entry is `src/index.ts`; the first screen lives in `src/App.tsx`.

## Planned project structure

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
