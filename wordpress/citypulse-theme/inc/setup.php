<?php
/**
 * Creates the site's pages from content/pages.json when the theme is activated.
 * @package CityPulse
 */
defined( 'ABSPATH' ) || exit;

function citypulse_install_pages( $overwrite = false ) {
	$file  = get_theme_file_path( 'content/pages.json' );
	$pages = json_decode( file_get_contents( $file ), true ); // phpcs:ignore
	$res   = array( 'created' => 0, 'updated' => 0 );
	if ( ! is_array( $pages ) ) {
		return $res;
	}
	// The content contains forms, SVG and data attributes; keep WordPress from stripping them on insert.
	kses_remove_filters();
	foreach ( $pages as $p ) {
		$parent_id = 0;
		if ( $p['parent'] ) {
			$parent = get_page_by_path( $p['parent'] );
			$parent_id = $parent ? $parent->ID : 0;
		}
		$existing = get_page_by_path( $p['path'] );
		$data = array(
			'post_type'    => 'page',
			'post_status'  => 'publish',
			'post_title'   => $p['title'],
			'post_name'    => $p['slug'],
			'post_parent'  => $parent_id,
			'post_content' => wp_slash( $p['content'] ),
		);
		if ( $existing ) {
			if ( ! $overwrite ) {
				continue;
			}
			$data['ID'] = $existing->ID;
			$id         = wp_update_post( $data );
			$res['updated']++;
		} else {
			$id = wp_insert_post( $data );
			$res['created']++;
		}
		if ( $id && ! is_wp_error( $id ) ) {
			update_post_meta( $id, '_citypulse_desc', $p['description'] );
			if ( 'privacy' === $p['path'] ) {
				update_option( 'wp_page_for_privacy_policy', $id );
			}
			if ( ! empty( $p['front'] ) ) {
				update_option( 'show_on_front', 'page' );
				update_option( 'page_on_front', $id );
			}
		}
	}
	kses_init_filters();
	return $res;
}

/** Once: switch the advertiser term on the live pages from three years to one year (Oct 2026), keeping every other edit. */
add_action( 'init', function () {
	if ( (int) get_option( 'citypulse_term_v' ) >= 1 ) {
		return;
	}
	$swap = array(
		'Your order has an initial term of three years.' => 'Your order has an initial term of one year.',
		'The term renews automatically for further three-year periods unless you cancel.' => 'The term renews automatically for further one-year periods unless you cancel.',
		'You may cancel after the first year of the three-year term by emailing' => 'You may cancel at any time by emailing',
		'including billing, the three-year term and cancellation' => 'including billing, the one-year term and cancellation',
	);
	foreach ( array( "'", '’', '&#039;', '&#x27;', '&rsquo;' ) as $q ) {
		$swap[ 'Cancelling stops future payments and takes effect at the end of the period you' . $q . 've already paid for. You can' . $q . 't cancel during the first year.' ] = 'Cancelling stops the next renewal and takes effect at the end of the current one-year term; monthly plans keep billing until then.';
	}
	$pages = get_posts( array( 'post_type' => 'page', 'post_status' => array( 'publish', 'draft', 'private' ), 'numberposts' => -1 ) );
	kses_remove_filters();
	foreach ( $pages as $pg ) {
		$new = strtr( $pg->post_content, $swap );
		if ( $new !== $pg->post_content ) {
			wp_update_post( array( 'ID' => $pg->ID, 'post_content' => wp_slash( $new ) ) );
		}
	}
	kses_init_filters();
	update_option( 'citypulse_term_v', 1 );
	if ( function_exists( 'wp_cache_flush' ) ) {
		wp_cache_flush();
	}
}, 20 );

