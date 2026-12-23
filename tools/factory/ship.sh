#!/bin/bash
# bundle the engine and the pass, then rebuild the pages. First time: npm i esbuild three@0.188.0
set -e; cd "$(dirname "$0")"; S=../..
python3 -c "
s=open('src/pass.js').read();l=open('src/license.js').read().replace('export default ArcadeLicense;','').strip();open('/tmp/pass.js','w').write(s.replace('/*LICENSE*/',l))"
npx esbuild /tmp/pass.js --minify --target=es2022 --outfile=$S/js/pass.js --log-level=error
npx esbuild src/game.js --bundle --format=esm --minify --loader:.json=json --outfile=$S/engine/engine.js --log-level=error
node $S/tools/build.mjs
