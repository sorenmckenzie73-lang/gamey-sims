// The rules run at a fixed beat (30, 60 or 120 a second) and the screen draws at its own. Without this, things hop from beat to beat.
// before(list) just ahead of each beat; show(acc/H, draw) draws everything where it is between the last two beats.
const KEYS=['x','y','z','s','f','ang','yaw'],TURN={f:1,ang:1,yaw:1};
export function smooth(){let P=new Map();return{
  before(list){P=new Map();for(const o of list)if(o){const q={};for(const k of KEYS)if(typeof o[k]==='number')q[k]=o[k];P.set(o,q);}},
  clear(){P=new Map();},
  show(a,draw){a=a<0?0:a>1?1:a;const back=[];for(const[o,q]of P)for(const k in q){const v=o[k];if(typeof v!=='number')continue;let d=v-q[k];if(TURN[k]){d=Math.atan2(Math.sin(d),Math.cos(d));}else if(Math.abs(d)>3)continue;if(!d)continue;back.push(o,k,v);o[k]=v-d*(1-a);}
    try{return draw();}finally{for(let i=0;i<back.length;i+=3)back[i][back[i+1]]=back[i+2];}}};}
