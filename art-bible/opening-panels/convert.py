import sys, numpy as np
sys.path.insert(0,'/tmp/tools')
from pix import PAL, oklab
from PIL import Image, ImageFilter
P=np.array([[int(h[i:i+2],16) for i in (0,2,4)] for h in PAL],float); PL=oklab(P)
SRC='/mnt/user-data/uploads/4279f54d-A6CD381A-F60B-4088-85DB-62E6D2C44CDA.png'
XS=[(1,417),(420,834),(837,1253)]; YS=[(6,382),(384,800),(802,1253)]
def conv(img,w):
    h=round(img.height*w/img.width)
    small=np.array(img.resize((w,h),Image.BOX if img.width%w==0 else Image.LANCZOS),float)
    L=oklab(small.reshape(-1,3))
    out=np.empty(len(L),int)
    for i in range(0,len(L),20000):
        out[i:i+20000]=((L[i:i+20000,None,:]-PL[None])**2).sum(-1).argmin(1)
    idx=out.reshape(h,w)
    g=np.array(img.convert('L'))
    frac=np.array(Image.fromarray(((g<35)*255).astype(np.uint8)).resize((w,h),Image.BOX),float)/255
    idx[frac>0.5]=0
    return Image.fromarray(P[idx].astype(np.uint8))
if __name__=='__main__':
    im=Image.open(SRC).convert('RGB'); w=int(sys.argv[1]); out=sys.argv[2]
    n=0
    for y0,y1 in YS:
        for x0,x1 in XS:
            n+=1; c=im.crop((x0,y0,x0+416,y1)); conv(c,w).save(f'{out}/panel-{n}.png')