/** Once (theme 1.4.4, Dec 2026): phone number by the main buttons, contract terms by checkout, extra-location price on the home slide, softer payback line. Every other edit stays. */
add_action( 'init', function () {
	if ( (int) get_option( 'citypulse_content_v' ) >= 2 ) {
		return;
	}
	$swap = array(
		'<span>new regular customer can pay for the whole year</span>' => '<span>new regular customer could cover the whole year</span>',
		'<li>12 months on screen (or month to month)</li>' => '<li>One-year term, billed yearly or monthly</li>',
		'<ul class="hero2-points">' => '<p class="hero2-call">Questions? Call <a href="tel:+16029755513">602-975-5513</a></p>
      <ul class="hero2-points">',
		'<li>Report of views, taps and scans</li></ul>' => '<li>Report of views, taps and scans</li></ul>
    <p class="fine co-help">One-year term that renews yearly. Cancel any time and it won’t renew. Questions? Call <a href="tel:+16029755513">602-975-5513</a>.</p>',
		'<p class="slide-note">Or <span class="cp-p" data-reg="$120">$90</span> a month per location. ' => '<p class="slide-note">Or <span class="cp-p" data-reg="$120">$90</span> a month per location. Each location after 5 is <span class="cp-p" data-reg="$600">$450</span> a year. ',
	);
	$pages = get_posts( array( 'post_type' => 'page', 'post_status' => array( 'publish', 'draft', 'private' ), 'numberposts' => -1 ) );
	kses_remove_filters();
	foreach ( $pages as $pg ) {
		$new = $pg->post_content;
		foreach ( $swap as $from => $to ) {
			if ( false !== strpos( $new, $from ) && false === strpos( $new, $to ) ) {
				$new = str_replace( $from, $to, $new );
			}
		}
		if ( $new !== $pg->post_content ) {
			wp_update_post( array( 'ID' => $pg->ID, 'post_content' => wp_slash( $new ) ) );
		}
	}
	kses_init_filters();
	update_option( 'citypulse_content_v', 2 );
	if ( function_exists( 'wp_cache_flush' ) ) {
		wp_cache_flush();
	}
}, 21 );

/** Once (theme 1.5.0, Dec 2026): the kiosk in 3D on /kiosk/ and /test-the-kiosk/, with the new renders. Only those two pages change, and only the blocks named here; WordPress keeps the earlier version under Revisions. */
add_action( 'init', function () {
	if ( (int) get_option( 'citypulse_3d_v' ) >= 1 ) {
		return;
	}
	$new = json_decode( (string) file_get_contents( get_theme_file_path( 'content/kiosk-3d.json' ) ), true ); // phpcs:ignore
	if ( empty( $new['kiosk'] ) || empty( $new['test'] ) ) {
		return;
	}
	update_option( 'citypulse_3d_v', 1 );
	$split = function ( $c ) {
		return preg_match_all( '/<!-- wp:html -->.*?<!-- \/wp:html -->/s', $c, $m ) ? $m[0] : array();
	};
	kses_remove_filters();
	$pg = get_page_by_path( 'kiosk' );
	if ( $pg && false === strpos( $pg->post_content, 'id="k3"' ) ) {
		$out  = array();
		$done = false;
		foreach ( $split( $pg->post_content ) as $b ) {
			if ( false !== strpos( $b, 'class="page-hero"' ) ) {
				$out  = array_merge( $out, $new['kiosk'] );
				$done = true;
			} elseif ( false === strpos( $b, 'id="hardware"' ) && false === strpos( $b, 'id="demo"' ) && false === strpos( $b, 'Know the venue.' ) ) {
				$out[] = $b;
			}
		}
		if ( $done ) {
			wp_update_post( array( 'ID' => $pg->ID, 'post_content' => wp_slash( implode( "\n\n", $out ) ) ) );
		}
	}
	$pg = get_page_by_path( 'test-the-kiosk' );
	if ( $pg && false === strpos( $pg->post_content, 'id="k3"' ) ) {
		$c = str_replace( '<h1 id="tk-title">Test the kiosk.</h1>', '<h2 id="tk-title">Ask it anything.</h2>', $pg->post_content );
		wp_update_post( array( 'ID' => $pg->ID, 'post_content' => wp_slash( $new['test'] . "\n\n" . $c ) ) );
	}
	kses_init_filters();
	if ( function_exists( 'wp_cache_flush' ) ) {
		wp_cache_flush();
	}
}, 22 );

