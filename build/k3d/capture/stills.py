# stills.py OUTDIR name:W:H:dpr:samples[:q] 'js' ...   takes the picture straight from the live scene
import sys, asyncio, base64, time, os
from playwright.async_api import async_playwright
async def main():
    out=sys.argv[1]; jobs=[(sys.argv[i].split(':'),sys.argv[i+1]) for i in range(2,len(sys.argv),2)]
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        for (n,W,H,D,S,*q),js in jobs:
            t=time.time(); pg=await b.new_page(viewport={'width':int(W),'height':int(H)}); pg.set_default_timeout(280000); pg.on('pageerror',lambda e:print('PE',str(e)[:400]))
            await pg.goto('http://localhost:8802/test.html?s=%s&dpr=%s%s'%(S,D,('&'+q[0]) if q else ''))
            await pg.add_style_tag(content='.k3{height:%spx!important;max-height:none!important;min-height:0!important}'%H)
            for _ in range(1200):
                if await pg.evaluate("window.ready||window.err"): break
                await pg.wait_for_timeout(200)
            u=await pg.evaluate("async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)); Object.defineProperty(window,'devicePixelRatio',{value:%s,configurable:true}); api.setPr(%s); const go=async(a,b=10)=>{api.step(a*.4,b);await W(350);api.step(a*.6,b);await W(60)}; %s; api.resize(); api.step(.02,50); return api.shot('image/png')}"%(D,D,js))
            open(os.path.join(out,n+'.png'),'wb').write(base64.b64decode(u.split(',')[1])); print(n,round(time.time()-t,1)); await pg.close()
        await b.close()
asyncio.run(main())
