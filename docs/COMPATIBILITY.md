# Compatibility and test plan — 20 December 2026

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

Node mocked behavioral tests and PHP lint are automated; GitHub workflow also defines the official WordPress Plugin Check. Execute the full matrix before claiming Tested up to: 7.2. Keep that header absent until real tests substantiate it. The submission is a candidate, not an approved directory listing.

## Local evidence for this candidate

- PASS: 8 simulated JavaScript tests covering ordinary text, image insertion and change signaling, duplicate events, SVG/size restrictions, stale/removed editors, server errors and rapid paste.
- PASS: PHP-WASM loaded the complete plugin without syntax/runtime errors in PHP 7.4, 8.2, 8.3, 8.4 and 8.5 with WordPress hook/absint stubs; verified document ID parsing. Not a real WordPress installation or upload endpoint integration test.
- PASS: distribution archive integrity and PHP/readme version consistency.
- PASS: actual WordPress Playground installations of WP 7.2 / Elementor 4.4.3 / PHP 8.3.37 and WP 7.1.5 / Elementor 4.3.5 / PHP 8.2.36. Plugin activated; editor hook enqueued script and stylesheet for authorized admin; authenticated AJAX hook present; no anonymous upload hook. These tests do not exercise a real clipboard or HTTP multipart upload.
- PENDING: WordPress readme validator and full WordPress + Elementor browser testing.
- Official Plugin Check static scan ran in WordPress 7.2 through its checker API after the WP-CLI wrapper encountered a PHP-WASM STDIN limitation. First completed scan: 1 error (missing Tested up to header, deliberately withheld pending browser validation) and 2 numeric-input sanitization warnings. The latter were addressed by adding explicit string checks plus sanitize_text_field before strict numeric validation. Re-run the official scan against final archive; do not describe the earlier scan as clean.
- PARTIAL: Chromium connected to the disposable WP 7.2 / Elementor 4.4.3 site, signed into the test admin, opened an actual classic-widget Elementor page and observed iTechElementorClipboardLoaded === true. The isolated browser environment reported resource-loading failures and timed out before the selected widget's TinyMCE field opened. End-to-end paste, attachment creation, save/reload and real Snipping Tool validation are still pending.
- Final official Plugin Check static re-scan against the corrected distribution ZIP: **0 warnings, 1 error**, exclusively missing_readme_header_tested. No other static findings were reported by this run. Add the header after a successful functional test, rerun Plugin Check and the readme validator, then submit.
