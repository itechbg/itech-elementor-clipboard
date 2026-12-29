<?php
/**
 * Plugin Name: iTech Clipboard Image Paste for Elementor
 * Description: Copy and paste images and screenshots into Elementor visual fields with Ctrl+V or Command+V. Save automatically to Media Library.
 * Version: 1.2.0
 * Author: iTech
 * Author URI: https://itech.bg/
 * Requires at least: 6.5
 * Requires PHP: 7.4
 * Requires Plugins: elementor
 * License: GPL-2.0-or-later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: itech-elementor-clipboard
 * Domain Path: /languages
 *
 * @package ITech_Elementor_Clipboard
 */

defined( 'ABSPATH' ) || exit;

/**
 * Register the bundled translations; WordPress.org language packs take priority.
 */
function itech_ecp_load_translations() {
	// Bundled fallback catalogs are useful even before directory translations are approved.
	load_plugin_textdomain( 'itech-elementor-clipboard', false, dirname( plugin_basename( __FILE__ ) ) . '/languages' );
}
add_action( 'init', 'itech_ecp_load_translations' );

/**
 * Read a positive document ID from a scalarly supplied request parameter.
 *
 * @param mixed $value Request parameter.
 * @return int Document ID, or zero.
 */
function itech_ecp_document_id( $value ) {
	return is_string( $value ) && ctype_digit( $value ) ? absint( $value ) : 0;
}

/**
 * Load assets only in the Elementor editor, for a user who can upload media.
 */
function itech_ecp_enqueue() {
	if ( ! current_user_can( 'upload_files' ) ) {
		return;
	}

	// The editor URL identifies a document, not a state-changing request.
	// phpcs:ignore WordPress.Security.NonceVerification.Recommended
	$post_id = isset( $_GET['post'] ) && is_string( $_GET['post'] ) ? itech_ecp_document_id( sanitize_text_field( wp_unslash( $_GET['post'] ) ) ) : 0;
	if ( ! $post_id || ! current_user_can( 'edit_post', $post_id ) ) {
		return;
	}

	$handle = 'itech-elementor-clipboard';
	if ( wp_script_is( $handle, 'enqueued' ) ) {
		return;
	}

	wp_enqueue_style( $handle, plugins_url( 'assets/itech-ecp-editor.css', __FILE__ ), array(), '1.2.0' );
	wp_enqueue_script( $handle, plugins_url( 'assets/itech-ecp-editor.js', __FILE__ ), array(), '1.2.0', true );
	wp_localize_script(
		$handle,
		'iTechElementorClipboard',
		array(
			'endpoint' => admin_url( 'admin-ajax.php' ),
			'nonce'    => wp_create_nonce( 'itech_ecp_upload_' . $post_id ),
			'postId'   => $post_id,
			'maxBytes' => min( wp_max_upload_size(), 20 * MB_IN_BYTES ),
			'strings'  => array(
				'uploading'   => __( 'Uploading screenshot to Media Library…', 'itech-elementor-clipboard' ),
				'busy'        => __( 'Wait for the current screenshot upload to finish.', 'itech-elementor-clipboard' ),
				'format'      => __( 'Use a PNG, JPEG, WebP or GIF screenshot.', 'itech-elementor-clipboard' ),
				'size'        => __( 'Screenshot exceeds the allowed upload size.', 'itech-elementor-clipboard' ),
				'changed'     => __( 'Screenshot saved in Media Library. The editor changed; insert it using Add Media.', 'itech-elementor-clipboard' ),
				'success'     => __( 'Screenshot inserted. Click Update or Publish to save your page.', 'itech-elementor-clipboard' ),
				'failed'      => __( 'Unable to paste the screenshot. Check the Media Library before retrying.', 'itech-elementor-clipboard' ),
				'response'    => __( 'Invalid upload response. Check your session or hosting upload limits.', 'itech-elementor-clipboard' ),
				'timeout'     => __( 'Upload timed out. Check Media Library before retrying.', 'itech-elementor-clipboard' ),
				'url'         => __( 'Unexpected image URL. Check Media Library.', 'itech-elementor-clipboard' ),
			),
		)
	);
}
add_action( 'elementor/editor/after_enqueue_scripts', 'itech_ecp_enqueue' );

/**
 * Receive an image posted from the authenticated Elementor editor.
 */
