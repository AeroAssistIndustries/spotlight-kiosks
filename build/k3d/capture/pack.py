"""Packs the kiosk captures for the 3D page: small WebP pictures plus ui.json (tap areas, live text positions, places)."""
import json, math, os, sys, re
from PIL import Image
RAW, OUT = sys.argv[1], sys.argv[2]; os.makedirs(OUT, exist_ok=True)
S = json.load(open(RAW + '/screens.json')); V = json.load(open(__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/../../../assets/lexen-data.json'))
sh = S['shell']; tot = 0
def save(name, q=80, size=None, src=None):
    global tot
    im = Image.open(f'{RAW}/{src or name}.png'); im = im.convert('RGBA' if name.endswith('-text') else 'RGB')
    if size: im = im.resize(size, Image.LANCZOS)
    p = f'{OUT}/{name}.webp'; im.save(p, quality=q, method=6, alpha_quality=90); tot += os.path.getsize(p); return os.path.getsize(p)
for n, q, z in (('bg', 72, (540, 960)), ('attract-bg', 78, (810, 1440)), ('attract-text', 88, None), ('home-tiles', 84, None), ('home-text', 90, None), ('home-full', 82, (810, 1440)), ('dock-home', 88, None), ('dock-none', 88, None), ('dock-ask', 88, None), ('ad-base', 86, None), ('panel-full', 82, None)): print(n, save(n, q, z), end=' ')
print()
out = {'w': 1080, 'h': 1920, 'view': [round(S['home']['top'], 1), round(S['home']['h'], 1)], 'screens': {}}
KEEP = {'cpk-row', 'cpk-chipbtn', 'cpk-seg-b', 'cpk-stop-card', 'cpk-askabout', 'cpk-qrcard', 'cpk-qrbig', 'cpk-askform', 'cpk-q', 'cpk-newchat', 'cpk-mapcard', '', 'cpk-msg-t'}
for k, v in S.items():
    if k in ('shell', 'faq', 'panel', 'attract'): continue
    rects = []
    for r in v['rects']:
        if r['c'] == 'cpk-pill-btn': continue
        if r['w'] > 1000 and r['h'] > 900: continue
        rects.append([r['x'], r['y'], r['w'], r['h'], r['a'], r['i'], r['t'][:40], r['on']])
    # a small area inside a bigger one belongs to it (icons, bubbles): keep the bigger one unless the small one can be tapped by itself
    drop = set()
    for i, a in enumerate(rects):
        for j, b in enumerate(rects):
            if i != j and a[0] >= b[0]-1 and a[1] >= b[1]-1 and a[0]+a[2] <= b[0]+b[2]+1 and a[1]+a[3] <= b[1]+b[3]+1 and (a[2]*a[3] < b[2]*b[3] or (a[2]*a[3] == b[2]*b[3] and i > j)):
                drop.add(i if not a[4] else j if not b[4] else i)
    out['screens'][k] = {'r': [r for i, r in enumerate(rects) if i not in drop]}
    if v.get('stops'): out['screens'][k]['stops'] = v['stops']
    if k != 'home': save(k, 76)
out['map'] = {'pts': S['near-all']['pts'] if S['near-all']['pts'] else []}
out['homePts'] = S['home']['pts']; out['attract'] = [[r['x'], r['y'], r['w'], r['h'], r['a'], r['i']] for r in S['attract']['rects']]
def num(c): return c
out['shell'] = {'dock': [[round(d['x'], 1), round(d['y'], 1), round(d['w'], 1), round(d['h'], 1), d['a']] for d in sh['dock']], 'dockBox': [round(x, 1) for x in sh['.cpk-dock']], 'dockClip': [round(x, 1) for x in sh['dockClip']], 'ads': [round(x, 1) for x in sh['.cpk-ads']], 'adClip': [round(x, 1) for x in sh['adClip']], 'adBox': {k: [round(x, 1) for x in v] for k, v in sh['adbox'].items()}, 'logo': [round(x, 1) for x in sh['.cpk-logo']], 'back': [round(x, 1) for x in sh['topback']],
    'clock': sh['runs-clock'], 'wx': sh['runs-wx'], 'ad': sh['runs-ad'], 'top': sh['runs-top']}
out['panel'] = [[round(p['x'], 1), round(p['y'], 1), round(p['w'], 1), round(p['h'], 1), p['a']] for p in S['panel']]
CAT = {}
for k, c in V['categories'].items():
    for i in c['items']: CAT.setdefault(i, k)
R = 3958.8; lat0 = math.radians(V['ll'][0]); pl = {}
for i, it in V['items'].items():
    if not it.get('ll'): continue
    la, lo = it['ll']; dla, dlo = math.radians(la-V['ll'][0]), math.radians(lo-V['ll'][1]); x = math.sin(dla/2)**2 + math.cos(lat0)*math.cos(math.radians(la))*math.sin(dlo/2)**2; mi = 2*R*math.asin(math.sqrt(x))
    pl[i] = {'n': it['n'], 'k': it['k'], 'c': CAT.get(i, 'todo'), 'm': round(mi*24, 1), 'mi': round(mi, 1), 'a': round(math.atan2(dlo*math.cos(lat0), dla), 4)}
out['places'] = pl; out['cats'] = {k: c['label'] for k, c in V['categories'].items()}; out['faq'] = S['faq']
json.dump(out, open(OUT + '/ui.json', 'w'), separators=(',', ':'), ensure_ascii=False)
print('files', len(os.listdir(OUT)), 'KB', tot//1024, 'json', os.path.getsize(OUT + '/ui.json')//1024); print({k: len(v['r']) for k, v in out['screens'].items() if not k.startswith('item')}); print([(p['n'], p['m'], p['c']) for p in pl.values()][:40])
