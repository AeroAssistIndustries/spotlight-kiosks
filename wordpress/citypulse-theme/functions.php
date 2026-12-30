<?php
/**
 * CityPulse Kiosks theme functions.
 * @package CityPulse
 */
defined( 'ABSPATH' ) || exit;

define( 'CITYPULSE_VERSION', '1.5.21' );

require get_theme_file_path( 'inc/settings.php' );
require get_theme_file_path( 'inc/setup.php' );
require get_theme_file_path( 'inc/forms.php' );
require get_theme_file_path( 'inc/documents.php' );
require get_theme_file_path( 'inc/visits.php' );
require get_theme_file_path( 'inc/kiosks.php' );
require get_theme_file_path( 'inc/fleet.php' );
require get_theme_file_path( 'inc/media.php' );
require get_theme_file_path( 'inc/access.php' );
require get_theme_file_path( 'inc/careers.php' );
require get_theme_file_path( 'inc/security.php' );

add_action( 'after_setup_theme', function () {
	add_theme_support( 'title-tag' );
	add_theme_support( 'html5', array( 'script', 'style', 'search-form', 'gallery', 'caption' ) );
	add_theme_support( 'responsive-embeds' );
} );

/** Styles and scripts. Every script checks for its own elements, so loading them on every page is safe. */
add_action( 'wp_enqueue_scripts', function () {
	$v   = CITYPULSE_VERSION;
	$uri = get_theme_file_uri( 'assets/' );

	wp_enqueue_style( 'citypulse', $uri . 'styles.css', array(), $v );

	wp_enqueue_script( 'citypulse-pricing', $uri . 'pricing.js', array(), $v, false );
	wp_enqueue_script( 'citypulse-qr', $uri . 'vendor/qrcode-generator.js', array(), $v, true );
	wp_enqueue_script( 'citypulse-kiosk', $uri . 'kiosk.js', array( 'citypulse-qr' ), $v, true );
	wp_enqueue_script( 'citypulse-concierge', $uri . 'concierge.js', array( 'citypulse-integrations' ), $v, true );
	wp_enqueue_script( 'citypulse-integrations', $uri . 'integrations.js', array(), $v, true );
	wp_add_inline_script( 'citypulse-integrations', 'window.CITYPULSE_CONFIG = ' . wp_json_encode( citypulse_public_config() ) . ';', 'before' );
	wp_enqueue_script( 'citypulse-checkout', $uri . 'checkout.js', array( 'citypulse-integrations' ), $v, true );
	wp_enqueue_script( 'citypulse-site', $uri . 'site.js', array( 'citypulse-integrations' ), $v, true );
	if ( is_front_page() || is_page( array( 'kiosk', 'test-the-kiosk' ) ) ) { // the 3D kiosk (the home page opens with it)
		wp_enqueue_style( 'citypulse-3d', 'https://kiosk.citypulsekiosks.com/assets/k3d/' . 'k3d.css', array( 'citypulse' ), $v );
		wp_enqueue_style( 'citypulse-renders', 'https://kiosk.citypulsekiosks.com/assets/k3d/' . 'renders.css', array( 'citypulse-3d' ), $v );
		wp_enqueue_script( 'citypulse-3d', 'https://kiosk.citypulsekiosks.com/assets/k3d/' . 'city.js', array(), $v, true );
	}
	if ( is_page( 'test-the-kiosk' ) ) {
		wp_enqueue_script( 'citypulse-test-kiosk', $uri . 'test-kiosk.js', array(), $v, true );
	}
} );

/** Icons, meta description and social tags. */
add_action( 'wp_head', function () {
	$uri  = get_theme_file_uri( 'assets/' );
	// Let an SEO plugin own the description and social tags if one is active.
	$seo_plugin = defined( 'WPSEO_VERSION' ) || defined( 'RANK_MATH_VERSION' ) || defined( 'AIOSEO_VERSION' ) || defined( 'SEOPRESS_VERSION' );
	$desc = is_singular() ? get_post_meta( get_the_ID(), '_citypulse_desc', true ) : '';
	if ( ! $desc ) {
		$desc = get_bloginfo( 'description' );
	}
	$desc = str_replace( array( '602-887-4058', '(602) 887-4058' ), array( '602-975-5513', '(602) 975-5513' ), (string) $desc );
	if ( ! $seo_plugin ) {
		echo '<meta name="description" content="' . esc_attr( $desc ) . "\">\n";
		echo '<meta property="og:title" content="' . esc_attr( wp_get_document_title() ) . "\">\n";
		echo '<meta property="og:description" content="' . esc_attr( $desc ) . "\">\n";
		echo '<meta property="og:image" content="' . esc_url( $uri . 'og-card.png' ) . "\">\n";
		echo "<meta property=\"og:image:width\" content=\"1200\">\n<meta property=\"og:image:height\" content=\"630\">\n";
		echo "<meta property=\"og:site_name\" content=\"CityPulse Kiosks\">\n";
		echo "<meta name=\"twitter:card\" content=\"summary_large_image\">\n";
	}
	foreach ( array( 'bricolage', 'instrument' ) as $font ) { // the two fonts of the first screen, together with the page itself
		echo '<link rel="preload" href="' . esc_url( $uri . 'fonts/' . $font . '.woff2' ) . "\" as=\"font\" type=\"font/woff2\" crossorigin>\n";
	}
	echo "<meta name=\"theme-color\" content=\"#0F1C2B\">\n";
	if ( ! has_site_icon() ) {
		echo '<link rel="icon" href="' . esc_url( $uri . 'favicon.svg' ) . "\" type=\"image/svg+xml\">\n";
		echo '<link rel="icon" href="' . esc_url( $uri . 'favicon.png' ) . "\" type=\"image/png\" sizes=\"64x64\">\n";
		echo '<link rel="apple-touch-icon" href="' . esc_url( $uri . 'apple-touch-icon.png' ) . "\">\n";
		echo '<link rel="manifest" href="' . esc_url( $uri . 'site.webmanifest' ) . "\">\n";
	}
}, 1 );

