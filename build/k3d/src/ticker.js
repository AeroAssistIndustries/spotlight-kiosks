/* A ring of LED lettering in orbit round the kiosk. It carries the advertiser's name. */
import * as THREE from 'three';
import { cnv, ctex, TAU, damp } from './util.js';
const H = .150, RAD = 1.66;
export class Ticker {
  constructor(font) {
    this.font = font; this.k = 0; this.kT = 0; this.u = { t: { value: null }, uRep: { value: 1 }, uOff: { value: 0 }, uK: { value: 0 }, uCol: { value: new THREE.Color(1.0, .86, .58) }, uDraw: { value: 1.1 }, uT: { value: 0 }, uFlash: { value: 0 } };
    const g = new THREE.CylinderGeometry(RAD, RAD, H * 1.12, 220, 1, true); // a little taller than the band, so its two edge lines can be drawn smoothly
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: this.u,
      vertexShader: 'varying vec2 vUv; varying vec3 vN, vW; void main(){ vUv = vec2(uv.x, uv.y * 1.12 - .06); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: `precision highp float; uniform sampler2D t; uniform float uRep, uOff, uK, uDraw, uT, uFlash; uniform vec3 uCol; varying vec2 vUv; varying vec3 vN, vW;
        void main(){ float front = gl_FrontFacing ? 1. : 0.; float C = ${(TAU * RAD).toFixed(5)}, p = ${(H / 15).toFixed(6)}; float x = (front > .5 ? vUv.x : 1. - vUv.x) * C, y = vUv.y * ${H.toFixed(3)}; float a0 = front > .5 ? vUv.x : 1. - vUv.x;
          vec2 cell = vec2(floor(x / p), floor(y / p)), f = fract(vec2(x, y) / p) - .5; float px = length(vec2(dFdx(vW.x), dFdx(vW.z))) + length(vec2(dFdy(vW.y), 0.)) * .0; float det = 1. - smoothstep(.30, .75, px / p);
          vec2 uvc = mix(vec2(x, y), (cell + .5) * p, det); float u = uvc.x / C * uRep - uOff * (front > .5 ? 1. : -1.); vec4 s = texture2D(t, vec2(u, uvc.y / ${H.toFixed(3)})); float dotm = mix(.62, 1. - smoothstep(.30, .46, length(f)), det);
          vec3 V = normalize(cameraPosition - vW); float face = abs(dot(normalize(vN), V)); float drawn = 1. - smoothstep(uDraw - .06, uDraw, abs(a0 - .5) * 2.);
          vec3 e = s.rgb * dotm * 2.15 * (.35 + .65 * face) * (front > .5 ? 1. : .42) * (1. + uFlash * 1.4); e += vec3(.010, .030, .036) * dotm * det * .8; float fy = max(fwidth(vUv.y), 1e-5), th = max(.013, fy * .75), rd = min(abs(vUv.y - .014), abs(vUv.y - .986)); float rim = (1. - smoothstep(th - fy * .5, th + fy * .5, rd)) * min(1., .020 / th + .35); float ins = smoothstep(-fy * .5, fy * .5, vUv.y) * (1. - smoothstep(1. - fy * .5, 1. + fy * .5, vUv.y)); e *= ins; e += vec3(.05, .80, .68) * rim * .62;
          float al = (front > .5 ? .50 : .22) * uK * drawn * ins; gl_FragColor = vec4(e * uK * drawn, al); }` })); this.mesh.renderOrder = 6; this.mesh.frustumCulled = false; this.root = new THREE.Group(); this.root.add(this.mesh); this.root.position.y = .50; this.root.rotation.x = .070; this.set('YOUR BUSINESS HERE');
  }
  set(name) {
    name = (name || 'YOUR BUSINESS HERE').toUpperCase().slice(0, 40); if (name === this.name) return; this.name = name; const h = 96, c = cnv(8, h); let g = c.getContext('2d'); const f = `800 ${h * .74}px ${this.font}`; g.font = f; const gap = h * 1.15, w = g.measureText(name).width + gap * 2, want = TAU * RAD / H * h, n = Math.max(1, Math.round(want / w)); c.width = Math.min(4096, Math.ceil(w)); const sx = c.width / w;
    g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, c.width, h); g.scale(sx, 1); g.font = f; g.textBaseline = 'alphabetic'; g.fillStyle = '#ffe2ae'; g.fillText(name, gap * .5, h * .765); g.fillStyle = '#19e0c4'; g.beginPath(); g.arc(w - gap * .78, h * .5, h * .125, 0, TAU); g.fill();
    if (this.tex) this.tex.dispose(); this.tex = ctex(c, { aniso: 8 }); this.tex.wrapS = THREE.RepeatWrapping; this.u.t.value = this.tex; this.u.uRep.value = n; this.u.uFlash.value = 1;
  }
  update(dt, t) { this.k = damp(this.k, this.kT, 3.2, dt); this.u.uK.value = this.k; this.u.uT.value = t; this.u.uOff.value = (t * .030 * this.u.uRep.value / 6) % 1; this.u.uFlash.value *= Math.exp(-dt * 2.4); this.mesh.visible = this.k > .01; }
}
