# checks only this game needs: a real finger or mouse can solve puzzle 1, and the physics is right
import math
def extra(g,J,fail,note):
    J("game.K.start(0)");g.wait_for_timeout(150)
    z=J("""()=>{const a=light.LEVEL[0].ans[0],p=light.pcs[0],V=light.V,f=(x,y)=>{const u=V.u,h=V.h,w=V.w;let lo=[0,0];/* invert V.inv numerically */let X=w/2,Y=h/2;for(let i=0;i<60;i++){const q=V.inv(X,Y),e=1,ax=V.inv(X+e,Y),ay=V.inv(X,Y+e),m=[[ax[0]-q[0],ay[0]-q[0]],[ax[1]-q[1],ay[1]-q[1]]],d=m[0][0]*m[1][1]-m[0][1]*m[1][0],r=[x-q[0],y-q[1]];X+=(r[0]*m[1][1]-m[0][1]*r[1])/d;Y+=(m[0][0]*r[1]-m[1][0]*r[0])/d}return[X,Y]};const k=(p,an)=>f(p.x+Math.cos(an+Math.PI/2)*1.28,p.y+Math.sin(an+Math.PI/2)*1.28);return{from:f(p.x,p.y),to:f(a.x,a.y),k0:k(a,p.a),k1:k(a,a.a)}}""")
    m=g.mouse;m.move(*z['from']);m.down();m.move(*z['to'],steps=12);m.up();m.move(*z['k0']);m.down()
    c=z['to'];a0=math.atan2(z['k0'][1]-c[1],z['k0'][0]-c[0]);a1=math.atan2(z['k1'][1]-c[1],z['k1'][0]-c[0]);r=math.hypot(z['k1'][0]-c[0],z['k1'][1]-c[1]);d=(a1-a0+math.pi*3)%(2*math.pi)-math.pi
    for i in range(1,25):m.move(c[0]+r*math.cos(a0+d*i/24),c[1]+r*math.sin(a0+d*i/24))
    m.up();g.wait_for_timeout(100);w=J("light.T.win");note.append(f"dragged and turned by hand, lamp awake: {w}, moves {J('light.moves')}");w or fail.append('cannot be solved by hand')
    e=J("""()=>{let mx=0;for(const L of light.LEVEL){for(const f of light.trace(L,L.ans).facts){if(f.k==='mirror')mx=Math.max(mx,Math.abs(f.a-f.b));if(f.k==='in'){const n={r:1.48,g:1.55,b:1.63}[f.c];mx=Math.max(mx,Math.abs(Math.sin(f.a*Math.PI/180)-n*Math.sin(f.b*Math.PI/180)))}}}return mx}""");note.append(f'largest physics error {e:.1e}');e<1e-6 or fail.append('physics is wrong')
