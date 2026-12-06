# Security reporting

If you suspect a vulnerability in Eclipsium, contact the maintainer privately at the address listed in the [README](README.md), rather than posting exploit details or personal data in a public issue.

Please include:

- The affected app version, platform and source commit, if available.
- A description of the affected component and potential impact.
- Minimal reproduction steps using synthetic data.
- Any proposed mitigation or workaround, if known.

Never send real encryption keys, recovery material, complete storage dumps, or a real user's fitness profile. Redact logs and screenshots.

## Storage considerations

Native persistence currently uses encrypted AsyncStorage values and a key kept in Expo SecureStore. This is not a guarantee against access on a compromised or unlocked device. Browser persistence is not verified. Exported JSON is readable outside the app and should be treated as sensitive.

Do not test vulnerabilities against another person's device or data without permission. There is no published response-time guarantee or formal security support schedule.
