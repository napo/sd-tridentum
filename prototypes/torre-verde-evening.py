# The evening version of docs/assets/torre-verde.webp, for the way to the bookshop in chapter 3.
from PIL import Image
import numpy as np
a=np.asarray(Image.open('docs/assets/torre-verde.webp').convert('RGB')).astype(float)/255
h,w=a.shape[:2]; y=np.linspace(0,1,h)[:,None]; r,g,b=a[...,0],a[...,1],a[...,2]
sky=np.clip((b-r)*4+(np.minimum(np.minimum(r,g),b)-.72)*4,0,1)*np.clip((.72-y)*12,0,1)   # blue, or white clouds
t=np.array([.60,.44,.80]); out=(a**1.25)*t
dusk=np.stack([.20+.62*y**1.3,.13+.30*y**1.5,.40+.12*y],-1)
dusk=np.broadcast_to(dusk,a.shape)*(.72+.5*a.mean(-1,keepdims=True))
out=out*(1-sky[...,None])+dusk*sky[...,None]
yy,xx=np.mgrid[0:h,0:w]
for cx,cy,rad,s in ((958,430,230,.55),(1035,915,150,.5),(1030,780,110,.35)):   # the street lamp, two lit windows
    out+=(np.exp(-((xx-cx)**2+(yy-cy)**2)/(2*(rad/2)**2))*s)[...,None]*np.array([1,.62,.25])*(.25+a)
Image.fromarray((np.clip(out,0,1)*255).astype('uint8')).save('docs/assets/plates/torre-verde-evening.webp',quality=86,method=6)
