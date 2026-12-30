<?php
/**
 * Site hardening (theme 1.5.18, Dec 2026). Nothing here changes what visitors see.
 *
 * - XML-RPC off (xmlrpc.php answers 403): nothing on the site uses it, and it is the usual door for password guessing and pingback abuse.
 * - The public "list of users" address, author pages and ?author=N answer nothing, so the admin account can't be looked up.
 * - Sign-in: one generic error message, and a pause after repeated wrong passwords from the same address.
 * - No editing of theme or plugin files from wp-admin.
 * - Browsers are told to always use https for this site.
 */
defined( 'ABSPATH' ) || exit;

/* No theme/plugin file editor in wp-admin: a stolen admin session can't rewrite the site's code from there. */
if ( ! defined( 'DISALLOW_FILE_EDIT' ) ) {
	define( 'DISALLOW_FILE_EDIT', true );
}

/* XML-RPC: the address answers "403" and nothing else. The filters below stay as a second lock, and remove the pingback header. */
if ( defined( 'XMLRPC_REQUEST' ) && XMLRPC_REQUEST ) {
	status_header( 403 );
	header( 'Content-Type: text/plain; charset=utf-8' );
	exit( 'XML-RPC is turned off on this site.' );
}
add_filter( 'xmlrpc_enabled', '__return_false' );
add_filter( 'xmlrpc_methods', '__return_empty_array' );
add_filter( 'pings_open', '__return_false', 99 );
add_filter( 'wp_headers', function ( $headers ) {
	unset( $headers['X-Pingback'] );
	return $headers;
} );
remove_action( 'wp_head', 'rsd_link' );
remove_action( 'wp_head', 'wlwmanifest_link' );

/* The user list in the REST API is for signed-in staff only. */
add_filter( 'rest_endpoints', function ( $endpoints ) {
	if ( is_user_logged_in() ) {
		return $endpoints;
	}
	foreach ( array_keys( $endpoints ) as $route ) {
		if ( 0 === strpos( $route, '/wp/v2/users' ) ) {
			unset( $endpoints[ $route ] );
		}
	}
	return $endpoints;
} );

/* Author pages and ?author=N go to the blog; shared-link previews don't name the account. */
add_action( 'template_redirect', function () {
	if ( is_author() || ( isset( $_GET['author'] ) && ! is_admin() ) ) { // phpcs:ignore WordPress.Security.NonceVerification
		wp_safe_redirect( home_url( '/blog/' ), 301 );
		exit;
	}
}, 1 );
add_filter( 'oembed_response_data', function ( $data ) {
	unset( $data['author_name'], $data['author_url'] );
	return $data;
} );

/* Sign-in: the same message whether the username or the password was wrong. */
add_filter( 'login_errors', function ( $error ) {
	global $errors;
	$codes = is_wp_error( $errors ) ? $errors->get_error_codes() : array();
	if ( array_intersect( $codes, array( 'invalid_username', 'invalid_email', 'incorrect_password', 'invalidcombo' ) ) ) {
		return 'The username or password is incorrect.';
	}
	return $error;
} );

/* Sign-in: after 8 wrong passwords from one address, that address waits 15 minutes. */
function citypulse_login_key() {
	$ip = isset( $_SERVER['REMOTE_ADDR'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) ) : '';
	return 'cp_lf_' . md5( $ip );
}
add_action( 'wp_login_failed', function () {
	$key = citypulse_login_key();
	set_transient( $key, (int) get_transient( $key ) + 1, 15 * MINUTE_IN_SECONDS );
} );
add_filter( 'authenticate', function ( $user, $username = '', $password = '' ) {
	if ( '' !== (string) $username && '' !== (string) $password && (int) get_transient( citypulse_login_key() ) >= 8 ) {
		return new WP_Error( 'cp_too_many', 'Too many sign-in attempts. Please try again in 15 minutes.' );
	}
	return $user;
}, 99, 3 );

/* Always https: browsers remember it for a year. This site only; subdomains are not included. */
add_action( 'send_headers', function () {
	if ( is_ssl() && ! headers_sent() ) {
		header( 'Strict-Transport-Security: max-age=31536000' );
	}
} );
