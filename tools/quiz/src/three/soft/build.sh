#!/bin/bash
# soft.c -> soft.wasm -> wasm.js (the same bytes as text, so there's nothing extra to download)
cd "$(dirname "$0")"; clang --target=wasm32 -O3 -ffast-math -fno-finite-math-only -msimd128 -mbulk-memory -nostdlib -Wl,--no-entry -Wl,--export=__heap_base -Wl,--export-memory -Wl,-z,stack-size=262144 -o soft.wasm soft.c 2>&1 | grep "error" -A6
python3 -c "import base64;open('wasm.js','w').write('export default \"'+base64.b64encode(open('soft.wasm','rb').read()).decode()+'\";\n')"
