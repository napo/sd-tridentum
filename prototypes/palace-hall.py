# Draws docs/assets/plates/palace-hall.webp: an invented hall for Palazzo Fugger Galasso. One ray per pixel, 480x270, enlarged four times.
import numpy as np, sys
from PIL import Image, ImageDraw
W,H=480,270; F=230.; HY=115.; CAM=2.6; HALF=5.4; TOP=6.4; DEEP=14.
rng=np.random.default_rng(7)
C=lambda s:np.array([int(s[i:i+2],16) for i in(0,2,4)],float)
yy,xx=np.mgrid[0:H,0:W].astype(float); dx=(xx+.5-W/2)/F; dy=-(yy+.5-HY)/F
big=1e9; tx=np.where(abs(dx)>1e-6,HALF/np.maximum(abs(dx),1e-6),big); ty=np.where(dy>0,(TOP-CAM)/np.maximum(dy,1e-6),CAM/np.maximum(-dy,1e-6))
z=np.minimum(np.minimum(tx,ty),DEEP); X=dx*z; Y=CAM+dy*z
back=z>=DEEP-1e-6; side=(tx<=ty)&~back; floor=(dy<0)&(ty<tx)&~back; ceil=(dy>0)&(ty<tx)&~back
img=np.zeros((H,W,3))
# floor: marble squares set as diamonds, a dark band along the walls
a=np.floor((X+z)/1.1); b=np.floor((X-z)/1.1); chk=((a+b)%2==0)
fl=np.where(chk[...,None],C('d8b98c'),C('7a3a34')); vein=np.sin(X*5+np.sin(z*3)*2+z*2)>.93; fl=np.where(vein[...,None],fl*.88,fl)
band=(abs(X)>HALF-.55); fl=np.where(band[...,None],C('3a2438'),fl); fl=np.where(((abs(X)>HALF-.7)&~band)[...,None],C('d9a441'),fl)
seam=(np.abs(((X+z)/1.1)%1-.5)>.47)|(np.abs(((X-z)/1.1)%1-.5)>.47); fl=np.where((seam&~band)[...,None],fl*.72,fl)
runner=abs(X)<1.05; edge=(abs(X)>.85)&runner; fl=np.where(runner[...,None],C('8e1f35'),fl); fl=np.where(edge[...,None],C('e0b04c'),fl)
fl=np.where((runner&~edge&((np.floor(X*4)+np.floor(z*4))%4==0))[...,None],C('a52c42'),fl)
img=np.where(floor[...,None],fl,img)
# ceiling: wooden coffers with a gilded rose
u=(X/1.8+.5)%1-.5; v=(z/1.8)%1-.5; m=np.maximum(abs(u),abs(v)); ce=np.where((m>.4)[...,None],C('6e4326'),np.where((m>.34)[...,None],C('c48a3a'),C('3a2a4e'))); r=np.hypot(u,v); ce=np.where((r<.17)[...,None],C('d9a441'),ce); ce=np.where((r<.07)[...,None],C('ffe08a'),ce)
img=np.where(ceil[...,None],ce,img)
def wall(s):  # s along the wall
    w=np.zeros((H,W,3))+C('5c2440'); d=(np.abs(((s*1.6)%1)-.5)+np.abs(((Y*1.1+np.floor(s*1.6)*.5)%1)-.5)); w=np.where((d<.2)[...,None],C('74304c'),w); w=np.where((d<.09)[...,None],C('a8583c'),w)
    w=np.where((Y<1.15)[...,None],C('5a3420'),w); p=(s*1.1)%1; q=(Y/1.15); w=np.where(((Y<1.15)&(p>.14)&(p<.86)&(q>.2)&(q<.8))[...,None],C('74462a'),w); w=np.where(((Y>1.1)&(Y<1.25))[...,None],C('c48a3a'),w); w=np.where((Y<.14)[...,None],C('2e1c22'),w)
    w=np.where((Y>5.2)[...,None],C('d8b98c'),w); w=np.where(((Y>5.2)&(Y<5.4))[...,None],C('d9a441'),w); w=np.where((Y>6.1)[...,None],C('c48a3a'),w)
    leaf=(Y>5.45)&(Y<6.05)&(np.abs(Y-5.75-np.sin(s*5)*.18)<.07); return np.where(leaf[...,None],C('9a5a3a'),w)
