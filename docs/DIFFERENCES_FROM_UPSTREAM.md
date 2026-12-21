# Differences from upstream CLI-JAW

Weasley Podex is a modified fork of CLI-JAW. Most of the code in this
repository is CLI-JAW code. This document records what was imported, how the
fork was compared with upstream, and which changes were made here after the
import.

## Upstream

| Item | Value |
|---|---|
| Project | CLI-JAW, <https://github.com/lidge-ai/cli-jaw> (formerly `lidge-jun/cli-jaw`; GitHub redirects the old name) |
| License | MIT. Copyright line at the import point: `Copyright (c) 2026 CLI-Jaw Contributors`. The verbatim text is in [`LICENSES/MIT-CLI-JAW.txt`](../LICENSES/MIT-CLI-JAW.txt). |
| Import point | Tag `v2.2.9`, commit `cfecea60f2af7ba870a89c1fbd271aebc20eacd5` (2026-07-27T20:54:46Z) |
| Import commit here | `f3f5181` "chore: rebrand repositories and reset git metadata" (2026-08-01). Upstream's history up to v2.2.9 (3,794 commits) was not carried into this repository. |
| Upstream skills catalog | <https://github.com/lidge-jun/cli-jaw-skills> (no license file) |

Later upstream releases added two more copyright lines to the upstream LICENSE
on 2026-09-07, together with new quota-reader code. That code is not part of
v2.2.9 and is not in this repository, so those lines do not apply here.

### What the import commit changed

`f3f5181` contains no new files and no new code. Compared with v2.2.9 it:

- renamed the product mechanically (case-insensitive `cli[-_ ]?jaw` to `podex`,
  `lidge-jun` to `potatohoney-p`, five renamed file paths);
- removed the upstream `LICENSE` and three submodule links (`skills_ref`,
  `devlog`, `officecli`);
- removed license, author and upstream-URL metadata: every `"license"` line in
  `package-lock.json` and `electron/package-lock.json`, the `author`, `license`,
  `repository`, `homepage` and `bugs` keys of `package.json`, the `license` of
  `electron/sidecar/jawcode/packages/jwc/package.json`, `license` and
  `description` in `native/claude-e/Cargo.toml`, and the MIT footer of all four
  READMEs.

The attribution commits listed at the end of the change table restore the
license text and this metadata.

## How the comparison was measured

The figures below compare upstream tag v2.2.9 with this repository at
`2a81d39` (the last commit on `main` before the attribution work). Methods 1
and 2 come from an external provenance audit run on 2026-12-21; the audit's
comparison scripts are not part of this repository, so treat those figures as
reported, not as reproducible from this repository alone. Method 3 uses only
`git` and public data and is the check a reader can reproduce. The audit read
blobs directly from the git object stores, so line-ending conversion did not
affect the counts.

1. **Normalized line matching.** Both sides were normalized: UTF-8 BOM
   stripped, CRLF converted to LF, trailing whitespace stripped, brand tokens
   (`weasley[-_ ]?podex`, `cli[-_ ]?jaw`, `clijaw`, `podex`, `weasley`,
   case-insensitive) and owner tokens (`lidge-jun`, `lidge-ai`,
   `potatohoney-p`) replaced by placeholders. Files were paired by normalized
   path, and lines were matched with Python
   `difflib.SequenceMatcher(autojunk=False)`.
2. **Independent check (bag of lines).** Each non-blank normalized line of this
   repository was looked up in the multiset of lines of the corresponding
   upstream file and of all upstream files. This method also counts upstream
   lines that were deleted, which method 1 does not see.
3. **Raw git diff, no normalization.** Reproducible with public data: fetch
   tag `v2.2.9` from the upstream repository into a clone of this repository
   (`git fetch https://github.com/lidge-ai/cli-jaw.git tag v2.2.9`), then run
   `git diff --shortstat -M cfecea6 <commit>`. Renamed identifiers count as
   changed lines here, so this overstates the amount of new work.

| Measure | Source | Result |
|---|---|---|
| Method 1, import commit `f3f5181` | external audit | 427,524 of 428,437 text lines match upstream (99.79%). 0 new files. |
| Method 2, import commit `f3f5181` | external audit | No new keys or values: the 273 added lines are JSON re-serialization of three `package.json` files. 1,709 non-blank upstream lines deleted: 17 in `LICENSE` and 1,692 in 12 other files. Apart from the re-serialization, the deleted lines (about 1,419) are the license, author and URL metadata listed above. |
| Method 1, `2a81d39` | external audit | 413,229 of 425,141 text lines match upstream (97.20%); 11,912 lines (2.80%) do not. |
| Method 2, `2a81d39` | external audit | 9,422 of 379,155 non-blank lines (2.48%) occur nowhere in v2.2.9; 10,697 (2.82%) are absent from the corresponding upstream file. |
| Method 3, `cfecea6..f3f5181` | `git diff`, reproducible | 693 files changed, +5,692 / -6,501 |
| Method 3, `cfecea6..2a81d39` | `git diff`, reproducible | 1,011 files changed, +15,159 / -19,238 |

