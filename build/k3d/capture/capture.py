"""Photographs every screen of the real kiosk app (demo mode) for the 3D kiosk.
Run with the site served locally:  python3 -m http.server 8801   then   python3 capture.py OUT_DIR
Writes PNGs plus screens.json with the tap areas of every screen, read from the live page."""
import asyncio, json, sys, os
from playwright.async_api import async_playwright
OUT = sys.argv[1] if len(sys.argv) > 1 else 'ui/raw'
BASE = os.environ.get('KIOSK_URL', 'http://localhost:8801/kiosk-app/?demo=1')
DPR = float(os.environ.get('DPR', '1'))
WX = {"at": 4102444800000, "now": {"t": 74, "s": "Clear", "day": False}, "days": [{"k": "2099-01-0%d" % (i + 1), "d": d, "hi": h, "lo": l, "s": s} for i, (d, h, l, s) in enumerate([("Thu", 74, 55, "Sunny"), ("Fri", 76, 56, "Sunny"), ("Sat", 73, 55, "Partly Sunny"), ("Sun", 71, 54, "Partly Sunny"), ("Mon", 72, 54, "Sunny"), ("Tue", 75, 56, "Sunny"), ("Wed", 77, 57, "Sunny")])]}
REST = """
.kapp-fs,.cpk-sweep,.home-pt .pulse,.cpk-kb,.cpk-caret{display:none!important}
.cpk *,.cpk *::before,.cpk *::after{animation:none!important;transition:none!important}
.cpk-bg span{opacity:0!important}.cpk-bg span:first-child{opacity:1!important}
.lt-faces .lt-face{opacity:1!important;transform:none!important}.lt-faces .lt-face:nth-child(2){display:none!important}
.cpk-map .ring,.cpk-map .pt{opacity:1!important}
"""
CLEAR = "html,body,.cpk{background:transparent!important}.cpk-bg,.cpk-shade{display:none!important}"
HIDE_TEXT = ".lt-ic,.lt-label,.lt-greet,.lt-time,.lt-date,.lt-faces,.lt-wx-now,.lt-week,.lt-tag,.lt-hint,.lt-qr,.lt-map::after,.cpk-map .pt,.cpk-map .home-pt{visibility:hidden!important}.lt-map::after{display:none!important}"
ONLY_TEXT = CLEAR + ".lt{background:none!important;border-color:transparent!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}.lt-map::after,.lt-art{display:none!important}.lt-greet,.lt-time,.lt-date,.lt-wx-now,.lt-week{visibility:hidden!important}"
RUNS = """(sel=>{const root=document.querySelector(sel),out=[];if(!root)return out;const b=root.getBoundingClientRect();
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const t=n.textContent;if(!t.trim())continue;const p=n.parentElement,cs=getComputedStyle(p);if(cs.visibility==='hidden'||cs.display==='none')continue;if(p.closest('.lt-face:nth-child(2)'))continue;
  const r=document.createRange();r.selectNodeContents(n);const rc=[...r.getClientRects()][0];if(!rc||!rc.width)continue;const f=parseFloat(cs.fontSize);
  out.push({t:cs.textTransform==='uppercase'?t.trim().toUpperCase():t.trim(),x:+rc.left.toFixed(1),y:+(rc.top+rc.height/2-1.2102*f/2+.96875*f).toFixed(1),w:+rc.width.toFixed(1),f:+f.toFixed(1),g:+cs.fontWeight,l:cs.letterSpacing==='normal'?0:+parseFloat(cs.letterSpacing).toFixed(2),c:cs.color,a:cs.textAlign,k:(p.getAttribute('class')||p.tagName)})}
 root.querySelectorAll('svg').forEach(v=>{if(v.closest('.lt-qr,.cpk-ad-qr,.cpk-qr')){const r=v.getBoundingClientRect();out.push({qr:1,x:r.left,y:r.top,w:r.width});return}const r=v.getBoundingClientRect(),cs=getComputedStyle(v);if(!r.width||cs.visibility==='hidden')return;out.push({svg:v.innerHTML,x:+r.left.toFixed(1),y:+r.top.toFixed(1),w:+r.width.toFixed(1),s:+parseFloat(cs.strokeWidth).toFixed(2),c:cs.color})});
 return out})"""