/** Once (theme 1.5.1, Dec 2026): the home page opens with the 3D kiosk in place of the text hero. Only that one block changes. The orange ring left the 3D kiosk, so the line that mentioned it on /kiosk/ and /test-the-kiosk/ is reworded. WordPress keeps the earlier versions under Revisions. */
add_action( 'init', function () {
	if ( (int) get_option( 'citypulse_hero3d_v' ) >= 1 ) {
		return;
	}
	$new = json_decode( (string) file_get_contents( get_theme_file_path( 'content/home-3d.json' ) ), true ); // phpcs:ignore
	if ( empty( $new['hero'] ) ) {
		return;
	}
	update_option( 'citypulse_hero3d_v', 1 );
	kses_remove_filters();
	$id = (int) get_option( 'page_on_front' );
	$pg = $id ? get_post( $id ) : get_page_by_path( 'home' );
	if ( $pg && false === strpos( $pg->post_content, 'k3-film' ) && preg_match_all( '/<!-- wp:html -->.*?<!-- \/wp:html -->/s', $pg->post_content, $m ) ) {
		$out  = array();
		$done = false;
		foreach ( $m[0] as $b ) {
			if ( ! $done && false !== strpos( $b, 'class="hero2"' ) ) {
				$out[] = $new['hero'];
				$done  = true;
			} else {
				$out[] = $b;
			}
		}
		if ( $done ) {
			wp_update_post( array( 'ID' => $pg->ID, 'post_content' => wp_slash( implode( "\n\n", $out ) ) ) );
		}
	}
	foreach ( array( 'kiosk', 'test-the-kiosk' ) as $slug ) {
		$pg  = get_page_by_path( $slug );
		if ( ! $pg ) {
			continue;
		}
		$c = str_replace( 'Type it and watch the card and the ring change.', 'Type it and watch the kiosk screen change.', $pg->post_content );
		$c = (string) preg_replace( '/(id="k3" data-assets="[^"]*" data-v=")\d+"/', '${1}' . (int) $new['v'] . '"', $c ); // so browsers fetch the new 3D files
		if ( $c !== $pg->post_content ) {
			wp_update_post( array( 'ID' => $pg->ID, 'post_content' => wp_slash( $c ) ) );
		}
	}
	kses_init_filters();
	if ( function_exists( 'wp_cache_flush' ) ) {
		wp_cache_flush();
	}
}, 23 );

/** Once (theme 1.5.15, Dec 2026): the Privacy Policy named GitHub Pages and Google Fonts as the Site's providers and said the Site sets no cookies. The site is on GoDaddy with its own fonts, and the host sets visit cookies. Only those two sentences and the effective date change, on the Privacy Policy page only. */
add_action( 'init', function () {
	if ( (int) get_option( 'citypulse_privacy_v' ) >= 1 ) {
		return;
	}
	$pg = get_page_by_path( 'privacy' );
	if ( $pg ) {
		$swap = array(
			'The Site is hosted by GitHub Pages and uses fonts served by Google Fonts. When your browser loads a page, these providers receive standard technical information' => 'The Site is hosted by GoDaddy, and the kiosk demo loads files from kiosk.citypulsekiosks.com, which a separate hosting provider serves. When your browser loads a page, these providers receive standard technical information',
		);
		foreach ( array( "'", '’', '&#039;', '&#x27;', '&rsquo;', '&#8217;' ) as $q ) {
			$swap[ 'The Site doesn' . $q . 't set its own cookies or run analytics or advertising trackers.' ] = 'Our hosting provider sets cookies that measure visits to the Site, such as the pages viewed, the referring site and the type of browser and device. If you use the chat, or sign in to Pulse Club or the advertiser dashboard, your browser keeps a cookie or token so your conversation or sign-in stays open. The Site doesn' . $q . 't run advertising trackers.';
		}
		$new = strtr( $pg->post_content, $swap );
		if ( $new !== $pg->post_content ) {
			$new = str_replace( 'Effective October 22, 2026', 'Effective December 29, 2026', $new );
			kses_remove_filters();
			wp_update_post( array( 'ID' => $pg->ID, 'post_content' => wp_slash( $new ) ) );
			kses_init_filters();
		}
	}
	update_option( 'citypulse_privacy_v', 1 );
	if ( function_exists( 'wp_cache_flush' ) ) {
		wp_cache_flush();
	}
}, 24 );

