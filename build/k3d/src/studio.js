/* Reflections for the kiosk: a dark room with soft light panels, painted once into an environment map. */
import * as THREE from 'three';
import { reflections } from './gentle.js';
export function studio(R, o = {}) {
  const s = new THREE.Scene(), sky = new THREE.Mesh(new THREE.SphereGeometry(60, 48, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, vertexShader: 'varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec3 p; void main(){ float y = normalize(p).y; vec3 c = mix(vec3(.010,.020,.034), vec3(.022,.040,.064), smoothstep(-.1, .9, y)); c += vec3(.02,.30,.27) * exp(-abs(y + .10) * 9.) * .75; c += vec3(.42,.26,.13) * exp(-abs(y + .16) * 16.) * .30; c = mix(c, vec3(.004,.010,.016), 1. - smoothstep(-.5, -.14, y)); gl_FragColor = vec4(c, 1.); }` })); s.add(sky);
  const panel = (w, h, pos, col, k, roll = 0, soft = 1) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.ShaderMaterial({ side: THREE.DoubleSide, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, uniforms: { c: { value: new THREE.Color(...col).multiplyScalar(k) }, s: { value: soft } },
      vertexShader: 'varying vec2 u; void main(){ u = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'uniform vec3 c; uniform float s; varying vec2 u; void main(){ vec2 a = 1. - pow(abs(u), vec2(mix(10., 2., s))); gl_FragColor = vec4(c * a.x * a.y, 1.); }' }));
    m.position.set(...pos); m.lookAt(0, 0, 0); m.rotateZ(roll); s.add(m); return m;
  };
  panel(12, 7, [0, 12, 3], [.90, .96, 1], 1.5);                 // overhead
  panel(1.7, 18, [-13, 1.5, 5.0], [1, .98, .95], 17, 0, .7);    // left edge strip
  panel(1.6, 18, [13, 1.5, 4.0], [.82, .93, 1], 16, 0, .7);     // right edge strip
  // slanted streaks that glide over the glass as you walk round it
  for (const [az, el, w, k] of [[-22.5, 2, .55, 1.5], [-29, 3, 1.5, .85], [-47, 3, 1.1, 1.6], [24, 2, .55, 1.4], [31, 3, 1.6, .8], [50, 3, 1.2, 1.5]]) { const a = az * Math.PI / 180, e = el * Math.PI / 180; panel(w, 11, [14 * Math.sin(a) * Math.cos(e), 14 * Math.sin(e), 14 * Math.cos(a) * Math.cos(e)], [.88, .96, 1], k, az < 0 ? -.34 : .34, .35); }
  panel(5, 12, [6.4, 1.5, -12.5], [.10, .92, .82], 2.9);                // teal rim
  panel(3.2, 12, [-7.4, 2.5, -12], [.80, .92, 1], 1.5); panel(3, 9, [13, 3, -6], [.70, .90, 1], 4.0); panel(3, 9, [-13, 3, -6], [1, .92, .84], 3.4);                // warm rim
  panel(12, 2.4, [0, -5.5, 12], [.30, .95, .88], .55);           // city light from below
  panel(.7, .7, [5, 8, 11], [1, 1, 1], 34, 0, .4); panel(.6, .6, [-6, 9, 8], [1, .96, .9], 30, 0, .4);
  const clear = () => s.traverse(q => { if (q.geometry) q.geometry.dispose(); if (q.material) q.material.dispose(); });
  if (o.calm) return reflections(R, s, o.size || 512).then(rt => { clear(); return rt.texture; });
  const pm = new THREE.PMREMGenerator(R), rt = pm.fromScene(s, 0, .1, 100, { size: o.size || 512 }); pm.dispose(); clear(); return rt.texture;
}
