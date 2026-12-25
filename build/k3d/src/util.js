import * as THREE from 'three';
export const TAU = Math.PI * 2;
export const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
export const lerp = (a, b, t) => a + (b - a) * t;
export const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const outCubic = x => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
export const outExpo = x => x >= 1 ? 1 : 1 - Math.pow(2, -10 * clamp(x, 0, 1));
export const inCubic = x => { x = clamp(x, 0, 1); return x * x * x; };
export const inOut = x => { x = clamp(x, 0, 1); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
export const damp = (a, b, l, dt) => dt > 0 ? a + (b - a) * (1 - Math.exp(-l * dt)) : b;
export function rng(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
export function cnv(w, h) { const c = document.createElement('canvas'); c.width = Math.round(w); c.height = Math.round(h); return c; }
export function ctex(c, o = {}) {
  const t = new THREE.CanvasTexture(c); t.colorSpace = o.linear ? THREE.NoColorSpace : THREE.SRGBColorSpace; t.anisotropy = o.aniso || 8;
  if (o.repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = o.mips !== false; if (o.mips === false) t.minFilter = THREE.LinearFilter; return t;
}
export const linear = hex => new THREE.Color(hex); // three keeps colours in linear space once parsed
export const TEAL = new THREE.Color('#22C7B6');
/* words above and below the picture: phones, upright tablets and narrow windows. The same test is used in k3d.css. */
const PH = matchMedia('(max-width:559px),(max-width:759px) and (min-height:521px),(max-width:1099px) and (max-aspect-ratio:20/23)');
export const isPhone = () => PH.matches;
