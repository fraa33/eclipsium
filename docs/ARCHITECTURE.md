# Application architecture

The source is on [master](https://github.com/fraa33/eclipsium/tree/master); this document lives on the public documentation branch.

## State ownership

| Store | Responsibility | Persistence |
| --- | --- | --- |
| `src/store/userStore.ts` | Profile, onboarding, preferences, workout count and streak | Encrypted native storage adapter |
| `src/store/workoutStore.ts` | Routines, active session and weekly volume | Encrypted native storage adapter |
| `src/store/statsStore.ts` | Measurement entries and body measurement history | Encrypted native storage adapter |
| `src/store/aiStore.ts` | Coach messages and pending replies | In-memory state |

Screens under `src/app` consume these Zustand stores. Shared charts and controls live under `src/components`; exercise definitions, design tokens and animations live under `src/constants`.

## Important flows

- Finishing a workout session with completed sets updates workout volume and calls the user store to record a workout.
- Streak calculations use the device's local calendar date. Pure date helpers live in `src/store/streak.ts`.
- Measurement filters operate on dated records. BMI display depends on available weight and height.
- The coach reads profile and measurement state to produce templated responses; it does not call a remote model.
- The native storage adapter encrypts persisted values and retrieves its key from SecureStore. Do not change the key identifier or persistence names without planning compatibility with existing installs.

When adding a feature, keep domain updates in the owning store and presentation logic in screens or components. Test storage changes against both a fresh install and existing synthetic data.
