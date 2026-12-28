// soft.c : draws the house look with no graphics chip. Built to wasm, about 12 KB. Used only when the browser can't do WebGL.
// Light is worked out at each corner of a triangle and blended across it. Two finished colours are blended (in the shade, and in the sun), and the shadow map picks between them for each dot.
#include <wasm_simd128.h>
typedef unsigned int u32;typedef unsigned char u8;
#define EX(n) __attribute__((export_name(#n))) 
static inline float sq(float x){return __builtin_sqrtf(x);}static inline float mn(float a,float b){return a<b?a:b;}static inline float mx(float a,float b){return a>b?a:b;}static inline float cl(float x){return x<0?0:x>1?1:x;}static inline float flr(float x){return __builtin_floorf(x);}
#define SMN 1024
#define MAXW 1600
#define MAXH 1000
u32 col[MAXW*MAXH];float zb[MAXW*MAXH];float sm[SMN*SMN];
int W=0,H=0,vx=0,vy=0,vw=0,vh=0;       // picture size, and the part of it being drawn into
float VP[16],SVP[16],cam[3];float fogc[3],fogn=0,fogf=0,fogd=0;int fogk=0,hasS=0;int by0=0,by1=100000; // the strip of the picture this one looks after
float amb[3],hsky[3],hgr[3],sunc[3],sund[3],envi=0,expo=1;int npl=0;float pl[16*8];
// the material
float mc[3],me[3],mrough=.4,mmetal=0,mcoat=0,mop=1;int mkind=0,mside=0,mtone=1,mblend=0,mzw=1,mzt=1,mrec=1,mcol=0,mfog=1,malpha=0;float mcut=0,mhatch=0;u8*tex=0;int tw=0,th=0,trep=0;float tm[6]={1,0,0,0,1,0};
float M[16];static u8 lut[4097];
EX(p_col) u32*p_col(){return col;} EX(p_VP) float*p_VP(){return VP;} EX(p_SVP) float*p_SVP(){return SVP;} EX(p_M) float*p_M(){return M;} EX(p_pl) float*p_pl(){return pl;} EX(p_tm) float*p_tm(){return tm;}
static float pw(float x,float y){ // fast pow, good to about 1%
 union{float f;u32 i;}u={x};if(x<=0)return 0;float l=(float)u.i*1.1920928955e-7f;union{u32 i;float f;}m={(u.i&0x7fffff)|0x3f000000};l=l-124.22551499f-1.498030302f*m.f-1.72587999f/(.3520887068f+m.f);float p=y*l;if(p<-126)return 0;if(p>127)p=127;float o=p<0?1:0;int w=(int)p;float z=p-w+o;union{u32 i;float f;}v={(u32)(8388608.f*(p+121.2740575f+27.7280233f/(4.84252568f-z)-1.49012907f*z))};return v.f;}
EX(init) void init(){for(int i=0;i<=4096;i++){float x=i/4096.f;float s=x<.0031308f?x*12.92f:1.055f*pw(x,1/2.4f)-.055f;lut[i]=(u8)(cl(s)*255+.5f);}}
EX(view) void view(int w,int h,int a,int b,int c,int d){W=w;H=h;vx=a;vy=b;vw=c;vh=d;}
EX(band) void band(int a,int b){by0=a;by1=b;}
EX(clear) void clear(u32 c,int doc,int doz){for(int y=vy;y<vy+vh;y++){if(y<0||y>=H||y<by0||y>=by1)continue;int a=vx<0?0:vx,b=vx+vw>W?W:vx+vw;if(doc)for(int x=a;x<b;x++)col[y*W+x]=c;if(doz)for(int x=a;x<b;x++)zb[y*W+x]=1e9f;}}
EX(backdrop) void backdrop(const u32*p){for(int y=by0<0?0:by0;y<by1&&y<H;y++)for(int x=0;x<W;x++)col[y*W+x]=p[y*W+x];}
EX(lights) void lights(float ar,float ag,float ab,float sr,float sg,float sb,float gr,float gg,float gb,float cr,float cg,float cb,float dx,float dy,float dz,float e,float x,int n,int s){amb[0]=ar;amb[1]=ag;amb[2]=ab;hsky[0]=sr;hsky[1]=sg;hsky[2]=sb;hgr[0]=gr;hgr[1]=gg;hgr[2]=gb;sunc[0]=cr;sunc[1]=cg;sunc[2]=cb;sund[0]=dx;sund[1]=dy;sund[2]=dz;envi=e;expo=x;npl=n;hasS=s;}
EX(eye) void eye(float x,float y,float z){cam[0]=x;cam[1]=y;cam[2]=z;}
EX(fog) void fog(int k,float r,float g,float b,float n,float f,float d){fogk=k;fogc[0]=r;fogc[1]=g;fogc[2]=b;fogn=n;fogf=f;fogd=d;}
EX(mat) void mat(int kind,float r,float g,float b,float er,float eg,float eb,float ro,float me_,float co,float op,int side,int tone,int blend,int zw,int zt,int rec,int fg){mkind=kind;mc[0]=r;mc[1]=g;mc[2]=b;me[0]=er;me[1]=eg;me[2]=eb;mrough=ro;mmetal=me_;mcoat=co;mop=op;mside=side;mtone=tone;mblend=blend;mzw=zw;mzt=zt;mrec=rec;mfog=fg;}
int mpass=0; // 1: only how far away things are. 2: the colours, for whatever won
EX(pass) void pass(int p){mpass=p;}
EX(hatch) void hatch(float h){mhatch=h;}
EX(texture) void texture(u8*t,int w,int h,int rep,int alpha,float cut){tex=t;tw=w;th=h;trep=rep;malpha=alpha;mcut=cut;}
static void tone(const float*c,float*o){float r=c[0],g=c[1],b=c[2];if(mtone){float l=r*.2126f+g*.7152f+b*.0722f;if(mtone==2){r=mx(0,l+(r-l)*1.22f);g=mx(0,l+(g-l)*1.22f);b=mx(0,l+(b-l)*1.22f);}float e=expo/.6f;r*=e;g*=e;b*=e;
 float R=.59719f*r+.35458f*g+.04823f*b,G=.07600f*r+.90834f*g+.01566f*b,B=.02840f*r+.13383f*g+.83777f*b;
#define RR(v) ((v*(v+.0245786f)-.000090537f)/(v*(.983729f*v+.4329510f)+.238081f))
 R=RR(R);G=RR(G);B=RR(B);r=1.60475f*R-.53108f*G-.07367f*B;g=-.10208f*R+1.10813f*G-.00605f*B;b=-.00327f*R-.07276f*G+1.07602f*B;}
 o[0]=lut[(int)(cl(r)*4096)];o[1]=lut[(int)(cl(g)*4096)];o[2]=lut[(int)(cl(b)*4096)];}
