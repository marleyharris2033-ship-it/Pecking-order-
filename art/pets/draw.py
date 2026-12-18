from PIL import Image, ImageDraw
import math
PAL=['120e21','20142d','301832','372943','2a1838','493055','53435d','736985','987289','565689','969acc','a99bc0','c2bbe2','c8caeb','784344','af7557','dcb39d','e3967e','fff3d8','ee9b30','ef843e','ffb632','eeba62','ffe593','efe345','601938','6e203e','a62a4f','c45169','ea5058','bd5135','ad6086','dc779d','ff999c','46c7ac','9658b9','173d33','2b6b45','4fa04a','9bd34e','1d2447','2c4f7a','5fd3e8','3d2433','6b3f2f','9c6a43','3b1f5c','5a2e6e','6a3a9a','7d4596','c48ce0','f2d0f5']
def C(h):return tuple(int(h[i:i+2],16) for i in (0,2,4))+(255,)
INK=C('301832')
def new():
    im=Image.new('RGBA',(32,32),(0,0,0,0));return im,ImageDraw.Draw(im)
def outline(im):
    px=im.load();w,h=im.size;add=[]
    for y in range(h):
        for x in range(w):
            if px[x,y][3]==0 and any(0<=x+dx<w and 0<=y+dy<h and px[x+dx,y+dy][3] and px[x+dx,y+dy]!=INK for dx,dy in((1,0),(-1,0),(0,1),(0,-1))):add.append((x,y))
    for p in add:px[p]=INK
def eye(d,x,y,r=2,look=(0,0)):
    d.ellipse([x-r-1,y-r-1,x+r+1,y+r+1],fill=C('ee9b30'))
    d.ellipse([x-r,y-r,x+r,y+r],fill=C('ffe593'))
    d.point((x+look[0],y+look[1]),fill=C('120e21'))
def seg(d,pts,r,base,light,dark):
    # chain of circles = segmented worm body
    for i,(x,y) in enumerate(pts):
        d.ellipse([x-r,y-r,x+r,y+r],fill=C(base))
    for i,(x,y) in enumerate(pts):
        d.point((x-1,y-r+1),fill=C(light))
        if i%2==0:d.line([x-r+1,y+r-1,x+r-1,y+r-1],fill=C(dark))
def worm_a():
    im,d=new();pts=[(22,27),(18,27),(14,26),(11,23),(11,19),(13,15),(16,12)]
    seg(d,pts,3,'ff999c','fff3d8','dc779d');d.ellipse([13,5,22,13],fill=C('ff999c'));d.line([15,12,20,12],fill=C('dc779d'))
    eye(d,15,8,1,(0,0));eye(d,20,8,1,(0,0));d.line([16,11,19,11],fill=C('a62a4f'));d.point((17,12),fill=C('fff3d8'))
    outline(im);return im
def worm_b():
    im,d=new()
    for (x0,y0,x1,y1) in [(6,22,26,29),(8,18,24,25),(11,15,21,21)]:
        d.ellipse([x0,y0,x1,y1],fill=C('fff3d8'));d.arc([x0,y0,x1,y1],20,160,fill=C('dcb39d'))
    d.ellipse([11,6,21,16],fill=C('fff3d8'));d.line([13,15,19,15],fill=C('dcb39d'))
    eye(d,13,10,2,(1,0));eye(d,19,10,2,(-1,0));d.rectangle([15,14,17,14],fill=C('a62a4f'))
    d.point((14,5),fill=C('ea5058'));d.point((18,5),fill=C('ea5058'))
    outline(im);return im
def worm_c():
    im,d=new();pts=[(4,27),(7,26),(10,23),(13,20),(16,19),(19,20),(22,23),(25,26)]
    seg(d,pts,2,'f2d0f5','fff3d8','c48ce0');d.ellipse([22,22,30,29],fill=C('f2d0f5'))
    eye(d,25,25,1,(1,0));eye(d,28,24,1,(1,0));d.line([26,28,29,28],fill=C('a62a4f'))
    outline(im);return im
def wings(d,x,y,flip=1):
    d.ellipse([x-7,y-8,x,y-1],fill=C('c8caeb'));d.ellipse([x,y-9,x+8,y-1],fill=C('c2bbe2'));d.line([x-5,y-5,x-1,y-2],fill=C('969acc'));d.line([x+2,y-3,x+6,y-6],fill=C('969acc'))
def fly_a():
    im,d=new();wings(d,15,15)
    d.ellipse([8,13,22,24],fill=C('493055'));d.ellipse([6,15,13,22],fill=C('ee9b30'))
    for x in (11,14,17,20):d.line([x,14,x,23],fill=C('736985'))
    d.ellipse([18,14,26,22],fill=C('53435d'));eye(d,24,17,2,(1,0));d.line([26,21,28,23],fill=C('120e21'))
    for x in (12,16,20):d.line([x,24,x-1,27],fill=C('120e21'))
    outline(im);return im
def fly_b():
    im,d=new();d.ellipse([2,6,13,14],fill=C('c8caeb'));d.ellipse([18,6,29,14],fill=C('c2bbe2'))
    d.ellipse([8,10,23,26],fill=C('6b3f2f'));d.ellipse([10,18,21,26],fill=C('9c6a43'))
    for y in (20,23):d.line([11,y,20,y],fill=C('3d2433'))
    eye(d,12,13,3,(1,1));eye(d,19,13,3,(-1,1));d.line([15,17,16,19],fill=C('120e21'))
    for x,dx in((9,-2),(22,2)):d.line([x,22,x+dx,26],fill=C('120e21'))
    outline(im);return im
def fly_c():
    im,d=new();wings(d,16,14)
    pts=[(8,22),(11,21),(14,20),(17,20),(20,20)]
    seg(d,pts,3,'9bd34e','ffe593','4fa04a');d.ellipse([19,15,27,23],fill=C('4fa04a'))
    eye(d,22,18,2,(1,0));eye(d,26,18,1,(0,0));d.line([24,22,26,22],fill=C('173d33'))
    for x in (10,14,18):d.line([x,24,x,26],fill=C('120e21'))
    outline(im);return im
def check(im,name):
    px=im.load();pal=set(C(p) for p in PAL);off=0;soft=0;orph=0
    for y in range(32):
        for x in range(32):
            p=px[x,y]
            if p[3]==0:continue
            if p[3]!=255:soft+=1
            if p not in pal:off+=1
            if not any(0<=x+dx<32 and 0<=y+dy<32 and px[x+dx,y+dy]==p for dx,dy in((1,0),(-1,0),(0,1),(0,-1),(1,1),(-1,-1),(1,-1),(-1,1))):orph+=1
    print(name,'off-palette',off,'soft-alpha',soft,'single pixels',orph)
D=[('worm A',worm_a),('worm B',worm_b),('worm C',worm_c),('fly A',fly_a),('fly B',fly_b),('fly C',fly_c)]
sheet=Image.new('RGBA',(3*272+16,2*272+16),C('4fa04a'))
for i,(n,f) in enumerate(D):
    im=f();check(im,n);im.save('/tmp/art/'+n.replace(' ','_')+'.png')
    big=im.resize((256,256),Image.NEAREST);sheet.alpha_composite(big,(16+(i%3)*272,16+(i//3)*272))
sheet.save('/tmp/art/drafts.png')
