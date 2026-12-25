/* The city: a small planet of streets and lit towers with the kiosk standing on its plaza.
   Every touch on the screen sends a wave of light out from the plaza, along the streets and over the horizon. */
import * as THREE from 'three';
import { TAU, rng, clamp, lerp, sm, damp } from './util.js';
export const R = 5.6, A = 1.06, TH0 = Math.asin(A / R), CY = -R * Math.cos(TH0), PITCH = .40, AVE = 12, NP = 6;
const C = new THREE.Vector3(0, CY, 0);
/* a spot in the city: s = metres from the plaza edge along the ground, a = compass bearing, h = height */
export function spot(s, a, h = 0, out = new THREE.Vector3()) { const t = TH0 + s / R, r = R + h; return out.set(r * Math.sin(t) * Math.sin(a), CY + r * Math.cos(t), -r * Math.sin(t) * Math.cos(a)); }
/* walking minutes to distance on the planet, the same square-root scale the kiosk's own map uses */
export const walkS = m => m <= 30 ? .16 + 3.55 * Math.sqrt(m / 30) : 4.15 + .55 * Math.min(1, Math.log2(m / 30) / 3.6);

const COMMON = `precision highp float;
#define R ${R.toFixed(4)}
#define TH0 ${TH0.toFixed(6)}
#define PITCH ${PITCH.toFixed(3)}
#define AVE ${AVE.toFixed(1)}
#define PI2 6.28318530718
uniform float uT, uOn, uFlat, uDay, uAlive, uCy; uniform vec4 uP[${NP}]; uniform vec3 uPc[${NP}]; uniform vec3 uSun, uSunV, uGlow, uAtmo;
float sq(float x){ return x * x; }
float h1(float p){ return fract(sin(p * 127.1 + 11.7) * 43758.5453); }
float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
`;
const HAZE = `vec3 haze(vec3 c, vec3 up, vec3 V, float k){ float f = pow(max(1. - max(dot(up, V), 0.), 1e-5), 3.2); float sun = pow(max(dot(-V, normalize(uSunV + vec3(0., .12, 0.))), 0.), 5.); vec3 a = uAtmo * (.34 + .30 * uDay) + vec3(1.0, .50, .22) * sun * (.10 + 1.5 * uDay); return mix(c, a, clamp(f * k, 0., 1.)); }`;

