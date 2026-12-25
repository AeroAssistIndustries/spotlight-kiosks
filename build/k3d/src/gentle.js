/* Getting ready without holding the page, for computers with modest graphics. A graphics program has to be translated for the machine it runs on; on Windows
   a large one takes seconds, and one that is used before it is ready stops the whole page. So everything is asked for first, taken into use a little at a
   time, and shown once it is ready. */
import * as THREE from 'three';
export const breath = (ms = 16) => new Promise(r => setTimeout(r, ms));
/* waits until the graphics process has done everything it was asked so far (asking it anything directly would stop the page until then) */
export async function caught(R) { const gl = R.getContext(), s = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); if (!s) return; gl.flush(); for (let i = 0; i < 900 && !gl.isContextLost() && gl.getSyncParameter(s, gl.SYNC_STATUS) !== gl.SIGNALED; i++) await breath(i < 40 ? 1 : 14); gl.deleteSync(s); }
export function compileFor(R, target, obj, cam, scene = null) { const was = R.getRenderTarget(); R.setRenderTarget(target); const p = R.compileAsync(obj, cam, scene); R.setRenderTarget(was); return p; }
/* the reflections: three.js would make them in one go; here its own steps are collected and done one by one */
export async function reflections(R, scene, size) {
  const pm = new THREE.PMREMGenerator(R), gen = pm._cubeMapGenerator, jobs = [];
  if (gen && gen.render) { pm._cubeMapGenerator = { render: (t, lod, m) => jobs.push([t, lod, m, Object.fromEntries(Object.entries(m.uniforms).map(([k, u]) => [k, u.value]))]), dispose() {} }; }
  const rt = pm.fromScene(scene, 0, .1, 100, { size }); await caught(R);
  if (jobs.length) { const seen = new Set(), cam = new THREE.OrthographicCamera(); for (const [t, , m] of jobs) if (!seen.has(m)) { seen.add(m); await compileFor(R, t, new THREE.Mesh(new THREE.BoxGeometry(), m), cam).catch(() => 0); } for (const [t, lod, m, u] of jobs) { for (const k in u) m.uniforms[k].value = u[k]; gen.render(t, lod, m); await caught(R); } pm._cubeMapGenerator = gen; }
  pm.dispose(); return rt;
}
/* every kind of surface, then every shape once, in a corner nobody sees */
export async function prepare(R, target, S, cam, tell = () => {}) {
  const seen = new Set(), kinds = [], all = [], lamps = [], L = 30, mask = cam.layers.mask, plain = THREE.Object3D.prototype.onBeforeRender;
  S.traverse(o => { if (o.isLight) lamps.push(o); if (!(o.isMesh || o.isPoints || o.isLine || o.isSprite) || !o.material) return; for (const m of [].concat(o.material)) { const k = m.uuid + !!o.isInstancedMesh + !!o.isSkinnedMesh; if (!seen.has(k)) { seen.add(k); kinds.push(o); } } });
  let i = 0; const lane = async () => { while (i < kinds.length) { const o = kinds[i++]; await compileFor(R, target, { traverse: f => f(o), traverseVisible() {} }, cam, S).catch(() => 0); tell(i / kinds.length * .6); await breath(); } }; await Promise.all([lane(), lane(), lane()]); await caught(R);
  for (const p of [...R.info.programs]) { p.getUniforms(); p.getAttributes(); await breath(0); }
  S.traverseVisible(o => { if ((o.isMesh || o.isPoints || o.isLine || o.isSprite) && o.layers.mask && o.onBeforeRender === plain) all.push(o); }); const tiny = new THREE.WebGLRenderTarget(4, 4, { type: target ? target.texture.type : THREE.HalfFloatType, colorSpace: THREE.LinearSRGBColorSpace }); for (const q of lamps) q.layers.enable(L); cam.layers.set(L);
  try { for (let k = 0; k < all.length; k += 4) { const part = all.slice(k, k + 4), was = part.map(q => q.frustumCulled); for (const q of part) { q.layers.enable(L); q.frustumCulled = false; } R.setRenderTarget(tiny); R.render(S, cam); R.setRenderTarget(null); part.forEach((q, n) => { q.layers.disable(L); q.frustumCulled = was[n]; }); await caught(R); tell(.6 + k / all.length * .35); } }
  finally { for (const q of lamps) q.layers.disable(L); cam.layers.mask = mask; tiny.dispose(); }
}