ws=wall(z); wb=wall(X+.31)
def shake(p,q,n,out):  # a framed photo of two hands: p,q in 0..1
    f=(p<.09)|(p>.91)|(q<.1)|(q>.9); c=[('3a6a86','23314f','7a2a3a'),('7a8a4a','5a2a4a','2a4a6a'),('8a6a4a','2a5a52','3a3a4a'),('4a4a7a','7a4a22','23314f')][n%4]
    o=np.zeros(p.shape+(3,))+C(c[0]); o=np.where((q>.62)[...,None],o*1.15,o)
    m=.46+(p-.5)*.18; n2=.46-(p-.5)*.18
    o=np.where(((p<.4)&(abs(q-m)<.15))[...,None],C(c[1]),o); o=np.where(((p>.6)&(abs(q-n2)<.15))[...,None],C(c[2]),o)
    o=np.where(((p>.36)&(p<.42)&(abs(q-.45)<.14))[...,None],C('f0ead8'),o); o=np.where(((p>.58)&(p<.64)&(abs(q-.45)<.14))[...,None],C('f0ead8'),o)
    o=np.where((np.hypot((p-.5)/1.2,q-.45)<.115)[...,None],C('e0a070'),o); o=np.where(((abs(p-.5)<.05)&(abs(q-.5)<.05))[...,None],C('b87048'),o)
    return np.where(f[...,None],C('d9a441'),o)
# right wall: the wall of handshakes, two rows
right=side&(X>0)
for k in range(9):
    for row,(lo,hi) in enumerate([(1.65,3.05),(3.35,4.75)]):
        s0=3.3+k*1.22+(row*.3); p=1-(z-s0)/.98; q=(Y-lo)/(hi-lo); on=right&(p>0)&(p<1)&(q>0)&(q<1); ws=np.where(on[...,None],shake(p,q,k*3+row,ws),ws)
        sh=right&(p>-.06)&(p<1)&(q>-.07)&(q<0); ws=np.where(sh[...,None],ws*.55,ws)
# left wall: tall windows on the evening
left=side&(X<0)
for k in range(5):
    c=4.2+k*2.35; p=(z-c)/.72; arch=np.where(Y>4,np.hypot(p,(Y-4)/.72)<1,abs(p)<1); on=left&arch&(Y>1.5); fr=left&(np.where(Y>4,np.hypot(p,(Y-4)/.72)<1.2,abs(p)<1.2))&(Y>1.32)
    ws=np.where(fr[...,None],C('d8b98c'),ws); g=np.clip((Y-1.5)/3.2,0,1)[...,None]; sky=C('c8607a')*(1-g)+C('2a2a6a')*g; sky=np.where((Y<2.5+.35*np.sign(np.sin(z*6+k)))[...,None],C('2a1c3e'),sky)
    ws=np.where(on[...,None],sky,ws); bars=on&((abs(p)<.07)|(abs((Y-1.5)%.85)<.07)); ws=np.where(bars[...,None],C('8a5a3a'),ws)
    cu=left&(abs(p)>.92+.12*np.sin(Y*2))&(abs(p)<1.55)&(Y>1.2)&(Y<5); ws=np.where(cu[...,None],np.where((np.sin(p*24)>0)[...,None],C('b8323e'),C('8a1f35')),ws)
img=np.where(side[...,None],ws,img)
# back wall: a stone fireplace, and over it the largest handshake of all
fp=(abs(X)<1.7)&(Y<2.5); wb=np.where(fp[...,None],C('d8b98c'),wb); wb=np.where(((abs(X)<1.9)&(Y>2.3)&(Y<2.6))[...,None],C('f0dcb0'),wb); hole=(abs(X)<1.05)&(Y<1.75); wb=np.where(hole[...,None],C('2a1420'),wb); fire=hole&(Y<.95+.35*np.sin(X*9)-abs(X)*.4); wb=np.where(fire[...,None],C('ff9a3c'),wb); wb=np.where((hole&(Y<.5+.25*np.sin(X*9+1)-abs(X)*.3))[...,None],C('ffe08a'),wb)
p=(X+1.5)/3; q=(Y-2.85)/2.1; on=(p>0)&(p<1)&(q>0)&(q<1); wb=np.where(on[...,None],shake(p,q,1,wb),wb)
for c in(-3.6,3.6):
    d=(abs(X-c)<1.05)&(Y<3.9); wb=np.where(d[...,None],C('d8b98c'),wb); d=(abs(X-c)<.82)&(Y<3.6); wb=np.where(d[...,None],C('4a2a1e'),wb); e=d&((abs(abs(X-c)-.41)<.26)&(abs((Y%1.75)-.9)<.6)); wb=np.where(e[...,None],C('6a3e28'),wb)