const GROUND_V = 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }';
const GROUND_F = COMMON + HAZE + `uniform float uRg, uRmax; uniform vec4 uRings; varying vec3 vW;
float line(float d, float w, float aa){ return (1. - smoothstep(w - aa * .5, w + aa, abs(d))) * min(1., w * 2.2 / max(aa, 1e-5)); }
void main(){
  vec3 q = vW - vec3(0., uCy, 0.), n = normalize(q); float th = acos(clamp(n.y, -1., 1.)), s = R * (th - TH0), phi = atan(n.x, -n.z), rad = R * sin(th);
  vec3 V = normalize(cameraPosition - vW); float px = length(vec2(dFdx(s), dFdy(s))) + 1e-5; float px2 = length(vec3(dFdx(q.x), dFdx(q.y), dFdx(q.z))) + 1e-5;
  float j = floor(s / PITCH + .5), ds = s - j * PITCH; float k = phi / PI2 * AVE, ka = floor(k + .5), da = (k - ka) / AVE * PI2 * rad;
  float rR = line(ds, .030, px) * step(-.5, j), rA = line(da, .042, px2), road = max(rR, rA);
  vec3 col = mix(vec3(.0085, .0155, .026), vec3(.0035, .0065, .011), road);
  col += vec3(.030, .115, .108) * exp(-abs(ds) * 34.) * .30 + vec3(.115, .082, .045) * exp(-abs(da) * 26.) * .34;
  // traffic: streaks of light on two lanes of every street
  { float lane = sign(ds), dl = abs(ds) - .012; float radj = R * sin(TH0 + j * PITCH / R), N = floor(radj * 7.); float u = phi / PI2 * N - uT * (.55 + .5 * h1(j + lane * 3.)) * lane, c = floor(u), f = fract(u); float on = step(.60, h2(vec2(mod(c, N), j * 7. + lane))); float car = on * smoothstep(0., .04, f) * (1. - smoothstep(.04, .42, f)); car *= line(dl, .0045, px); col += mix(vec3(.05, .95, .80), vec3(1.25, .86, .50), step(0., lane)) * car * 1.5 * rR; }
  { float lane = sign(da), dl = abs(da) - .017; float u = s * 5.2 - uT * (1.0 + .4 * h1(ka)) * lane, c = floor(u), f = fract(u); f = lane > 0. ? 1. - f : f; float on = step(.42, h2(vec2(c, ka * 5. + lane))); float car = on * smoothstep(0., .04, f) * (1. - smoothstep(.04, .5, f)); car *= line(dl, .0055, px2); col += mix(vec3(1.3, .80, .42), vec3(.07, .95, .82), step(0., lane)) * car * 2.0 * rA * step(0., s); }
  // walking-time rings for the neighbourhood view
  if (uRg > .001) { for (int i = 0; i < 4; i++) { float d = s - uRings[i]; float a = line(d, .0085, px); float dash = smoothstep(.30, .36, abs(fract(phi / PI2 * 160.) - .5)); col += vec3(.10, .90, .80) * a * (1. - .55 * dash) * uRg * 1.5 * (1. - smoothstep(uRmax - .4, uRmax, s)); } }
  float gl = exp(-max(s, 0.) * 1.9); col += uGlow * gl * .075;
  float hot = 0.; vec3 wave = vec3(0.);
  for (int i = 0; i < ${NP}; i++) { float d = s - uP[i].x, w = uP[i].z; float b = exp(-d * d / (w * w)); float tail = d < 0. ? exp(d * 1.5) : 0.; wave += uPc[i] * uP[i].y * (b * (.42 + 1.5 * road) + tail * .16 * (.4 + road)); hot += b * uP[i].y; }
  col += wave;
  float on = (1. - smoothstep(uOn - .8, uOn, s)); col *= mix(.10, 1., on); col += vec3(.10, 1.1, .95) * exp(-sq((s - uOn) / .22)) * step(.02, uOn) * step(uOn, 7.6);
  float nl = max(dot(n, uSun), 0.); col += (vec3(.060, .062, .066) * (1. - .35 * road)) * vec3(1.9, .98, .50) * nl * uDay * 2.6; col += vec3(.010, .016, .026) * max(dot(n, normalize(vec3(-.5, .8, .35))), 0.);
  vec3 plain = vec3(.0055, .010, .017) + vec3(.02, .22, .20) * line(ds, .004, px) * .35 + uGlow * gl * .12 + wave * .35; col = mix(col, plain, uFlat);
  gl_FragColor = vec4(haze(col, n, V, .62), 1.);
}`;

