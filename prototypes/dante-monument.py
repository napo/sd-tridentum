"""The monument to Dante drawn again by the author with an image generator, from a photograph by Niccolo Caranti (CC BY-SA),
put in the three pictures of the square, with the new head of Minos (`prototypes/minos-face.py`).
Working script: the folders are those of the day it was made."""
import numpy as np, scipy.ndimage as nd
from PIL import Image,ImageDraw
D='/tmp/dante-monumento-0101/';m=Image.open(D+'01-MONUMENTO-DANTE-FRONTALE.png').convert('RGB');a=np.asarray(m).astype(int)
k=1.778;poly=[(250,18),(285,20),(320,38),(365,45),(392,100),(385,185),(410,190),(412,240),(396,250),(400,340),(425,350),(430,385),(470,420),(468,490),(524,541),(524,553),(508,563),(508,604),(536,626),(537,646),(601,656),(604,722),(80,722),(84,658),(150,645),(150,630),(176,606),(176,563),(158,552),(160,543),(215,512),(210,410),(250,370),(262,345),(275,340),(278,260),(265,240),(262,190),(298,185),(282,100),(262,50)]
p=Image.new('L',m.size);ImageDraw.Draw(p).polygon([(x*k,y*k) for x,y in poly],fill=255);P=np.asarray(p)>0
r,g,b=[a[...,i] for i in range(3)];L=a.mean(2);Y,X=np.mgrid[0:1600,0:1200]
sky=(b>g+18)&(b>120)&(L>105)&~((r>b-4))
peach=(Y>880)&(Y<1180)&(L>150)&((X<290)|(X>905))&False
tree=(g>b+14)&(g>=r-25)&(((X<290)&(Y>740))|((X>900)&(Y>820)))
edge=(a[...,1]>a[...,0]-6)&(np.mgrid[0:1600,0:1200][0]>1000)&((np.mgrid[0:1600,0:1200][1]<345)|(np.mgrid[0:1600,0:1200][1]>862));M=P&~sky&~tree&~edge;M=nd.binary_closing(M,iterations=2)&P&~sky&~edge;M=nd.binary_opening(M,iterations=1);lab,n=nd.label(M);M=lab==np.argmax(np.bincount(lab.ravel())[1:])+1;M=nd.binary_fill_holes(nd.binary_opening(M,iterations=2)|(M&(np.mgrid[0:1600,0:1200][0]<1000)))
o=Image.fromarray(np.dstack([a,M*255]).astype('uint8'),'RGBA');o.save(D+'cut.png')
import importlib.util
f=Image.open('/tmp/mz/face.png');h=f.resize((int(f.width*.2205),int(f.height*.2205)),1);z=np.asarray(h).astype(float);z[...,:3]=np.clip(z[...,:3]*[.82,.9,1.0],0,255);h=Image.fromarray(z.astype('uint8'),'RGBA');o.alpha_composite(h,(558,785));o.save(D+'cut.png')
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
O='/tmp/mz/orig/';c=Image.open('/tmp/dante-monumento-0101/cut.png')
def go(name,dx,dy,k,grade):
    p=Image.open(O+name+'.webp').convert('RGB');X=lambda x:round(dx+x*k);Y=lambda y:round(dy+y*k)
    a0=np.asarray(p).astype(float);H,W0=a0.shape[:2];m=Image.new('L',p.size)
    OLD=[(1052,118),(1085,100),(1120,98),(1175,140),(1180,262),(1206,300),(1206,395),(1262,420),(1290,470),(1340,500),(1345,600),(1030,600),(1030,490),(1070,470),(1062,420),(1085,395),(1078,300),(1068,265),(1085,200),(1050,145)]
    ImageDraw.Draw(m).polygon([(X(x),Y(y)) for x,y in OLD],fill=255);ImageDraw.Draw(m).polygon([(X(x),Y(y)) for x,y in [(1028,122),(1090,122),(1090,190),(1028,185)]],fill=255);m=np.asarray(m.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(3))).astype(float)/255
    import scipy.ndimage as nd
    f=a0.copy()
    for y0,y1,sh,x0,x1 in((60,402,270,1036,1300),(402,610,350,1016,1204),(402,610,205,1200,1352)):
        ya,yb,xa,xb,d=Y(y0),Y(y1),X(x0),X(x1),round(sh*k);d=min(d,W0-xb-1);src=a0[ya:yb,xa+d:xb+d]
        if y0<300:
            l=nd.uniform_filter1d((a0[ya:yb,xa-10:xa]-src[:,:10]).mean(1),25,axis=0)[:,None];r=nd.uniform_filter1d((a0[ya:yb,xb:xb+10]-src[:,-10:]).mean(1),25,axis=0)[:,None];t=np.linspace(0,1,xb-xa)[None,:,None];src=src+l*(1-t)+r*t
        f[ya:yb,xa:xb]=src
    p=Image.fromarray(np.clip(a0*(1-m[...,None])+f*m[...,None],0,255).astype('uint8'))
    w=.413*k;q=c.resize((round(c.width*w),round(c.height*w)),Image.LANCZOS);a=np.asarray(q).astype(float);rgb=grade(a[...,:3],np.linspace(0,1,a.shape[0])[:,None,None],np.linspace(0,1,a.shape[1])[None,:,None]);q=Image.fromarray(np.dstack([np.clip(rgb,0,255),(a[...,3]>120)*255]).astype('uint8'),'RGBA')
    p2=p.convert('RGBA');p2.alpha_composite(q,(X(1218)-round(600*w),Y(628)-round(1283*w)));return p2.convert('RGB')