RECTS = """(()=>{const v=document.getElementById('cpk-view'),b=v.getBoundingClientRect(),out=[];
 v.querySelectorAll('[data-act],.lt-clock,.lt-wx,.cpk-qrcard,.cpk-facts>div,.cpk-qrbig,.cpk-askform,.cpk-msg p').forEach(e=>{const r=e.getBoundingClientRect();if(r.width<4||r.height<4)return;
  if(r.top>b.bottom-20)return; if(e.closest('svg'))return;
  const cls=(e.getAttribute('class')||'').split(' ')[0];
  out.push({x:+r.left.toFixed(1),y:+r.top.toFixed(1),w:+r.width.toFixed(1),h:+Math.min(r.height,b.bottom-r.top).toFixed(1),a:e.dataset.act||'',i:e.dataset.id||e.dataset.i||'',c:cls,t:(e.textContent||'').replace(/\\s+/g,' ').trim().slice(0,60),on:e.classList.contains('on')?1:0})});
 const pts=[...v.querySelectorAll('.cpk-map .pt, .cpk-map .home-pt')].map(p=>{const r=p.querySelector('.dot,.core').getBoundingClientRect();return {i:p.dataset.id||'home',x:+(r.left+r.width/2).toFixed(1),y:+(r.top+r.height/2).toFixed(1),c:getComputedStyle(p).getPropertyValue('--c').trim()}});
 return {top:b.top,h:b.height,full:v.scrollHeight,rects:out,pts}})()"""