// a pretend studio: bright panels overhead, softer sides, dark floor. the rougher the thing, the blurrier it gets
static float studio(float rx,float ry,float rz,float ro){float s=.62f+.55f*ry;s=mx(.3f,s);float k=1-ro;float p=cl((ry-.55f)*6)*cl(1.6f-ro*2.2f);float q=cl((rz*.55f+rx*.6f-.42f)*7)*cl((.62f-(ry-.25f)*(ry-.25f)*4))*cl(1.4f-ro*2.2f);return s*(1-.35f*k)+p*2.6f+q*2.2f;}
typedef struct{float x,y,z,w,a[3],b[3],su,sv,sd,u,v,al;}V;
#define NF 16
static void shade(V*v,const float*p,const float*n,const float*c,const float*ic,const float*uv,const float*nm,float nsg){
 float px=M[0]*p[0]+M[4]*p[1]+M[8]*p[2]+M[12],py=M[1]*p[0]+M[5]*p[1]+M[9]*p[2]+M[13],pz=M[2]*p[0]+M[6]*p[1]+M[10]*p[2]+M[14];
 v->x=VP[0]*px+VP[4]*py+VP[8]*pz+VP[12];v->y=VP[1]*px+VP[5]*py+VP[9]*pz+VP[13];v->z=VP[2]*px+VP[6]*py+VP[10]*pz+VP[14];v->w=VP[3]*px+VP[7]*py+VP[11]*pz+VP[15];
 if(mpass==1)return;
 float ar=mc[0],ag=mc[1],ab=mc[2];if(c){ar*=c[0];ag*=c[1];ab*=c[2];}if(ic){ar*=ic[0];ag*=ic[1];ab*=ic[2];}
 v->al=mop;if(uv&&tex){v->u=tm[0]*uv[0]+tm[1]*uv[1]+tm[2];v->v=tm[3]*uv[0]+tm[4]*uv[1]+tm[5];}
 float A[3]={0,0,0},S[3]={0,0,0};float ex=cam[0]-px,ey=cam[1]-py,ez=cam[2]-pz,ed=sq(ex*ex+ey*ey+ez*ez);
 if(mkind==0){A[0]=ar;A[1]=ag;A[2]=ab;}
 else{float nx=nm[0]*n[0]+nm[3]*n[1]+nm[6]*n[2],ny=nm[1]*n[0]+nm[4]*n[1]+nm[7]*n[2],nz=nm[2]*n[0]+nm[5]*n[1]+nm[8]*n[2],l=nx*nx+ny*ny+nz*nz;l=l>0?nsg/sq(l):0;nx*=l;ny*=l;nz*=l;
  float ie=1/mx(ed,1e-6f);float vX=ex*ie,vY=ey*ie,vZ=ez*ie;float nv=nx*vX+ny*vY+nz*vZ;if(mside==2&&nv<0){nx=-nx;ny=-ny;nz=-nz;nv=-nv;}nv=mx(nv,0);
  float dm=1-mmetal,h=ny*.5f+.5f;float ir=1/3.14159265f;float ev=envi*(1.38f+.5f*ny); // what the studio adds to a dull thing
  for(int i=0;i<3;i++){float al=(i==0?ar:i==1?ag:ab);A[i]=al*dm*((amb[i]+hgr[i]+(hsky[i]-hgr[i])*h)*ir+ev);}
  float sp[3]={.04f*dm+ar*mmetal,.04f*dm+ag*mmetal,.04f*dm+ab*mmetal};
  if(mkind==1){float fr=1-nv;fr=fr*fr*fr*fr*fr;float rx=2*nv*nx-vX,ry=2*nv*ny-vY,rz=2*nv*nz-vZ;float st=studio(rx,ry,rz,mrough)*envi;float fk=fr*(1-mrough)*.8f;for(int i=0;i<3;i++)A[i]+=st*(sp[i]+(1-sp[i])*fk);
   if(mcoat>0){float cs=studio(rx,ry,rz,.12f)*envi*(.04f+.96f*fr*.85f)*mcoat;for(int i=0;i<3;i++)A[i]+=cs;}}
  float nl=nx*sund[0]+ny*sund[1]+nz*sund[2];
#define SPEC(lx,ly,lz,NL,out,kk) {float hx=lx+vX,hy=ly+vY,hz=lz+vZ,hl=1/sq(mx(hx*hx+hy*hy+hz*hz,1e-6f));float nh=cl((nx*hx+ny*hy+nz*hz)*hl);float al2=mx(mrough*mrough,.02f);al2*=al2;float d=nh*nh*(al2-1)+1;float D=al2/(3.14159f*d*d)*.25f;D=mn(D,14);for(int q=0;q<3;q++)out[q]+=kk[q]*NL*D*sp[q];if(mcoat>0){float a3=.0016f;float d3=nh*nh*(a3-1)+1;float D3=mn(a3/(3.14159f*d3*d3)*.25f,40)*.04f*mcoat;for(int q=0;q<3;q++)out[q]+=kk[q]*NL*D3;}}
  v->al=nl;if(mkind==3){for(int i=0;i<3;i++)S[i]=(i==0?ar:i==1?ag:ab)*sunc[i]*ir;}else if(nl>0){for(int i=0;i<3;i++){float al=(i==0?ar:i==1?ag:ab);S[i]=al*dm*sunc[i]*nl*ir;}if(mkind==1)SPEC(sund[0],sund[1],sund[2],nl,S,sunc)}
  for(int k=0;k<npl;k++){float*q=pl+k*8;float lx=q[0]-px,ly=q[1]-py,lz=q[2]-pz,d2=lx*lx+ly*ly+lz*lz,R=q[6];if(R>0&&d2>R*R)continue;float d=sq(d2),id=1/mx(d,1e-5f);lx*=id;ly*=id;lz*=id;float n2=nx*lx+ny*ly+nz*lz;if(mkind==3)n2=n2<-.33f?.5f:n2<.33f?.77f:1;if(n2<=0)continue;float at=1/mx(pw(d,q[7]),.01f);if(R>0){float t=d/R;t=t*t*t*t;t=cl(1-t);at*=t*t;}float K[3]={q[3]*at,q[4]*at,q[5]*at};for(int i=0;i<3;i++)A[i]+=(i==0?ar:i==1?ag:ab)*dm*K[i]*n2*ir;if(mkind==1)SPEC(lx,ly,lz,n2,A,K)}
  for(int i=0;i<3;i++)A[i]+=me[i];
  if(hasS&&mrec){v->su=(SVP[0]*px+SVP[4]*py+SVP[8]*pz+SVP[12])*.5f+.5f;v->sv=(SVP[1]*px+SVP[5]*py+SVP[9]*pz+SVP[13])*.5f+.5f;v->sd=(SVP[2]*(px+nx*.04f)+SVP[6]*(py+ny*.04f)+SVP[10]*(pz+nz*.04f)+SVP[14])*.5f+.5f;v->su*=SMN;v->sv*=SMN;}
  else{for(int i=0;i<3;i++){A[i]+=S[i];S[i]=0;}}}
 float B[3]={A[0]+S[0],A[1]+S[1],A[2]+S[2]};
 if(fogk&&mfog){float f=fogk==1?cl((v->w-fogn)/(fogf-fogn)):1-pw(2.71828f,-fogd*fogd*v->w*v->w);if(fogk==1)f=f*f*(3-2*f);for(int i=0;i<3;i++){A[i]+=(fogc[i]-A[i])*f;B[i]+=(fogc[i]-B[i])*f;}}
 tone(A,v->a);if(S[0]+S[1]+S[2]>0)tone(B,v->b);else{v->b[0]=v->a[0];v->b[1]=v->a[1];v->b[2]=v->a[2];}}