def night(a,v,h): L=a.mean(2,keepdims=True);return (a*.75+L*.25)*np.array([.60,.56,.84])+np.array([2,2,10])+np.array([74,34,-6])*np.clip((v-.72)/.28,0,1)*np.clip(1-h*1.5,0,1)*(.35+L/170)
def day(a,v,h): g=np.clip((a[...,:1]-a[...,2:])/30,0,1);return a*(np.array([1.16,1.2,1.05])*(1-g)+np.array([1.02,1.12,.92])*g)+5
for n,dx,dy,k,g in(('dante-night',0,0,1,night),('dante-door',0,-8,1,night),('dante',-1.5,-1.4,.9335,day)): go(n,dx,dy,k,g).save(f'/tmp/dante-monumento-0101/sq-{n}.png')

# the whole monument, for when Jamie looks up at it in the afternoon
import numpy as np
A='/home/claude/pushrepo/docs/assets/plates/';o=Image.open(D+'cut.png');m=Image.open(D+'01-MONUMENTO-DANTE-FRONTALE.png').convert('RGB');a=np.asarray(m).astype(float);r,g,b=[a[...,i] for i in range(3)];Y=np.mgrid[0:1600,0:1200][0]
al=np.asarray(o)[...,3]>0;sky=~al&(Y<1180)&(((b>g+12)&(a.mean(2)>112))|((a.min(2)>120)&(r>g-5)&(Y>500)));t=np.clip(Y/1180,0,1)[...,None];base=np.array([44,134,244])*(1-t)+np.array([150,212,250])*t;ex=np.clip((a.mean(2)-(150+45*np.clip((Y-700)/300,0,1)))/70,0,1)[...,None]
f=a*np.array([1.05,1.12,.94]);f[al]=day(np.asarray(o).astype(float)[...,:3],0,0)[al];f[sky]=(base*(1-ex)+np.array([250,252,255])*ex)[sky];Image.fromarray(np.clip(f,0,255).astype('uint8')).save(A+'dante-monument.webp',quality=92,method=6)
for n,to in(('dante-night','dante-night'),('dante-door','dante-door'),('dante','road/dante')): Image.open(D+f'sq-{n}.png').save(A+to+'.webp',quality=93,method=6)
