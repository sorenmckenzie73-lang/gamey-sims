// Every sound is made live in the browser: no audio files to download.
export class Sound{
  constructor(){this.on=true;try{this.on=localStorage.getItem('gs-sound')!=='off'}catch{}this.ctx=null;this.beat=0;}
  start(){if(!this.ctx){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;this.ctx=new A();this.out=this.ctx.createGain();this.out.gain.value=this.on?.5:0;const c=this.ctx.createDynamicsCompressor();this.out.connect(c).connect(this.ctx.destination);
      const n=this.ctx.sampleRate*.5,b=this.ctx.createBuffer(1,n,this.ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;this.noise=b;}
    this.ctx.resume();this.next=this.ctx.currentTime+.05;}
  toggle(){this.on=!this.on;try{localStorage.setItem('gs-sound',this.on?'on':'off')}catch{}if(this.out)this.out.gain.setTargetAtTime(this.on?.5:0,this.ctx.currentTime,.03);return this.on;}
  tone(f,d,{type='sine',v=.3,to=f,at=0}={}){if(!this.ctx)return;const t=this.ctx.currentTime+at,o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,to),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(this.out);o.start(t);o.stop(t+d+.02);}
  hiss(d,{f=1200,v=.2,to=f,q=1,at=0}={}){if(!this.ctx)return;const t=this.ctx.currentTime+at,s=this.ctx.createBufferSource(),b=this.ctx.createBiquadFilter(),g=this.ctx.createGain();s.buffer=this.noise;s.loop=true;b.type='bandpass';b.Q.value=q;b.frequency.setValueAtTime(f,t);b.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(b).connect(g).connect(this.out);s.start(t);s.stop(t+d);}
  hit(v){const k=Math.min(1,v/22),r=.94+Math.random()*.12;this.tone(1500*r,.07,{type:'triangle',v:.12+.2*k,to:700});this.tone(190*r,.12+.2*k,{v:.25+.5*k,to:50});if(k>.45)this.hiss(.18,{f:900,to:200,v:.3*k});}
  dash(){this.hiss(.22,{f:500,to:2600,v:.22});}
  peg(){this.tone(520,.16,{type:'square',v:.08,to:1040});}
  brace(){this.tone(240,.1,{type:'square',v:.06,to:300});}
  perfect(){[880,1320].forEach((f,i)=>this.tone(f,.2,{type:'triangle',v:.2,at:i*.06}));}
  power(){this.tone(160,.5,{type:'sawtooth',v:.16,to:900});}
  shock(){this.tone(120,.6,{v:.8,to:28});this.hiss(.4,{f:500,to:80,v:.5});}
  fall(){this.tone(700,.8,{type:'triangle',v:.22,to:90});}
  shrink(){this.hiss(.7,{f:300,to:90,v:.5});this.tone(90,.6,{v:.4,to:35});}
  jingle(win){(win?[523,659,784,1047]:[392,330,262,196]).forEach((f,i)=>this.tone(f,.28,{type:'triangle',v:.22,at:i*.11}));}
  tick(go){this.tone(go?880:440,go?.35:.12,{type:'square',v:.08});}
  // a small bouncing beat, scheduled a little ahead of time
  music(fast){if(!this.ctx||this.ctx.state!=='running')return;const st=60/(fast?138:122)/4;while(this.next<this.ctx.currentTime+.12){const at=Math.max(0,this.next-this.ctx.currentTime),i=this.beat%64,b=i%16,bar=i>>4;
      if(b%8===0||b===6&&bar%2)this.tone(130,.16,{v:.38,to:42,at});if(b%8===4)this.hiss(.1,{f:1800,v:.13,at});if(b%2===0)this.hiss(.03,{f:8000,v:.05,at});
      const root=[55,55,65.4,49][bar];if([0,3,6,8,11,14].includes(b))this.tone(root*(b===14?2:1),st*1.7,{type:'sawtooth',v:.1,at});
      const mel=[0,-1,7,-1,12,-1,7,10,-1,7,-1,12,-1,15,12,-1][b];if(mel>=0&&bar%2===(fast?0:1))this.tone(root*4*2**(mel/12),st*1.3,{type:'square',v:.025,at});
      this.beat++;this.next+=st;}}
}
