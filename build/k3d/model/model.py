"""CityPulse kiosk, one master model for the still renders and the live 3D page.
Model space: metres, x right, y up, z toward the guest (same as three.js). Blender parents it under a +90 deg X turn."""
import bpy, math, random
from mathutils import Matrix, Vector
IN = 0.0254
TAU = math.tau

# ------------------------------------------------------------------ 2D outlines
def rr(w, h, r, cx=0, cy=0, n=10):
    r = min(r, w/2-1e-5, h/2-1e-5); p = []
    for (sx, sy, a0) in ((1, 1, 0), (-1, 1, 90), (-1, -1, 180), (1, -1, 270)):
        ox, oy = cx + sx*(w/2-r), cy + sy*(h/2-r)
        for i in range(n+1):
            a = math.radians(a0 + 90*i/n); p.append((ox + r*math.cos(a), oy + r*math.sin(a)))
    return p
def circ(r, cx=0, cy=0, n=32): return [(cx + r*math.cos(TAU*i/n), cy + r*math.sin(TAU*i/n)) for i in range(n)]
def slot(w, h, cx=0, cy=0, n=8): return rr(w, h, min(w, h)/2, cx, cy, n)
def arc_band(r0, r1, a0, a1, n=64, cap=True):
    o = [(r1*math.cos(a0+(a1-a0)*i/n), r1*math.sin(a0+(a1-a0)*i/n)) for i in range(n+1)]
    i_ = [(r0*math.cos(a1+(a0-a1)*i/n), r0*math.sin(a1+(a0-a1)*i/n)) for i in range(n+1)]
    if not cap: return o + i_
    rm, rc = (r0+r1)/2, (r1-r0)/2
    c1 = [(rm*math.cos(a1)+rc*math.cos(a1+math.pi*j/10), rm*math.sin(a1)+rc*math.sin(a1+math.pi*j/10)) for j in range(1, 10)]
    c0 = [(rm*math.cos(a0)+rc*math.cos(a0+math.pi+math.pi*j/10), rm*math.sin(a0)+rc*math.sin(a0+math.pi+math.pi*j/10)) for j in range(1, 10)]
    return o + c1 + i_ + c0

class Kit:
    """Collects mesh objects by part name."""
    def __init__(self, coll, root):
        self.coll, self.root, self.parts = coll, root, {}
    def add(self, ob, part, mat, smooth=32):
        for c in list(ob.users_collection): c.objects.unlink(ob)
        self.coll.objects.link(ob); ob.parent = self.root
        me = ob.data; me.materials.clear(); me.materials.append(mat)
        if smooth:
            for p in me.polygons: p.use_smooth = True
            me.set_sharp_from_angle(angle=math.radians(smooth))
        ob['part'] = part; self.parts.setdefault(part, []).append(ob); return ob

def curve_plate(name, loops, z0, z1, bevel=0.0, res=2):
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'
    b = min(bevel, (z1-z0)/2*0.98)
    cu.extrude = max((z1-z0)/2 - b, 0); cu.bevel_depth = b; cu.bevel_resolution = res; cu.offset = -b
    for lp in loops:
        s = cu.splines.new('POLY'); s.points.add(len(lp)-1); s.use_cyclic_u = True
        for i, (x, y) in enumerate(lp): s.points[i].co = (x, y, 0, 1)
    ob = bpy.data.objects.new(name, cu); bpy.context.scene.collection.objects.link(ob)
    dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(ob.evaluated_get(dg), depsgraph=dg)
    bpy.data.objects.remove(ob); bpy.data.curves.remove(cu)
    me.transform(Matrix.Translation((0, 0, (z0+z1)/2)))
    return bpy.data.objects.new(name, me)

def plate(k, part, loops, z0, z1, mat, bevel=0.0, res=2, name=None, M=None, smooth=32):
    ob = curve_plate(name or part, loops, z0, z1, bevel, res)
    if M is not None: ob.data.transform(M)
    return k.add(ob, part, mat, smooth)