async def main():
    os.makedirs(OUT, exist_ok=True); screens = {}
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        c = await b.new_context(viewport={'width': 1080, 'height': 1920}, device_scale_factor=DPR, timezone_id='America/Los_Angeles')
        pg = await c.new_page()
        await pg.add_init_script("localStorage.setItem('cpk-wx2',%s)" % json.dumps(json.dumps(WX)))
        await pg.clock.install(time='2026-12-24T17:05:00-08:00')
        await pg.goto(BASE, wait_until='load'); await pg.add_style_tag(content=REST); await pg.wait_for_timeout(800)
        async def extra(css):
            h = await pg.add_style_tag(content=css); return h
        async def shot(name, clip=None, clear=False):
            await pg.screenshot(path=f'{OUT}/{name}.png', clip=clip, omit_background=clear)
        async def view(name):
            m = await pg.evaluate(RECTS); screens[name] = m
            await shot(name, {'x': 0, 'y': m['top'], 'width': 1080, 'height': m['h']}); return m
        click = lambda s: pg.evaluate("s=>{const e=document.querySelector(s);if(!e)throw new Error('missing '+s);e.click()}", s)
        # welcome screen: full picture, then the picture and the words apart
        await shot('attract'); screens['attract'] = await pg.evaluate(RECTS)
        h = await extra(".cpk-view,.cpk-top,.cpk-ads{visibility:hidden!important}"); await shot('attract-bg'); await h.evaluate("e=>e.remove()")
        h = await extra(CLEAR + ".cpk-top,.cpk-ads{visibility:hidden!important}"); await shot('attract-text', clear=True); await h.evaluate("e=>e.remove()")
        await click('.cpk-attract'); await pg.wait_for_timeout(300)
        # shell pieces
        for s in ('.cpk-ads', '.cpk-dock', '.cpk-top', '.cpk-logo'):
            screens.setdefault('shell', {})[s] = await pg.evaluate("s=>{const r=document.querySelector(s).getBoundingClientRect();return [r.left,r.top,r.width,r.height]}", s)
        screens['shell']['dock'] = await pg.evaluate("[...document.querySelectorAll('.cpk-dbtn')].map(e=>{const r=e.getBoundingClientRect();return {a:e.dataset.act,x:r.left,y:r.top,w:r.width,h:r.height}})")
        h = await extra(".cpk-view,.cpk-top,.cpk-ads,.cpk-dock{visibility:hidden!important}"); await shot('bg'); await h.evaluate("e=>e.remove()")
        dk = screens['shell']['.cpk-dock']; dclip = {'x': 0, 'y': dk[1] - 6, 'width': 1080, 'height': 1920 - dk[1] + 6}; screens['shell']['dockClip'] = [dclip['y'], dclip['height']]
        await shot('dock-home', dclip)
        await view('home')
        h = await extra(HIDE_TEXT); m = screens['home']; await shot('home-tiles', {'x': 0, 'y': m['top'], 'width': 1080, 'height': m['h']}); await h.evaluate("e=>e.remove()")
        h = await extra(ONLY_TEXT + ".cpk-top,.cpk-ads,.cpk-dock{visibility:hidden!important}"); await shot('home-text', {'x': 0, 'y': m['top'], 'width': 1080, 'height': m['h']}, clear=True); await h.evaluate("e=>e.remove()")
        await pg.screenshot(path=f'{OUT}/home-full.png')
        for key, sel in (('clock', '#lt-clock'), ('wx', '#lt-wx'), ('ad', '.cpk-ad'), ):
            screens['shell']['runs-' + key] = await pg.evaluate(RUNS + "(" + json.dumps(sel) + ")")
        screens['shell']['adbox'] = await pg.evaluate("(()=>{const o={};for(const s of ['.cpk-ads','.cpk-ad-logo','.cpk-ad-qr svg','.cpk-ad-dots','.cpk-ad-bar','.cpk-ad-body']){const r=document.querySelector(s).getBoundingClientRect();o[s]=[r.left,r.top,r.width,r.height]}return o})()")
        ab = screens['shell']['.cpk-ads']; aclip = {'x': 0, 'y': ab[1] - 8, 'width': 1080, 'height': ab[3] + 16}; screens['shell']['adClip'] = [aclip['y'], aclip['height']]
        h = await extra(".cpk-ad-logo>*,.cpk-ad-body,.cpk-ad-qr,.cpk-ad-dots,.cpk-ad-bar i{visibility:hidden!important}"); await shot('ad-base', aclip); await h.evaluate("e=>e.remove()"); await shot('ad-full', aclip)
        await click('.cpk-dbtn[data-act=panel]'); await pg.wait_for_timeout(150); await pg.screenshot(path=f'{OUT}/panel-full.png')
        screens['panel'] = await pg.evaluate("[...document.querySelectorAll('.cpk-sheet button, .cpk-sheet-in')].map(e=>{const r=e.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height,a:e.dataset.act||'',c:e.className}})")
        await click('.cpk-dbtn[data-act=panel]'); await pg.wait_for_timeout(120)
        home = lambda: click('.cpk-dbtn[data-act=home]')
        cats = await pg.evaluate("Object.entries(CP_VENUE.categories).map(([k,c])=>[k,c.items])")
        seen = set()
        for k, items in cats:
            await click(f'#cpk-view [data-act=cat][data-id={k}]'); await pg.wait_for_timeout(120); await view('cat-' + k)
            if k == 'eat':
                await shot('dock-none', dclip); await pg.screenshot(path=f'{OUT}/eat-full.png')
                screens['shell']['runs-top'] = await pg.evaluate(RUNS + "('.cpk-top')"); screens['shell']['topback'] = await pg.evaluate("(()=>{const r=document.querySelector('.cpk-topback').getBoundingClientRect();return [r.left,r.top,r.width,r.height]})()")
                await shot('topbar', {'x': 0, 'y': 0, 'width': 1080, 'height': 212})
            for it in items:
                if it in seen: continue
                seen.add(it)
                await click(f'#cpk-view [data-act=item][data-id="{it}"]'); await pg.wait_for_timeout(90); await view('item-' + it); await click('.cpk-dbtn[data-act=back]'); await pg.wait_for_timeout(60)
            await home(); await pg.wait_for_timeout(60)
        h = await extra(".cpk-map .pt,.cpk-map .home-pt{visibility:hidden!important}")
        await click('#cpk-view [data-act=near]'); await pg.wait_for_timeout(150)
        for k in ['all', 'eat', 'coffee', 'todo', 'essentials', 'getting']:
            await click(f'#cpk-view [data-act=mapcat][data-id={k}]'); await pg.wait_for_timeout(120); await view('near-' + k)
        await h.evaluate("e=>e.remove()"); await pg.screenshot(path=f'{OUT}/near-full.png'); await home()
        await click('#cpk-view [data-act=plan]'); await pg.wait_for_timeout(120)
        for d in ['morning', 'afternoon', 'evening']:
            await click(f'#cpk-view [data-act=planday][data-id={d}]'); await pg.wait_for_timeout(80)
            for i in range(3):
                await click(f'#cpk-view .cpk-plan-ctl [data-act=planmood][data-id="{i}"]'); await pg.wait_for_timeout(120); m = await view(f'plan-{d}-{i}')
                m['stops'] = await pg.evaluate("[...document.querySelectorAll('.cpk-stop-card')].map(e=>e.dataset.id)")
        await home(); await click('#cpk-view [data-act=take]'); await pg.wait_for_timeout(120); await view('take'); await home()
        await click('#cpk-view [data-act=ask]'); await pg.wait_for_timeout(200); await pg.evaluate("document.activeElement&&document.activeElement.blur()"); await view('ask'); await shot('dock-ask', dclip)
        faq = await pg.evaluate("CP_VENUE.faq.slice(0,12).map(f=>({q:f.q,items:f.items.slice(0,3)}))"); screens['faq'] = faq
        for i in range(len(faq)):
            await click(f'#cpk-view .cpk-qs [data-act=q][data-i="{i}"]')
            for _ in range(40):
                await pg.wait_for_timeout(100); await pg.clock.run_for(500)
                if await pg.evaluate("!document.querySelector('.cpk-msg.typing')"): break
            await pg.wait_for_timeout(150); await pg.evaluate("(document.activeElement&&document.activeElement.blur(),document.getElementById('cpk-view').scrollTop=0)")
            await view(f'answer-{i}'); await click('#cpk-view [data-act=newchat]'); await pg.wait_for_timeout(100)
        await b.close()
    json.dump(screens, open(f'{OUT}/screens.json', 'w')); print(len(screens), 'screens')
asyncio.run(main())