## Own-authored share

At `2a81d39`, about 2.5% to 2.8% of the text lines differ from upstream v2.2.9
(methods 1 and 2 above, as reported by the external audit). Treat this as an
upper bound for authored code: it includes one- to three-line rename side
effects spread over hundreds of files, the Apache-2.0 LICENSE boilerplate, and
lockfile churn.

The clearest own work is the 13 fix commits merged through PR #14. Together
they change 51 files, +2,292 / -176 lines (from `git log --numstat`): tests
+1,635 / -8, source and scripts (`src/`, `lib/`, `bin/`, `scripts/`) +508 / -132,
docs and other files +149 / -36. The external audit checked whether their
added lines were ported from later upstream code. It sampled eight upstream
tags between v2.2.10 and v2.17.78 (`v2.2.10`, `v2.2.25`, `v2.3.0`, `v2.17.0`,
`v2.17.30`, `v2.17.60`, `v2.17.73`, `v2.17.78`) and the upstream tag
`archive/main-261107`; it did not check every release. Of the 1,509 added
lines of at least 25 characters, 36 (2.4%) appear in those sampled trees but
not in v2.2.9, which is consistent with incidental generic lines. New files
such as `src/goal-run/persistence.ts` and
`src/browser/adaptive-fetch/github-repository.ts` do not exist upstream.

## Changes made after the import

Line counts are from `git log --numstat` (files changed, lines added and
removed). Dates are author dates.

| Commit | Date | PR | Summary | Files | +/- |
|---|---|---|---|---|---|
| `21dd23c` | 2026-08-02 | #1 | Completes the rename to Weasley Podex: canonical `WEASLEY_PODEX_*` environment access with legacy fallbacks (`src/core/weasley-podex-env.ts`), migration of legacy launchd/systemd service labels (`src/manager/launchd-service.ts`, `systemd-service.ts`), README and docs rewrites, Apache-2.0 `LICENSE` and `NOTICE`, product logo, minimal in-repo `skills_ref/` and `mcp-ref/` catalogs replacing the submodules, removal of upstream `.jwc/` plan files and demo media, rename contract tests | 874 | +11,232 / -16,620 |
| `605cf36` | 2026-10-20 | #2 | goal-run: keep lifecycle state across restarts (`src/goal-run/controller.ts`, tests) | 11 | +257 / -9 |
| `9943406` | 2026-10-20 | #3 | Run release gates on Windows through Node entrypoints (`scripts/release-gates.mjs`) | 4 | +60 / -29 |
| `9f7b49f` | 2026-10-20 | #3 | Count docs inventories the same way on every platform (`scripts/docs/count-inventory.mjs`) | 6 | +156 / -11 |
| `78bf700` | 2026-10-20 | #4 (closed; content merged in #14) | goal-run: reject invalid saved state with recovery diagnostics instead of overwriting it (`src/goal-run/persistence.ts`) | 13 | +407 / -22 |
| `481bfbd` | 2026-10-20 | #5 | Keep GitHub repository reader failures (403/429) instead of escalating (`src/browser/adaptive-fetch/github-repository.ts`) | 12 | +552 / -20 |
| `8ce5cbf` | 2026-10-22 | #6 | Read the requested GitHub subpage instead of the repository root | 7 | +97 / -2 |
| `4e8ff88` | 2026-10-22 | #7 | Run frontend build-output checks on Windows | 2 | +40 / -4 |
| `d2c2b06` | 2026-10-22 | #8 | Scope worker replay callbacks to the run that created them | 13 | +124 / -15 |
| `24a38f3` | 2026-10-24 | #9 | Bound SSE replay and heartbeat writes under backpressure (`src/routes/events.ts`) | 3 | +163 / -28 |
| `e00cf86` | 2026-10-25 | #10 | Keep Sunday positions in cron weekday ranges (`src/memory/heartbeat-schedule.ts`) | 4 | +54 / -8 |
| `9717fcf` | 2026-10-25 | #11 | Isolate malformed manager schedule rows (`src/manager/schedule/runner.ts`) | 3 | +103 / -1 |
| `7cf991e` | 2026-10-26 | #12 | Scope worker cache writes to the current prefetch (`src/manager/worker-events.ts`) | 3 | +128 / -6 |
| `9d55f97` | 2026-10-27 | #13 | Release orchestration collectors on every settlement (`src/orchestrator/collect.ts`) | 5 | +151 / -21 |
| `9f97242`, `2a81d39` | 2026-10-29 | #14 | Merge commits that integrate the fixes above | - | - |
| `c3eae37` | 2026-12-21 | - | Restore the CLI-JAW MIT notice: `LICENSES/MIT-CLI-JAW.txt`, NOTICE, README fork notices, CHANGELOG note, `package.json` license `Apache-2.0 AND MIT`, attribution tests | 11 | +125 / -4 |
| `7e087bb` | 2026-12-21 | - | Restore stripped license metadata: 785 + 574 per-package `license` fields in the two npm lockfiles (copied from the v2.2.9 lockfiles only for otherwise identical entries), MIT license of the `jwc` and `claude-e` sub-packages, Electron package license | 6 | +1,589 / -204 |
| `6d1901a` | 2026-12-21 | - | Point the `jwc` sidecar's default skills catalog back to upstream `lidge-jun/cli-jaw-skills`; the renamed URL never existed | 2 | +19 / -1 |
| `9348443` | 2026-12-21 | - | Credit CLI-JAW and state `Apache-2.0 AND MIT` in the GitHub Pages footers (`docs/index.html`, `docs/windows.html`), which had said `Apache-2.0 License` since `21dd23c`; footer attribution test; `structure/infra.md` package metadata aligned with `package.json` | 4 | +23 / -4 |
| `40f17ef` | 2026-12-21 | - | Credit CLI-JAW in the copyright line of the root `LICENSE` (Apache-2.0 appendix), which is the file GitHub's License tab shows; NOTICE attribution test extended to cover it | 2 | +11 / -2 |