function itech_ecp_upload() {
	// The document ID is strictly numeric and is used to scope the nonce below.
	// phpcs:ignore WordPress.Security.NonceVerification.Missing
	$post_id = isset( $_POST['post_id'] ) && is_string( $_POST['post_id'] ) ? itech_ecp_document_id( sanitize_text_field( wp_unslash( $_POST['post_id'] ) ) ) : 0;

	if ( ! $post_id || ! check_ajax_referer( 'itech_ecp_upload_' . $post_id, 'nonce', false ) ||
		! current_user_can( 'upload_files' ) || ! current_user_can( 'edit_post', $post_id ) || ! defined( 'ELEMENTOR_VERSION' ) ) {
		wp_send_json_error( array( 'message' => __( 'Upload permission or session expired. Reload Elementor.', 'itech-elementor-clipboard' ) ), 403 );
	}

	// PHP supplies this temporary path. Do not sanitize it into a different path;
	// verify that it is a genuine HTTP upload before inspecting it.
	// phpcs:disable WordPress.Security.ValidatedSanitizedInput.InputNotSanitized
	if ( ! isset( $_FILES['image']['tmp_name'], $_FILES['image']['error'] ) ||
		! is_string( $_FILES['image']['tmp_name'] ) ||
		UPLOAD_ERR_OK !== $_FILES['image']['error'] ||
		! is_uploaded_file( $_FILES['image']['tmp_name'] ) ) {
		wp_send_json_error( array( 'message' => __( 'No valid image received. Check server upload limits.', 'itech-elementor-clipboard' ) ), 400 );
	}
	$tmp = $_FILES['image']['tmp_name'];
	// phpcs:enable WordPress.Security.ValidatedSanitizedInput.InputNotSanitized

	$size = wp_filesize( $tmp );
	if ( ! $size || $size > min( wp_max_upload_size(), 20 * MB_IN_BYTES ) ) {
		wp_send_json_error( array( 'message' => __( 'Screenshot exceeds the allowed upload size.', 'itech-elementor-clipboard' ) ), 413 );
	}

	require_once ABSPATH . 'wp-admin/includes/file.php';
	require_once ABSPATH . 'wp-admin/includes/media.php';
	require_once ABSPATH . 'wp-admin/includes/image.php';

	$types      = array( 'image/png' => 'png', 'image/jpeg' => 'jpg', 'image/webp' => 'webp', 'image/gif' => 'gif' );
	$mime       = wp_get_image_mime( $tmp );
	$dimensions = wp_getimagesize( $tmp );
	if ( ! isset( $types[ $mime ] ) || ! $dimensions || $dimensions[0] * $dimensions[1] > 40000000 ) {
		wp_send_json_error( array( 'message' => __( 'Unsupported image format or image dimensions too large.', 'itech-elementor-clipboard' ) ), 415 );
	}
	$filename = sanitize_file_name( 'screenshot-' . gmdate( 'Ymd-His' ) . '-' . wp_generate_password( 8, false, false ) . '.' . $types[ $mime ] );
	$checked  = wp_check_filetype_and_ext( $tmp, $filename, get_allowed_mime_types() );
	if ( empty( $checked['ext'] ) || $mime !== $checked['type'] ) {
		wp_send_json_error( array( 'message' => __( 'This image type is not permitted by your site.', 'itech-elementor-clipboard' ) ), 415 );
	}

	// Reconstruct the one file record with validated values. Native WordPress media
	// handling still enforces upload permissions, MIME checks, filters and storage.
	$_FILES['image'] = array(
		'name'     => $filename,
		'type'     => $mime,
		'tmp_name' => $tmp,
		'error'    => UPLOAD_ERR_OK,
		'size'     => $size,
	);
	$id = media_handle_upload( 'image', $post_id, array(), array( 'test_form' => false ) );
	if ( is_wp_error( $id ) ) {
		wp_send_json_error( array( 'message' => $id->get_error_message() ), 400 );
	}
	$image = wp_get_attachment_image_src( $id, 'full' );
	if ( ! $image ) {
		wp_send_json_error( array( 'message' => __( 'Image uploaded, but its URL could not be resolved. Check Media Library.', 'itech-elementor-clipboard' ) ), 500 );
	}
	wp_send_json_success( array( 'id' => $id, 'url' => esc_url_raw( $image[0] ), 'width' => absint( $image[1] ), 'height' => absint( $image[2] ) ) );
}
add_action( 'wp_ajax_itech_ecp_upload', 'itech_ecp_upload' );
