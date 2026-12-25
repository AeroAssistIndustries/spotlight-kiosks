#!/bin/bash
# Rebuilds assets/k3d from the sources in this folder. Needs Node 18+. Afterwards raise V in build/stage3d.py and run build/build.py.
set -e
cd "$(dirname "$0")"
[ -d node_modules/three ] || npm install --no-audit --no-fund
OUT=../../assets/k3d
npx esbuild src/auto.js --bundle --format=iife --minify --target=es2020 --outfile=$OUT/city.js --log-level=warning    # small: decides what the page gets
npx esbuild src/stage.js --bundle --format=iife --global-name=K3Stage --minify --target=es2020 --outfile=$OUT/stage.js --log-level=warning   # the 3D itself
cp k3d.css renders.css $OUT/
ls -la $OUT/city.js $OUT/stage.js