## What remains upstream code

Everything not listed in the table above is CLI-JAW v2.2.9 code with
mechanical renames. That includes the PABCD orchestration state machine,
employee dispatch and worker lifecycle, the Telegram and Discord channels,
the memory runtime, browser and CDP automation, the Web UI and manager
dashboard, the Electron desktop shell, the vendored `jawcode` sidecar,
the `claude-e` Rust crate, the developer documentation under `docs/dev/`,
the localized README bodies, and `CHANGELOG.md`. For example,
`src/telegram/bot.ts` and `src/memory/indexing.ts` are byte-identical to
v2.2.9. A raw `git diff cfecea6 2a81d39 -- src/orchestrator/state-machine.ts`
shows +32 / -31 lines; 25 of the 31 removed lines change only the `cli-jaw`
command name in prompt text to `weasley-podex`. After the brand normalization
of method 1, six changed lines remain, and all of them are renames: a comment
that named `jaw.db`, three `[jaw:pabcd]` log prefixes, and two prompt lines
that name the new data directories (`~/.weasley/podex*`, legacy `~/.podex*`)
and `WEASLEY_PODEX_HOME` instead of `~/.cli-jaw*` and `JAW_HOME`. The
remaining added line is a blank line at the end of the file.

Upstream identifiers remain in the code, for example `jaw-ceo`, `jawcode`,
`jawHome`, and the legacy reminders identifier `ai.lidge.jaw.reminders` in
`src/reminders/jaw-reminders-bridge.ts`.

## Open items

- The npm package `weasley-podex@2.2.9` was published on 2026-08-02 with
  license `Apache-2.0` and without the CLI-JAW MIT notice. This repository now
  ships `LICENSES/` and the corrected `NOTICE` in the package `files`, but the
  published tarball changes only with a new release. Publishing is automatic
  for any `package.json` version on `main` that is not yet on npm
  (`.github/workflows/publish.yml`), so a corrected release is an owner
  decision.
- The bootstrap script of the vendored `jwc` package
  (`electron/sidecar/jawcode/packages/jwc/scripts/bootstrap-podex-home.cjs`),
  which that package runs on postinstall and through its `bootstrap:podex`
  script, does an unpinned `git clone --depth 1` of the upstream
  `lidge-jun/cli-jaw-skills` repository, which has no license file. Upstream
  v2.2.9 does the same. The main application follows a different policy: it
  fetches no remote catalog unless `WEASLEY_PODEX_SKILLS_REPO` is set. The
  `jwc` clone is skipped if `CI=true`, `JWC_SAFE=1` or
  `JWC_SKIP_podex_BOOTSTRAP=1` is set, or if `JWC_podex_SKILLS_SOURCE_DIR`
  names a local source; `JWC_podex_SKILLS_REPO` replaces the clone URL. The
  `jwc` package is not an npm workspace of this repository, and
  `scripts/check-electron-sidecar-no-jwc.cjs` keeps it out of the Electron
  sidecar bundle. Making this clone opt-in, like the main application, is an
  owner decision.
- GitHub detects a repository's license from the root `LICENSE` file only, so
  the repository page and the GitHub API report `Apache-2.0`. The MIT-licensed
  CLI-JAW portion is stated in `NOTICE`, `LICENSES/MIT-CLI-JAW.txt`, the
  copyright line of `LICENSE`, the `Apache-2.0 AND MIT` license field of
  `package.json`, and the README fork notices.
