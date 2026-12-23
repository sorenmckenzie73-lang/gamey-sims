// One game = one plain data object. setGame() makes it the current one.
export const CFG={};
const BASE={layout:'tower',radius:11,g:20,jump:9.2,speed:7.2,grip:1,air:15,wind:0,auto:0,dark:0,run:0,forms:null,rise:0,clock:0,free:40,unit:'m',zones:[{at:0,name:'',mat:'wood'}],pieces:[]};
export function setGame(d){for(const k in CFG)delete CFG[k];Object.assign(CFG,BASE,d);return CFG;}
export const zoneAt=m=>CFG.zones.filter(z=>m>=z.at-.5).pop()||CFG.zones[0];