static void rast(const V*p,const V*q,const V*r){ // corners already on the screen; w holds 1/w
 float ax=q->x-p->x,ay=q->y-p->y,bx=r->x-p->x,by=r->y-p->y,ar=ax*by-ay*bx;if(ar==0||ar!=ar)return;
 float y0=mn(p->y,mn(q->y,r->y)),y1=mx(p->y,mx(q->y,r->y)),x0=mn(p->x,mn(q->x,r->x)),x1=mx(p->x,mx(q->x,r->x));
 int Y0=(int)mx(vy,__builtin_ceilf(y0-.5f)),Y1=(int)mn(vy+vh-1,flr(y1-.5f));if(Y0<0)Y0=0;if(Y1>=H)Y1=H-1;if(Y0<by0)Y0=by0;if(Y1>=by1)Y1=by1-1;int CX0=vx<0?0:vx,CX1=(vx+vw>W?W:vx+vw)-1;if(x1<CX0||x0>CX1||Y0>Y1)return;
 float ia=1/ar;const float*P=(const float*)p,*Q=(const float*)q,*R=(const float*)r;
 if(mpass==1){float d1=q->z-p->z,d2=r->z-p->z,dx=(d1*by-d2*ay)*ia,dy=(d2*ax-d1*bx)*ia,z0=p->z-dx*p->x-dy*p->y;for(int y=Y0;y<=Y1;y++){float cy=y+.5f,l=1e9f,rr=-1e9f;
#define E1(a,b) {float u0=a->y,u1=b->y;if((u0<=cy)!=(u1<=cy)){float x=a->x+(cy-u0)*(b->x-a->x)/(u1-u0);if(x<l)l=x;if(x>rr)rr=x;}}
  E1(p,q)E1(q,r)E1(r,p)int xa=(int)__builtin_ceilf(mx(l,CX0)-.5f),xb=(int)__builtin_ceilf(mn(rr,CX1+1)-.5f)-1;if(xa<CX0)xa=CX0;if(xb>CX1)xb=CX1;if(xa>xb)continue;float cx=xa+.5f,z=z0+dx*cx+dy*cy;float*zz=zb+y*W;for(int x=xa;x<=xb;x++){if(z<zz[x])zz[x]=z;z+=dx;}}return;}
 int tx=tex!=0,sh=hasS&&mrec&&mkind&&!(p->a[0]==p->b[0]&&q->a[0]==q->b[0]&&r->a[0]==r->b[0]&&p->a[1]==p->b[1]&&q->a[1]==q->b[1]&&r->a[1]==r->b[1]&&p->a[2]==p->b[2]&&q->a[2]==q->b[2]&&r->a[2]==r->b[2]);
 float dx[NF],dy[NF],b0[NF];
#define G(i) {float d1=Q[i]-P[i],d2=R[i]-P[i];dx[i]=(d1*by-d2*ay)*ia;dy[i]=(d2*ax-d1*bx)*ia;b0[i]=P[i]-dx[i]*p->x-dy[i]*p->y;}
 for(int i=2;i<7;i++)G(i)if(sh){for(int i=7;i<13;i++)G(i)G(15)}if(tx){G(13)G(14)}
 for(int y=Y0;y<=Y1;y++){float cy=y+.5f,l=1e9f,rr=-1e9f;
#define E(a,b) {float u0=a->y,u1=b->y;if((u0<=cy)!=(u1<=cy)){float x=a->x+(cy-u0)*(b->x-a->x)/(u1-u0);if(x<l)l=x;if(x>rr)rr=x;}}
  E(p,q)E(q,r)E(r,p)int xa=(int)__builtin_ceilf(mx(l,CX0)-.5f),xb=(int)__builtin_ceilf(mn(rr,CX1+1)-.5f)-1;if(xa<CX0)xa=CX0;if(xb>CX1)xb=CX1;if(xa>xb)continue;
  float cx=xa+.5f;
#define AT(i) (b0[i]+dx[i]*cx+dy[i]*cy)
  u32*o=col+y*W;float*zz=zb+y*W;float z=AT(2),dz=dx[2];
  v128_t A=wasm_f32x4_make(AT(4),AT(5),AT(6),0),dA=wasm_f32x4_make(dx[4],dx[5],dx[6],0),B=A,dB=dA,Sx=A,dS=A;if(sh){B=wasm_f32x4_make(AT(7),AT(8),AT(9),0);dB=wasm_f32x4_make(dx[7],dx[8],dx[9],0);Sx=wasm_f32x4_make(AT(10)-.5f,AT(11)-.5f,AT(12)-.0011f,AT(15));dS=wasm_f32x4_make(dx[10],dx[11],dx[12],dx[15]);}
  int toon=mkind==3;float hq=0,hw=1;if(toon&&sh){hw=dx[10]*.19f+dx[11]*.13f;if(hw<0)hw=-hw;float h2=dy[10]*.19f+dy[11]*.13f;if(h2<0)h2=-h2;hw+=h2;hq=mhatch&&hw<.42f?mhatch*(1-hw/.42f):0;}
#define PUT(C) {v128_t q=wasm_i32x4_trunc_sat_f32x4(C);q=wasm_i16x8_narrow_i32x4(q,q);q=wasm_u8x16_narrow_i16x8(q,q);o[x]=0xff000000u|(u32)wasm_i32x4_extract_lane(q,0);}
#define SUN(C) if(sh){float sd=wasm_f32x4_extract_lane(Sx,2);v128_t fl=wasm_f32x4_floor(Sx),I=wasm_i32x4_trunc_sat_f32x4(fl);int si=wasm_i32x4_extract_lane(I,0),sj=wasm_i32x4_extract_lane(I,1);float k=1;if((u32)si<SMN-1&&(u32)sj<SMN-1&&sd<=1){const float*s=sm+sj*SMN+si;int a=s[0]>=sd,b=s[1]>=sd,c=s[SMN]>=sd,d=s[SMN+1]>=sd,m=a+b+c+d;if(m==0)k=0;else if(m<4){v128_t fr=wasm_f32x4_sub(Sx,fl);float fx=wasm_f32x4_extract_lane(fr,0),fy=wasm_f32x4_extract_lane(fr,1);k=(a+(b-a)*fx)*(1-fy)+(c+(d-c)*fx)*fy;}}if(toon){float n=wasm_f32x4_extract_lane(Sx,3);k*=n<-.33f?.42f:n<.33f?.74f:1;}C=wasm_f32x4_add(C,wasm_f32x4_mul(wasm_f32x4_sub(B,C),wasm_f32x4_splat(k)));if(hq>0&&k<.6f){float x_=wasm_f32x4_extract_lane(Sx,0),y_=wasm_f32x4_extract_lane(Sx,1);float q=x_*.19f+y_*.13f;float id=flr(q),br=y_*.07f-x_*.05f+id*.618f;br-=flr(br);float ln=q-id-.5f;if(ln<0)ln=-ln;float h=ln<.10f+.13f*br&&br>.16f?hq*(k<.5f?1:(.6f-k)*10):0;if(h>0)C=wasm_f32x4_mul(C,wasm_f32x4_make(1-h*.42f,1-h*.47f,1-h*.34f,1));}}
#define NEXT z+=dz;A=wasm_f32x4_add(A,dA);if(sh){B=wasm_f32x4_add(B,dB);Sx=wasm_f32x4_add(Sx,dS);}
  if(!tx&&!mblend){for(int x=xa;x<=xb;x++){if(z<=zz[x]||!mzt){v128_t C=A;SUN(C)PUT(C)if(mzw)zz[x]=z;}NEXT}continue;}
  float iw=0,U=0,Vv=0,diw=0,dU=0,dV=0;if(tx){iw=AT(3);U=AT(13);Vv=AT(14);diw=dx[3];dU=dx[13];dV=dx[14];}
  for(int x=xa;x<=xb;x++){if(z<=zz[x]||!mzt){v128_t C=A;SUN(C)float a=mop;int ok=1;
    if(tx){float w=1/iw;float u=U*w,v=Vv*w;if(trep){u-=flr(u);v-=flr(v);}else{u=cl(u);v=cl(v);}float ux=u*tw-.5f,uy=v*th-.5f;int ix=(int)flr(ux),iy=(int)flr(uy);float fx=ux-ix,fy=uy-iy;int i1=ix+1,j1=iy+1;if(trep){if(ix<0)ix+=tw;if(i1>=tw)i1-=tw;if(iy<0)iy+=th;if(j1>=th)j1-=th;}else{if(ix<0)ix=0;if(iy<0)iy=0;if(i1>=tw)i1=tw-1;if(j1>=th)j1=th-1;}
#define TX(i,j) wasm_f32x4_convert_i32x4(wasm_u32x4_extend_low_u16x8(wasm_u16x8_extend_low_u8x16(wasm_v128_load32_zero(tex+((j)*tw+(i))*4))))
     v128_t t=wasm_f32x4_add(wasm_f32x4_add(wasm_f32x4_mul(TX(ix,iy),wasm_f32x4_splat((1-fx)*(1-fy))),wasm_f32x4_mul(TX(i1,iy),wasm_f32x4_splat(fx*(1-fy)))),wasm_f32x4_add(wasm_f32x4_mul(TX(ix,j1),wasm_f32x4_splat((1-fx)*fy)),wasm_f32x4_mul(TX(i1,j1),wasm_f32x4_splat(fx*fy))));t=wasm_f32x4_mul(t,wasm_f32x4_splat(1/255.f));if(malpha){float ta=wasm_f32x4_extract_lane(t,3);if(mcut>0){if(ta<mcut)ok=0;}else a*=ta;if(ta<.004f)ok=0;}C=wasm_f32x4_mul(C,t);}
    if(ok){if(mblend){v128_t D=wasm_f32x4_convert_i32x4(wasm_u32x4_extend_low_u16x8(wasm_u16x8_extend_low_u8x16(wasm_v128_load32_zero(o+x))));C=mblend==2?wasm_f32x4_add(D,wasm_f32x4_mul(C,wasm_f32x4_splat(a))):wasm_f32x4_add(D,wasm_f32x4_mul(wasm_f32x4_sub(C,D),wasm_f32x4_splat(a)));}PUT(C)if(mzw)zz[x]=z;}}
   iw+=diw;U+=dU;Vv+=dV;NEXT}}}
