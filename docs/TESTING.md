# Regression testing

Run application checks from the [source branch](https://github.com/fraa33/eclipsium/tree/master), not the documentation branch.

```sh
npm ci
npm run typecheck
npm run test:streak
```

The streak self-check requires a recent Node.js 22 release. To exercise local calendar logic in different timezones on a POSIX shell:

```sh
TZ=Europe/Rome npm run test:streak
TZ=America/Los_Angeles npm run test:streak
TZ=UTC npm run test:streak
```

In PowerShell, set the timezone for the current process and remove it when finished:

```powershell
$env:TZ = 'Europe/Rome'
npm run test:streak
$env:TZ = 'America/Los_Angeles'
npm run test:streak
$env:TZ = 'UTC'
npm run test:streak
Remove-Item Env:TZ
```

For documentation-only changes on `main`, follow the [documentation checks](../CONTRIBUTING.md#checking-documentation) instead. They do not execute the Expo application.

## Manual checks (use a disposable profile)

| Area | Procedure | Expected behavior |
| --- | --- | --- |
| First launch | Finish onboarding, close and reopen the native app | Profile remains available |
| Routine builder | Create a routine, reopen the creation form, duplicate the routine | New form is empty; duplicate has its own identity |
| Session | Complete a set, dismiss the rest timer, complete another set | Timer starts afresh |
| Rest timer | Background the app briefly and return; extend the timer | Remaining time reflects elapsed time |
| Streak | Complete two nonempty sessions on the same local date | Workout count increases twice; streak increases at most once |
| Measurements | Enter decimal commas, negative values and body fat above 100 | Valid decimals are accepted; invalid values cannot be saved |
| Charts | Select a period with no measurements | No crash |
| Coach | Submit a message and reset the profile before its reply | Old reply does not appear in the reset conversation |
| Persistence | Save several changes on a fresh native install, then relaunch | Previously saved data remains readable |

Repeat relevant checks on Android and iOS. Browser UI checks do not substitute for native SecureStore testing. Record platform, app commit, exact commands and pass/fail results; this checklist is not itself evidence that tests passed.