const B_V = COMMON + `attribute vec4 aA, aB; varying vec3 vL, vN, vW, vU; flat varying vec4 vS; flat varying vec2 vD; varying vec3 vWave;
void main(){
  float s = aA.x, phi = aA.y; float grow = (1. - smoothstep(uOn - 1.0, uOn, s)); grow = grow * grow * (3. - 2. * grow) * (1. - uFlat); float bump = 0.; vWave = vec3(0.);
  for (int i = 0; i < ${NP}; i++) { float d = s - uP[i].x, w = uP[i].z * 1.35; float b = exp(-d * d / (w * w)) * uP[i].y; bump += b; vWave += uPc[i] * b; }
  float hh = aB.x * grow * (1. + bump * .55) * (1. + .035 * uAlive * sin(uT * 1.3 + aB.y * 40.)); vec3 l = vec3(position.x * aA.z, position.y * hh, position.z * aA.w);
  float th = TH0 + s / R, st = sin(th), ct = cos(th), sp = sin(phi), cp = cos(phi); vec3 up = vec3(st * sp, ct, -st * cp), e1 = vec3(cp, 0., sp), e2 = vec3(-ct * sp, st, ct * cp);
  vec3 w = vec3(0., uCy, 0.) + up * (R - .004 + l.y) + e1 * l.x + e2 * l.z; vL = vec3(l.x, position.y * aB.x, l.z); vN = up * normal.y + e1 * normal.x + e2 * normal.z; vU = up; vW = w; vS = vec4(aB.yz, abs(normal.x) > .5 ? 1. : 0., aB.w); vD = vec2(aA.z, aA.w);
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); if (grow < .004) gl_Position = vec4(2., 2., 2., 1.);
}`;
const B_F = COMMON + HAZE + `varying vec3 vL, vN, vW, vU; flat varying vec4 vS; flat varying vec2 vD; varying vec3 vWave;
void main(){
  vec3 N = normalize(vN), V = normalize(cameraPosition - vW), up = normalize(vU); float seed = vS.x, tint = vS.y, H = vS.w; vec3 col; float day = max(dot(N, uSun), 0.) * uDay;
  float fres = pow(max(1. - max(dot(N, V), 0.), 1e-5), 4.);
  if (dot(N, up) < .5) {
    float wd = vS.z > .5 ? vD.y : vD.x, u = clamp(vS.z > .5 ? vL.z : vL.x, -wd * .5, wd * .5), y = clamp(vL.y, 0., H); // walls seen edge-on can hand over values from far outside themselves
    vec3 wv = clamp(vWave, 0., 4.); float nW = max(2., floor(wd / (.030 + .016 * seed))), ch = .038 + .014 * h1(seed * 91.);
    vec2 g = vec2((u / wd + .5) * nW, y / ch); vec2 fw = fwidth(g); float a = max(fw.x, fw.y); vec2 c = floor(g), f = fract(g); float e = min(.45, .06 + a * .6);
    float win = smoothstep(.12 - e * .4, .12 + e, f.x) * (1. - smoothstep(.88 - e, .88 + e * .4, f.x)) * smoothstep(.20 - e * .4, .20 + e, f.y) * (1. - smoothstep(.84 - e, .84 + e * .4, f.y));
    float r = h2(c + seed * 73.1 + vS.z * 17.), row = step(.90, h2(vec2(c.y, seed * 31.))), tw = h2(c + floor(uT * .11 + r * 9.) * .37 + seed); float occ = mix(.10, .62, h1(seed * 47.)); float lit = max(step(1. - occ * .74, r), row * step(.25, r)) * step(.08, tw); float br = .26 + 1.5 * pow(h2(c.yx + seed * 5.3), 3.);
    vec3 warm = mix(vec3(1.0, .70, .40), vec3(1.0, .84, .62), h1(seed * 7.)), cool = vec3(.62, .86, 1.0), teal = vec3(.18, .92, .80); vec3 wc = mix(warm, cool, step(.70, fract(tint * 7.3))); wc = mix(wc, teal, step(.955, r));
    // windows a few pixels wide would sparkle: as they get small their light goes over into an even glow, livelier by groups of rooms than by single ones
    float gr = h2(floor(c / vec2(3., 4.)) + seed * 19.7), even = occ * (.115 + .19 * gr * gr); float pat = mix(win * lit * br, even, smoothstep(.20, .60, a));
    vec3 body = vec3(.0062, .0115, .0200) * (.50 + .9 * y / max(H, .01)); body += vec3(.020, .040, .058) * max(dot(N, normalize(vec3(-.55, .35, .60))), 0.) * .60; body += vec3(.06, .15, .20) * fres * .26;
    col = body + wc * pat * .95 * (1. - .35 * uDay) + mix(vec3(.10, .44, .40), vec3(.55, .34, .17), step(.5, h1(seed * 3.))) * exp(-y * 27.) * .24;
    float fy = fwidth(vL.y) + 1e-5, crown = smoothstep(H - .0088 - fy * 1.5, H - .0070 - fy * .3, y) * step(.86, h1(seed * 13.)); vec3 cc = mix(vec3(.10, 1.0, .86), mix(vec3(1.2, .80, .38), vec3(.95, .98, 1.), step(.6, h1(seed * 29.))), step(.5, h1(seed * 17.))); col += cc * crown * .95 * min(1., .0062 / fy);
    col += wv * (.10 + win * .95 + smoothstep(.0, 1., y / max(H, .01)) * .28); col += vec3(.115, .108, .104) * vec3(2.1, 1.02, .50) * day * 3.0 * (.45 + .55 * smoothstep(0., .8, y / max(H, .01))) * (1. - .5 * win) + vec3(2.4, 1.15, .52) * win * day * .75;
  } else {
    float e = min(vD.x * .5 - abs(vL.x), vD.y * .5 - abs(vL.z)), pw = fwidth(e) + 1e-5; float ed = (1. - smoothstep(.0035, .0035 + pw * 1.6, e)) * min(1., .0045 / pw);
    col = vec3(.0072, .0128, .0205) + vec3(.02, .04, .055) * fres * .5; col += mix(vec3(.05, .52, .46), vec3(.10, .15, .20), step(.36, tint)) * ed * .55 + clamp(vWave, 0., 4.) * (.20 + ed * 1.5); col += vec3(.115, .108, .104) * vec3(2.1, 1.02, .50) * day * 2.2;
    float bc = step(.93, seed) * (1. - smoothstep(.004, .010, length(vL.xz))) * step(.25, H); col += vec3(2.6, .30, .16) * bc * (.35 + .65 * step(.5, fract(uT * .6 + seed * 9.)));
  }
  float s0 = length(vW.xz); col += uGlow * (uCy > -7. ? 1. : 0.) * exp(-max(s0 - ${A.toFixed(2)}, 0.) * 1.7) * max(dot(N, normalize(vec3(-vW.x, .55, -vW.z))), 0.) * .13;
  gl_FragColor = vec4(haze(col, up, V, mix(.30, .10, clamp(vL.y * 3., 0., 1.)) + .06 * uDay), 1.);
}`;