static inline void scr(V*v){float iw=1/v->w;v->x=vx+(v->x*iw*.5f+.5f)*vw;v->y=vy+(.5f-v->y*iw*.5f)*vh;v->z=v->z*iw;v->w=iw;v->u*=iw;v->v*=iw;}
static void tri(const V*a,const V*b,const V*c){
 // all off one side: nothing to do
 if(a->x>a->w&&b->x>b->w&&c->x>c->w||a->x<-a->w&&b->x<-b->w&&c->x<-c->w||a->y>a->w&&b->y>b->w&&c->y>c->w||a->y<-a->w&&b->y<-b->w&&c->y<-c->w||a->z>a->w&&b->z>b->w&&c->z>c->w)return;
 const float ne=.02f;V q[4];int n=0;const V*I[3]={a,b,c};
 for(int i=0;i<3;i++){const V*A=I[i],*B=I[(i+1)%3];int ia=A->w>ne&&A->z>-A->w,ib=B->w>ne&&B->z>-B->w;if(ia)q[n++]=*A;if(ia!=ib){float da=mn(A->z+A->w,A->w-ne),db=mn(B->z+B->w,B->w-ne),t=da/(da-db);float*o=(float*)&q[n++];for(int k=0;k<NF;k++)o[k]=((float*)A)[k]+(((float*)B)[k]-((float*)A)[k])*t;if(n==4)break;}}
 if(n<3)return;for(int i=0;i<n;i++)scr(q+i);
 float ar=(q[1].x-q[0].x)*(q[2].y-q[0].y)-(q[1].y-q[0].y)*(q[2].x-q[0].x);if(mside==0&&ar>=0||mside==1&&ar<=0)return;
 rast(q,q+1,q+2);if(n==4)rast(q,q+2,q+3);}
