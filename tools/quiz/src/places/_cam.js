// the camera for the games with no talking: the place fills the whole screen behind the boards while you play, and has room to show off on the menu and at the start and end of a video
export const cam=(K,m,s,{at=[0,1.5,0],from=[.1,.24,1],w=8,h=5,out=1.35})=>{const play=s&&!m.menu&&!m.film;K.look({at,from,w:play?w*out:w,h:play?h*out:h,area:play?[0,0,1,1]:m.area,fov:28});};
export const since=m=>(performance.now()-(m.at||0))/1e3;
export const hop=m=>{const a=since(m);return m.hit>0&&a<1.1?Math.abs(Math.sin(a*8.5))*(1.1-a):0;};
