/* The kiosk itself. Geometry comes from the same master model as the still renders (kiosk.b64); materials are set here. */
import * as THREE from 'three';
import { cnv, ctex, rng, damp, lerp, TAU } from './util.js';
export async function loadModel(src) {
  const txt = await (typeof src === 'string' ? fetch(src).then(r => { if (!r.ok) throw new Error('model ' + r.status); return r.text(); }) : src());
  const bin = Uint8Array.from(atob(txt.trim()), c => c.charCodeAt(0)); const buf = await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const n = new Uint32Array(buf, 0, 1)[0], head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), o0 = 4 + n;
  for (const kind of Object.values(head.kinds)) for (const m of kind.meshes) {
    const g = new THREE.BufferGeometry(), q = new Uint16Array(buf, o0 + m.o[0], m.v * 3), p = new Float32Array(m.v * 3); for (let i = 0; i < p.length; i++) p[i] = m.lo[i % 3] + q[i] / 65535 * m.sz[i % 3];
    g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(buf, o0 + m.o[1], m.v * 3), 3, true)); g.setIndex(new THREE.BufferAttribute(m.b ? new Uint32Array(buf, o0 + m.o[2], m.i) : new Uint16Array(buf, o0 + m.o[2], m.i), 1));
    const uv = new Float32Array(m.v * 2); for (let i = 0; i < m.v; i++) { uv[i * 2] = (p[i * 3] + p[i * 3 + 2]) * 1.6; uv[i * 2 + 1] = m.p === 'base' ? p[i * 3 + 2] * 7 : p[i * 3 + 1] * 7; } g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); m.g = g;
  }
  return head.kinds;
}
export const FINISH = {
  black: { metal: [.082, .090, .104], rough: .38, letter: [.95, .98, 1.0], polish: [.72, .74, .78] },
  silver: { metal: [.60, .615, .64], rough: .30, letter: [.010, .012, .016], polish: [.05, .055, .065] }
};
export function materials(env) {
  const br = cnv(256, 256), g = br.getContext('2d'), r = rng(9); g.fillStyle = '#808080'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 1500; i++) { const y = r() * 256, v = r(), w = 40 + r() * 216, x = r() * 256; g.fillStyle = `rgba(${v > .5 ? '255,255,255' : '0,0,0'},${.03 + r() * .10})`; g.fillRect(x, y, w, .6 + r()); g.fillRect(x - 256, y, w, .6 + r()); }
  const brush = ctex(br, { linear: true, repeat: true, aniso: 16 });
  const S = (col, rough, metal, o = {}) => new THREE.MeshStandardMaterial({ color: new THREE.Color(...col), roughness: rough, metalness: metal, envMap: env, envMapIntensity: 1, ...o });
  const B = (col, k = 1) => { const m = new THREE.MeshBasicMaterial({ toneMapped: false }); m.color.setRGB(col[0] * k, col[1] * k, col[2] * k); m.userData.base = m.color.clone(); return m; };
  const teal = [.030, .80, .66];
  const M = {
    metal: S(FINISH.black.metal, .40, 1, { roughnessMap: brush, bumpMap: brush, bumpScale: .22 }), polish: S(FINISH.black.polish, .14, 1), letter: B(FINISH.black.letter), dark: S([.012, .013, .016], .42, .3), hole: S([.0015, .0015, .002], .9, 0, { envMapIntensity: .2 }), seam: S([.02, .022, .026], .22, 1),
    black: S([.0022, .0026, .0032], .40, 0), screen: new THREE.MeshBasicMaterial({ color: 0x03060b, toneMapped: false }), led: B(teal, 3.1), ledsoft: B(teal, 1.7), steel: S([.27, .285, .31], .34, 1), lining: S([.045, .052, .062], .46, .8), alu: S([.58, .595, .62], .34, 1), pcb: S([.004, .075, .062], .32, .1), chip: S([.014, .014, .017], .34, .1), flex: S([.48, .235, .045], .36, .7),
    light: B([.90, .96, 1.0], .82), lens: B([1, .97, .92], 1.7), gold: S([.85, .57, .18], .20, 1), blade: S([.022, .024, .029], .28, 0), rubber: S([.014, .014, .016], .6, 0), cone: S([.034, .036, .041], .44, .1), cable: S([.60, .62, .66], .38, 0), cableT: S([.018, .47, .40], .38, 0),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x000000, roughness: .035, metalness: 0, envMap: env, envMapIntensity: 1.15, specularIntensity: 1, ior: 1.52, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }),
    touch: new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uT: { value: 0 }, uK: { value: 0 }, uY: { value: 1.4 } }, vertexShader: 'varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `uniform float uT, uK, uY; varying vec3 p; float ln(float v){ float f = abs(fract(v) - .5), a = fwidth(v); return (1. - smoothstep(.035, .035 + a * 1.2, f)) * min(1., .09 / max(a, 1e-4)); } void main(){ vec2 q = p.xy * 58.; float g = max(ln(q.x + q.y), ln(q.x - q.y)); float sw = (p.y - uY + .55 - fract(uT * .16) * 1.1) / .06; float sweep = exp(-sw * sw); gl_FragColor = vec4(vec3(.05, .85, .72) * (g * (.55 + 2.2 * sweep) + .035), (.10 + g * .35) * uK); }` })
  };
  // the light lines are millimetres thin. They are drawn as a measured line with its spill on the metal, so they stay smooth at any distance
  M.halo = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { k: { value: 1 } }, vertexShader: 'attribute vec2 hs; varying vec2 p, h; void main(){ p = position.xy; h = hs; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: 'uniform float k; varying vec2 p, h; void main(){ vec2 a = max(fwidth(p), vec2(1e-6)); float hy = max(h.y, a.y * .95); float c = (1. - smoothstep(hy - a.y * .5, hy + a.y * .5, abs(p.y))) * (1. - smoothstep(h.x - a.x, h.x, abs(p.x))); float d = length(max(abs(p) - h, 0.)), e = 1. - smoothstep(.05, .085, d); gl_FragColor = vec4(vec3(.036, .86, .72) * (c * 1.12 + (exp(-d / .0075) * .34 + exp(-d / .030) * .10) * e) * k, 1.); }' });
  M.uPx = { value: 1400 }; for (const m of [M.led, M.ledsoft]) m.onBeforeCompile = s => { s.uniforms.uPx = M.uPx; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uPx;').replace('#include <begin_vertex>', '#include <begin_vertex>\n{ float d = -(modelViewMatrix * vec4(transformed, 1.)).z; transformed += normal * min(.004, d / uPx * .55); }'); };
  M.setFinish = (k, now) => { M.fin = FINISH[k]; M.finK = k; if (now) M.blend(1); };
  M.blend = q => { const f = M.fin; if (!f) return; const L = (c, a) => { c.r += (a[0] - c.r) * q; c.g += (a[1] - c.g) * q; c.b += (a[2] - c.b) * q; }; L(M.metal.color, f.metal); L(M.polish.color, f.polish); L(M.letter.color, f.letter); M.metal.roughness += (f.rough - M.metal.roughness) * q; };
  M.env = k => { for (const m of Object.values(M)) if (m && m.isMeshStandardMaterial) { if (m.userData.e0 === undefined) m.userData.e0 = m.envMapIntensity; m.envMapIntensity = m.userData.e0 * k; } };
  // on slower machines the raised letters become a picture of themselves, which stays clean at small sizes
  M.hi = []; M.lo = []; M.plain = false; M.simple = on => { M.plain = on; M.hi.forEach(m => { m.visible = !on; }); M.lo.forEach(m => { m.visible = on; }); }; M.name = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false }); M.name.color = M.letter.color;
  M.setFinish('black', true); return M;
}
/* where each part goes when the kiosk is taken apart, front to back (metres) */
export const APART = { glass: .98, frit: .98, touch: .78, display: .58, screen: .58, backlight: .38, line: .56, panel: .56, chassis: .17, speakers: .24, frame: 0, base: 0, computer: -.24, network: -.24, power: -.24, fans: -.24, blades0: -.24, blades1: -.24, wiring: -.24, door: -.52 };
export function build(kind, data, M, o = {}) {
  const root = new THREE.Group(), parts = {}, info = data.info;
  for (const m of data.meshes) {
    if (o.skip && o.skip.includes(m.p)) continue; const G = parts[m.p] || (parts[m.p] = new THREE.Group()); if (!G.parent) { G.name = m.p; root.add(G); }
    const mesh = new THREE.Mesh(m.g, m.p === 'door' && m.m === 'hole' ? M.lining : M[m.m] || M.dark); mesh.name = m.p + ':' + m.m; if (m.m === 'glass') mesh.renderOrder = 2; if (m.m === 'touch') mesh.renderOrder = 4; G.add(mesh);
    if (m.p === 'panel' && (m.m === 'letter' || m.m === 'hole')) { M.hi.push(mesh); mesh.visible = !M.plain; if (m.m === 'letter') { const q = new THREE.Mesh(new THREE.PlaneGeometry(m.sz[0], m.sz[1]), M.name); q.position.set(m.lo[0] + m.sz[0] / 2, m.lo[1] + m.sz[1] / 2, m.lo[2] + m.sz[2] * .7); q.renderOrder = 2; q.visible = M.plain; M.lo.push(q); G.add(q); } }
  }
  for (const m of data.meshes) if (m.m === 'led' && (m.p === 'line' || m.p === 'base') && parts[m.p]) { const w = m.sz[0], h = m.sz[1], g = new THREE.PlaneGeometry(w + .17, h + .17), q = new THREE.Mesh(g, M.halo); g.setAttribute('hs', new THREE.BufferAttribute(new Float32Array([w / 2, h / 2, w / 2, h / 2, w / 2, h / 2, w / 2, h / 2]), 2)); q.position.set(m.lo[0] + w / 2, m.lo[1] + h / 2, Math.max(m.lo[2] + m.sz[2], info.zf) + .0009); q.renderOrder = 3; q.name = 'halo'; parts[m.p].add(q); }
  // fan blades turn round their own hub
  for (const k of ['blades0', 'blades1']) if (parts[k]) { const c = new THREE.Vector3(k === 'blades0' ? .075 : .175, info.scy - .10, 0); const mesh = parts[k].children[0]; const g = mesh.geometry = mesh.geometry.clone(); g.translate(-c.x, -c.y, 0); mesh.position.set(c.x, c.y, 0); }
  return { root, parts, info, kind };
}
/* inner parts are only drawn while the kiosk is open */
export const INNER = ['touch', 'display', 'backlight', 'chassis', 'speakers', 'computer', 'network', 'power', 'fans', 'blades0', 'blades1', 'wiring'];
export function setApart(k, e, spread = 1) {
  for (const n in k.parts) { const d = APART[n]; if (d === undefined) continue; const back = d < 0, a = Math.abs(d), q = Math.max(0, Math.min(1, back ? e * 1.25 - .25 * (1 - a / .52) : e * 1.35 - .35 * (1 - a / .98))); k.parts[n].position.z = d * spread * (q * q * (3 - 2 * q)); if (INNER.includes(n)) k.parts[n].visible = e > .002; }
}