- `package.json` and `electron/package.json` keep `"author": "Weasley
  Contributors"`, which `tests/unit/weasley-podex-rebrand-contract.test.ts`
  pins. Upstream's value was `"CLI-JAW Contributors"`. The CLI-JAW authors are
  credited in the `contributors` field, NOTICE, `LICENSES/MIT-CLI-JAW.txt` and
  the README fork notices. A combined string such as `Weasley Contributors
  (fork of CLI-JAW)` was not used, because npm's person-string format reads
  text in parentheses as a URL.

## Local test run for the attribution changes

The full unit suite was run on 2026-12-21 before and after the attribution
commits, using the CI test steps (`npm ci --ignore-scripts`,
`npm rebuild better-sqlite3`, `npm run build`,
`WEASLEY_PODEX_TEST_CONCURRENCY=2 npm test`, `npm run gate:all`).
Environment: Windows 11 (Git Bash), Node v26.1.0, npm 11.13.0. CI runs these
steps, among others, on ubuntu-latest with Node 24. For the after row,
`gate:all` ran at `0c18c04`, which differs from `6d1901a` only by this
document.

| Commit | Test files | Tests | Pass | Fail | Skipped | `gate:all` |
|---|---|---|---|---|---|---|
| `2a81d39` (before) | 782 | 5,680 | 5,603 | 10 | 67 | 14/14 pass |
| `6d1901a` (after) | 783 | 5,687 | 5,610 | 10 | 67 | 14/14 pass |

The 7 added tests are the 6 in `tests/unit/upstream-attribution.test.ts`
(all 6 fail when run against `2a81d39`) and 1 in
`tests/unit/skills-source-policy.test.ts`. The same 10 failures occur before
and after, and again when the 10 files are re-run alone, so they are not
caused by these changes. Nine are whole-file failures: the test process
aborts with a libuv assertion on Windows
(`Assertion failed: !(handle->flags & UV_HANDLE_CLOSING), file src\win\async.c`),
and no individual test case in those files is reported as failing.
One (`build output CLI reports valid output from a path needing URL encoding`
in `tests/unit/web-ui-build-output-guard.test.ts`)
expects empty stderr and receives Node 26's `DEP0205` deprecation warning for
`module.register()`. The `Tests` workflow on `main` passed for `2a81d39`
(run 40839885196).

### macOS re-run (2026-12-21)

The same steps were run again on macOS after the Pages footer fix and again
after the `LICENSE` credit, with `WEASLEY_PODEX_TEST_CONCURRENCY=4`.
Environment: macOS 27 (arm64, Apple M6), Node v26.15.1, npm 11.21.3. The
"before" run used a fresh clone of `main` placed outside the home directory;
the "after" runs used this checkout.

| Commit | Test files | Tests | Pass | Fail | Skipped | `gate:all` |
|---|---|---|---|---|---|---|
| `2a81d39` (before) | 782 | 5,671 | 5,615 | 4 | 52 | not run |
| `9348443` (after) | 783 | 5,679 | 5,625 | 2 | 52 | 14/14 pass |
| `59e61f2` (after the `LICENSE` credit) | 783 | 5,679 | 5,625 | 2 | 52 | 14/14 pass |

The 8 added tests are the 7 in `tests/unit/upstream-attribution.test.ts` and
the 1 in `tests/unit/skills-source-policy.test.ts`. The new footer test fails
when the two pages are reverted to their previous footers. At `59e61f2` the
NOTICE attribution test also checks the copyright line of the root `LICENSE`;
it fails with the `LICENSE` from before `40f17ef`. None of the failing tests
is in a file this branch changes, and the branch changes no file under
`src/`, `lib/`, `bin/` or `scripts/`:

- All runs fail the two `build output CLI ... path needing URL encoding`
  tests in `tests/unit/web-ui-build-output-guard.test.ts`. On macOS the
  default temporary directory is under `/var`, a symlink to `/private/var`.
  The main-module check in `scripts/check-web-ui-build-output.ts` compares
  `import.meta.url`, which resolves the symlink, with `process.argv[1]`, which
  does not, so the copied CLI exits 0 without output. With `TMPDIR` set to a
  directory outside that symlink, the "rejects" test passes and the "reports"
  test fails only because it expects empty stderr and receives Node 26's
  `DEP0205` warning for `module.register()`.
- The "before" run also fails
  `project git summary rejects repo roots outside the home guard`
  (`tests/unit/project-git-summary.test.ts`). The test passes
  `process.cwd()` as the project directory, so its result depends on where the
  checkout is; it fails in a clone outside the home directory.
- The "before" run also failed one `tests/unit/widget-watcher.test.ts` case on
  a 1.5 s timeout. That file passes when run alone, so it is timing-dependent.

CI runs the suite on ubuntu-latest with Node 24 after a push.
