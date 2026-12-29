# iTech Clipboard Image Paste for Elementor

A lightweight independent WordPress add-on that lets editors paste a screenshot directly into a classic Elementor visual content field, upload it to Media Library and insert the attachment URL.

## Install

Install directly from [WordPress.org](https://wordpress.org/plugins/itech-elementor-clipboard/) or download/build the installable ZIP (not GitHub's automatic source archive). In WordPress go to **Plugins → Add New → Upload Plugin**, activate it, open Elementor and reload the editor. See [User manual](docs/USER-MANUAL.md).

## Compatibility

- Minimum declared requirements: WordPress 6.5, PHP 7.4, Elementor active.
- Version 1.2.0: tested activation and editor integration on WordPress 6.5–7.2 with selected Elementor 3.25.5–4.4.3 releases. Exact combinations are listed in the compatibility matrix.
- Classic TinyMCE visual controls only; Atomic native fields and widget canvases are not implemented.
- WordPress 7.2 activation and authenticated HTTP media upload were verified with Elementor 4.4.4. Physical clipboard and full widget/browser validation remain ongoing. See [compatibility matrix](docs/COMPATIBILITY.md).

## Languages

English plus bundled Bulgarian, German, French, Spanish, Italian, Brazilian Portuguese, Polish and Romanian editor messages. WordPress.org listing translations require separate community approval.

## Development

No runtime dependencies beyond WordPress and Elementor; JavaScript is readable and unminified. Run:

```sh
node --check assets/itech-ecp-editor.js
node --test tests/clipboard.test.cjs
php -l itech-elementor-clipboard.php
python3 scripts/localize.py
python3 scripts/build.py
```

See [Developer guide](docs/DEVELOPER.md), [security policy](SECURITY.md), [contribution guide](CONTRIBUTING.md) and [WordPress.org submission guide](docs/SUBMISSION.md).

## License

GPL-2.0-or-later. See [LICENSE](LICENSE). Elementor is a third-party product; this independent plugin is not affiliated with or endorsed by its vendor.

### Real WordPress smoke checks

For reproducibility, install `@wp-playground/cli@3.1.71` outside the plugin directory, then run `scripts/playground-smoke.sh 7.2 4.4.3 8.3` or `scripts/playground-smoke.sh 7.1.5 4.3.5 8.2`, with the CLI on PATH or set via WP_PLAYGROUND_CLI.
