# Compatibility and test plan — 21 December 2026

## Release research

- WordPress 7.2 shipped 2026-12-08; 7.1.5 shipped 2026-11-18 and 7.1.4 2026-10-28.
  - https://wordpress.org/news/2026/12/vince/
  - https://wordpress.org/news/2026/11/wordpress-7-1-5-release/
  - https://wordpress.org/news/2026/10/wordpress-7-1-4/
- Elementor 4.3.0 shipped 2026-09-22; 4.3.5 shipped 2026-10-13; 4.4.0 shipped 2026-11-09; 4.4.3 shipped 2026-12-08. Elementor 4.4.1 lists WP 7.2 compatibility.
  - https://elementor.com/roadmap/
  - https://wordpress.org/plugins/elementor/
- Elementor 4.4.3 declares WP 6.8+, PHP 7.4+, tested up to WP 7.2. These are upstream declarations, not our own test results.

## Verified source contract

The following actual release source files were inspected. Each has the elementorwpeditor control ID prefix and TinyMCE saveEditor listening to keyup/change/undo/redo, using editor.getContent() to update the control value.

- https://github.com/elementor/elementor/blob/4.3.0/assets/dev/js/editor/controls/wysiwyg.js
- https://github.com/elementor/elementor/blob/4.3.5/assets/dev/js/editor/controls/wysiwyg.js
- https://github.com/elementor/elementor/blob/4.4.0/assets/dev/js/editor/controls/wysiwyg.js
- https://github.com/elementor/elementor/blob/4.4.3/assets/dev/js/editor/controls/wysiwyg.js

## Required live matrix

| WordPress | Elementor | PHP | Status |
|---|---|---|---|
| 7.1.4 | 4.3.0 / 4.3.5 | 8.2 | Browser test pending |
| 7.1.5 | 4.3.5 | 8.2.36 | WordPress Playground smoke PASS; browser test pending |
| 7.1.5 | 4.4.0 / 4.4.2 | 8.3 | Browser test pending |
| 7.2 | 4.4.3 | 8.3.37 | WordPress Playground smoke PASS; browser test pending |
| 7.2 | 4.4.1 / 4.4.3 | 8.4 / 8.5 | Browser test pending |
| 6.8 (latest patch) | 4.4.3 | 7.4 | Minimum version smoke test pending |

Use staging or a disposable local environment, not a production site. Use an administrator and a contributor without upload permission. Check Chromium and Firefox, Safari if available, English and Bulgarian admin. Elementor Pro is optional and its proprietary widgets are not independently validated.

### Cases on each target combination

1. Activate/deactivate; no PHP warnings with WP_DEBUG, no scripts on front end.
2. Create classic Text Editor, classic Tabs (two repeater rows), classic Accordion and Toggle. Capture a real Snipping Tool screenshot and paste at an exact caret.
3. Confirm one media attachment, correct display, preview update, no blob/data URI, save, reload, front-end rendering, and undo/redo.
4. Switch between rows or edit during a delayed upload: no insertion into another field; image remains available in Media Library.
5. Paste ordinary text; paste unsupported SVG; oversized and corrupt files; expired nonce; user lacking upload_files; edit of unauthorized document; verify denials and no attachment for rejected uploads.
6. Retry on upload failure; ensure UI releases pending state and no duplicate attachment for one clipboard event.
7. Test WordPress multisite with MIME restrictions. Test narrow content columns and media offloading if deployed.
8. With Elementor Atomic widgets, verify no interference with native functionality; direct image paste is intentionally unsupported.

## Release gate

Node mocked behavioral tests and PHP lint are automated; GitHub workflow also defines the official WordPress Plugin Check. WordPress 7.2 has been tested by activating the plugin in real WordPress installations, loading the editor and performing authenticated HTTP multipart image uploads. The Tested up to header reflects these WordPress tests, not exhaustive browser or widget certification. Continue the full browser matrix. The submission is a candidate, not an approved directory listing.

## Local evidence for this candidate

