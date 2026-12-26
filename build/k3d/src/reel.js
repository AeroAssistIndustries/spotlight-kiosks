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
  /* The film in the size this screen can show. Wide: 3840, 2560 or 1600 across. Phones: 1440 or 1080 across.
     Files ending in h, and the 3840 and 1440 ones, are HEVC: about half the weight for the same picture. They are offered only where the browser says it plays them smoothly on the graphics chip; everyone else gets H.264.
     home-3840a is the 3840 film in H.264, for 4K screens whose browser has no HEVC. At 45 MB it is too heavy for one file on Cloudflare Pages (25 MB a file), so it lies there in PARTS pieces (capture/film_parts.sh) that are read one after the other and handed to the film as they arrive. */
  const T4 = 'video/mp4; codecs="avc1.640033"', PARTS = 3;
  const avc4k = async () => { try { if (!window.MediaSource || !window.ReadableStream || !MediaSource.isTypeSupported(T4)) return false; const r = await navigator.mediaCapabilities.decodingInfo({ type: 'media-source', video: { contentType: T4, width: 3840, height: 1786, bitrate: 13e6, framerate: 30 } }); return !!(r.supported && r.smooth && r.powerEfficient); } catch (e) { return false; } };
  const hevc = async (w, h, bps) => { try { const r = await navigator.mediaCapabilities.decodingInfo({ type: 'file', video: { contentType: 'video/mp4; codecs="hvc1.1.6.L150.B0"', width: w, height: h, bitrate: bps, framerate: 30 } }); return !!(r.supported && r.smooth && r.powerEfficient); } catch (e) { return false; } };
  const begin = () => setTimeout(async () => { const d = devicePixelRatio || 1, px = Math.max(innerWidth, 2.15 * innerHeight) * d, dl = c.downlink === undefined ? 99 : c.downlink, slow = /3g/.test(c.effectiveType || ''), url = n => base + 'film/' + n + '.mp4' + (v ? '?v=' + v : ''); let n;
    if (PHONE.matches) n = await hevc(1440, 2832, 5e6) ? (innerWidth * d >= 1250 && dl >= 2.5 && !slow ? 'home-phone-1440' : 'home-phone-h') : 'home-phone';
    else if (px > 3000 && dl >= 5 && !slow && await hevc(3840, 1786, 7e6)) n = 'home-3840';
    else if (px > 3000 && dl >= 8 && !slow && await avc4k()) n = 'home-3840a';
    else n = px > 1950 && dl >= 2.5 && !slow ? (await hevc(2560, 1190, 4e6) ? 'home-2560h' : 'home-2560') : 'home-1600';
    const back = { 'home-3840': 'home-2560', 'home-3840a': 'home-2560', 'home-2560h': 'home-2560', 'home-phone-1440': 'home-phone', 'home-phone-h': 'home-phone' }, fall = () => { if (back[n]) { n = back[n]; f.dataset.film = n; f.src = url(n); run(); } }; f.addEventListener('error', fall); // a browser that said yes and then could not
    const pieces = () => { const ms = new MediaSource(), me = n, wait = t => new Promise(r => setTimeout(r, t)); f.src = URL.createObjectURL(ms); ms.addEventListener('sourceopen', async () => { try { const sb = ms.addSourceBuffer(T4), put = b => new Promise((ok, no) => { sb.onupdateend = ok; sb.onerror = no; sb.appendBuffer(b); });
      for (let i = 1; i <= PARTS; i++) { while (n === me && f.buffered.length && f.buffered.end(f.buffered.length - 1) - f.currentTime > 12) await wait(400); // a piece is ten seconds of film: the next one is fetched when the film gets near it, so a film nobody looks at stops loading
        if (n !== me) return; const r = await fetch(url(me + '-' + i)); if (!r.ok) throw 0; const rd = r.body.getReader(); for (;;) { const { done, value } = await rd.read(); if (done) break; if (n !== me) return rd.cancel(); await put(value); } }
      ms.endOfStream(); } catch (e) { if (n === me) fall(); } }, { once: true }); };
    if (n === 'home-3840a') pieces(); else f.src = url(n); f.dataset.film = n; f.addEventListener('playing', () => { el.classList.add('k3-playing'); k.hidden = false; }, { once: true }); on = true; run(); }, 300);
  if (document.readyState === 'complete') begin(); else addEventListener('load', begin); return f;
}
