# Cuts the bookseller's sheet, and gives him the proportions of the other characters: larger head, shorter and wider body.
import sys
from PIL import Image, ImageFilter
import numpy as np
SRC,OUT=sys.argv[1:3]; HEAD,BW=1.62,1.2
im=Image.open(SRC).convert('RGB'); W,H=im.size; u=H/2000
a=np.asarray(im).astype(int); r,g,b=a[...,0],a[...,1],a[...,2]
bg=(np.minimum(r,b)-g>45)&(g<70)&(r>70)
al=Image.fromarray(np.where(bg,0,255).astype('uint8')).filter(ImageFilter.MinFilter(3))
o=a.copy(); sp=(np.minimum(r,b)-g)>25; o[...,0]=np.where(sp,np.minimum(r,g+25),r); o[...,2]=np.where(sp,np.minimum(b,g+25),b)
rgba=Image.merge('RGBA',[*Image.fromarray(o.astype('uint8')).split(),al])
cols=[int(c*W) for c in(0,.25,.5,.74,1)]; rows=[int(c*H) for c in(0,.335,.66,1)]
k=192/(570*u); out=Image.new('RGBA',(384,800))
hard=lambda s:(s.putalpha(s.getchannel('A').point(lambda v:255 if v>120 else 0)),s)[1]
for d in range(4):
  for f in range(3):
    c=rgba.crop((cols[d],rows[f],cols[d+1],rows[f+1])); bb=c.getchannel('A').point(lambda v:255 if v>128 else 0).getbbox(); c=c.crop(bb)
    cut=int(119*u); m=np.asarray(c.getchannel('A'))>128
    hx=np.where(m[:int(100*u)].any(0))[0]; nx=np.where(m[int(108*u):int(116*u)].any(0))[0]
    x0,x1=hx.min(),hx.max()+1; neck=(nx.min()+nx.max())/2
    head=c.crop((x0,0,x1,cut)); body=c.crop((0,int(112*u),c.width,c.height))
    hw,hh=round(head.width*k*HEAD),round(head.height*k*HEAD); bh=192-hh+6; bw=round(body.width*k*BW)
    head=hard(head.resize((hw,hh),Image.LANCZOS)); body=hard(body.resize((bw,bh),Image.LANCZOS))
    cell=Image.new('RGBA',(128,200)); bx=round(64-neck*k*BW); cell.paste(body,(bx,199-bh),body)
    cell.alpha_composite(head,(round(64-(neck-x0)*k*HEAD) if d>1 else 64-hw//2,199-bh+6-hh)); out.paste(cell,(f*128,d*200))
out.save(OUT,lossless=True)
