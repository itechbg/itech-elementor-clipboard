# Developer guide

## Architecture

- Elementor's editor-only enqueue hook loads a local JS and CSS file.
- The script discovers classic TinyMCE WYSIWYG instances, attaches a capturing paste listener to their actual editor document, and rebinds dynamic repeater controls. It ignores other fields.
- It handles only clipboard image files, validates the client format and limit, records a selection bookmark, and uploads through admin-ajax.php.
- The authenticated endpoint checks a per-document nonce, upload_files and edit_post capabilities, a genuine HTTP upload, byte/pixel limits, image signature and site MIME policy; native media_handle_upload handles attachment creation.
- The JavaScript inserts the returned HTTP(S) attachment URL with undo support and fires TinyMCE change to notify Elementor. If the control/content changed during upload it leaves the attachment in Media Library.
- No options, database schema, background jobs or visitor-facing assets. Uninstall intentionally retains user-owned media and page content.

## Test and release

Run the node tests and PHP lint locally. Use Plugin Check against the release ZIP, then the manual/live matrix in COMPATIBILITY.md. Update the version consistently in PHP, readme and asset enqueues. Build with scripts/build.py; the release excludes tests, scripts, Git metadata and developer docs. Do not ship untested compatibility claims.

## Coding standards

Use WordPress PHP coding and localization standards. Keep upload permissions server-side. Do not alter allowed MIME types, bypass WordPress validation, accept arbitrary remote URLs, introduce unauthenticated AJAX or collect clipboard content except in response to a user paste in the supported field.