typedef struct{float p[3],n[3],c[3],u[2];}R0;static float mscale=1;
static float wof(const float*o){float x=M[0]*o[0]+M[4]*o[1]+M[8]*o[2]+M[12],y=M[1]*o[0]+M[5]*o[1]+M[9]*o[2]+M[13],z=M[2]*o[0]+M[6]*o[1]+M[10]*o[2]+M[14];float w=VP[3]*x+VP[7]*y+VP[11]*z+VP[15];return w<0?-w:w;}
static int cut(const R0*r){int b=-1;float bl=0;for(int i=0;i<3;i++){const float*a=r[i].p,*c=r[(i+1)%3].p;float x=a[0]-c[0],y=a[1]-c[1],z=a[2]-c[2],l=sq(x*x+y*y+z*z)*mscale;if(l<2)continue;float m[3]={(a[0]+c[0])*.5f,(a[1]+c[1])*.5f,(a[2]+c[2])*.5f};if(l>1.5f+.3f*wof(m)&&l>bl){bl=l;b=i;}}return b;}
static void split(const R0*r,const float*ic,int hu,const float*nm,float sg,int d){int e=d>0?cut(r):-1;if(e<0){V v[3];for(int i=0;i<3;i++)shade(v+i,r[i].p,r[i].n,r[i].c,ic,hu?r[i].u:0,nm,sg);tri(v,v+1,v+2);return;}
 const R0*a=r+e,*b=r+(e+1)%3,*c=r+(e+2)%3;R0 m;for(int i=0;i<11;i++)((float*)&m)[i]=(((float*)a)[i]+((float*)b)[i])*.5f;R0 q[3]={*a,m,*c};split(q,ic,hu,nm,sg,d-1);R0 t[3]={m,*b,*c};split(t,ic,hu,nm,sg,d-1);}
