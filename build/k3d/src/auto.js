/* Starts every stage found on the page. Settings are data attributes on <section class="k3">.
   This file is small and decides what the page gets. The 3D itself (stage.js, 0.7 MB) is only read where it will be used:
   - by itself on a computer with strong graphics;
   - when the visitor presses "Start it in 3D" or one of the view buttons, on every other computer that can draw it;
   - never on the home page of those computers: there the same scene plays as a film, which costs the computer next to nothing. */
import { power } from './power.js';
import { reel, lit } from './reel.js';
const me = document.currentScript && document.currentScript.src || '', HERE = me.replace(/[^/]*$/, '');
let big = null; const stage = (base, v) => big || (big = new Promise((ok, no) => { if (window.K3Stage) return ok(window.K3Stage); const s = document.createElement('script'); s.src = (HERE || base) + 'stage.js' + (v ? '?v=' + v : ''); s.onload = () => window.K3Stage ? ok(window.K3Stage) : no(new Error('stage')); s.onerror = no; document.head.appendChild(s); }));
// the finish picture: drag the line between black and silver
const wipe = () => document.querySelectorAll('.r3-cmp input').forEach(i => { const s = () => i.parentNode.style.setProperty('--x', i.value + '%'); i.addEventListener('input', s); s(); });
const CUBE = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.6l5.6 3.1v6.6L8 14.4l-5.6-3.1V4.7z"/><path d="M2.6 4.8L8 7.9l5.4-3.1M8 7.9v6.3"/></svg>';
function ask(el, live) { // the still picture with a key; any view button starts it as well and is answered once it is ready
  el.classList.add('k3-off', 'k3-asks'); const k = document.createElement('button'); k.type = 'button'; k.className = 'k3-key'; k.innerHTML = CUBE + '<span>Start it in 3D</span>'; el.appendChild(k); let on = false;
  const go = want => { if (on) return; on = true; k.classList.add('busy'); k.querySelector('span').textContent = 'Getting the 3D ready'; el.removeEventListener('click', hit, true); live({ want, calm: true, skipIntro: true, tell: p => { k.querySelector('span').textContent = 'Getting the 3D ready ' + Math.min(95, Math.floor(p * 20) * 5) + '%'; } }).then(a => { k.remove(); if (a) el.classList.remove('k3-off', 'k3-asks'); }); };
  const hit = e => { const b = e.target.closest && e.target.closest('[data-mode]'); if (b) { e.preventDefault(); e.stopPropagation(); go(b.dataset.mode); } }; el.addEventListener('click', hit, true); k.addEventListener('click', () => go(''));
}
const go = () => { wipe(); document.querySelectorAll('.k3[data-assets]').forEach(el => {
  if (el.k3) return; const d = el.dataset, film = d.reel === '1', x = window.K3_OPTS, p = x ? 2 : power(), v = d.v;
  const live = o => (el.k3 = stage(d.assets, v).then(S => S.start(el, { assets: d.assets, live: d.live === '1', v, autoplay: d.tour !== '0', first: d.start || '', film, ...o, ...x })).then(a => { window.CityPulse3D = a; return a; }, e => { console.warn('3D stage unavailable:', e && e.message); el.classList.add('k3-off'); lit(el, d.assets); return null; }));
  if (p === 2) return live({ skipIntro: true }); /* the still picture already shows the kiosk with its lights on */ el.k3 = Promise.resolve(null); if (film) return reel(el, d.assets, v); lit(el, d.assets); if (p) ask(el, live); else el.classList.add('k3-off');
}); };
if (document.readyState === 'loading') addEventListener('DOMContentLoaded', go); else go();