/** Once (theme 1.5.16, Dec 2026): checkout asks the customer to accept the Advertiser Agreement, and the site had no page to read it on. Adds /advertiser-agreement/ (same clauses as the Sales Studio agreement) and links the checkout box to it. Nothing else changes. */
add_action( 'init', function () {
	if ( (int) get_option( 'citypulse_agreement_v' ) >= 1 ) {
		return;
	}
	kses_remove_filters();
	if ( ! get_page_by_path( 'advertiser-agreement' ) ) {
		$pages = json_decode( file_get_contents( get_theme_file_path( 'content/pages.json' ) ), true ); // phpcs:ignore
		foreach ( (array) $pages as $p ) {
			if ( 'advertiser-agreement' !== $p['path'] ) {
				continue;
			}
			$id = wp_insert_post( array(
				'post_type'    => 'page',
				'post_status'  => 'publish',
				'post_title'   => $p['title'],
				'post_name'    => $p['slug'],
				'post_content' => wp_slash( $p['content'] ),
			) );
			if ( $id && ! is_wp_error( $id ) ) {
				update_post_meta( $id, '_citypulse_desc', $p['description'] );
			}
		}
	}
	$from = '<span>I accept the Advertiser Agreement for this package: placement, artwork, renewal and cancellation terms.</span>';
	$to   = '<span>I accept the <a href="{{CP_HOME}}advertiser-agreement/" target="_blank">Advertiser Agreement</a> for this package: placement, artwork, renewal and cancellation terms.</span>';
	$home = get_post( (int) get_option( 'page_on_front' ) );
	if ( $home && false !== strpos( $home->post_content, $from ) ) {
		wp_update_post( array( 'ID' => $home->ID, 'post_content' => wp_slash( str_replace( $from, $to, $home->post_content ) ) ) );
	}
	kses_init_filters();
	update_option( 'citypulse_agreement_v', 1 );
	if ( function_exists( 'wp_cache_flush' ) ) {
		wp_cache_flush();
	}
}, 25 );

/** Once per brand update: fix the site name if the host set it as one word (e.g. "Citypulsekiosks"). */
add_action( 'init', function () {
	if ( (int) get_option( 'citypulse_brand_v' ) >= 2 ) {
		return;
	}
	$name = (string) get_option( 'blogname' );
	if ( $name !== 'CityPulse Kiosks' && preg_replace( '/[^a-z]/', '', strtolower( $name ) ) === 'citypulsekiosks' ) {
		update_option( 'blogname', 'CityPulse Kiosks' );
	}
	update_option( 'citypulse_brand_v', 2 );
} );

add_action( 'after_switch_theme', function () {
	citypulse_install_pages( false );
	if ( ! get_option( 'permalink_structure' ) ) {
		update_option( 'permalink_structure', '/%postname%/' );
	}
	if ( in_array( get_option( 'blogname' ), array( '', 'WordPress', 'My WordPress Website', 'My Blog' ), true ) ) {
		update_option( 'blogname', 'CityPulse Kiosks' );
	}
	if ( in_array( get_option( 'blogdescription' ), array( '', 'Just another WordPress site' ), true ) ) {
		update_option( 'blogdescription', 'Turn wait time into opportunity.' );
	}
	flush_rewrite_rules();
} );


/** Speed: defer the theme's scripts (WordPress keeps their order) and load web fonts without blocking first paint. */
add_action( 'wp_enqueue_scripts', function () {
	foreach ( array_keys( wp_scripts()->registered ) as $h ) {
		if ( 0 === strpos( $h, 'citypulse-' ) ) {
			wp_script_add_data( $h, 'strategy', 'defer' );
		}
	}
}, 100 );
add_filter( 'style_loader_tag', function ( $html, $handle ) {
	if ( 'citypulse-fonts' !== $handle || is_admin() ) {
		return $html;
	}
	return str_replace( " media='all'", " media='print' onload=\"this.media='all'\"", $html ) . '<noscript>' . $html . '</noscript>';
}, 10, 2 );

// GoDaddy's admin-bar styles (and the editor components they pull in) are only needed when signed in.
add_action( 'wp_print_styles', function () {
	if ( ! is_user_logged_in() ) {
		wp_dequeue_style( 'godaddy-styles' );
		wp_dequeue_style( 'wp-components' );
	}
}, 100 );