img=np.where(back[...,None],wb,img)
# light: chandeliers, fire, windows, and dark in the corners
P=np.stack([X,Y,z],-1); L=np.zeros((H,W,3))+np.array([.40,.36,.50])
for lx,ly,lz,s,c in [(0,4.5,5.5,5.2,(1,.78,.5)),(0,4.5,9.6,4.2,(1,.78,.5)),(0,.9,13,1.6,(1,.55,.25)),*[(-4.7,3,4.2+k*2.35,.7,(.7,.5,.9)) for k in range(5)]]:
    d=((P-np.array([lx,ly,lz]))**2).sum(-1); L+=np.array(c)*(s/(d+4.5))[...,None]
img=img*np.clip(L,0,1.5)
gl=floor&(abs(X)<3.2); s=(np.exp(-((xx-W/2)/26)**2)*.0+np.exp(-((X/1.6)**2))*.16*(np.sin(z*2.2)>0)); img=np.where(gl[...,None],img+s[...,None]*np.array([255,200,130])*.5,img)
im=Image.fromarray(np.clip(img,0,255).astype('uint8')); d=ImageDraw.Draw(im)
def pt(x,y,zz): return (W/2+x*F/zz, HY-(y-CAM)*F/zz)
def box(x0,x1,y0,y1,zz,c): a=pt(x0,y1,zz);b=pt(x1,y0,zz); d.rectangle([round(a[0]),round(a[1]),round(b[0]),round(b[1])],fill=c)
# the long table with the bottles, along the back on the right; the little boxes on a stand, on the left
for zz in(11.4,): 
    box(1.7,4.9,0,1.05,zz,'#b9a6b4'); box(1.6,5.0,.98,1.12,zz,'#efe2d6')
    for i in range(10): x=1.85+i*.32; box(x,x+.16,1.12,1.62,zz,'#8fd0e6'); box(x+.04,x+.12,1.62,1.8,zz,'#d9a441'); box(x,x+.16,1.26,1.44,zz,'#fff3d8')
    for i in range(7): x=1.9+i*.46; box(x,x+.04,0,.96,zz,'#94809a')
zz=10.6
box(-3.9,-2.5,0,1.0,zz,'#5a3420'); box(-4.0,-2.4,.95,1.1,zz,'#c48a3a')
for i,(w,c) in enumerate([(.55,'#a52c42'),(.42,'#c44a3a'),(.31,'#d9743c'),(.21,'#e0a04c'),(.12,'#ffe08a')]): y=1.1+sum([.36,.28,.22,.16][:i]); hh=[.36,.28,.22,.16,.12][i]; box(-3.2-w,-3.2+w,y,y+hh,zz,c); box(-3.2-w,-3.2+w,y+hh*.42,y+hh*.55,zz,'#6e1f2f')
# chandeliers
for zz in(9.6,5.5):
    cx,cy=pt(0,4.5,zz); k=F/zz; d.line([cx,pt(0,TOP,zz)[1],cx,cy],fill='#8a5a2a',width=max(1,int(k*.04)))
    for rr,yy0 in((1.0,0),(.55,-.42)):
        d.ellipse([cx-rr*k,cy+yy0*k-.1*k,cx+rr*k,cy+yy0*k+.12*k],outline='#d9a441',width=max(1,int(k*.05)))
        for n in range(9 if rr==1 else 5):
            t=(n+.5)/(9 if rr==1 else 5)*np.pi; x=cx-np.cos(t)*rr*k; y=cy+yy0*k+np.sin(t)*.1*k; h=.2*k; d.rectangle([x-.025*k,y-h,x+.025*k,y],fill='#fff3d8'); d.rectangle([x-.045*k,y-h-.12*k,x+.045*k,y-h],fill='#ffd76a')
    for n in range(-3,4): d.line([cx+n*.2*k,cy+.1*k,cx+n*.1*k,cy+.42*k-abs(n)*.05*k],fill='#cfe8ff')
a=np.asarray(im).astype(float)
for zz in(9.6,5.5):
    cx,cy=pt(0,4.5,zz); k=F/zz; g=np.exp(-(((xx-cx)/(1.5*k))**2+((yy-cy)/(1.1*k))**2)); a+=g[...,None]*np.array([70,48,20])
# a small ordered dither and few levels per colour, like the other plates
B=np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])/16-.5; q=11.; a=np.round((a+B[(yy%4).astype(int),(xx%4).astype(int)][...,None]*q*.8)/q)*q
Image.fromarray(np.clip(a,0,255).astype('uint8')).resize((1920,1080),Image.NEAREST).save(sys.argv[1],quality=88,method=6)
