=== iTech Clipboard Image Paste for Elementor ===
Contributors: itechbg
Tags: elementor, clipboard, screenshot, media, image
Requires at least: 6.8
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 1.1.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Paste screenshots into Elementor visual content fields and automatically save them to your WordPress Media Library.

== Description ==

Capture a screenshot with Windows Snipping Tool or copy an image from another application, then paste it into an Elementor visual content field.

The plugin uploads the image to your site's Media Library and inserts a normal image attachment URL at the cursor. No manual file saving or base64 image content is necessary.

* Designed for the classic TinyMCE-powered Elementor Text Editor, Tabs, Accordion and Toggle content fields.
* Works with supported third-party Elementor WYSIWYG controls using the same editor integration.
* Uses WordPress media upload permissions and document-scoped request verification.
* Supports PNG, JPEG, WebP and GIF, subject to your site's allowed formats and upload limits.
* No API keys, remote services, tracking, paid tier or visitor-facing scripts.
* Keeps ordinary text clipboard pasting unchanged.

This is an independent add-on. It is not affiliated with or endorsed by Elementor.

Compatibility targets WordPress 7.1 and 7.2 and Elementor 4.3 and 4.4, including existing classic widgets. Native Atomic editor elements, nested-widget canvases and the HTML/Code tab are not currently supported as direct paste destinations. WordPress 7.2 activation and authenticated image upload have been tested with Elementor 4.4.4. Physical clipboard testing across operating systems and all widget combinations remains ongoing.

== Installation ==

1. Install and activate Elementor.
2. Upload this plugin via Plugins > Add New > Upload Plugin, then activate it.
3. Disable competing clipboard image plugins if they interfere.
4. Open Elementor and refresh any editor tabs already open.
5. Click a classic widget's Visual content field and paste a screenshot with Ctrl+V (Windows) or Command+V (macOS).
6. Wait for the upload confirmation, then click Update or Publish.

== Frequently Asked Questions ==

= Does this support Elementor Pro? =

The add-on targets Elementor's core TinyMCE WYSIWYG control. Pro is not required. Other widgets are supported only if they use that same control.

= Can I paste onto the Elementor canvas or an Atomic element? =

No. Use a classic Text Editor widget, classic Tabs or Accordion content field, or add an Image widget and select your screenshot from Media Library.

= Where are screenshots saved? =

They are standard WordPress media attachments, stored using your site's configured uploads directory or media storage plugin. Images remain when the add-on is deactivated or removed.

= What limitations apply? =

One image per paste, up to 20 MB or your site's lower upload limit, and at most 40 megapixels. The server may apply normal WordPress image scaling. You must have permission to edit the document and upload files.

= What if I switch tabs or edit content while an upload is in progress? =

The upload may still complete, but to avoid inserting into the wrong place the image is left in Media Library for manual insertion.

= Does it send images to external services? =

No. The plugin sends the selected clipboard image to your site's authenticated WordPress AJAX endpoint. Your site may use its own media offloading service. The plugin adds no analytics, accounts, cookies or external API calls. Published images are accessible according to the site's normal media access behavior.

= What about accessibility? =

New images start with an empty alt attribute. If the screenshot conveys information, provide a meaningful alternative text or equivalent accessible text description before publishing.

= How do I troubleshoot? =

Refresh Elementor, select Visual mode, and confirm the account can upload images. Disable conflicting paste plugins temporarily. Check DevTools Network for the itech_ecp_upload POST request. Do not share session cookies, nonces or confidential screenshots in public support reports.

== Changelog ==

= 1.1.0 =
* Hardened document-specific nonce verification, permission and image MIME validation.
* Added explicit Elementor plugin dependency and updated WordPress minimum to 6.8.
* Improved dynamic TinyMCE lifecycle handling and asynchronous insertion safety.
* Added localized messages, editor-only notification styles and an upload timeout.
* Prepared plugin directory documentation and compatibility test plan.

= 1.0.0 =
* Initial prototype: clipboard image upload and insertion for TinyMCE controls.