static V vb[200000];static u32 dn[200000],stamp=0;
// draw a mesh. places every corner first, throws away sides that face away or are off the picture, and only works out the light for corners that are left
EX(draw) void draw(const float*p,const float*n,const float*c,const float*uv,const u32*ix,int st,int ct,int nv,const float*ic,int flat){
 float a=M[0],b=M[1],cc=M[2],d=M[4],e=M[5],f=M[6],g=M[8],h=M[9],i=M[10];float A=e*i-f*h,B=f*g-d*i,C=d*h-e*g,det=a*A+b*B+cc*C;float nm[9]={A,B,C,h*cc-i*b,i*a-g*cc,g*b-h*a,b*f-cc*e,cc*d-a*f,a*e-b*d};float sg=det<0?-1:1;if(mside==1)sg=-sg;int ms=mside;if(det<0&&ms!=2)mside=1-ms;
 static const float up[3]={0,1,0};if(nv>200000)nv=200000;stamp++;
 float T[16];for(int r=0;r<4;r++)for(int k=0;k<4;k++)T[k*4+r]=VP[r]*M[k*4]+VP[4+r]*M[k*4+1]+VP[8+r]*M[k*4+2]+VP[12+r]*M[k*4+3];
 mscale=sq(mx(M[0]*M[0]+M[1]*M[1]+M[2]*M[2],mx(M[4]*M[4]+M[5]*M[5]+M[6]*M[6],M[8]*M[8]+M[9]*M[9]+M[10]*M[10])));int dense=ct*2>nv;if(dense)for(int k=0;k<nv;k++){const float*q=p+k*3;V*v=vb+k;v->x=T[0]*q[0]+T[4]*q[1]+T[8]*q[2]+T[12];v->y=T[1]*q[0]+T[5]*q[1]+T[9]*q[2]+T[13];v->z=T[2]*q[0]+T[6]*q[1]+T[10]*q[2]+T[14];v->w=T[3]*q[0]+T[7]*q[1]+T[11]*q[2]+T[15];}
 for(int k=st;k+2<st+ct;k+=3){u32 w[3];V*t[3];int bad=0;for(int j=0;j<3;j++){u32 q=ix?ix[k+j]:k+j;if(q>=(u32)nv){bad=1;break;}w[j]=q;t[j]=vb+q;if(!dense){const float*o=p+q*3;V*v=t[j];v->x=T[0]*o[0]+T[4]*o[1]+T[8]*o[2]+T[12];v->y=T[1]*o[0]+T[5]*o[1]+T[9]*o[2]+T[13];v->z=T[2]*o[0]+T[6]*o[1]+T[10]*o[2]+T[14];v->w=T[3]*o[0]+T[7]*o[1]+T[11]*o[2]+T[15];}}if(bad)continue;
  const V*x=t[0],*y=t[1],*z=t[2];
  if(x->x>x->w&&y->x>y->w&&z->x>z->w||x->x<-x->w&&y->x<-y->w&&z->x<-z->w||x->y>x->w&&y->y>y->w&&z->y>z->w||x->y<-x->w&&y->y<-y->w&&z->y<-z->w||x->z>x->w&&y->z>y->w&&z->z>z->w)continue;
  if(mside!=2){float D=x->x*(y->y*z->w-z->y*y->w)-y->x*(x->y*z->w-z->y*x->w)+z->x*(x->y*y->w-y->y*x->w);if(mside==0?D<=0:D>=0)continue;}
  if(x->w>.02f&&y->w>.02f&&z->w>.02f){ // too small to touch the middle of any dot
   float X0=x->x/x->w,X1=y->x/y->w,X2=z->x/z->w,Y0=x->y/x->w,Y1=y->y/y->w,Y2=z->y/z->w;float a0=(mn(X0,mn(X1,X2))*.5f+.5f)*vw-.5f,a1=(mx(X0,mx(X1,X2))*.5f+.5f)*vw-.5f;if(__builtin_ceilf(a0)>flr(a1))continue;a0=(mn(Y0,mn(Y1,Y2))*.5f+.5f)*vh-.5f;a1=(mx(Y0,mx(Y1,Y2))*.5f+.5f)*vh-.5f;if(__builtin_ceilf(a0)>flr(a1))continue;{float lo=vy+vh-1-a1,hi=vy+vh-1-a0;if(hi<by0-1||lo>by1)continue;}}
  // light and mist are worked out at corners, so a very big side needs more corners: cut its longest edge until it's small enough for how near it is
  if(mkind||fogk&&mfog){R0 r[3];for(int j=0;j<3;j++){u32 q=w[j];r[j].p[0]=p[q*3];r[j].p[1]=p[q*3+1];r[j].p[2]=p[q*3+2];}if(cut(r)>=0){for(int j=0;j<3;j++){u32 q=w[j];for(int k2=0;k2<3;k2++){r[j].n[k2]=n?n[q*3+k2]:up[k2];r[j].c[k2]=c?c[q*3+k2]:1;}r[j].u[0]=uv?uv[q*2]:0;r[j].u[1]=uv?uv[q*2+1]:0;}split(r,ic,uv!=0,nm,sg,9);continue;}}
  // a flat side of a flat-looking thing: one light sum does for all three corners
  if((mkind==3||mkind==2||mkind==0)&&n&&dn[w[0]]!=stamp&&dn[w[1]]!=stamp&&dn[w[2]]!=stamp){const float*a=n+w[0]*3,*b=n+w[1]*3,*d=n+w[2]*3;int eq=a[0]==b[0]&&a[1]==b[1]&&a[2]==b[2]&&a[0]==d[0]&&a[1]==d[1]&&a[2]==d[2];if(eq&&c){const float*A1=c+w[0]*3,*B1=c+w[1]*3,*D1=c+w[2]*3;eq=A1[0]==B1[0]&&A1[1]==B1[1]&&A1[2]==B1[2]&&A1[0]==D1[0]&&A1[1]==D1[1]&&A1[2]==D1[2];}
   if(eq){V v[3];v[0]=*t[0];shade(v,p+w[0]*3,a,c?c+w[0]*3:0,ic,uv?uv+w[0]*2:0,nm,sg);for(int j=1;j<3;j++){V*o=v+j;*o=v[0];o->x=t[j]->x;o->y=t[j]->y;o->z=t[j]->z;o->w=t[j]->w;const float*q=p+w[j]*3;if(uv&&tex){const float*U=uv+w[j]*2;o->u=tm[0]*U[0]+tm[1]*U[1]+tm[2];o->v=tm[3]*U[0]+tm[4]*U[1]+tm[5];}
     if(hasS&&mrec&&mkind){float dx=q[0]-p[w[0]*3],dy=q[1]-p[w[0]*3+1],dz=q[2]-p[w[0]*3+2],X=M[0]*dx+M[4]*dy+M[8]*dz,Y=M[1]*dx+M[5]*dy+M[9]*dz,Z=M[2]*dx+M[6]*dy+M[10]*dz;o->su+=(SVP[0]*X+SVP[4]*Y+SVP[8]*Z)*.5f*SMN;o->sv+=(SVP[1]*X+SVP[5]*Y+SVP[9]*Z)*.5f*SMN;o->sd+=(SVP[2]*X+SVP[6]*Y+SVP[10]*Z)*.5f;}}
    tri(v,v+1,v+2);continue;}}
  for(int j=0;j<3;j++){u32 q=w[j];if(dn[q]!=stamp){dn[q]=stamp;shade(vb+q,p+q*3,n?n+q*3:up,c?c+q*3:0,ic,uv?uv+q*2:0,nm,sg);}}
  tri(x,y,z);}
 mside=ms;}
