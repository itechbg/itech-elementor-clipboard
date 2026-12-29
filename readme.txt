=== iTech Clipboard Image Paste for Elementor ===
Contributors: itechbg
Tags: elementor, paste, image paste, clipboard, screenshot
Requires at least: 6.5
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 1.2.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Copy and paste images into Elementor with Ctrl+V or Cmd+V. Paste screenshots from the clipboard and save to Media Library automatically.

== Description ==

**Paste images directly into Elementor from your clipboard.** Copy a screenshot with Windows Snipping Tool (Win+Shift+S), macOS screenshot tools or another application, click a supported Elementor Visual content field, and press Ctrl+V or Command+V.

This free WordPress image paste plugin automatically uploads the clipboard image to your Media Library and inserts it at the text cursor. Skip saving screenshots to your computer, opening the media uploader and selecting the file by hand.

If you already use a clipboard image paste plugin in the WordPress editor but need the same workflow in Elementor, this independent add-on is designed specifically for classic Elementor visual content fields.

= What you can do =

* Designed for the classic TinyMCE-powered Elementor Text Editor, Tabs, Accordion and Toggle content fields.
* Works with supported third-party Elementor WYSIWYG controls using the same editor integration.
* Uses WordPress media upload permissions and document-scoped request verification.
* Supports PNG, JPEG, WebP and GIF, subject to your site's allowed formats and upload limits.
* No API keys, remote services, tracking, paid tier or visitor-facing scripts.
* Keeps ordinary text clipboard pasting unchanged.

This is an independent add-on. It is not affiliated with or endorsed by Elementor.

Compatibility covers the classic TinyMCE-based editor in tested Elementor 3.x and 4.x releases. Use current security-patched WordPress and Elementor versions, and consult the compatibility matrix in the public GitHub repository for exact tested combinations. Native Atomic editor elements, nested-widget canvases and the HTML/Code tab are not currently supported as direct paste destinations. WordPress 7.2 activation and authenticated image upload have been tested with Elementor 4.4.4. Physical clipboard testing across operating systems and all widget combinations remains ongoing.

= Languages =

English is the default. Bundled editor messages are available in Bulgarian, German, French, Spanish, Italian, Brazilian Portuguese, Polish and Romanian. WordPress automatically uses the administrator’s configured language. Community translations of the plugin directory listing are managed separately at translate.wordpress.org.

== Installation ==

1. Install and activate Elementor.
2. Upload this plugin via Plugins > Add New > Upload Plugin, then activate it.
3. Disable competing clipboard image plugins if they interfere.
4. Open Elementor and refresh any editor tabs already open.
5. Click a classic widget's Visual content field and paste a screenshot with Ctrl+V (Windows) or Command+V (macOS).
6. Wait for the upload confirmation, then click Update or Publish.

== Frequently Asked Questions ==

= How do I paste an image from the clipboard into Elementor? =

Copy a screenshot or image, click the Visual content field inside a supported classic widget, then press Ctrl+V on Windows or Command+V on macOS. The plugin uploads the image and inserts it automatically. No HTML code or manual file upload is needed.

= I use The Paste or another clipboard paste plugin in WordPress. Does this do the same in Elementor? =

This plugin provides a similar copy-and-paste workflow for supported Elementor visual content fields. It is an independent add-on, not an official integration with or replacement for The Paste or other plugins. If two clipboard handlers conflict, use just one handler in the editor.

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

= 1.2.0 =
* Improved copy-and-paste discovery, setup guidance and relevant directory tags.
* Bundled eight editor interface translations with English fallback.
* Expanded compatibility matrix for earlier WordPress and Elementor versions.

= 1.1.0 =
* Hardened document-specific nonce verification, permission and image MIME validation.
* Added explicit Elementor plugin dependency and updated WordPress minimum to 6.8.
* Improved dynamic TinyMCE lifecycle handling and asynchronous insertion safety.
* Added localized messages, editor-only notification styles and an upload timeout.
* Prepared plugin directory documentation and compatibility test plan.

= 1.0.0 =
* Initial prototype: clipboard image upload and insertion for TinyMCE controls.
