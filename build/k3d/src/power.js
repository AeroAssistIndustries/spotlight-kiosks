/* What this computer can do with live 3D: 0 nothing (data saver, no real graphics hardware), 1 when the visitor asks for it (graphics built into the
   processor, little memory), 2 by itself (strong graphics). ?3d=0, ?3d=1 and ?3d=2 in the address force one of them, for testing. */
export function power() {
  const f = /[?&]3d=([012])\b/.exec(location.search); if (f) return +f[1]; const n = navigator; if ((n.connection || {}).saveData) return 0;
  try {
    const g = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true }); if (!g) return 0;
    const i = g.getExtension('WEBGL_debug_renderer_info'), r = String(g.getParameter(i ? i.UNMASKED_RENDERER_WEBGL : g.RENDERER)), l = g.getExtension('WEBGL_lose_context'); if (l) l.loseContext();
    if (/swiftshader|llvmpipe|softpipe|software|basic render/i.test(r) || (n.deviceMemory || 8) <= 2) return 0;
    return (n.deviceMemory || 8) >= 8 && /nvidia|geforce|quadro|rtx|radeon (rx|pro)|\barc\b|apple (m\d|gpu)|adreno \(tm\) [78]\d\d|mali-g7[1-9]\d|immortalis/i.test(r) ? 2 : 1;
  } catch (e) { return 0; }
}