/** Page content stores links as {{CP_HOME}} and assets as {{CP_ASSETS}}; resolve them on output. */
function citypulse_resolve_tokens( $html ) {
	return strtr( $html, array(
		'{{CP_HOME}}'   => esc_url( home_url( '/' ) ),
		'{{CP_ASSETS}}' => esc_url( get_theme_file_uri( 'assets/' ) ),
	) );
}
add_filter( 'the_content', 'citypulse_resolve_tokens', 99 );

/** The site's copy uses straight quotes inside HTML attributes and scripts; keep WordPress from curling them. */
add_filter( 'run_wptexturize', function ( $run ) {
	return is_page() ? false : $run;
} );

/** The 3D kiosk's first picture and file version. The page content names the files of the day it was written; on output the theme puts in
    today's: the opening picture of the film, in the size the window needs, and the number that makes browsers fetch matching files. */
define( 'CITYPULSE_3D', '10' );

add_filter( 'the_content', function ( $c ) {
	if ( false === strpos( $c, 'id="k3"' ) ) {
		return $c;
	}
	$c = (string) preg_replace( '/(id="k3"[^>]*? data-v=")\d+"/', '${1}' . CITYPULSE_3D . '"', $c );
	$q = '?v=' . CITYPULSE_3D;
	if ( false !== strpos( $c, '/k3d/film/' ) ) {
		return (string) preg_replace( '/(\/k3d\/film\/[a-z0-9-]+\.(?:avif|jpg))(?:\?v=\d+)?/', '${1}' . $q, $c ); // these pages name the pictures themselves
	}
	$b   = 'https://kiosk.citypulsekiosks.com/assets/k3d/film/' . ( false !== strpos( $c, 'k3-film' ) ? 'open-' : 'kiosk-' ); // the home page film, or the kiosk page's own view
	$pic = '<picture><source media="(max-width:559px),(max-width:759px) and (min-height:521px),(max-width:1099px) and (max-aspect-ratio:20/23)" type="image/avif" srcset="' . $b . 'phone-1080.avif' . $q . ' 1080w, ' . $b . 'phone-1620.avif' . $q . ' 1620w" sizes="100vw">'
		. '<source type="image/avif" srcset="' . $b . '1600.avif' . $q . ' 1600w, ' . $b . '2560.avif' . $q . ' 2560w, ' . $b . '3840.avif' . $q . ' 3840w" sizes="max(100vw,215vh)">'
		. '<img class="k3-poster" src="' . $b . '2560.jpg' . $q . '" width="2560" height="1190" alt="A CityPulse kiosk standing on a small glowing city planet at night" fetchpriority="high"></picture>';
	$new = preg_replace( '/<picture><source media="\(max-width:559px\)[^>]*><img [^>]*class="k3-poster"[^>]*><\/picture>/', $pic, $c, 1 );
	return is_string( $new ) ? $new : $c;
}, 21 );

/** Pictures that are also kept in a larger size: the browser gets the choice, so they stay sharp on phones, wide and high-resolution screens.
    The page content names one file only. */
add_filter( 'the_content', function ( $c ) {
	$a    = get_theme_file_uri( 'assets/' );
	$pics = array(
		'kiosk-lexen-sm.jpg'  => array( '(max-width:900px) 92vw, 40vw', array( 'kiosk-lexen-sm.jpg' => 900, 'kiosk-lexen.jpg' => 1600 ) ),
		'kiosk-screen-sm.jpg' => array( '(max-width:640px) 66vw, 300px', array( 'kiosk-screen-sm.jpg' => 360, 'kiosk-screen.jpg' => 720, 'kiosk-screen-1080.webp' => 1080 ) ),
		'kiosk-screen.jpg'    => array( '(max-width:640px) 90vw, 460px', array( 'kiosk-screen.jpg' => 720, 'kiosk-screen-1080.webp' => 1080 ) ),
	);
	foreach ( $pics as $file => $p ) {
		$set = array();
		foreach ( $p[1] as $f => $w ) {
			$set[] = esc_url( $a . $f ) . ' ' . $w . 'w';
		}
		$c = str_replace( 'assets/' . $file . '" ', 'assets/' . $file . '" srcset="' . implode( ', ', $set ) . '" sizes="' . $p[0] . '" ', $c );
	}
	$k = 'https://kiosk.citypulsekiosks.com/assets/k3d/img/';
	foreach ( array( 'lobby', 'macro' ) as $n ) {
		$c = str_replace( $k . $n . '.webp"', $k . $n . '.webp" srcset="' . $k . $n . '.webp 2400w, ' . $k . $n . '-3840.webp 3840w" sizes="100vw"', $c );
	}
	return $c;
}, 100 );