- PASS: 8 simulated JavaScript tests covering ordinary text, image insertion and change signaling, duplicate events, SVG/size restrictions, stale/removed editors, server errors and rapid paste.
- PASS: PHP-WASM loaded the complete plugin without syntax/runtime errors in PHP 7.4, 8.2, 8.3, 8.4 and 8.5 with WordPress hook/absint stubs; verified document ID parsing. Not a real WordPress installation or upload endpoint integration test.
- PASS: distribution archive integrity and PHP/readme version consistency.
- PASS: actual WordPress Playground installations of WP 7.2 / Elementor 4.4.3 / PHP 8.3.37 and WP 7.1.5 / Elementor 4.3.5 / PHP 8.2.36. Plugin activated; editor hook enqueued script and stylesheet for authorized admin; authenticated AJAX hook present; no anonymous upload hook. These tests do not exercise a real clipboard or HTTP multipart upload.
- PENDING: WordPress readme validator and full WordPress + Elementor browser testing.
- Official Plugin Check static scan ran in WordPress 7.2 through its checker API after the WP-CLI wrapper encountered a PHP-WASM STDIN limitation. First completed scan: 1 error (missing Tested up to header, deliberately withheld pending browser validation) and 2 numeric-input sanitization warnings. The latter were addressed by adding explicit string checks plus sanitize_text_field before strict numeric validation. Re-run the official scan against final archive; do not describe the earlier scan as clean.
- PARTIAL: Chromium connected to the disposable WP 7.2 / Elementor 4.4.3 site, signed into the test admin, opened an actual classic-widget Elementor page and observed iTechElementorClipboardLoaded === true. The isolated browser environment reported resource-loading failures and timed out before the selected widget's TinyMCE field opened. End-to-end paste, attachment creation, save/reload and real Snipping Tool validation are still pending.
- Final official Plugin Check static re-scan against the corrected distribution ZIP: **0 warnings, 1 error**, exclusively missing_readme_header_tested. No other static findings were reported by this run. The header is now included based on actual WordPress 7.2 activation and authenticated multipart media-upload testing. Re-run the official checks.

- PASS: GitHub Actions run 50907456742: all five PHP jobs and both WordPress Playground activation smoke jobs passed. Official Plugin Check activated Elementor 4.4.4 and reported only the previously missing Tested up to header.
- PASS: actual authenticated HTTP multipart PNG upload from Chromium into real WordPress 7.2 / Elementor 4.4.4 / PHP 8.3, returning a WordPress attachment ID, uploads URL and correct 64 × 32 dimensions. Physical clipboard, repeater controls and saved-page persistence still need validation.

- PASS (visual evidence): real Chromium, WordPress 7.2, Elementor 4.4.4, PHP 8.3. A browser-generated PNG ClipboardEvent in the actual TinyMCE visual field produced the red test image both in the field and the Elementor live preview. The response-matching assertion timed out; saved-page persistence and physical OS clipboard remain unverified.
- PASS: final GitHub Actions run 50908859617, all eight jobs including official Plugin Check. https://github.com/itechbg/itech-elementor-clipboard/actions/runs/50908859617

## 1.2.0 expanded test matrix (2026-12-30)

The CI matrix adds WordPress 6.5.15, 6.6.12, 6.7.12, 6.8.13, 6.9.12 and 7.0.9, with Elementor 3.25.5, 3.30.0, 3.32.0, 3.35.0 and 4.3.5. Retains the 7.1.5 and 7.2 combinations. These are isolated activation, hook, enqueue and real WordPress Bulgarian gettext smoke tests, not exhaustive end-to-end browser tests. Consult the green CI run for actual results; use up-to-date patched versions on public sites. No native Atomic direct paste support is claimed.

All fourteen jobs passed on 1.2.0: [CI run 52628987722](https://github.com/itechbg/itech-elementor-clipboard/actions/runs/52628987722). The WordPress.org SVN release completed successfully: [release run 52629675143](https://github.com/itechbg/itech-elementor-clipboard/actions/runs/52629675143). The public directory displayed 1.2.0 and WordPress 6.5 or higher on December 30, 2026.
