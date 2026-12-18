import sys;sys.path.insert(0,'/tmp/art')
from PIL import Image, ImageDraw
import math
exec(open('/tmp/art/draw.py').read().split("D=[('worm A'")[0])
def eye2(d,x,y,r,look=(0,0),mode='open'):
    d.ellipse([x-r-1,y-r-1,x+r+1,y+r+1],fill=C('ee9b30'))
    if mode=='shut':d.line([x-r,y,x+r,y],fill=C('120e21'));return
    d.ellipse([x-r,y-r,x+r,y+r],fill=C('ffe593'))
    if mode=='x':d.point((x-1,y-1),fill=C('120e21'));d.point((x+1,y+1),fill=C('120e21'));d.point((x+1,y-1),fill=C('120e21'));d.point((x-1,y+1),fill=C('120e21'));d.point((x,y),fill=C('120e21'))
    else:d.point((x+look[0],y+look[1]),fill=C('120e21'))
def worm(hx=0,hy=0,sway=0,squash=0,mouth=0,eyes='open',flat=0,tint=None):
    im,d=new()
    base=[(22,27),(18,27),(14,26),(11,23),(11,19),(13,15),(16,12)]
    pts=[]
    for i,(x,y) in enumerate(base):
        k=i/6.0
        x2=x+round(sway*k*k)+round(hx*k); y2=y+round(hy*k)+round(squash*k)
        if flat: # collapse toward the ground, stretching left
            y2=round(y+(27-y)*flat); x2=round(x-(i*2.2)*flat+4*flat)
        pts.append((x2,y2))
    seg(d,pts,3,'ff999c','fff3d8','dc779d')
    X,Y=pts[-1];X+=1;Y-=3
    if flat>0.99:Y=25
    d.ellipse([X-4,Y-4,X+5,Y+4],fill=C('ff999c'))
    eye2(d,X-2,Y-1,1,(0,0),eyes);eye2(d,X+3,Y-1,1,(0,0),eyes)
    if mouth:
        d.rectangle([X-1,Y+2,X+2,Y+2+mouth],fill=C('a62a4f'));d.point((X-1,Y+2),fill=C('fff3d8'));d.point((X+2,Y+2),fill=C('fff3d8'))
    else:
        d.line([X-1,Y+2,X+2,Y+2],fill=C('a62a4f'));d.point((X,Y+3),fill=C('fff3d8'))
    outline(im);return im
def fly(bob=0,wing=0,dx=0,eyes='open',mouth=0,dead=0,tilt=0):
    im,d=new();oy=bob
    if dead:
        # on its back on the floor, legs up, wings flat
        d.ellipse([2,24,12,29],fill=C('c8caeb'));d.ellipse([19,24,29,29],fill=C('c2bbe2'))
        d.ellipse([8,15,23,29],fill=C('6b3f2f'));d.ellipse([10,15,21,22],fill=C('9c6a43'))
        for y in (17,20):d.line([11,y,20,y],fill=C('3d2433'))
        eye2(d,12,26,3,mode='x');eye2(d,19,26,3,mode='x')
        for x,ddx in((11,-2),(15,0),(20,2)):d.line([x,15,x+ddx,11],fill=C('120e21'))
        outline(im);return im
    wy=[0,-3,2][wing]
    d.ellipse([2+dx,6+oy+wy,13+dx,14+oy+max(0,wy)],fill=C('c8caeb'));d.ellipse([18+dx,6+oy+wy,29+dx,14+oy+max(0,wy)],fill=C('c2bbe2'))
    d.line([5+dx,10+oy+wy,10+dx,12+oy],fill=C('969acc'));d.line([21+dx,12+oy,26+dx,10+oy+wy],fill=C('969acc'))
    d.ellipse([8+dx,10+oy,23+dx,26+oy],fill=C('6b3f2f'));d.ellipse([10+dx,18+oy,21+dx,26+oy],fill=C('9c6a43'))
    for y in (20,23):d.line([11+dx,y+oy,20+dx,y+oy],fill=C('3d2433'))
    eye2(d,12+dx,13+oy+tilt,3,(1,1),eyes);eye2(d,19+dx,13+oy-tilt,3,(-1,1),eyes)
    if mouth:d.rectangle([14+dx,17+oy,17+dx,17+oy+mouth],fill=C('a62a4f'));d.line([15+dx,18+oy+mouth,16+dx,20+oy+mouth],fill=C('120e21'))
    else:d.line([15+dx,17+oy,16+dx,19+oy],fill=C('120e21'))
    for x,ddx in((9,-2),(22,2)):d.line([x+dx,22+oy,x+dx+ddx,26+oy],fill=C('120e21'))
    outline(im);return im