const SKY_F = `precision highp float; uniform vec3 uSunV, uAtmo; uniform float uDay, uRise, uCy, uWarm, uNeb; varying vec3 vD;
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x), mix(h21(i + vec2(0., 1.)), h21(i + vec2(1., 1.)), f.x), f.y); }
void main(){ vec3 rd = normalize(vD), oc = cameraPosition - vec3(0., uCy, 0.); float b = dot(oc, rd), cl = b < 0. ? sqrt(max(dot(oc, oc) - b * b, 0.)) : length(oc); float alt = max(cl - ${R.toFixed(3)}, 0.); float sun = max(dot(rd, uSunV), 0.);
  vec3 col = mix(vec3(.0016, .0034, .0074), vec3(.0036, .0092, .0170), exp(-alt * .55)); float az = pow(max(dot(normalize(rd.xz + 1e-4), normalize(uSunV.xz + 1e-4)), 0.), 5.);
  col += uAtmo * (exp(-alt * 9.) * (.85 + .5 * uDay) + exp(-alt * 2.4) * (.10 + .12 * uDay)); col += vec3(1.05, .50, .24) * (exp(-alt * mix(13., 4.2, uDay)) * (.42 * uWarm + .95 * uDay) + exp(-alt * mix(2.6, 1.5, uDay)) * (.012 * uWarm + .085 * uDay)) * az * uRise; col += vec3(1., .80, .55) * (pow(sun, 2600.) * (10. * uWarm + 13. * uDay) + pow(sun, 260.) * .42 * uDay + pow(sun, 34.) * (.16 * uWarm + .34 * uDay)) * uRise * smoothstep(-.02, .06, cl - ${R.toFixed(3)});
  if (uNeb > 0.) { // a faint band of far light across the night sky
    float d = dot(rd, vec3(.397, -.859, -.323)); vec2 q = vec2(dot(rd, vec3(.787, .5, -.361)), d * 2.) * 3.6; float n = vn(q * 1.3 + 3.1) * .62 + vn(q * 3.4 - 1.7) * .38, m = vn(q * .7 + 9.4);
    float band = exp(-d * d * 17.) * smoothstep(.30, .86, n) * (.55 + .45 * m) + exp(-d * d * 3.2) * .07; col += mix(vec3(.008, .030, .046), vec3(.022, .018, .052), smoothstep(.40, .85, m)) * band * .8 * uNeb * (1. - uDay) * smoothstep(.04, .8, alt); }
  gl_FragColor = vec4(col, 1.); }`;

