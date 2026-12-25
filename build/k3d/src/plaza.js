/* The plaza under the kiosk: dark polished glass with the CityPulse ripple mark inlaid in light. */
import * as THREE from 'three';
import { A, NP } from './city.js';
export function plaza(U) {
  const u = { uT: U.uT, uP: U.uP, uPc: U.uPc, uGlow: U.uGlow, uDay: U.uDay, uOnk: { value: 0 }, uScr: { value: new THREE.Color(.5, .62, .75) }, uTint: { value: .70 }, uMark: { value: 1 } };
  const m = new THREE.Mesh(new THREE.CircleGeometry(A + .004, 160), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, premultipliedAlpha: true, uniforms: u,
    vertexShader: 'varying vec3 vP, vW; void main(){ vP = position; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `precision highp float; uniform float uT, uOnk, uTint, uDay, uMark; uniform vec4 uP[${NP}]; uniform vec3 uPc[${NP}]; uniform vec3 uGlow, uScr; varying vec3 vP, vW;
      float sq(float x){ return x * x; } float p6(float x){ x = x * x; return x * x * x; }
      float arc(vec2 p, float r, float w, float a0){ float a = atan(p.y, p.x); float d = abs(length(p) - r); if (abs(a) < a0) { vec2 e = r * vec2(cos(a0), sin(a0)); d = length(vec2(p.x, abs(p.y)) - e); } return d - w; }
      void main(){ vec2 p = vP.xy; float r = length(p), z = -vP.y; vec3 V = normalize(cameraPosition - vW); float fr = pow(max(1. - max(V.y, 0.), 1e-5), 4.);
        float aa = fwidth(r) * 1.2 + 1e-5; vec3 e = vec3(0.); float k1 = 0., k2 = 0.;
        for (int i = 0; i < ${NP}; i++) { float d = (r - ${A.toFixed(3)}) - uP[i].x; float b = exp(-d * d / .018) * uP[i].y; e += uPc[i] * b * .42; k1 += exp(-sq((.560 - ${A.toFixed(3)} - uP[i].x) / .16)) * uP[i].y; k2 += exp(-sq((.880 - ${A.toFixed(3)} - uP[i].x) / .16)) * uP[i].y; }
        float d1 = arc(p, .560, .0125, .663), d2 = arc(p, .880, .0125, .663); float a1 = 1. - smoothstep(-aa, aa, d1), a2 = 1. - smoothstep(-aa, aa, d2);
        vec3 teal = vec3(.050, .90, .74); float br = .88 + .12 * sin(uT * 1.6); e += teal * uMark * uOnk * (a1 * (1.55 * br + 3.2 * k1) + a2 * (1.15 * br + 3.2 * k2) + exp(-max(d1, 0.) * 26.) * (.075 + .22 * k1) + exp(-max(d2, 0.) * 26.) * (.060 + .22 * k2));
        float edge = 1. - smoothstep(.0045, .0045 + aa, abs(r - ${(A - .012).toFixed(3)})); e += teal * edge * .55 * uOnk;
        e += uScr * exp(-(p.x * p.x / .20 + sq(max(z - .18, 0.)) / .34)) * step(0., z + .02) * .085 * uOnk; e += teal * exp(-(p.x * p.x / .11 + z * z / .045)) * .20 * uOnk;
        float sh = exp(-(p6(p.x / .36) + p6(z / .215))); e *= 1. - .85 * sh; float al = mix(uTint, .94, smoothstep(.25, 1., r / ${A.toFixed(3)})) * (1. - .22 * fr); al = mix(al, .97, sh * .6);
        vec3 base = vec3(.0048, .0088, .0145) + vec3(.05, .046, .040) * uDay; gl_FragColor = vec4(base * al + e, al); }` }));
  m.rotation.x = -Math.PI / 2; m.renderOrder = -1; m.u = u; return m;
}
