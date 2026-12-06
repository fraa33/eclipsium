# Contributing to Eclipsium

The repository has two branches with different purposes:

- `main`: public documentation and project information.
- `master`: Expo application, dependency lockfile and source tests.

## Preparing a change

For application changes, start from the source branch:

```sh
git clone --branch master https://github.com/fraa33/eclipsium.git
cd eclipsium
git switch -c fix/describe-your-change
npm ci
```

For documentation-only changes, branch from `main` instead. Do not copy application files to the documentation branch merely to make a pull request.

## Checking documentation

From a checkout of `main`, use Python 3.10 or newer (no third-party dependencies):

```sh
python scripts/check_docs.py
python -m unittest discover -s tests -v
```

On Windows, replace `python` with `py -3` if needed. The checker validates simple relative Markdown file links, not remote URLs or heading anchors. Review external links and rendered formatting separately.

## Before opening a pull request

- Keep the patch focused; describe the user-facing problem and how the change addresses it.
- Run `npm run typecheck` and `npm run test:streak` for source changes. Report any checks you could not run.
- For native or UI changes, include the device/platform, reproduction steps and manual results.
- Avoid committing personal measurements, exported profiles, encryption keys, environment files or build artifacts.
- Target the branch that owns the changed files. Include migration or compatibility concerns if persisted state changes.

See the [README](README.md) for setup and the [issue tracker](https://github.com/fraa33/eclipsium/issues) for non-sensitive reports.
