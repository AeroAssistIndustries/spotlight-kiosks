#!/bin/bash
# film_parts.sh FILM.mp4 OUTBASE [MB] : cuts a film that is too heavy for one file on Cloudflare Pages (25 MB a file) into pieces
#   The film is first rewritten so that it can be fed to the page bit by bit (fragmented MP4, one fragment every two seconds), then cut into
#   equal pieces of at most MB megabytes (18 unless said): OUTBASE-1.mp4, OUTBASE-2.mp4 ... The page (src/reel.js) reads them one after the other
#   and hands them to the film as they arrive. The number of pieces printed at the end has to stand in reel.js as PARTS.
set -e
I=$1; O=$2; M=${3:-18}; FF=${FFMPEG:-ffmpeg}; T=$(mktemp -d)
$FF -v error -y -i "$I" -c copy -an -movflags +frag_keyframe+empty_moov+default_base_moof+negative_cts_offsets "$T/f.mp4"
rm -f "$O"-[0-9]*.mp4
python3 - "$T/f.mp4" "$O" "$M" <<'PY'
import sys, math
d = open(sys.argv[1], 'rb').read(); n = math.ceil(len(d) / (int(sys.argv[3]) * 1048576)); s = math.ceil(len(d) / n)
for i in range(n): open(f'{sys.argv[2]}-{i + 1}.mp4', 'wb').write(d[i * s:(i + 1) * s])
print('pieces:', n, 'of', round(s / 1048576, 1), 'MB each; all', round(len(d) / 1048576, 1), 'MB')
PY
rm -r "$T"
