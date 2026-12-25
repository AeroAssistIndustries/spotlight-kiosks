"""Patches the WordPress theme kept in the repo (the one that runs citypulsekiosks.com) with the 3D kiosk. Safe to run again."""
import json,re,os,shutil,zipfile,sys
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); T=R+'/wordpress/citypulse-theme'; NEW='1.5.1'
sys.path.insert(0,R+'/build'); os.chdir(R)
import stage3d, pricing
K3='https://kiosk.citypulsekiosks.com/assets/k3d/'  # the 3D files are served from the kiosk site, like the live kiosk on the test page; the theme stays small
tok=lambda h:h.replace('{R}kiosk-app/?demo=1','https://kiosk.citypulsekiosks.com/kiosk-app/?demo=1').replace('{R}assets/k3d/',K3).replace('{R}assets/','{{CP_ASSETS}}').replace('{R}','{{CP_HOME}}').strip()
blk=lambda h:'<!-- wp:html -->\n'+h.strip()+'\n<!-- /wp:html -->'
stageK=tok(stage3d.stage()); stageT=tok(stage3d.stage(first='touch',title='Test the kiosk.',intro='Tap the screen. It runs the real CityPulse interface, and every touch lights up the city around it.'))
filmH=tok(pricing.fill(stage3d.film())); assert '[[' not in filmH and 'k3-film' in filmH
ren=[tok(x) for x in re.split(r'\n(?=<section)',stage3d.renders().strip())]
def edit(f,fn):
    s=open(f,encoding='utf-8').read(); n=fn(s); open(f,'w',encoding='utf-8').write(n); return n!=s
# 1 assets
shutil.rmtree(T+'/assets/k3d',ignore_errors=True)
for f in ('kiosk-lexen.jpg','kiosk-lexen-sm.jpg','kiosk-screen.jpg','kiosk-screen-sm.jpg','kiosk-screen-1080.webp'): shutil.copy(R+'/assets/'+f,T+'/assets/'+f)
edit(T+'/assets/styles.css',lambda s:s.replace('.tk-hero h1{font:','.tk-hero h2{font:'))
SN='\n/* A business name typed on the 3D kiosk follows the visitor to checkout. */\n(function () {\n  try {\n    var v = JSON.parse(sessionStorage.getItem("k3-ad") || "[]"), f = document.querySelector(\'input[name="business"]\');\n    if (f && v[0] && !f.value) f.value = String(v[0]).slice(0, 60);\n  } catch (e) { /* nothing saved */ }\n})();\n'
edit(T+'/assets/site.js',lambda s:s if 'k3-ad' in s else s.rstrip()+'\n'+SN)
# 2 version and scripts
edit(T+'/style.css',lambda s:re.sub(r'(?m)^Version: .*$','Version: '+NEW,s))
def fn(s):
    s=re.sub(r"define\( 'CITYPULSE_VERSION', '[^']+' \);","define( 'CITYPULSE_VERSION', '%s' );"%NEW,s)
    if 'citypulse-3d' not in s: s=s.replace("	if ( is_page( 'test-the-kiosk' ) ) {\n","	if ( is_page( array( 'kiosk', 'test-the-kiosk' ) ) ) { // the 3D kiosk\n		wp_enqueue_style( 'citypulse-3d', $uri . 'k3d/k3d.css', array( 'citypulse' ), $v );\n		wp_enqueue_style( 'citypulse-renders', $uri . 'k3d/renders.css', array( 'citypulse-3d' ), $v );\n		wp_enqueue_script( 'citypulse-3d', $uri . 'k3d/city.js', array(), $v, true );\n	}\n	if ( is_page( 'test-the-kiosk' ) ) {\n",1)
    s=s.replace("	if ( is_page( array( 'kiosk', 'test-the-kiosk' ) ) ) { // the 3D kiosk","	if ( is_front_page() || is_page( array( 'kiosk', 'test-the-kiosk' ) ) ) { // the 3D kiosk (the home page opens with it)")
    return s.replace("$uri . 'k3d/","'"+K3+"' . '")
edit(T+'/functions.php',fn); assert 'citypulse-3d' in open(T+'/functions.php').read()
# 3 the page blocks, read by the one-time update below and used for new installs
json.dump({'kiosk':[blk(stageK)]+[blk(x) for x in ren],'test':blk(stageT)},open(T+'/content/kiosk-3d.json','w'),ensure_ascii=False,indent=1)
json.dump({'v':int(stage3d.V),'hero':blk(filmH)},open(T+'/content/home-3d.json','w'),ensure_ascii=False,indent=1)
P=T+'/content/pages.json'; pages=json.load(open(P))
def blocks(c): return re.findall(r'<!-- wp:html -->.*?<!-- /wp:html -->',c,re.S)
def newkiosk(c):
    out=[]
    for b in blocks(c):
        if 'id="k3"' in b or 'class="r3 ' in b: continue
        if 'class="page-hero"' in b: out+=[blk(stageK)]+[blk(x) for x in ren]
        elif 'id="hardware"' in b or 'id="demo"' in b or 'Know the venue.' in b: continue
        else: out.append(b)
    if not any('id="k3"' in b for b in out): out=[blk(stageK)]+[blk(x) for x in ren]+out
    return '\n\n'.join(out)
