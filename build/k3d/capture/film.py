"""The home page film: the live stage's own scene, stepped one picture at a time and photographed (labels included).
   Serve the site first, then:  python3 film.py URL OUT_FOLDER WIDTH HEIGHT SCALE [first last]
   29.92 seconds is one full sway of the camera, so the end meets the beginning; half a second more is filmed and faded over the start.
   Afterwards: film_join.sh OUT_FOLDER NAME"""
import sys, asyncio, os, time
from playwright.async_api import async_playwright
URL, OUT, W, H, S = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), float(sys.argv[5]); A = int(sys.argv[6]) if len(sys.argv) > 6 else 0; B = int(sys.argv[7]) if len(sys.argv) > 7 else 912
N, SEC = 898, 29.92; DT = SEC / N; os.makedirs(OUT, exist_ok=True)
CLOCK = "{const R=Date,t0=R.UTC(2026,5,9,16,41,20);window.Date=class extends R{constructor(...a){a.length?super(...a):super(t0)}static now(){return t0}}}"  # 9:41 on a Tuesday in June, in Arizona
PICK = [int(x) for x in os.environ.get('PICK', '').split(',') if x]  # only these pictures, to look at something quickly
CUES = [(5.0, "a.set('touch')"), (7.7, "a.tap(164,980)"), (11.2, "a.S.goBack()"), (13.8, "a.set('city')"), (21.6, "a.set('orbit')")]
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox', '--hide-scrollbars', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        c = await b.new_context(viewport={'width': W, 'height': H}, device_scale_factor=S, timezone_id='America/Phoenix', locale='en-US'); t = await c.new_page(); t.set_default_timeout(600000)
        t.on('pageerror', lambda e: print('ERR', str(e)[:200]))
        await t.add_init_script(CLOCK + f"window.K3_OPTS={{manual:true,fixed:true,samples:{os.environ.get('SAMPLES', '4')},maxDpr:{S},live:false}};")
        await t.goto(URL, wait_until='domcontentloaded'); await t.wait_for_function("window.CityPulse3D && document.querySelector('.k3-live')"); await t.evaluate("document.fonts.ready.then(()=>1)")
        await t.add_style_tag(content='.site-header,.k3-bar,.k3-tog,.k3-scrim,.k3-wait,.k3-hold,.m-cta,#wpadminbar{visibility:hidden!important}.k3-copy,.k3-copy *{opacity:0!important}.k3-poster{display:none!important}.k3-l{transition:none}')
        await t.evaluate(f"async()=>{{const a=CityPulse3D,w=ms=>new Promise(r=>setTimeout(r,ms));a.st.intro=0;for(let i=0;i<52;i++){{a.step(.25,20);await w(60)}}a.st.t={SEC};a.st.bt=0;document.querySelector('.k3').scrollIntoView({{block:'start',behavior:'instant'}})}}")
        box = await t.evaluate("(()=>{const r=document.querySelector('.k3').getBoundingClientRect();return {x:0,y:r.top,width:r.width,height:r.height}})()"); print('stage', box, flush=True)
        k = 0; cues = list(CUES) + [(s + SEC, j) for s, j in CUES]
        while k < B:
            now = k * DT
            while cues and cues[0][0] <= now + 1e-6: await t.evaluate(f"()=>{{const a=CityPulse3D;{cues.pop(0)[1]}}}")
            f = f'{OUT}/{k:04d}.jpg'
            if k < A or os.path.exists(f) or (PICK and k not in PICK): await t.evaluate(f"()=>{{CityPulse3D.step({DT},{1 / DT})}}")
            else:
                t0 = time.time(); await t.evaluate(f"()=>new Promise(r=>{{CityPulse3D.frame({DT});requestAnimationFrame(()=>r())}})")
                await t.screenshot(path=f + '.tmp.jpg', type='jpeg', quality=96, clip=box); os.rename(f + '.tmp.jpg', f)
                if PICK or k % 30 == 0: print(k, round(time.time() - t0, 1), 's', flush=True)
            k += 1
        await b.close(); print('done', flush=True)
asyncio.run(main())
