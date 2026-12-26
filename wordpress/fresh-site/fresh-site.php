<?php
/**
 * Plugin Name: Fresh Site
 * Description: Keeps returning visitors on the current version of the site. When the site has changed since a browser last saw it, that browser drops its saved copy and loads the new one.
 * Version: 1.0.0
 * Author: Landmark Digital
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * When the site last changed, as one number (seconds): the newest of the last edit to a page or post, the last upload of the theme or of an
 * active plugin, and the last WordPress update. It only ever goes up, so a browser can tell "newer than what I have" from "older".
 */
function fresh_site_stamp() {
	static $s = null;
	if ( null !== $s ) {
		return $s;
	}
	$t   = array( (int) get_option( 'fresh_site_bump', 0 ), (int) strtotime( get_lastpostmodified( 'gmt' ) . ' GMT' ) );
	$t[] = (int) @filemtime( ABSPATH . WPINC . '/version.php' );
	foreach ( array( '/style.css', '/functions.php' ) as $f ) {
		$t[] = (int) @filemtime( get_stylesheet_directory() . $f );
	}
	foreach ( (array) get_option( 'active_plugins', array() ) as $p ) {
		$t[] = (int) @filemtime( WP_PLUGIN_DIR . '/' . $p );
	}
	$s = max( $t );
	return $s;
}

/**
 * In every page's head: the number above and a few lines of script.
 *  1. This browser last saw an older site (or was never here): it is told to drop what it saved from this site, and a returning
 *     visitor's page loads again so that nothing old stays on screen.
 *  2. The page itself came out of the browser's own saved copy: the server's copy is asked for its number, and if that one is newer the
 *     browser drops its saved copy and loads the page again. This is what hosts need that let browsers keep pages for weeks.
 * Signed-in people always get pages made for them on the spot, so they are left alone.
 */
add_action( 'wp_head', function () {
	if ( is_user_logged_in() || is_preview() || is_customize_preview() || is_feed() ) {
		return;
	}
	$s = fresh_site_stamp();
	if ( $s < 1 ) {
		return;
	}
	$ajax = admin_url( 'admin-ajax.php', 'relative' );
	echo '<meta name="fresh-site" content="' . (int) $s . '">' . "\n";
	?>
<script>(function(){try{var s=<?php echo (int) $s; ?>,k='fresh-site',L=window.localStorage,S=window.sessionStorage,had=+L.getItem(k)||0,
drop=function(n){try{L.setItem(k,n)}catch(e){return}if(+L.getItem(k)!==n)return;fetch(<?php echo wp_json_encode( $ajax ); ?>,{method:'POST',credentials:'same-origin',cache:'no-store',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'action=fresh_site'}).catch(function(){}).then(function(){if(had)location.reload()})};
if(s>had){drop(s);return}
var n=window.performance&&performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];if(n&&n.transferSize>0)return;
var p=k+':'+location.pathname;fetch(location.pathname+location.search,{cache:'no-store',credentials:'omit'}).then(function(r){return r.ok?r.text():''}).then(function(t){var m=/<meta name="fresh-site" content="(\d+)">/.exec(t),e=m?+m[1]:0;if(e>s&&+S.getItem(p)!==e){S.setItem(p,e);drop(Math.max(e,had))}}).catch(function(){})}catch(e){}})();</script>
	<?php
}, 0 );

/** The address the script calls: the answer carries the instruction that makes a browser drop what it saved from this site (its cache only; sign-ins and settings stay). */
function fresh_site_drop() {
	nocache_headers();
	header( 'Clear-Site-Data: "cache"' );
	wp_die( '', '', array( 'response' => 200 ) );
}
add_action( 'wp_ajax_nopriv_fresh_site', 'fresh_site_drop' );
add_action( 'wp_ajax_fresh_site', 'fresh_site_drop' );