def newtest(c): return blk(stageT)+'\n\n'+'\n\n'.join(b for b in blocks(c) if 'id="k3"' not in b).replace('<h1 id="tk-title">Test the kiosk.</h1>','<h2 id="tk-title">Ask it anything.</h2>')
for x in pages:
    if x['path']=='kiosk': x['content']=newkiosk(x['content'])
    if x['path']=='test-the-kiosk': x['content']=newtest(x['content'])
    if x['path']=='home': x['content']='\n\n'.join(blk(filmH) if ('class="hero2"' in b or 'k3-film' in b) else b for b in blocks(x['content'])); assert x['content'].count('k3-film"')==1
json.dump(pages,open(P,'w'),indent=1,ensure_ascii=False)
MIG='''/** Once (theme 1.5.0, Dec 2026): the kiosk in 3D on /kiosk/ and /test-the-kiosk/, with the new renders. Only those two pages change, and only the blocks named here; WordPress keeps the earlier version under Revisions. */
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
		return preg_match_all( '/<!-- wp:html -->.*?<!-- \\/wp:html -->/s', $c, $m ) ? $m[0] : array();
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
			wp_update_post( array( 'ID' => $pg->ID, 'post_content' => wp_slash( implode( "\\n\\n", $out ) ) ) );
		}
	}
	$pg = get_page_by_path( 'test-the-kiosk' );
	if ( $pg && false === strpos( $pg->post_content, 'id="k3"' ) ) {
		$c = str_replace( '<h1 id="tk-title">Test the kiosk.</h1>', '<h2 id="tk-title">Ask it anything.</h2>', $pg->post_content );
		wp_update_post( array( 'ID' => $pg->ID, 'post_content' => wp_slash( $new['test'] . "\\n\\n" . $c ) ) );
	}
	kses_init_filters();
	if ( function_exists( 'wp_cache_flush' ) ) {
		wp_cache_flush();
	}
}, 22 );

'''
MIG2='''/** Once (theme 1.5.1, Dec 2026): the home page opens with the 3D kiosk in place of the text hero. Only that one block changes. The orange ring left the 3D kiosk, so the line that mentioned it on /kiosk/ and /test-the-kiosk/ is reworded. WordPress keeps the earlier versions under Revisions. */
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
	if ( $pg && false === strpos( $pg->post_content, 'k3-film' ) && preg_match_all( '/<!-- wp:html -->.*?<!-- \\/wp:html -->/s', $pg->post_content, $m ) ) {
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
			wp_update_post( array( 'ID' => $pg->ID, 'post_content' => wp_slash( implode( "\\n\\n", $out ) ) ) );
		}
	}
	foreach ( array( 'kiosk', 'test-the-kiosk' ) as $slug ) {
		$pg  = get_page_by_path( $slug );
		if ( ! $pg ) {
			continue;
		}
		$c = str_replace( 'Type it and watch the card and the ring change.', 'Type it and watch the kiosk screen change.', $pg->post_content );
		$c = (string) preg_replace( '/(id="k3" data-assets="[^"]*" data-v=")\\d+"/', '${1}' . (int) $new['v'] . '"', $c ); // so browsers fetch the new 3D files
		if ( $c !== $pg->post_content ) {
			wp_update_post( array( 'ID' => $pg->ID, 'post_content' => wp_slash( $c ) ) );
		}
	}
	kses_init_filters();
	if ( function_exists( 'wp_cache_flush' ) ) {
		wp_cache_flush();
	}
}, 23 );

'''
A='/** Once per brand update: fix the site name'
def sfn(s):
    s=re.sub(r"/\*\* Once \(theme 1\.5\.0.*?\n\}, 22 \);\n\n",'',s,flags=re.S); s=re.sub(r"/\*\* Once \(theme 1\.5\.1.*?\n\}, 23 \);\n\n",'',s,flags=re.S); assert s.count(A)==1; return s.replace(A,MIG+MIG2+A)
edit(T+'/inc/setup.php',sfn)
# 4 zip
z=R+'/wordpress/citypulse-theme.zip'; top=zipfile.ZipFile(z).namelist()[0].split('/')[0]
with zipfile.ZipFile(z,'w',zipfile.ZIP_DEFLATED) as q:
    for d,_,fs in os.walk(T):
        for f in sorted(fs): p=os.path.join(d,f); q.write(p,os.path.join(top,os.path.relpath(p,T)))
print('theme',NEW,top,os.path.getsize(z)//1024,'KB',len(zipfile.ZipFile(z).namelist()),'files')