/** Path of the current request relative to the site root, e.g. "advertise/" or "venues/hotels/". */
function citypulse_current_path() {
	static $path = null;
	if ( null === $path ) {
		$req  = wp_parse_url( isset( $_SERVER['REQUEST_URI'] ) ? wp_unslash( $_SERVER['REQUEST_URI'] ) : '/', PHP_URL_PATH ); // phpcs:ignore
		$base = wp_parse_url( home_url( '/' ), PHP_URL_PATH );
		$path = ltrim( substr( (string) $req, strlen( (string) $base ) ), '/' );
		if ( $path && '/' !== substr( $path, -1 ) ) {
			$path .= '/';
		}
	}
	return $path;
}
function citypulse_current_attr( $href ) {
	if ( citypulse_current_path() === $href ) {
		echo ' aria-current="page"';
	}
}
function citypulse_current_class( $key, $hrefs ) {
	$p = citypulse_current_path();
	/* The menu's own section ("advertise/…") or one of its pages. Matching whole path segments keeps look-alike addresses such as advertiser-agreement/ and kiosk-app/ from lighting up a menu. Blog pages belong to Company. */
	if ( $p && ( 0 === strpos( $p, $key . '/' ) || in_array( $p, $hrefs, true ) || ( 'resources' === $key && 0 === strpos( $p, 'blog/' ) ) ) ) {
		echo ' current';
	}
}

/* Payments now go through Square (Settings > CityPulse). The home page checkout is long enough that the host's
   firewall blocks saving it from the editor, so its payment line is corrected here. */
add_filter( 'the_content', function ( $c ) {
	return str_replace( 'Payment is handled securely by Stripe.', 'Payment is handled securely by Square.', $c );
}, 20 );

/* Advertiser dashboard at /advertiser/: the site's header and footer around the dashboard app, which comes from
   Sales Studio (sign-in by an emailed one-time link; customers see only their own account). Not indexed. */
add_action( 'template_redirect', function () {
	$path = trim( (string) wp_parse_url( isset( $_SERVER['REQUEST_URI'] ) ? wp_unslash( $_SERVER['REQUEST_URI'] ) : '', PHP_URL_PATH ), '/' ); // phpcs:ignore
	if ( 'advertiser' !== $path ) {
		return;
	}
	global $wp_query;
	$wp_query->is_404 = false;
	status_header( 200 );
	nocache_headers();
	header( 'X-Robots-Tag: noindex, nofollow' );
	add_filter( 'pre_get_document_title', function () { return 'Advertiser dashboard – CityPulse Kiosks'; } );
	add_filter( 'wp_robots', function ( $r ) { $r['noindex'] = true; $r['nofollow'] = true; return $r; } );
	$api = 'https://sales.citypulsekiosks.com';
	wp_enqueue_style( 'citypulse-advertiser', $api . '/advertiser.css', array( 'citypulse' ), CITYPULSE_VERSION );
	wp_enqueue_script( 'citypulse-advertiser', $api . '/advertiser.js', array(), CITYPULSE_VERSION, true );
	get_header();
	echo '<main id="main" class="advertiser-page"><div class="wrap"><div id="cp-adv" data-api="' . esc_url( $api ) . '"><p style="padding:60px 0;text-align:center">Loading your dashboard…</p></div></div></main>';
	get_footer();
	exit;
} );

/** Don't advertise the WordPress version in the page head or feeds. */
remove_action( 'wp_head', 'wp_generator' );
add_filter( 'the_generator', '__return_empty_string' );

/* /favicon.ico: browsers, search engines and link previews ask for this address directly. Without a Site Icon set, WordPress answers with its own "W" logo, so send the CityPulse icon instead. */
add_action( 'do_faviconico', function () {
	if ( has_site_icon() ) {
		return;
	}
	wp_safe_redirect( get_theme_file_uri( 'assets/favicon.png' ), 302 );
	exit;
}, 5 );

/* Live chat (the Live Chat Hub on aeroassist.us, site "citypulse"): on the public pages only, not the kiosk screens, the phone guide or the team and advertiser tools. */
add_action( 'wp_footer', function () {
	if ( is_page( array( 'kiosk-app', 'kiosk-test', 'kiosk-show', 'kiosk-player', 'concierge', 'operations', 'host', 'company-documents', 'advertiser' ) ) ) {
		return;
	}
	echo '<script src="https://aeroassist.us/wp-content/plugins/live-chat-hub/assets/widget.js?v=1.0.0" data-site="citypulse" data-api="https://aeroassist.us/wp-json/lch/v1" defer></script>' . "\n"; // phpcs:ignore WordPress.WP.EnqueuedResources
}, 50 );
