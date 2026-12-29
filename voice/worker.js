// the studio's back room: loads everything once, then makes the sound without freezing the page
import * as ort from'./lib/ort.wasm.min.mjs';import{voltVoice,wav,srt}from'./volt-voice.js';
let V=null,pace=1;const say=(t,d,x)=>postMessage({t,...d},x||[]);
onmessage=async({data:m})=>{try{
 if(m.t==='load'){const b=new URL('./',self.location.href).href;V=await voltVoice({base:b,ort,wasm:b+'lib/',onProgress:p=>say('load',{p})});await V.say('Ready.',{voice:'volt',air:false});const t=performance.now(),r=await V.say('Ready, steady, go.',{voice:'volt',air:false});pace=(performance.now()-t)/1e3/r.seconds;say('ready',{voices:V.voices,pace});}
 if(m.t==='say'){const r=await V.say(m.text,{...m.o,...(pace>4?{air:false}:{})},p=>say('step',{id:m.id,p}));say('done',{id:m.id,samples:r.samples,words:r.words,seconds:r.seconds,srt:srt(r)},[r.samples.buffer]);}
 if(m.t==='sounds')say('sounds',{id:m.id,text:V.written(m.text),sounds:V.sounds(m.text,m.mine)});
 if(m.t==='file'){const r={samples:m.samples,rate:48000};let d;if(m.kind==='wav')d=wav(r);else{const{Mp3Encoder}=await import('./lib/lame.js');const e=new Mp3Encoder(1,48000,160),a=m.samples,L=[];const s=new Int16Array(1152);for(let i=0;i<a.length;i+=1152){const n=Math.min(1152,a.length-i),q=n<1152?new Int16Array(n):s;for(let j=0;j<n;j++)q[j]=Math.max(-1,Math.min(1,a[i+j]))*32767;const b=e.encodeBuffer(q);if(b.length)L.push(new Uint8Array(b));}const z=e.flush();if(z.length)L.push(new Uint8Array(z));d=await new Blob(L).arrayBuffer();}say('file',{id:m.id,data:d},[d]);}
}catch(e){say('error',{id:m.id,on:m.t,msg:String(e?.message||e)});}};