export class City {
  constructor(scene, opts = {}) {
    const small = !!opts.small; this.root = new THREE.Group(); scene.add(this.root);
    const U = this.U = { uT: { value: 0 }, uOn: { value: 0 }, uFlat: { value: 0 }, uDay: { value: 0 }, uAlive: { value: 1 }, uSun: { value: new THREE.Vector3(.7, -.12, -.7).normalize() }, uSunV: { value: new THREE.Vector3(-.2, -.12, -.97).normalize() }, uWarm: { value: 1 }, uNeb: { value: 1 }, uGlow: { value: new THREE.Color(.35, .75, .85) }, uAtmo: { value: new THREE.Color(.030, .205, .235) },
      uP: { value: Array.from({ length: NP }, () => new THREE.Vector4(-9, 0, .3, 0)) }, uPc: { value: Array.from({ length: NP }, () => new THREE.Color(.1, 1, .85)) }, uRg: { value: 0 }, uRmax: { value: 9 }, uRise: { value: 1 }, uCy: { value: CY }, uRings: { value: new THREE.Vector4(walkS(5), walkS(10), walkS(20), walkS(30)) } };
    this.pulses = Array.from({ length: NP }, () => ({ t: -99, v: 2.4, k: 0, w: .3 })); this.pi = 0; this.time = 0;
    // ground, with the top cut away for the plaza
    const g = new THREE.SphereGeometry(R, small ? 120 : 176, small ? 60 : 84, 0, TAU, TH0, 2.25 - TH0); this.ground = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: GROUND_V, fragmentShader: GROUND_F, uniforms: U })); this.ground.position.copy(C); this.ground.renderOrder = 2; this.root.add(this.ground);
    this.buildings(small);
    const sky = this.sky = new THREE.Mesh(new THREE.SphereGeometry(60, 40, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: U, vertexShader: 'varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }', fragmentShader: SKY_F })); sky.frustumCulled = false; sky.renderOrder = 3; scene.add(sky); // drawn last of the solid things, so only the sky you can see is worked out
    this.stars(scene, small ? 700 : 1300); this.still = !!opts.still; this.meteor(scene);
  }
  buildings(small) {
    const r = rng(20261224), a = [], b = [], rings = small ? 13 : 15;
    for (let j = 0; j < rings; j++) {
      const s0 = j * PITCH + .045, dep = PITCH - .09, sm_ = s0 + dep / 2, rad = R * Math.sin(TH0 + sm_ / R), sect = TAU / AVE * rad - .11, nb = Math.max(1, Math.round(sect / .42)), bw = sect / nb;
      for (let k = 0; k < AVE; k++) for (let i = 0; i < nb; i++) {
        const cut = r(), nx = cut < .30 ? 1 : cut < .82 ? 2 : 3, nz = r() < .34 ? 1 : 2, w = (bw - .035) / nx, d = dep / nz;
        for (let x = 0; x < nx; x++) for (let z = 0; z < nz; z++) {
          if (r() < (sm_ < .5 ? .10 : .055)) continue;
          const s = s0 + d * (z + .5), off = -sect / 2 + bw * (i + .5) + (x - (nx - 1) / 2) * w, phi = (k + .5) / AVE * TAU + off / rad, near = sm(.1, 2.5, s), far = 1 - .30 * sm(3.4, 5.6, s);
          let h = (.062 + .30 * near * far) * (.45 + 1.05 * Math.pow(r(), 1.6)); if (r() < .055 * near) h *= 1.75 + r() * .5; h = Math.min(h, .88);
          const ww = w * (.80 + .14 * r()), dd = d * (.80 + .14 * r()), seed = r(), tint = r(); a.push(s, phi, ww, dd); b.push(h, seed, tint, h);
          if (h > .24 && r() < .55) { const q = .56 + r() * .2, hh = h * (1.12 + r() * .16); a.push(s, phi, ww * q, dd * q); b.push(hh, (seed * 7.3) % 1, tint, hh); }
        }
      }
    }
    const box = new THREE.BoxGeometry(1, 1, 1); box.translate(0, .5, 0); const g = new THREE.InstancedBufferGeometry(); const idx = []; for (let i = 0; i < 36; i++) { if (i >= 18 && i < 24) continue; idx.push(box.index.array[i]); }
    g.setIndex(idx); g.setAttribute('position', box.attributes.position); g.setAttribute('normal', box.attributes.normal); const n = this.total = a.length / 4; this.sA = new Float32Array(a); this.sB = new Float32Array(b); this.at = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const th = TH0 + a[i * 4] / R, ph = a[i * 4 + 1], q = R + b[i * 4] * .5; this.at.set([Math.sin(th) * Math.sin(ph) * q, Math.cos(th) * q, -Math.sin(th) * Math.cos(ph) * q], i * 3); } this.dist = new Float32Array(n);
    const A4 = v => { const t = new THREE.InstancedBufferAttribute(new Float32Array(v), 4); t.setUsage(THREE.DynamicDrawUsage); return t; }; g.setAttribute('aA', A4(a)); g.setAttribute('aB', A4(b)); g.instanceCount = n;
    this.towers = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: B_V, fragmentShader: B_F, uniforms: this.U })); this.towers.frustumCulled = false; this.towers.renderOrder = 1; this.root.add(this.towers); this.count = g.instanceCount;
  }
  /* only the towers this camera can see, nearest first: hidden walls are then never painted */
  view(cam, force) { this.cam = cam;
    const p = cam.position, cy = this.U.uCy.value, e = cam.matrixWorld.elements, L = this.last || (this.last = { x: 9e9 }); const moved = Math.abs(p.x - L.x) + Math.abs(p.y - L.y) + Math.abs(p.z - L.z) + Math.abs(cy - L.cy) + 6 * (Math.abs(e[8] - L.a) + Math.abs(e[9] - L.b) + Math.abs(e[10] - L.c)) + Math.abs(cam.fov - L.f) * .1 + Math.abs(cam.projectionMatrix.elements[8] - L.o) * 2; if (!force && moved < .22) return;
    Object.assign(L, { x: p.x, y: p.y, z: p.z, cy, a: e[8], b: e[9], c: e[10], f: cam.fov, o: cam.projectionMatrix.elements[8] }); const F = this.fr || (this.fr = new THREE.Frustum()), M = this.mx || (this.mx = new THREE.Matrix4()); F.setFromProjectionMatrix(M.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); const pl = F.planes, n = this.total, at = this.at, D = this.dist, on = []; const cx = p.x, cY = p.y - cy, cz = p.z, cl = Math.hypot(cx, cY, cz), hor = Math.max(-1, Math.min(1, R / cl)), ch = Math.acos(hor);
    for (let i = 0; i < n; i++) { const x = at[i * 3], y = at[i * 3 + 1], z = at[i * 3 + 2], q = Math.hypot(x, y, z), h = this.sB[i * 4]; if (Math.acos(Math.max(-1, Math.min(1, (x * cx + y * cY + z * cz) / (q * cl)))) > ch + Math.acos(R / (R + h * 1.7)) + .06) continue; let ok = true; const wy = y + cy; for (let k = 0; k < 4 && ok; k++) { const v = pl[k]; ok = v.normal.x * x + v.normal.y * wy + v.normal.z * z + v.constant > -(h + .55); } if (!ok) continue; D[i] = (x - cx) * (x - cx) + (y - cY) * (y - cY) + (z - cz) * (z - cz); on.push(i); }
    on.sort((a, b) => D[a] - D[b]); const g = this.towers.geometry, A = g.attributes.aA, B = g.attributes.aB, m = on.length; for (let j = 0; j < m; j++) { const i = on[j] * 4, o = j * 4; for (let k = 0; k < 4; k++) { A.array[o + k] = this.sA[i + k]; B.array[o + k] = this.sB[i + k]; } } for (const t of [A, B]) { t.clearUpdateRanges(); t.addUpdateRange(0, Math.max(4, m * 4)); t.needsUpdate = true; } g.instanceCount = m; this.count = m;
  }
  stars(scene, n) {
    const r = rng(77), p = new Float32Array(n * 3), k = new Float32Array(n * 2); for (let i = 0; i < n; i++) { const y = r() * 1.5 - .5, a = r() * TAU, q = Math.sqrt(Math.max(0, 1 - Math.min(1, y * y))); p.set([q * Math.cos(a) * 50, y * 50, q * Math.sin(a) * 50], i * 3); k.set([Math.pow(r(), 5), r()], i * 2); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('k', new THREE.BufferAttribute(k, 2)); this.uStar = { uT: this.U.uT, uPx: { value: 1 }, uK: { value: 1 } };
    this.star = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: this.uStar, vertexShader: 'attribute vec2 k; uniform float uT, uPx; varying float b; varying vec3 c; void main(){ float h = fract(k.y * 17.31); c = h > .86 ? vec3(1., .84, .66) : h < .2 ? vec3(.66, .80, 1.) : vec3(.82, .92, 1.); vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; float tw = .72 + .28 * sin(uT * (.6 + k.y * 2.2) + k.y * 60.); b = (.10 + .95 * k.x) * tw; gl_PointSize = (1.05 + 2.1 * k.x) * uPx; }', fragmentShader: 'uniform float uK; varying float b; varying vec3 c; void main(){ float d = length(gl_PointCoord - .5); float a = (1. - smoothstep(.08, .5, d)); gl_FragColor = vec4(c * a * b * uK, 1.); }' })); this.star.frustumCulled = false; this.star.renderOrder = -9; scene.add(this.star);
  }
  // now and then a shooting star crosses the part of the sky the visitor is looking at
  meteor(scene) {
    const g = new THREE.BufferGeometry(); this.metP = new Float32Array(9); g.setAttribute('position', new THREE.BufferAttribute(this.metP, 3)); g.setAttribute('a', new THREE.BufferAttribute(new Float32Array([1, 1, 0]), 1)); this.uMet = { uK: { value: 0 } };
    this.met = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: this.uMet, vertexShader: 'attribute float a; varying float v; void main(){ v = a; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }', fragmentShader: 'uniform float uK; varying float v; void main(){ gl_FragColor = vec4(vec3(.80, .95, 1.) * v * v * v * uK, 1.); }' }));
    this.met.frustumCulled = false; this.met.renderOrder = -8; this.met.visible = false; scene.add(this.met); this.metT = -1; this.metWait = 5 + Math.random() * 5; this.metA = new THREE.Vector3(); this.metD = new THREE.Vector3();
  }
  meteorStep(dt) {
    const cam = this.cam; if (!this.met || !cam || this.still) return;
    if (this.metT < 0) { this.metWait -= dt; if (this.metWait > 0 || this.U.uDay.value > .3) return; this.metWait = 7 + Math.random() * 11; const e = cam.matrixWorld.elements, rt = new THREE.Vector3(e[0], e[1], e[2]), up = new THREE.Vector3(e[4], e[5], e[6]), f = new THREE.Vector3(-e[8], -e[9], -e[10]), s = Math.random() < .5 ? -1 : 1, tv = Math.tan(cam.fov * Math.PI / 360);
      this.metA.copy(f).addScaledVector(rt, -s * tv * cam.aspect * (.15 + Math.random() * .6)).addScaledVector(up, tv * (.30 + Math.random() * .55)).normalize(); this.metD.copy(rt).multiplyScalar(s).addScaledVector(up, -.22 - Math.random() * .3).normalize(); this.metL = tv * (.55 + Math.random() * .5); this.metT = 0; this.met.visible = true; }
    this.metT += dt / .85; const t = this.metT; if (t >= 1) { this.metT = -1; this.met.visible = false; return; }
    const R_ = 50, h = this.metA.clone().addScaledVector(this.metD, this.metL * t).normalize(), q = this.metA.clone().addScaledVector(this.metD, this.metL * Math.max(0, t - .34)).normalize(), w = new THREE.Vector3().crossVectors(h, this.metD).normalize().multiplyScalar(.045), p = this.metP;
    p[0] = h.x * R_ + w.x; p[1] = h.y * R_ + w.y; p[2] = h.z * R_ + w.z; p[3] = h.x * R_ - w.x; p[4] = h.y * R_ - w.y; p[5] = h.z * R_ - w.z; p[6] = q.x * R_; p[7] = q.y * R_; p[8] = q.z * R_; this.met.geometry.attributes.position.needsUpdate = true; this.uMet.uK.value = 3.2 * Math.sin(Math.PI * Math.min(1, t)) * (1 - this.U.uDay.value);
  }
  drop(y) { this.dropY = y; this.ground.position.y = CY - y; this.U.uCy.value = CY - y; }
  /* a wave of light that leaves the plaza and rolls over the horizon */
  pulse(o = {}) { const i = this.pi = (this.pi + 1) % NP, p = this.pulses[i]; p.t = this.time - (o.delay ? -o.delay : 0); p.v = o.v || 2.5; p.k = o.k || 1; p.w = o.w || .30; p.s0 = o.s0 || -.55; this.U.uPc.value[i].copy(o.color || new THREE.Color(.10, 1.0, .85)); }
  update(dt) {
    this.time += dt; this.U.uT.value = this.time; this.meteorStep(dt);
    this.pulses.forEach((p, i) => { const a = this.time - p.t, u = this.U.uP.value[i]; if (a < 0 || a > 4.2 || p.k <= 0) { u.y = 0; u.x = -9; return; } u.x = p.s0 + p.v * a; u.y = p.k * Math.pow(1 - a / 4.2, 1.35) * sm(0, .12, a); u.z = p.w * (1 + a * .28); });
  }
}
