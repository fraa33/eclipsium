# Known limitations

This list distinguishes current implementation limits from features that still need device testing.

| Area | Current limitation | Practical implication |
| --- | --- | --- |
| Coach | Keyword-matched, templated responses | It cannot provide general language-model reasoning or reliably answer arbitrary questions. |
| Workout volume | Completed sets are multiplied by a fixed estimate | The chart is not actual lifted tonnage based on reps and weight. |
| Weekly volume | Stored as seven weekday buckets without a week identifier | Old values can carry into a later week. |
| Streak | Updated when a workout is recorded | An expired streak may still appear until another workout is recorded. |
| Export | Selected state fields are shared as JSON | Not a complete restorable backup. |
| Web | Native SecureStore-based persistence is not verified in browser builds | Do not rely on the browser for durable encrypted storage. |
| Validation | Native integration and full application checks need to be run on supported devices | Published changes alone do not demonstrate runtime correctness. |

Potential improvements should preserve existing user data. In particular, changing the volume data model or streak display should account for persisted state from older versions.

For a reproducible testing procedure, see [Testing](TESTING.md). For private security reports, see [Security](../SECURITY.md).
