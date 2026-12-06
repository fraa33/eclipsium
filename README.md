<p align="center">
  <img src="https://github.com/user-attachments/assets/b8a90d9d-1d2d-4ff4-9caa-d597dac354d9" alt="Eclipsium logo" width="300">
</p>

<h1 align="center">eclipsium</h1>

<p align="center">
  <strong>The Ultimate Offline-First Fitness Tracker</strong>
</p>

---

🌑 **Eclipsium** is a privacy-focused, offline-first personal fitness tracker built for iOS, Android, and web. No accounts or cloud sync are required for local tracking. Installation and development may require an internet connection.

💪 **Key Features:**
* 📊 **Dashboard:** Streaks, progress rings, weekly volume charts and local coach suggestions.
* 📈 **Progress Tracking:** Log weight, body fat, muscle mass, and 6 key body measurements with selectable chart periods.
* 🏋️ **Workout Builder:** Create custom routines by muscle groups. Active session mode with rest timers and haptic feedback.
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

### Application checks (master)

```sh
npm run typecheck
```

Run the streak logic self-check with Node.js 22.6+ (Node 22 LTS recommended):

```sh
npm run test:streak
```

## Documentation

On the default branch, run `python scripts/check_docs.py` to validate relative documentation links. See [Contributing](CONTRIBUTING.md#checking-documentation) for the checker tests and requirements.

- [Contributing](CONTRIBUTING.md) — branch selection and contribution workflow.
- [Testing](docs/TESTING.md) — automated checks and manual regression cases.
- [Troubleshooting](docs/TROUBLESHOOTING.md) — installation, connectivity and storage issues.
- [Architecture](docs/ARCHITECTURE.md) — stores, state ownership and persistence.
- [Data export](docs/DATA-EXPORT.md) — exported fields and privacy precautions.
- [Known limitations](docs/KNOWN-LIMITATIONS.md) — prototype behavior and outstanding verification.
- [Security](SECURITY.md) — private vulnerability reporting.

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

## License

See the [MIT license](LICENSE).
