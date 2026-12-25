#!/bin/bash
# Rebuilds assets/k3d from the sources in this folder. Needs Node 18+. Afterwards raise V in build/stage3d.py and run build/build.py.
set -e
cd "$(dirname "$0")"
[ -d node_modules/three ] || npm install --no-audit --no-fund
OUT=../../assets/k3d
npx esbuild src/auto.js --define:DIAG=false --bundle --format=iife --minify --target=es2020 --outfile=$OUT/city.js --log-level=warning
cp k3d.css renders.css $OUT/
ls -la $OUT/city.js
