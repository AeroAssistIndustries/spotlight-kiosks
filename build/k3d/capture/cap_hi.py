# 2x and 3x pictures of the home and welcome screens, for the still renders
import asyncio, json
from playwright.async_api import async_playwright
src=open('capture.py').read(); ns={}
import re
WX=eval(re.search(r'^WX = (.*)$',src,re.M).group(1)); REST=re.search(r'REST = """(.*?)"""',src,re.S).group(1)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        c=await b.new_context(viewport={'width':1080,'height':1920},device_scale_factor=2,timezone_id='America/Los_Angeles')
        pg=await c.new_page(); await pg.add_init_script("localStorage.setItem('cpk-wx2',%s)"%json.dumps(json.dumps(WX)))
        await pg.clock.install(time='2026-12-24T19:20:00-08:00')
        await pg.goto('http://localhost:8801/kiosk-app/?demo=1'); await pg.add_style_tag(content=REST); await pg.wait_for_timeout(900)
        await pg.screenshot(path='ui/hi-attract.png'); await pg.evaluate("document.querySelector('.cpk-attract').click()"); await pg.wait_for_timeout(400)
        await pg.screenshot(path='ui/hi-home.png'); await b.close()
asyncio.run(main())