def box(k, part, w, h, d, x, y, z, mat, bevel=0.0006, r=0.0005, res=1, M=None):
    """box centred at x,y with its back at z and depth d"""
    ob = curve_plate(part, [rr(w, h, max(r, 1e-4), x, y, 3 if r > .0012 else 1)], z, z+d, bevel, res)
    if M is not None: ob.data.transform(M)
    return k.add(ob, part, mat)
def cyl(k, part, r, z0, z1, x, y, mat, bevel=0.0, n=32, M=None, res=1):
    return plate(k, part, [circ(r, x, y, n)], z0, z1, mat, bevel, res, M=M)
def quad(k, part, w, h, x, y, z, mat, flip=False, name=None):
    me = bpy.data.meshes.new(name or part); v = [(x-w/2, y-h/2, z), (x+w/2, y-h/2, z), (x+w/2, y+h/2, z), (x-w/2, y+h/2, z)]
    me.from_pydata(v, [], [(0, 1, 2, 3) if not flip else (3, 2, 1, 0)]); uv = me.uv_layers.new(name='UVMap')
    for i, c in enumerate([(0, 0), (1, 0), (1, 1), (0, 1)] if not flip else [(1, 1), (0, 1), (1, 0), (0, 0)]): uv.data[i].uv = c
    return k.add(bpy.data.objects.new(name or part, me), part, mat, 0)
