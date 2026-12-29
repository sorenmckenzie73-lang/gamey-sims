# In a web page
```js
import*as ort from'./lib/ort.wasm.min.mjs';
import{voltVoice,wav,srt}from'./volt-voice.js';
const v=await voltVoice({base:'./',ort,wasm:new URL('./lib/',location).href});
const r=await v.say('Hello!',{voice:'volt',mood:'host'});   // r.samples (48 kHz), r.seconds, r.words [[word,from,to,voice]]
```
- Run it in a Worker, or the page freezes while it speaks.
- Files it asks for, relative to the page: `words.json vocab.json voices.bin voices.json air.onnx`, `model/kokoro-w8.part0.bin` to `part3.bin` (in the website's `voice/model/`), `g2p/data/*` (from npm `misaki-js@0.2.0`, folder `data`).
- `lib/` is `onnxruntime-web@1.24.3`: `dist/ort.wasm.min.mjs` with its `.wasm` and `.mjs` partner.
- About 120 MB the first time, kept by the browser after that. It works on phones from about 2021 on, slowly.
