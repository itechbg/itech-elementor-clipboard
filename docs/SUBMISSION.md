# WordPress.org submission checklist

Candidate display name: iTech Clipboard Image Paste for Elementor
Assigned slug: itech-elementor-clipboard (subject to final review).
Version: 1.1.0.

## Submission status

Submitted to WordPress.org on December 21, 2026 (directory date). Status: Awaiting Review. The automated upload scan passed. The initial name-derived slug produced text-domain mismatch notices; the directory accepted a subsequent correction to itech-elementor-clipboard, matching the source text domain. The plugin is not yet approved or listed.

## Before submission

- Confirm the WordPress.org account registered as itechbg using company email. Email verification was confirmed by the account owner.
- The registration form accepted username itechbg; ensure activation is complete before submitting. If WordPress.org assigns a different username, correct Contributors in readme.txt.
- WordPress 7.2 activation and authenticated media upload verified; Tested up to: 7.2 included. Continue the remaining manual browser matrix, especially physical clipboard and repeater widgets.
- Validate readme at https://wordpress.org/plugins/developers/readme-validator/
- Install Plugin Check from https://wordpress.org/plugins/plugin-check/ and run against the built plugin. Resolve applicable errors and review warnings.
- Build ZIP using python3 scripts/build.py. Inspect the resulting archive for unintended files or credentials.
- Check slug availability at https://wordpress.org/plugins/ and use a descriptive brand-first slug. No Elementor branding or logos implying official affiliation.
- Confirm GPL license, no external service dependency, readable source, permissions, and accessible UI.

## Submit after preflight

Go to https://wordpress.org/plugins/developers/add/ using the verified WordPress.org account. Upload the complete installable ZIP and provide the following overview:

> Independent GPL-licensed Elementor add-on that captures user-initiated clipboard image pastes inside classic TinyMCE visual content controls. It uploads via authenticated WordPress AJAX, validates upload and document permissions, uses native media APIs, and inserts the attachment URL. No external API, accounts, telemetry, custom tables, upsells or front-end assets. Atomic native elements are not direct paste destinations.

Wait for the Plugins Team response and address review feedback. No claim of approval or available listing until confirmed.

## After approval

The team provides SVN access for the assigned slug. Check out https://plugins.svn.wordpress.org/ASSIGNED-SLUG/ using SVN; unpack the validated release into trunk, copy trunk into tags/1.1.0, and place optional directory artwork in the top-level assets folder (not plugin runtime assets). Commit a descriptive release message. Ensure Stable tag points to the published tag. GitHub remains the development repository, WordPress SVN the distribution repository.

References:
- https://developer.wordpress.org/plugins/wordpress-org/detailed-plugin-guidelines/
- https://developer.wordpress.org/plugins/wordpress-org/planning-submitting-and-maintaining-plugins/
- https://developer.wordpress.org/plugins/wordpress-org/how-your-readme-txt-works/
- https://developer.wordpress.org/plugins/wordpress-org/how-to-use-subversion/