W=[ # rows: idle, move, attack, special, hurt, faint
 [worm(),worm(sway=1),worm(sway=1,hy=1),worm(),worm(sway=-1),worm(sway=-1,hy=1)],
 [worm(squash=2),worm(squash=3,hx=1),worm(squash=1),worm(hy=-1),worm(hy=-1,hx=1),worm()],
 [worm(hx=-2,hy=-1),worm(hx=-3,hy=-1,mouth=1),worm(hx=5,hy=3,mouth=3),worm(hx=6,hy=4,mouth=3),worm(hx=2,hy=1,mouth=1),worm()],
 [worm(hy=-2),worm(hy=-3,mouth=2),worm(hy=-3,mouth=3,sway=1),worm(hy=-3,mouth=3,sway=-1),worm(hy=-1,mouth=1),worm()],
 [worm(hx=-3,eyes='shut'),worm(hx=-5,hy=1,eyes='shut',mouth=2),worm(hx=-4,eyes='shut',mouth=1),worm(hx=-2,eyes='shut'),worm(hx=-1),worm()],
 [worm(eyes='shut',hx=-2),worm(eyes='shut',flat=.3),worm(eyes='x',flat=.55),worm(eyes='x',flat=.8),worm(eyes='x',flat=1),worm(eyes='x',flat=1)],
]
F=[
 [fly(0,0),fly(-1,1),fly(-1,2),fly(0,0),fly(1,1),fly(1,2)],
 [fly(-1,1),fly(-2,2),fly(-1,1),fly(0,2),fly(1,1),fly(0,2)],
 [fly(-2,1,-2),fly(-3,2,-2,mouth=1),fly(1,1,2,mouth=3),fly(3,2,2,mouth=3),fly(1,1,1,mouth=1),fly(0,0)],
 [fly(-2,1),fly(-3,2,mouth=2),fly(-3,1,mouth=3),fly(-3,2,mouth=3),fly(-1,1,mouth=1),fly(0,0)],
 [fly(0,2,-2,eyes='shut',tilt=1),fly(1,1,-2,eyes='shut',tilt=1,mouth=2),fly(1,2,-2,eyes='shut',tilt=-1),fly(0,1,-2,eyes='shut'),fly(0,2,-1),fly(0,0)],
 [fly(1,2,eyes='shut'),fly(3,2,eyes='x',tilt=1),fly(4,2,eyes='x',tilt=-1),fly(dead=1),fly(dead=1),fly(dead=1)],
]
pal=set(C(p) for p in PAL)
def sheet(rows,name,lift):
    sh=Image.new('RGBA',(384,384),(0,0,0,0));bad=0
    for r,row in enumerate(rows):
        for f,im in enumerate(row):
            for p in im.getdata() if False else list(im.get_flattened_data() if hasattr(im,'get_flattened_data') else im.getdata()):
                if p[3] and (p[3]!=255 or p not in pal):bad+=1
            bb=im.getbbox();bottom=bb[3]
            # feet row 56: worm sits on the floor; fly hovers (lift) unless dead
            oy=57-31-(lift if not (r==5 and f>=3) else 0)
            sh.alpha_composite(im,(f*64+16,r*64+oy))
    sh.save('/tmp/art/%s.png'%name);print(name,'bad pixels',bad)
    prev=Image.new('RGBA',(384*3,384*3),C('4fa04a'));prev.alpha_composite(sh.resize((384*3,384*3),Image.NEAREST));prev.save('/tmp/art/%s_preview.png'%name)
sheet(W,'Tapeworm',0);sheet(F,'Botfly',5)