def tube(k, part, pts, r, mat, res=3, name=None):
    cu = bpy.data.curves.new(name or part, 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = res; cu.resolution_u = 6
    s = cu.splines.new('BEZIER'); s.bezier_points.add(len(pts)-1)
    for i, p in enumerate(pts): s.bezier_points[i].co = p; s.bezier_points[i].handle_left_type = s.bezier_points[i].handle_right_type = 'AUTO'
    ob = bpy.data.objects.new(name or part, cu); bpy.context.scene.collection.objects.link(ob)
    dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(ob.evaluated_get(dg), depsgraph=dg)
    bpy.data.objects.remove(ob); bpy.data.curves.remove(cu)
    return k.add(bpy.data.objects.new(name or part, me), part, mat, 60)
def dots(k, part, pts, r, z, mat, n=10, name=None, up=1):
    """many small flat discs in one mesh (perforations, printed marks)"""
    v, f = [], []
    for (x, y) in pts:
        b = len(v); v += [(x + r*math.cos(TAU*i/n), y + r*math.sin(TAU*i/n), z) for i in range(n)]; f.append(tuple(range(b, b+n)) if up > 0 else tuple(range(b+n-1, b-1, -1)))
    me = bpy.data.meshes.new(name or part); me.from_pydata(v, [], f); return k.add(bpy.data.objects.new(name or part, me), part, mat, 0)

RX = lambda a: Matrix.Rotation(math.radians(a), 4, 'X')
RY = lambda a: Matrix.Rotation(math.radians(a), 4, 'Y')
T = lambda x, y, z: Matrix.Translation((x, y, z))

# ------------------------------------------------------------------ logo from the brand SVG
_LOGO = {}
def logo_shapes(svg):
    """letters and the teal dot as clean polygons (outer line plus holes), y up, unit height"""
    if svg in _LOGO: return _LOGO[svg]
    from svgelements import SVG, Path, Shape
    from shapely.geometry import Polygon
    from shapely.ops import unary_union
    out = []
    for el in SVG.parse(svg).elements():
        if not isinstance(el, Shape): continue
        p = Path(el); p.reify(); col = el.fill; polys = []
        for sub in p.as_subpaths():
            sub = Path(sub); pts = []
            for seg in sub:
                n = {'Move': 0, 'Close': 0, 'Line': 1}.get(type(seg).__name__, 9)
                for i in range(1, n+1): q = seg.point(i/n); pts.append((q.x, -q.y))
                if n == 0 and type(seg).__name__ == 'Move' and seg.end is not None: pts.append((seg.end.x, -seg.end.y))
            if len(pts) > 3:
                area = sum(pts[i][0]*pts[(i+1) % len(pts)][1]-pts[(i+1) % len(pts)][0]*pts[i][1] for i in range(len(pts)))/2
                polys.append((area, Polygon(pts).buffer(0)))
        if not polys: continue
        big = max(polys, key=lambda q: abs(q[0]))[0]; sgn = 1 if big > 0 else -1
        shape = unary_union([g for a_, g in polys if a_*sgn > 0]).difference(unary_union([g for a_, g in polys if a_*sgn < 0]) if any(a_*sgn < 0 for a_, g in polys) else Polygon())
        teal = col is not None and col.green is not None and col.green > (col.red or 0)*1.8
        out.append((teal, [g for g in getattr(shape, 'geoms', [shape])]))
    xs = [c for t, gs in out for g in gs for c in g.bounds[::2]]; ys = [c for t, gs in out for g in gs for c in g.bounds[1::2]]
    _LOGO[svg] = (out, min(xs), max(xs), min(ys), max(ys)); return _LOGO[svg]
def logo(k, part, svg, height, cx, cy, z0, depth, mat_letters, mat_dot, bevel=0.0):
    out, x0, x1, y0, y1 = logo_shapes(svg); sc = height/(y1-y0); mx, my = (x0+x1)/2, (y0+y1)/2
    f = lambda ring: [((x-mx)*sc+cx, (y-my)*sc+cy) for x, y in list(ring.coords)[:-1]]
    for teal, gs in out:
        for g in gs: plate(k, part, [f(g.exterior)] + [f(i) for i in g.interiors], z0, z0+depth, mat_dot if teal else mat_letters, bevel, 1, 'logo')
    return sc*(x1-x0)

# ------------------------------------------------------------------ the 43 inch totem, inside and out
def screen_size(d): R = math.hypot(16, 9); return d*9/R*IN, d*16/R*IN

def totem(k, m, svg, D=43, tall=76, side=3.2, plinth=2.0, top=2.4, detail=2):
    """detail 2: every inner part; detail 1: outside only. Returns the measures the page needs."""
    sw, sh = screen_size(D); ew = sw + side*IN; y0 = plinth*IN; H = tall*IN; eh = H - y0
    sy1 = H - top*IN; sy0 = sy1 - sh; scy = (sy0+sy1)/2; s = ew/.617
    R = .034*s; yl = sy0 - .036*s                      # light line under the screen
    zf, zb = .036, -.036                                # frame front / back
    cy = y0 + eh/2
    g = .0022
    # front glass: one sheet over the screen, edge to edge
    gh = H - yl - .004; gcy = yl + .004 + gh/2
    def topround(w, h, cx, cyy, r, rb=.004, n=12):
        p = []
        for (sx, sy_, a0, rad) in ((1, 1, 0, r), (-1, 1, 90, r), (-1, -1, 180, rb), (1, -1, 270, rb)):
            ox, oy = cx + sx*(w/2-rad), cyy + sy_*(h/2-rad)
            nn = n if rad > .01 else 3
            for i in range(nn+1): a = math.radians(a0 + 90*i/nn); p.append((ox + rad*math.cos(a), oy + rad*math.sin(a)))
        return p
    def botround(w, h, cx, cyy, r, rt=.004, n=12): return [(x, 2*cyy - y) for (x, y) in reversed(topround(w, h, cx, cyy, r, rt, n))]
    gw = ew - 2*g
    plate(k, 'glass', [topround(gw, gh-g, 0, gcy-g/2, R-g)], zf+.0012, zf+.0072, m['glass'], .0016, 3)
    # black printed border behind the glass, with the opening for the picture
    plate(k, 'frit', [topround(gw-.004, gh-g-.004, 0, gcy-g/2, R-g-.002), rr(sw+.002, sh+.002, .003, 0, scy, 4)], zf+.0004, zf+.0011, m['black'], 0)
    # picture
    quad(k, 'screen', sw, sh, 0, scy, zf-.0006, m['screen'])
    # light line
    plate(k, 'line', [slot(ew-.03*s, .0032, 0, yl, 6)], zf-.004, zf+.0052, m['led'], .0006, 1)
    plate(k, 'frame', [rr(ew-2*g, .0074, .001, 0, yl, 2), slot(ew-.03*s+.0012, .0044, 0, yl, 6)], zf-.006, zf+.0036, m['dark'], .0005, 1)
    # lower panel: satin metal, raised logo, speaker field
    ph = yl - .004 - y0 - g; pcy = y0 + g + ph/2; fr = .012*s
    plate(k, 'panel', [botround(gw, ph, 0, pcy, .008)], zf-.002, zf+.0064, m['metal'], .0016, 3)
    lw = logo(k, 'panel', svg, .052*s, 0, y0 + ph*.60, zf+.0062, .0032, m['letter'], m['ledsoft'], .0004)
    nx, ny, px = (52, 7, .0068) if D < 50 else (60, 8, .0070)
    pts = [((i-(nx-1)/2)*px + (0 if j % 2 else px/2), y0 + ph*.24 + (j-(ny-1)/2)*px*.866) for i in range(nx) for j in range(ny)]
    dots(k, 'panel', pts, .0019, zf+.00648, m['hole'], 8, 'speaker-field')
    # frame: a metal band with polished edges
    o = rr(ew, eh, R, 0, cy, 14)
    plate(k, 'frame', [o, rr(ew-.011, eh-.011, R-.0055, 0, cy, 14)], zb, zf+.0036, m['metal'], .0024, 3, 'band')
    plate(k, 'frame', [rr(ew-.0006, eh-.0006, R, 0, cy, 14), rr(ew-.02, eh-.02, R-.01, 0, cy, 14)], -.0022, .0022, m['seam'], 0, 1, 'seam')
    # service door at the back
    dw, dh = ew-.026, eh-.026
    vents = [slot(.20*s, .0056, 0, H-.12*s-.0125*i, 5) for i in range(9)] + [slot(.20*s, .0056, 0, y0+.26*s-.0125*i, 5) for i in range(9)]
    plate(k, 'door', [rr(dw, dh, R-.010, 0, cy, 12)] + vents, zb-.0085, zb-.0015, m['metal'], .0016, 2)
    plate(k, 'door', [rr(dw-.02, dh-.02, R-.016, 0, cy, 8)], zb-.0012, zb+.0006, m['hole'], 0, 1, 'door-lining')
    for yy in (H-.42*s, y0+.62*s):
        M = T(-dw/2+.030, yy, 0) @ RY(180); cyl(k, 'door', .0105, .0432, .0462, 0, 0, m['polish'], .0008, 28, M); box(k, 'door', .0022, .012, .0006, 0, 0, .0461, m['hole'], 0, .0003, 1, M)
    for yy in (H-.22*s, y0+eh*.5, y0+.22*s): plate(k, 'door', [circ(.0045, 0, 0, 16)], -.034, .034, m['metal'], .0008, 2, 'hinge', T(dw/2+.0045, yy, zb-.003) @ RX(90))
    a = math.radians(38); mk = T(0, H-.42*s, 0) @ RY(180)
    for r0, r1 in ((.0175, .0225), (.031, .036)): plate(k, 'door', [arc_band(r0, r1, a, TAU-a)], .0440, .0456, m['polish'], .0003, 1, 'mark', mk)
    cyl(k, 'door', .0055, .0440, .0456, 0, 0, m['ledsoft'], .0003, 24, mk)
    # base: polished plate, shadow gap, feet
    bw, bd = ew + 2.4*IN*s, .40*s
    Mb = RX(-90)
    plate(k, 'base', [rr(bw, bd, .030*s, 0, 0, 12)], .004, .022, m['metal'], .0032, 3, 'foot-plate', Mb)
    plate(k, 'base', [rr(ew-.05, .058, .010, 0, 0, 6)], .021, y0+.0006, m['dark'], .0004, 1, 'neck', Mb)
    plate(k, 'base', [rr(ew-.044, .064, .012, 0, 0, 6), rr(ew-.056, .052, .008, 0, 0, 6)], y0-.0065, y0-.0035, m['led'], .0004, 1, 'underglow', Mb)
    for sx in (-1, 1):
        for sz in (-1, 1): cyl(k, 'base', .016, 0, .005, sx*(bw/2-.045), sz*(bd/2-.045), m['dark'], .001, 24, Mb)
        for sz in (-1, 1): cyl(k, 'base', .0042, .0215, .0232, sx*(ew/2-.06), sz*.052, m['polish'], .0005, 6, Mb)
    info = dict(D=D, sw=sw, sh=sh, sy0=sy0, sy1=sy1, scy=scy, H=H, ew=ew, y0=y0, yl=yl, zf=zf, zb=zb, bw=bw, bd=bd, logo=[0, y0+ph*.60, lw])
    if detail < 2: return info
    # ---------------- inside, front to back (positions are where they sit when assembled)
    # touch layer
    quad(k, 'touch', sw+.012, sh+.012, 0, scy, zf-.0002, m['touch'])
    plate(k, 'touch', [rr(.11, .034, .004, .10, sy0-.022, 3)], zf-.0014, zf-.0008, m['flex'], 0, 1, 'touch-tail')
    # display panel
    plate(k, 'display', [rr(sw+.016, sh+.016, .005, 0, scy, 4), rr(sw, sh, .001, 0, scy, 1)], zf-.0075, zf-.0010, m['steel'], .0006, 2, 'display-bezel')
    box(k, 'display', sw+.012, sh+.012, .004, 0, scy, zf-.0075, m['dark'], .0004, .003)
    for i in range(6):
        x = (i-2.5)*sw/6.2; box(k, 'display', .052, .020, .0016, x, sy0-.013, zf-.0070, m['pcb'], .0002, .0006); box(k, 'display', .020, .0052, .0014, x, sy0-.013, zf-.0055, m['chip'], .0002, .0003)
        box(k, 'display', .034, .0065, .0004, x, sy0-.0005, zf-.0052, m['flex'], 0, .0003)
    # backlight: glowing sheet over an LED board
    quad(k, 'backlight', sw+.004, sh+.004, 0, scy, zf-.0090, m['light'])
    box(k, 'backlight', sw+.014, sh+.014, .0014, 0, scy, zf-.0132, m['alu'], .0003, .004)
    nxl, nyl = 9, 16
    for i in range(nxl):
        for j in range(nyl): cyl(k, 'backlight', .0056, zf-.0118, zf-.0098, (i-(nxl-1)/2)*sw/nxl, scy+(j-(nyl-1)/2)*sh/nyl, m['lens'], .0006, 12)
    # steel chassis
    holes = [rr(sw*.40, sh*.185, .016, sx*sw*.235, scy+(j-1.5)*sh*.236, 5) for sx in (-1, 1) for j in range(4)]
    plate(k, 'chassis', [rr(sw+.030, sh+.040, .012, 0, scy, 5)] + holes, .0140, .0170, m['steel'], .0004, 1)
    for sx in (-1, 0, 1): box(k, 'chassis', .012, sh+.02, .008, sx*(sw/2+.004) if sx else 0, scy, .0060, m['steel'], .0006, .0015)
    for j in range(5): box(k, 'chassis', sw, .010, .006, 0, scy+(j-2)*sh*.236, .0080, m['steel'], .0006, .0015)
    for sx in (-1, 1):
        for j in range(5): cyl(k, 'chassis', .0042, .0170, .0192, sx*(sw/2+.004), scy+(j-2)*sh*.236, m['polish'], .0005, 6)
    # computer: finned aluminium case, ports, status light
    cx, cyc = -.105, scy+.14; cw, ch = .215, .165
    box(k, 'computer', cw, ch, .020, cx, cyc, -.0240, m['alu'], .0012, .006, 2)
    for i in range(19): box(k, 'computer', .0036, ch-.022, .0072, cx+(i-9)*.0105, cyc, -.0310, m['alu'], .0004, .0004)
    for i, (w, h) in enumerate(((.0145, .0055), (.0145, .0055), (.016, .0125), (.016, .0062), (.010, .010))): box(k, 'computer', w, .0030, h, cx-.078+i*.030, cyc-ch/2-.0008, -.0215, m['hole'], .0002, .0004)
    cyl(k, 'computer', .0020, -.0040, -.0030, cx+.092, cyc+.068, m['led'], 0, 12)
    logo_h = None
    # network module with two antennas
    nxm, nym = .125, scy+.165
    box(k, 'network', .120, .080, .0030, nxm, nym, -.0100, m['pcb'], .0002, .003)
    box(k, 'network', .046, .046, .0032, nxm-.022, nym, -.0132, m['polish'], .0004, .002); box(k, 'network', .024, .034, .0028, nxm+.028, nym+.008, -.0128, m['chip'], .0002, .001)
    for i in range(7): box(k, 'network', .0045, .0026, .0014, nxm+.016+i*.0062, nym-.024, -.0114, m['chip'], .0001, .0003)
    for sx in (-1, 1):
        cyl(k, 'network', .0032, 0, .010, 0, 0, m['gold'], .0004, 14, T(nxm+sx*.040, nym+.040, -.0085) @ RX(-90)); cyl(k, 'network', .0040, .010, .092, 0, 0, m['dark'], .0016, 16, T(nxm+sx*.040, nym+.040, -.0085) @ RX(-90))
    # power supply: perforated box
    pwx, pwy = -.105, scy-.10
    box(k, 'power', .200, .105, .024, pwx, pwy, -.0280, m['steel'], .0010, .003, 2)
    dots(k, 'power', [(pwx-.085+i*.0085+(0 if j % 2 else .00425), pwy-.038+j*.0074) for i in range(20) for j in range(11)], .0024, -.02805, m['hole'], 6, 'psu-holes', -1)
    dots(k, 'power', [(pwx-.085+i*.0085+(0 if j % 2 else .00425), pwy-.038+j*.0074) for i in range(20) for j in range(11)], .0024, -.00395, m['hole'], 6, 'psu-holes2')
    # fans
    for i, fx in enumerate((.075, .175)):
        fy = scy-.10
        plate(k, 'fans', [rr(.086, .086, .008, fx, fy, 4), circ(.039, fx, fy, 40)], -.0280, -.0040, m['dark'], .0008, 1)
        cyl(k, 'fans', .0135, -.0270, -.0050, fx, fy, m['chip'], .0010, 28)
        for b in range(9):
            ang = TAU*b/9; bl = curve_plate('blade', [rr(.0250, .0150, .003, .0255, 0, 2)], -.0007, .0007, .0003, 1); bl.data.transform(T(fx, fy, -.016) @ Matrix.Rotation(ang, 4, 'Z') @ RX(34)); k.add(bl, 'blades%d' % i, m['blade'])
        for q in range(4): aa = TAU*q/4+.78; box(k, 'fans', .040, .0032, .0016, 0, 0, -.0282, m['dark'], .0002, .0004, 1, T(fx, fy, 0) @ Matrix.Rotation(aa, 4, 'Z') @ T(.028, 0, 0))
    # speakers behind the lower panel
    for sx in (-1, 1):
        x, y = sx*.115, y0 + ph*.24
        plate(k, 'speakers', [rr(.096, .096, .014, x, y, 5), circ(.0385, x, y, 40)], .0165, .0215, m['steel'], .0006, 1)
        prof_r = [(.0385, .0175), (.0360, .0205), (.0325, .0195), (.0300, .0165)]
        for (ra, za), (rb, zb_) in zip(prof_r, prof_r[1:]): plate(k, 'speakers', [circ(ra, x, y, 40), circ(rb, x, y, 40)], min(za, zb_), max(za, zb_)+.0008, m['rubber'], .0003, 1)
        cyl(k, 'speakers', .0300, .0110, .0150, x, y, m['cone'], .0010, 40); cyl(k, 'speakers', .0125, .0145, .0185, x, y, m['polish'], .0030, 32, None, 3)
        cyl(k, 'speakers', .0260, -.0120, .0110, x, y, m['dark'], .0015, 36); cyl(k, 'speakers', .0320, -.0060, .0040, x, y, m['steel'], .0012, 36)
        for q in range(4): aa = TAU*q/4+.785; cyl(k, 'speakers', .0032, .0214, .0230, x+.053*math.cos(aa), y+.053*math.sin(aa), m['polish'], .0004, 6)
    # wiring
    zc = -.015
    W = lambda pts, r, mt: tube(k, 'wiring', pts, r, mt, 2)
    W([(cx+.03, cyc-ch/2, zc), (cx+.05, cyc-ch/2-.05, zc-.004), (pwx+.03, pwy+.07, zc-.002), (pwx+.01, pwy+.052, zc)], .0026, m['cable'])
    W([(cx+ch/2+.02, cyc+.02, zc), (.02, cyc+.035, zc-.006), (nxm-.075, nym+.02, zc-.003), (nxm-.058, nym+.01, -.010)], .0022, m['cableT'])
    W([(cx-.02, cyc-ch/2, zc), (cx-.05, cyc-.16, zc-.006), (-.225, scy-.05, zc-.004), (-.222, sy0+.05, zc), (-.150, y0+ph*.42, zc), (-.115, y0+ph*.24+.045, -.004)], .0022, m['cable'])
    W([(-.225, sy0+.05, zc), (-.18, y0+ph*.56, zc-.006), (.02, y0+ph*.45, zc-.004), (.10, y0+ph*.36, zc), (.115, y0+ph*.24+.045, -.004)], .0022, m['cable'])
    W([(pwx, pwy-.052, zc), (pwx+.02, pwy-.12, zc-.006), (.0, sy0+.02, zc-.004), (.02, y0+ph*.55, zc-.004), (.0, y0+.10, zc), (.0, y0+.02, 0)], .0036, m['dark'])
    W([(cx+.085, cyc-ch/2, zc), (cx+.12, cyc-ch/2-.03, zc-.004), (.06, scy-.03, zc), (.075, scy-.055, zc)], .0018, m['cableT'])
    return info

def head(k, m, D, bz, kind, svg, tall=None):
    """countertop, wall mount and floor stand share one screen head"""
    sw, sh = screen_size(D); hw, hh = sw + bz*2*IN, sh + bz*2*IN; R = .018 if D < 30 else .022
    if kind == 'counter': by = 4.2*IN
    elif kind == 'wall': by = 57*IN - hh/2
    else: by = tall*IN - hh
    scy = by + hh/2; zf, zb = .017, -.017; g = .0018
    plate(k, 'glass', [rr(hw-2*g, hh-2*g, R-g, 0, scy, 10)], zf+.0010, zf+.0062, m['glass'], .0014, 3)
    plate(k, 'frit', [rr(hw-2*g-.003, hh-2*g-.003, R-g-.0015, 0, scy, 10), rr(sw+.002, sh+.002, .002, 0, scy, 3)], zf+.0003, zf+.0009, m['black'])
    quad(k, 'screen', sw, sh, 0, scy, zf-.0005, m['screen'])
    plate(k, 'frame', [rr(hw, hh, R, 0, scy, 12), rr(hw-.009, hh-.009, R-.0045, 0, scy, 12)], zb, zf+.0032, m['metal'], .0020, 3, 'band')
    plate(k, 'frame', [rr(hw-.0005, hh-.0005, R, 0, scy, 12), rr(hw-.016, hh-.016, R-.008, 0, scy, 12)], -.0017, .0017, m['seam'], 0, 1, 'seam')
    vents = [slot(sw*.42, .0045, 0, scy+hh*.32-.010*i, 5) for i in range(6)]
    plate(k, 'door', [rr(hw-.020, hh-.020, R-.008, 0, scy, 10)] + vents, zb-.0070, zb-.0010, m['metal'], .0014, 2)
    plate(k, 'door', [rr(hw-.034, hh-.034, R-.010, 0, scy, 6)], zb-.0008, zb+.0006, m['hole'], 0, 1, 'lining')
    a = math.radians(38); mk = T(0, scy+hh*.12, 0) @ RY(180)
    for r0, r1 in ((.0125, .0165), (.0225, .0265)): plate(k, 'door', [arc_band(r0, r1, a, TAU-a)], .0238, .0250, m['polish'], .0003, 1, 'mark', mk)
    cyl(k, 'door', .0040, .0238, .0250, 0, 0, m['ledsoft'], .0003, 24, mk)
    info = dict(D=D, sw=sw, sh=sh, scy=scy, sy0=scy-sh/2, sy1=scy+sh/2, H=by+hh, ew=hw, zf=zf, zb=zb)
    Mb = RX(-90)
    if kind == 'counter':
        plate(k, 'base', [rr(9.4*IN, 7.4*IN, .022, 0, .010, 10)], 0, .011, m['metal'], .0026, 3, 'foot-plate', Mb)
        plate(k, 'base', [rr(2.8*IN, .024, .008, 0, .012, 6)], .010, by+.030, m['metal'], .0020, 2, 'neck', Mb)
        plate(k, 'base', [rr(2.8*IN+.010, .034, .011, 0, .012, 6), rr(2.8*IN+.001, .025, .008, 0, .012, 6)], .0108, .0128, m['led'], .0003, 1, 'glow', Mb)
    elif kind == 'wall':
        plate(k, 'base', [rr(hw*.62, hh*.62, .010, 0, scy, 6)], zb-.030, zb-.006, m['dark'], .0010, 1, 'bracket')
    else:
        plate(k, 'base', [rr(18.4*IN, 15*IN, .030, 0, 0, 12)], .003, .020, m['metal'], .0032, 3, 'foot-plate', Mb)
        plate(k, 'base', [rr(4.8*IN, .044, .016, 0, .010, 8)], .019, by+.10, m['metal'], .0020, 2, 'pole', Mb)
        plate(k, 'base', [rr(4.8*IN+.014, .058, .022, 0, .010, 8), rr(4.8*IN+.002, .046, .017, 0, .010, 8)], .0196, .0222, m['led'], .0003, 1, 'glow', Mb)
        for sx in (-1, 1):
            for sz in (-1, 1): cyl(k, 'base', .012, 0, .004, sx*8.1*IN, sz*6.4*IN, m['dark'], .001, 20, Mb)
    return info

def kiosk(kind, coll, root, m, svg, detail=1):
    k = Kit(coll, root)
    if kind == 'c21': i = head(k, m, 21.5, .7, 'counter', svg)
    elif kind == 'w27': i = head(k, m, 27, .7, 'wall', svg)
    elif kind == 'f32': i = head(k, m, 32, .9, 'stand', svg, 64)
    elif kind == 't43': i = totem(k, m, svg, 43, 76, 3.2, detail=detail)
    elif kind == 'x55': i = totem(k, m, svg, 55, 86, 3.6, detail=1)
    return k, i
