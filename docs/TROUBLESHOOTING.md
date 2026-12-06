# Troubleshooting

## npm cannot find package.json

The default branch contains documentation. Check that the checkout is on the application branch:

```sh
git branch --show-current
git status
```

If you have no uncommitted changes, switch to `master`, or clone it into a fresh directory as described in the [README](../README.md).

## Dependencies or Metro cache are stale

Use a supported Node version, then run these commands from the application root:

```sh
npm ci
npx expo start --clear
```

Check Expo's reported compatibility warnings before changing dependency versions. Do not delete the lockfile as a first troubleshooting step.

## A phone cannot connect to the development server

Check that the phone and computer can communicate on the same network, that Expo Go supports the project's SDK, and that the development server is running. Guest Wi-Fi and local firewall rules may block the connection.

## Native data does not persist in a browser preview

The app's storage adapter relies on Expo SecureStore; browser persistence is not verified. Test native persistence on Android or iOS. Do not clear storage or reinstall before preserving any important data.

## A problem persists

Record the branch, commit (`git rev-parse HEAD`), Node version, platform, exact error and reproduction steps. Use synthetic data and redact personal details before opening an issue. For potential vulnerabilities, follow [private reporting guidance](../SECURITY.md).