// a flat picture that always faces you: cx,cy,cz is where, sx,sy how big, ex,ey the camera's right and up
EX(quad) void quad(float cx,float cy,float cz,float sx,float sy,float rx,float ry,float rz,float ux,float uy,float uz,float px,float py){float sM[16];for(int i=0;i<16;i++){sM[i]=M[i];M[i]=i%5==0;}float P[12],T[8]={0,0,1,0,1,1,0,1},nm[9]={1,0,0,0,1,0,0,0,1};int s=mside;mside=2;V v[4];for(int i=0;i<4;i++){float a=(T[i*2]-px)*sx,b=(T[i*2+1]-py)*sy;P[i*3]=cx+rx*a+ux*b;P[i*3+1]=cy+ry*a+uy*b;P[i*3+2]=cz+rz*a+uz*b;shade(v+i,P+i*3,P,0,0,T+i*2,nm,1);}tri(v,v+1,v+2);tri(v,v+2,v+3);mside=s;for(int i=0;i<16;i++)M[i]=sM[i];}
EX(line) void line(const float*p,int n,int pairs){V a,b;float nm[9]={1,0,0,0,1,0,0,0,1};for(int i=0;i+1<n;i+=pairs?2:1){shade(&a,p+i*3,p,0,0,0,nm,1);shade(&b,p+i*3+3,p,0,0,0,nm,1);if(a.w<.05f||b.w<.05f)continue;scr(&a);scr(&b);float dx=b.x-a.x,dy=b.y-a.y;int k=(int)mx(dx<0?-dx:dx,dy<0?-dy:dy)+1;if(k>4000)continue;for(int j=0;j<=k;j++){float t=(float)j/k;int x=(int)(a.x+dx*t),y=(int)(a.y+dy*t);if(x<vx||y<vy||x>=vx+vw||y>=vy+vh||x<0||y<0||x>=W||y>=H||y<by0||y>=by1)continue;float z=a.z+(b.z-a.z)*t;if(z>zb[y*W+x])continue;u32 q=col[y*W+x];float R=q&255,G=q>>8&255,B=q>>16&255;R+=(a.a[0]-R)*mop;G+=(a.a[1]-G)*mop;B+=(a.a[2]-B)*mop;col[y*W+x]=0xff000000u|(u32)B<<16|(u32)G<<8|(u32)R;}}}
// ---- shadows: how far everything is from the sun ----
EX(sclear) void sclear(){for(int i=0;i<SMN*SMN;i++)sm[i]=1e9f;}
static float sv_[200000*3];
EX(sdraw) void sdraw(const float*p,const u32*ix,int st,int ct,int nv){if(nv>200000)nv=200000;float m[12];for(int r=0;r<3;r++)for(int c=0;c<4;c++)m[r*4+c]=SVP[r]*M[c*4]+SVP[4+r]*M[c*4+1]+SVP[8+r]*M[c*4+2]+SVP[12+r]*M[c*4+3];
 for(int k=0;k<nv;k++){const float*q=p+k*3;sv_[k*3]=((m[0]*q[0]+m[1]*q[1]+m[2]*q[2]+m[3])*.5f+.5f)*SMN;sv_[k*3+1]=((m[4]*q[0]+m[5]*q[1]+m[6]*q[2]+m[7])*.5f+.5f)*SMN;sv_[k*3+2]=(m[8]*q[0]+m[9]*q[1]+m[10]*q[2]+m[11])*.5f+.5f;}
 for(int k=st;k+2<st+ct;k+=3){u32 i0=ix?ix[k]:k,i1=ix?ix[k+1]:k+1,i2=ix?ix[k+2]:k+2;if(i0>=(u32)nv||i1>=(u32)nv||i2>=(u32)nv)continue;float*a=sv_+i0*3,*b=sv_+i1*3,*c=sv_+i2*3;float ar=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);if(ar==0||ar!=ar)continue;
  int Y0=(int)mx(0,__builtin_ceilf(mn(a[1],mn(b[1],c[1]))-.5f)),Y1=(int)mn(SMN-1,flr(mx(a[1],mx(b[1],c[1]))-.5f));float ia=1/ar,d1=b[2]-a[2],d2=c[2]-a[2];float dx=(d1*(c[1]-a[1])-d2*(b[1]-a[1]))*ia,dy=(d2*(b[0]-a[0])-d1*(c[0]-a[0]))*ia,b0=a[2]-dx*a[0]-dy*a[1];
  for(int y=Y0;y<=Y1;y++){float cy=y+.5f,l=1e9f,rr=-1e9f;
#define F(a,b) {float u0=a[1],u1=b[1];if((u0<=cy)!=(u1<=cy)){float x=a[0]+(cy-u0)*(b[0]-a[0])/(u1-u0);if(x<l)l=x;if(x>rr)rr=x;}}
   F(a,b)F(b,c)F(c,a)int xa=(int)__builtin_ceilf(mx(l,0)-.5f),xb=(int)__builtin_ceilf(mn(rr,SMN)-.5f)-1;if(xa<0)xa=0;float z=b0+dx*(xa+.5f)+dy*cy;float*s=sm+y*SMN;for(int x=xa;x<=xb;x++){if(z<s[x])s[x]=z;z+=dx;}}}}
// bend a body to its bones: 4 bones a point
EX(skin) void skin(const float*p,const float*n,const float*w,const u32*b,const float*bm,int nv,float*op,float*on){for(int k=0;k<nv;k++){float m[12]={0};for(int j=0;j<4;j++){float a=w[k*4+j];if(a==0)continue;const float*q=bm+b[k*4+j]*16;for(int r=0;r<3;r++)for(int c=0;c<4;c++)m[r*4+c]+=q[c*4+r]*a;}for(int r=0;r<3;r++){op[k*3+r]=m[r*4]*p[k*3]+m[r*4+1]*p[k*3+1]+m[r*4+2]*p[k*3+2]+m[r*4+3];on[k*3+r]=m[r*4]*n[k*3]+m[r*4+1]*n[k*3+1]+m[r*4+2]*n[k*3+2];}}}
