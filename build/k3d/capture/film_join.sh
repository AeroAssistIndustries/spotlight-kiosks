#!/bin/bash
# film_join.sh FRAMES OUT.mp4 WIDTH HEIGHT [CRF] : makes the seamless loop out of the pictures of film.py
#   The last 14 pictures continue past the end; they are dissolved over the first 14, so the end runs into the start.
#   H.264, 30 pictures a second, no sound, ready to play while it loads.
set -e
F=$1; O=$2; W=$3; H=$4; Q=${5:-24}
python3 - "$F" "$W" "$H" <<'PY' | ffmpeg -v error -y -f rawvideo -pix_fmt rgb24 -s ${W}x${H} -framerate 30 -i - \
  -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset slow -crf $Q -profile:v high -g 60 -bf 3 -x264-params "aq-mode=3:aq-strength=0.9:deblock=0,0" \
  -color_primaries bt709 -color_trc bt709 -colorspace bt709 -movflags +faststart -an "${O%.mp4}.part.mp4"
import sys, os, cv2
d, W, H = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); f = sorted(os.listdir(d)); X = 14; N = len(f) - X
def pic(i):
    im = cv2.imread(os.path.join(d, f[i])); h, w = im.shape[:2]
    ch = min(h, round(w * H / W)); cw = min(w, round(h * W / H)); im = im[(h - ch) // 2:(h - ch) // 2 + ch, (w - cw) // 2:(w - cw) // 2 + cw]
    if (im.shape[1], im.shape[0]) != (W, H): im = cv2.resize(im, (W, H), interpolation=cv2.INTER_AREA)
    return im
for k in range(N):
    im = pic(k)
    if k < X: t = k / X; im = cv2.addWeighted(pic(N + k), 1 - t, im, t, 0)
    sys.stdout.buffer.write(cv2.cvtColor(im, cv2.COLOR_BGR2RGB).tobytes())
PY
mv "${O%.mp4}.part.mp4" "$O"; ls -la "$O"; ffprobe -v error -show_entries stream=width,height,nb_frames,duration,bit_rate -of csv=p=0 "$O"
