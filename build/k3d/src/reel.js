/* The home page opening on every computer that is not made for live 3D: the same scene as a film (assets/k3d/film, made by capture/film.py).
   The sharp still picture is there at once; the film is read after everything else and only plays while it is on screen. */
export const lit = (el, base) => { // the picture with the screen on, in the size this window needs
  const p = el.querySelector('.k3-poster'), pic = el.querySelector('picture'); if (!p || !pic || pic.querySelector('source[type="image/avif"]')) return; const f = base + 'film/', n = el.classList.contains('k3-film') ? 'open' : 'kiosk'; // pages written since December 2026 name these pictures themselves
  const s = pic.querySelector('source'), W = [1600, 2560, 3840].map(w => `${f}${n}-${w}.avif ${w}w`).join(), P = [1080, 1620].map(w => `${f}${n}-phone-${w}.avif ${w}w`).join(); let ok = null;
  const put = () => { if (s) { s.type = 'image/avif'; s.sizes = '100vw'; s.srcset = P; } p.onerror = () => { p.onerror = null; if (s) { s.removeAttribute('type'); s.srcset = s.dataset.full || s.srcset; } p.removeAttribute('srcset'); p.src = p.dataset.full; }; p.sizes = 'max(100vw,215vh)'; p.srcset = W; };
  const t = new Image(); ok = PHONE.matches ? P : W; t.sizes = PHONE.matches ? '100vw' : 'max(100vw,215vh)'; t.onload = t.onerror = put; t.srcset = ok; // changed over only when it is ready
};
const PHONE = matchMedia('(max-width:559px),(max-width:759px) and (min-height:521px),(max-width:1099px) and (max-aspect-ratio:20/23)');
export function reel(el, base, v) {
  el.classList.add('k3-off', 'k3-reel'); lit(el, base); const c = navigator.connection || {}, still = matchMedia('(prefers-reduced-motion:reduce)').matches; if (still || c.saveData || /2g/.test(c.effectiveType || '')) return null;
  const f = document.createElement('video'); f.className = 'k3-vid'; f.muted = f.loop = f.playsInline = true; f.setAttribute('muted', ''); f.setAttribute('playsinline', ''); f.preload = 'none'; f.tabIndex = -1; f.setAttribute('aria-hidden', 'true'); el.querySelector('picture').after(f);
  const k = document.createElement('button'); k.type = 'button'; k.className = 'k3-hold'; k.hidden = true; k.setAttribute('aria-label', 'Pause the film'); k.innerHTML = '<svg class="a" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 5h3.2v14H7.5zM13.3 5h3.2v14h-3.2z" fill="currentColor"/></svg><svg class="b" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg>'; el.appendChild(k);
  let seen = true, held = false, on = false; const run = () => { if (!on || held) return; if (seen && !document.hidden) { const p = f.play(); if (p && p.catch) p.catch(() => {}); } else f.pause(); };
  k.addEventListener('click', () => { held = !held; k.classList.toggle('held', held); k.setAttribute('aria-label', held ? 'Play the film' : 'Pause the film'); if (held) f.pause(); else run(); });
  document.addEventListener('visibilitychange', run); if ('IntersectionObserver' in window) new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; run(); }, { threshold: .02 }).observe(el);
  const begin = () => setTimeout(() => { const px = Math.max(innerWidth, 2.15 * innerHeight) * (devicePixelRatio || 1); f.src = base + 'film/' + (PHONE.matches ? 'home-phone' : px > 1950 && !/3g/.test(c.effectiveType || '') ? 'home-2560' : 'home-1600') + '.mp4' + (v ? '?v=' + v : ''); f.addEventListener('playing', () => { el.classList.add('k3-playing'); k.hidden = false; }, { once: true }); on = true; run(); }, 300);
  if (document.readyState === 'complete') begin(); else addEventListener('load', begin); return f;
}
