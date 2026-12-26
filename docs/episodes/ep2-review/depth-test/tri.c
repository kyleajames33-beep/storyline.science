#include <math.h>
void raster(const float*P,const float*U,const int*T,int n,int W,int H,int ox,int oy,float*mx,float*my){
 for(int k=0;k<n;k++){int a=T[3*k],b=T[3*k+1],c=T[3*k+2];float x0=P[2*a]-ox,y0=P[2*a+1]-oy,x1=P[2*b]-ox,y1=P[2*b+1]-oy,x2=P[2*c]-ox,y2=P[2*c+1]-oy;float D=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0);if(fabsf(D)<1e-3f)continue;
 int xa=(int)fmaxf(0,floorf(fminf(x0,fminf(x1,x2)))),xb=(int)fminf(W-1,ceilf(fmaxf(x0,fmaxf(x1,x2)))),ya=(int)fmaxf(0,floorf(fminf(y0,fminf(y1,y2)))),yb=(int)fminf(H-1,ceilf(fmaxf(y0,fmaxf(y1,y2))));
 for(int y=ya;y<=yb;y++)for(int x=xa;x<=xb;x++){float w1=((x-x0)*(y2-y0)-(x2-x0)*(y-y0))/D,w2=((x1-x0)*(y-y0)-(x-x0)*(y1-y0))/D,w0=1-w1-w2;if(w0<-1e-3f||w1<-1e-3f||w2<-1e-3f)continue;mx[y*W+x]=w0*U[2*a]+w1*U[2*b]+w2*U[2*c];my[y*W+x]=w0*U[2*a+1]+w1*U[2*b+1]+w2*U[2*c+1];}}}
