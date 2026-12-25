/* Starts every stage found on the page. Settings are data attributes on <section class="k3">. */
import { start } from './hud.js';
import { diag } from './diag.js';
// the finish picture: drag the line between black and silver
const wipe = () => document.querySelectorAll('.r3-cmp input').forEach(i => { const s = () => i.parentNode.style.setProperty('--x', i.value + '%'); i.addEventListener('input', s); s(); });
const go = () => { wipe(); document.querySelectorAll('.k3[data-assets]').forEach(el => { if (el.k3) return; const d = el.dataset; el.k3 = start(el, { assets: d.assets, live: d.live === '1', v: d.v, autoplay: d.tour !== '0', first: d.start || '', film: d.reel === '1' }).then(a => { window.CityPulse3D = a; if (DIAG && a) diag(el, a); return a; }); }); };
if (document.readyState === 'loading') addEventListener('DOMContentLoaded', go); else go();
