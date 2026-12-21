# Security policy

Report suspected vulnerabilities privately through GitHub private vulnerability reporting if enabled or contact the maintainer using the repository profile. Do not post exploit details, site credentials or confidential media publicly. Include affected versions and a minimal reproduction. The maintainer will review and coordinate a fix.

The plugin uses WordPress's authenticated AJAX, per-document nonce, upload_files and edit_post capabilities, genuine HTTP upload checks, raster signature validation and standard media APIs. No external requests or anonymous endpoints are added. Users should update WordPress, Elementor and PHP to supported security releases.
