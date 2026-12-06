# Exporting your data

The profile screen offers a JSON export through the system share interface. Choose a destination you control. The export is readable JSON, not an encrypted backup.

## Current export structure

| Field | Contents |
| --- | --- |
| `exportedAt` | Export timestamp in ISO format |
| `profile` | Profile values, preferences and workout counters |
| `stats` | Recorded weight, body fat and muscle entries |
| `measurements` | Latest body measurements |
| `routines` | Saved workout routines |

The current export does not include every internal store field: weekly workout volume, measurement history and coach conversations are not part of this payload. There is no documented import or restore workflow; do not assume an export can reconstruct the entire app state.

## Handling the file safely

- Export before reinstalling, clearing storage or resetting your profile if you need to retain these values.
- Open the exported JSON and check that the expected records are present before deleting anything.
- Keep the file in a private location. Do not post it in issues, pull requests or public chat channels.
- The system share destination may upload the file or message to a third-party service. Check the destination before confirming.

The export format is not a stable versioned interchange specification. Keep a copy of the original export when experimenting with transformations.
