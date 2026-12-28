// any.js: the graphics chip when there is one, and the processor when there isn't. Only for pages that are known to play that way (catalog.json "flat").
import*as T from'three';import{SoftRenderer}from'./soft.js';export*as soft from'./looks.js';
export function anyRenderer(o){const F=window.GSCFG?.flat,p=location.pathname.split('/').pop()||'index.html',may=!F||p==='index.html'||F.some(g=>g[0]===p);if(window.gsSoft)return new SoftRenderer(o);if(may&&window.GS3D&&GS3D.soft())return new SoftRenderer(o);try{return new T.WebGLRenderer(o);}catch(e){if(!may)throw e;return new SoftRenderer(o);}}
