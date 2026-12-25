/* Draws the scene in high dynamic range, adds a soft glow around lights, then maps it to the screen without shifting the interface's own colours. */
import * as THREE from 'three';
const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const mat = (fs, u, o = {}) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms: u, depthTest: false, depthWrite: false, toneMapped: false, ...o });
export class Post {
  constructor(R) {
    this.R = R; this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.scene = new THREE.Scene(); this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.scene.add(this.quad);
    this.bloom = true; this.samples = 4; this.levels = 3; this.rt = null; this.mips = [];
    const T = { value: null }, px = { value: new THREE.Vector2() };
    this.first = mat(`uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
      vec3 s(vec2 o){ vec3 c = texture2D(t, vUv + o * px).rgb; c = min(c, vec3(24.)); float l = max(c.r, max(c.g, c.b)); float k = max(l - 1.02, 0.); return c * (k / (k + 1.1)) / (1. + l * .10); }
      void main(){ gl_FragColor = vec4((s(vec2(-1.,-1.)) + s(vec2(1.,-1.)) + s(vec2(-1.,1.)) + s(vec2(1.,1.))) * .25, 1.); }`, { t: { value: null }, px: { value: new THREE.Vector2() } });
    this.down = mat(`uniform sampler2D t; uniform vec2 px; varying vec2 vUv; void main(){ vec3 c = texture2D(t, vUv).rgb * 4.; c += texture2D(t, vUv + px * vec2(-1.,-1.)).rgb + texture2D(t, vUv + px * vec2(1.,-1.)).rgb + texture2D(t, vUv + px * vec2(-1.,1.)).rgb + texture2D(t, vUv + px * vec2(1.,1.)).rgb; gl_FragColor = vec4(c / 8., 1.); }`, { t: T, px });
    this.up = mat(`uniform sampler2D t, b; uniform vec2 px; uniform float k; varying vec2 vUv; void main(){ vec3 c = texture2D(t, vUv + px * vec2(-2.,0.)).rgb + texture2D(t, vUv + px * vec2(2.,0.)).rgb + texture2D(t, vUv + px * vec2(0.,2.)).rgb + texture2D(t, vUv + px * vec2(0.,-2.)).rgb + 2. * (texture2D(t, vUv + px * vec2(-1.,1.)).rgb + texture2D(t, vUv + px * vec2(1.,1.)).rgb + texture2D(t, vUv + px * vec2(-1.,-1.)).rgb + texture2D(t, vUv + px * vec2(1.,-1.)).rgb); gl_FragColor = vec4(c / 12. * k + texture2D(b, vUv).rgb, 1.); }`, { t: { value: null }, b: { value: null }, px: { value: new THREE.Vector2() }, k: { value: 1 } });
    this.final = mat(`uniform sampler2D t, b; uniform float uBloom, uExp, uFade, uSeed, uAspect; uniform float uFx; uniform vec2 pb, pt; varying vec2 vUv;
      vec3 neutral(vec3 c){ const float s0 = .8 - .04, ds = .15; float x = min(c.r, min(c.g, c.b)); float o = x < .08 ? x - 6.25 * x * x : .04; c -= o * .55; float p = max(c.r, max(c.g, c.b)); if (p < s0) return c; const float d = 1. - s0; float np = 1. - d * d / (p + d - s0); c *= np / p; float g = 1. - 1. / (ds * (p - np) + 1.); return mix(c, vec3(np), g); }
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + uSeed) * 43758.5453); }
      vec3 T(vec2 o){ vec3 c = texture2D(t, vUv + o * pt).rgb; return c / (1. + max(c.r, max(c.g, c.b))); } float Y(vec3 c){ return dot(c, vec3(.3, .59, .11)); }
      // smooths stair-stepped edges on machines where drawing every edge four times costs too much
      vec3 edges(){ vec3 m = T(vec2(0.)); float a = Y(T(vec2(-1.))), b = Y(T(vec2(1., -1.))), d = Y(T(vec2(-1., 1.))), e = Y(T(vec2(1.))), y = Y(m), lo = min(y, min(min(a, b), min(d, e))), hi = max(y, max(max(a, b), max(d, e))); if (hi - lo > max(.012, hi * .07)) { vec2 g = vec2((d + e) - (a + b), (a + d) - (b + e)); g = clamp(g / (min(abs(g.x), abs(g.y)) + max((a + b + d + e) * .03125, .0078)), -8., 8.); vec3 A = .5 * (T(g * -.1667) + T(g * .1667)), B = A * .5 + .25 * (T(g * -.5) + T(g * .5)); float q = Y(B); m = q < lo || q > hi ? A : B; } return m / max(1. - max(m.r, max(m.g, m.b)), .02); }
      void main(){ vec3 c = uFx > .5 ? edges() : texture2D(t, vUv).rgb; if (uBloom > 0.) c += (texture2D(b, vUv + pb * vec2(.5, .25)).rgb + texture2D(b, vUv + pb * vec2(-.25, .5)).rgb + texture2D(b, vUv + pb * vec2(-.5, -.25)).rgb + texture2D(b, vUv + pb * vec2(.25, -.5)).rgb) * .25 * uBloom; c *= uExp; vec2 q = (vUv - .5) * vec2(mix(1., uAspect, .35), 1.); c *= 1. - .34 * smoothstep(.32, .98, length(q)); c = neutral(max(c, 0.)) * uFade;
        c = mix(c * 12.92, 1.055 * pow(max(c, vec3(.0031308)), vec3(1. / 2.4)) - .055, step(.0031308, c)); c += (h(gl_FragCoord.xy) - .5) / 170.; gl_FragColor = vec4(c, 1.); }`, { t: { value: null }, b: { value: null }, uBloom: { value: .92 }, pb: { value: new THREE.Vector2() }, pt: { value: new THREE.Vector2() }, uFx: { value: 0 }, uExp: { value: 1 }, uFade: { value: 1 }, uSeed: { value: 0 }, uAspect: { value: 1 } });
  }
  size(w, h) {
    if (this.w === w && this.h === h && this.rt && this.rt.samples === this.samples) return; this.w = w; this.h = h; this.dispose(); const o = { type: THREE.HalfFloatType, depthBuffer: true, samples: this.samples, colorSpace: THREE.LinearSRGBColorSpace };
    this.rt = new THREE.WebGLRenderTarget(w, h, o); let a = w >> 2, b = h >> 2; this.mips = []; // the glow is soft, so it is worked out on a quarter-size picture
    for (let i = 0; i <= this.levels; i++) { this.mips.push([0, 1].map(() => new THREE.WebGLRenderTarget(Math.max(2, a), Math.max(2, b), { type: THREE.HalfFloatType, depthBuffer: false }))); a >>= 1; b >>= 1; }
  }
  /* gets the effect programs ready in the background, so nothing stutters when the show starts */
  warm() { const R = this.R, set = l => { const s = new THREE.Scene(); l.forEach(m => { const q = new THREE.Mesh(this.quad.geometry, m); q.frustumCulled = false; s.add(q); }); return s; }; R.setRenderTarget(this.mips[0][0]); const a = R.compileAsync(set([this.first, this.down, this.up]), this.cam); R.setRenderTarget(null); return Promise.all([a, R.compileAsync(set([this.final]), this.cam)]); }
  dispose() { if (this.rt) this.rt.dispose(); this.mips.forEach(m => m.forEach(x => x.dispose())); }
  pass(m, to) { this.quad.material = m; this.R.setRenderTarget(to); this.R.render(this.scene, this.cam); }
  render(scene, cam, seed) {
    const R = this.R; R.setRenderTarget(this.rt); R.clear(); R.render(scene, cam); const F = this.final.uniforms;
    if (this.bloom) {
      const M = this.mips; this.first.uniforms.t.value = this.rt.texture; this.first.uniforms.px.value.set(1 / this.w, 1 / this.h); this.pass(this.first, M[0][0]);
      for (let i = 1; i < M.length; i++) { this.down.uniforms.t.value = M[i - 1][0].texture; this.down.uniforms.px.value.set(1 / M[i - 1][0].width, 1 / M[i - 1][0].height); this.pass(this.down, M[i][0]); }
      let src = M[M.length - 1][0];
      for (let i = M.length - 2; i >= 0; i--) { const u = this.up.uniforms; u.t.value = src.texture; u.b.value = M[i][0].texture; u.px.value.set(1 / src.width, 1 / src.height); u.k.value = 1.05; this.pass(this.up, M[i][1]); src = M[i][1]; }
      F.b.value = src.texture; F.pb.value.set(1 / src.width, 1 / src.height);
    }
    F.t.value = this.rt.texture; F.pt.value.set(1 / this.w, 1 / this.h); F.uFx.value = this.samples ? 0 : 1; F.uSeed.value = seed || 0; F.uAspect.value = this.w / this.h; const keep = F.uBloom.value; if (!this.bloom) F.uBloom.value = 0; this.pass(this.final, null); F.uBloom.value = keep;
  }
}
