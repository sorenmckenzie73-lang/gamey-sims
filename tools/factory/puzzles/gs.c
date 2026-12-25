// Gamey Sims front end for Simon Tatham's Portable Puzzle Collection (MIT). One file holds every puzzle; the page picks one by name.
#include <assert.h>
#include <stdio.h>
#include <string.h>
#include <stdarg.h>
#include <emscripten.h>
#include "puzzles.h"
EM_JS(void,j_err,(const char* m),{Module.H.err(UTF8ToString(m));});
EM_JS(void,j_rect,(int x,int y,int w,int h,int c),{Module.H.rect(x,y,w,h,c);});
EM_JS(void,j_line,(double a,double b,double c,double d,double w,int k),{Module.H.line(a,b,c,d,w,k);});
EM_JS(void,j_poly,(int* p,int n,int f,int o),{Module.H.poly(HEAP32.subarray(p>>2,(p>>2)+n*2),n,f,o);});
EM_JS(void,j_circ,(int x,int y,int r,int f,int o),{Module.H.circ(x,y,r,f,o);});
EM_JS(void,j_text,(int x,int y,int ft,int s,int al,int c,const char* t),{Module.H.text(x,y,ft,s,al,c,UTF8ToString(t));});
EM_JS(void,j_clip,(int x,int y,int w,int h),{Module.H.clip(x,y,w,h);});
EM_JS(void,j_unclip,(void),{Module.H.unclip();});
EM_JS(int,j_bnew,(int w,int h),{return Module.H.bnew(w,h);});
EM_JS(void,j_bfree,(int i),{Module.H.bfree(i);});
EM_JS(void,j_bsave,(int i,int x,int y,int w,int h),{Module.H.bsave(i,x,y,w,h);});
EM_JS(void,j_bload,(int i,int x,int y,int w,int h),{Module.H.bload(i,x,y,w,h);});
EM_JS(void,j_status,(const char* t),{Module.H.status(UTF8ToString(t));});
EM_JS(double,j_now,(void),{return Date.now()+Math.random();});
void get_random_seed(void **s,int *n){double*d=snewn(1,double);*d=j_now();*s=d;*n=sizeof(double);}
void fatal(char*f,...){char b[512];va_list a;va_start(a,f);vsnprintf(b,512,f,a);va_end(a);j_err(b);emscripten_force_exit(1);}
void debug_printf(char*f,...){}
void frontend_default_colour(frontend*fe,float*o){o[0]=0.965F;o[1]=0.91F;o[2]=0.80F;}
static midend*me;static int timer,W,H;static char*keep;
void deactivate_timer(frontend*f){timer=0;} void activate_timer(frontend*f){timer=1;}
static void d_text(void*h,int x,int y,int ft,int s,int al,int c,char*t){j_text(x,y,ft,s,al,c,t);}
static void d_rect(void*h,int x,int y,int w,int g,int c){j_rect(x,y,w,g,c);}
static void d_line(void*h,int a,int b,int c,int d,int k){j_line(a,b,c,d,1,k);}
static void d_thick(void*h,float w,float a,float b,float c,float d,int k){j_line(a,b,c,d,w,k);}
static void d_poly(void*h,int*p,int n,int f,int o){j_poly(p,n,f,o);}
static void d_circ(void*h,int x,int y,int r,int f,int o){j_circ(x,y,r,f,o);}
static void d_upd(void*h,int x,int y,int w,int g){} static void d_clip(void*h,int x,int y,int w,int g){j_clip(x,y,w,g);}
static void d_unclip(void*h){j_unclip();} static void d_start(void*h){} static void d_end(void*h){} static void d_status(void*h,char*t){j_status(t);}
struct blitter{int id,w,h;};
static blitter*b_new(void*h,int w,int g){blitter*b=snew(blitter);b->w=w;b->h=g;b->id=j_bnew(w,g);return b;}
static void b_free(void*h,blitter*b){j_bfree(b->id);sfree(b);}
static void b_save(void*h,blitter*b,int x,int y){j_bsave(b->id,x,y,b->w,b->h);}
static void b_load(void*h,blitter*b,int x,int y){j_bload(b->id,x,y,b->w,b->h);}
static char*d_fall(void*h,const char*const*s,int n){return dupstr(s[0]);}
const struct drawing_api api={d_text,d_rect,d_line,d_poly,d_circ,d_upd,d_clip,d_unclip,d_start,d_end,d_status,b_new,b_free,b_save,b_load,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,d_fall,d_thick};
#define X EMSCRIPTEN_KEEPALIVE
X int g_open(const char*name){int i;if(me){midend_free(me);me=NULL;}for(i=0;i<gamecount;i++)if(!strcmp(gamelist[i]->name,name)){timer=0;me=midend_new(NULL,gamelist[i],&api,NULL);return gamelist[i]->can_solve?2:1;}return 0;}
X const char*g_id(const char*id){return midend_game_id(me,(char*)id);}
X void g_new(void){midend_new_game(me);}
X int g_size(int w,int h){midend_size(me,&w,&h,TRUE);W=w;H=h;return w*10000+h;}
extern int midend_tilesize(midend*);
X int g_tile(void){return midend_tilesize(me);}
static char*tx;X const char*g_text(void){sfree(tx);return tx=midend_text_format(me);}
X void g_draw(void){midend_force_redraw(me);}
X void g_key(int x,int y,int b){midend_process_key(me,x,y,b);}
X void g_tick(double t){if(timer)midend_timer(me,t);}
X int g_timer(void){return timer;}
X int g_state(void){return midend_status(me);}
X int g_undo(void){return midend_can_undo(me)?1:0;} X int g_redo(void){return midend_can_redo(me)?1:0;}
X void g_restart(void){midend_restart_game(me);}
X const char*g_solve(void){return midend_solve(me);}
X int g_presets(void){return midend_num_presets(me);}
X const char*g_preset(int i,int set){char*n;game_params*p;midend_fetch_preset(me,i,&n,&p);if(set)midend_set_params(me,p);return n;}
X const char*g_gameid(void){sfree(keep);return keep=midend_get_game_id(me);}
X int g_colours(float*out){int n,i;float*c=midend_colours(me,&n);for(i=0;i<n*3&&i<600;i++)out[i]=c[i];sfree(c);return n;}
static char*sb;static int sn,sm;static void wr(void*c,void*b,int l){if(sn+l+1>sm){sm=(sn+l)*2+1000;sb=sresize(sb,sm,char);}memcpy(sb+sn,b,l);sn+=l;sb[sn]=0;}
X const char*g_save(void){sn=0;midend_serialise(me,wr,NULL);return sb;}
static const char*rb;static int rn,rp;static int rd(void*c,void*b,int l){if(rp+l>rn)return FALSE;memcpy(b,rb+rp,l);rp+=l;return TRUE;}
X const char*g_load(const char*s){rb=s;rn=strlen(s);rp=0;return midend_deserialise(me,rd,NULL);}
int main(void){return 0;}
