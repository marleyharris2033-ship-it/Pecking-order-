/* Reign of Error menus: War room, Gate, Records and Gene lab.
   Art, palette, layout and the 8px Press Start 2P glyphs come from Marley's menu kit (art/menus).
   index.html calls reignMenus(G) with the game's state and functions and gets back menuScreen(room). */
window.reignMenus=function(G){
const glyph={" ":[0,0,0,0,0,0,0,0],"!":[28,28,28,12,12,0,12,0],"\"":[54,54,54,0,0,0,0,0],"#":[54,127,54,54,54,127,54,0],"$":[8,62,11,62,104,63,8,0],"%":[70,37,19,8,100,82,49,0],"&":[14,27,27,14,91,51,126,0],"'":[12,12,12,0,0,0,0,0],"(":[48,24,12,12,12,24,48,0],")":[6,12,24,24,24,12,6,0],"*":[0,54,28,127,28,54,0,0],"+":[0,24,24,126,24,24,0,0],",":[0,0,0,0,0,12,12,6],"-":[0,0,0,126,0,0,0,0],".":[0,0,0,0,0,12,12,0],"/":[64,32,16,8,4,2,1,0],"0":[28,50,99,99,99,38,28,0],"1":[24,28,24,24,24,24,126,0],"2":[62,99,112,60,30,7,127,0],"3":[126,48,24,60,96,99,62,0],"4":[56,60,54,51,127,48,48,0],"5":[63,3,63,96,96,99,62,0],"6":[60,6,3,63,99,99,62,0],"7":[127,99,48,24,12,12,12,0],"8":[30,35,39,30,121,97,62,0],"9":[62,99,99,126,96,48,30,0],":":[0,12,12,0,12,12,0,0],";":[0,12,12,0,12,12,6,0],"<":[48,24,12,6,12,24,48,0],"=":[0,0,127,0,127,0,0,0],">":[6,12,24,48,24,12,6,0],"?":[62,127,99,48,28,0,28,0],"@":[62,65,93,85,125,1,62,0],"A":[28,54,99,99,127,99,99,0],"B":[63,99,99,63,99,99,63,0],"C":[60,102,3,3,3,102,60,0],"D":[31,51,99,99,99,51,31,0],"E":[127,3,3,63,3,3,127,0],"F":[127,3,3,63,3,3,3,0],"G":[124,6,3,115,99,102,124,0],"H":[99,99,99,127,99,99,99,0],"I":[126,24,24,24,24,24,126,0],"J":[96,96,96,96,96,99,62,0],"K":[99,51,27,15,31,59,115,0],"L":[6,6,6,6,6,6,126,0],"M":[99,119,127,107,107,99,99,0],"N":[99,103,111,123,115,99,99,0],"O":[62,99,99,99,99,99,62,0],"P":[63,99,99,99,63,3,3,0],"Q":[62,99,99,99,123,51,94,0],"R":[63,99,99,115,31,59,115,0],"S":[62,99,3,62,96,99,62,0],"T":[126,24,24,24,24,24,24,0],"U":[99,99,99,99,99,99,62,0],"V":[99,99,99,119,62,28,8,0],"W":[107,107,107,107,127,119,34,0],"X":[99,99,54,28,54,99,99,0],"Y":[102,102,102,60,24,24,24,0],"Z":[127,112,56,28,14,7,127,0],"[":[60,12,12,12,12,12,60,0],"\\":[1,2,4,8,16,32,64,0],"]":[30,24,24,24,24,24,30,0],"^":[28,54,0,0,0,0,0,0],"_":[0,0,0,0,0,0,0,127],"`":[8,16,0,0,0,0,0,0],"a":[0,0,62,96,126,99,126,0],"b":[3,3,63,99,99,99,62,0],"c":[0,0,126,3,3,3,126,0],"d":[96,96,126,99,99,99,126,0],"e":[0,0,62,99,127,3,62,0],"f":[112,24,126,24,24,24,24,0],"g":[0,0,126,99,99,126,96,62],"h":[3,3,63,99,99,99,99,0],"i":[24,0,28,24,24,24,126,0],"j":[48,0,56,48,48,48,48,30],"k":[3,3,99,51,31,51,99,0],"l":[28,24,24,24,24,24,126,0],"m":[0,0,63,109,109,109,109,0],"n":[0,0,63,99,99,99,99,0],"o":[0,0,62,99,99,99,62,0],"p":[0,0,63,99,99,63,3,3],"q":[0,0,126,99,99,126,96,96],"r":[0,0,118,14,6,6,6,0],"s":[0,0,62,3,62,96,63,0],"t":[24,24,126,24,24,24,24,0],"u":[0,0,99,99,99,99,126,0],"v":[0,0,102,102,102,60,24,0],"w":[0,0,107,107,107,107,54,0],"x":[0,0,99,54,28,54,99,0],"y":[0,0,99,99,99,126,96,62],"z":[0,0,127,56,28,14,127,0],"{":[48,24,24,12,24,24,48,0],"|":[24,24,24,24,24,24,24,0],"}":[6,12,12,24,12,12,6,0],"~":[0,0,14,93,56,0,0,0],"\u00a3":[60,102,6,63,6,6,127,0]};
const palette=["#120e21", "#20142d", "#301832", "#372943", "#2a1838", "#493055", "#53435d", "#736985", "#987289", "#565689", "#969acc", "#a99bc0", "#c2bbe2", "#c8caeb", "#784344", "#af7557", "#dcb39d", "#e3967e", "#fff3d8", "#ee9b30", "#ef843e", "#ffb632", "#eeba62", "#ffe593", "#efe345", "#601938", "#6e203e", "#a62a4f", "#c45169", "#ea5058", "#bd5135", "#ad6086", "#dc779d", "#ff999c", "#46c7ac", "#9658b9", "#173d33", "#2b6b45", "#4fa04a", "#9bd34e", "#1d2447", "#2c4f7a", "#5fd3e8", "#3d2433", "#6b3f2f", "#9c6a43", "#3b1f5c", "#5a2e6e", "#6a3a9a", "#7d4596", "#c48ce0", "#f2d0f5"];

const {CL,TR,baseStats,lookOf,inKennel,breedOdds,ensureDen,ensureOffers,saveBank,header,scr,homeScreen,animalSheet,beginRun,onyxSays,$}=G
const [night,plum,ink,shade,deep,metal,slate,grey,mauve,indigo,blue,lilac,pale,ice,brown,tan,paper,salmon,cream,ochre,orange,gold,trim,lemon,yellow,wine,ox,ruby,rose,danger,rust,berry,pink,blush,teal,purple,pine,leaf,grass,lime,navy,ocean,cyan,darkwood,wood,oak,violet,grape,iris,orchid,lavender,light]=palette
const W=224,H=354,TRAP_H=360,round=Math.round,floor=Math.floor,sin=Math.sin
let g=null,K=1
const HR=()=>room===1||room===2?TRAP_H:H

/* Drawing helpers, from the kit's scenes.js */
function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(round(x),round(y),round(w),round(h))}
function line(x,y,X,Y,c,w=1){const n=Math.max(1,Math.ceil(Math.max(Math.abs(X-x),Math.abs(Y-y))));for(let j=0;j<=n;j++)rect(x+(X-x)*j/n,y+(Y-y)*j/n,w,w,c)}
function ellipse(x,y,w,h,c){for(let j=-h;j<=h;j++){const a=round(w*Math.sqrt(1-(j/h)**2));rect(x-a,y+j,a*2+1,1,c)}}
function box(x,y,w,h,c,l=c,s=c,edge=ink){rect(x-1,y-1,w+2,h+2,edge);rect(x,y,w,h,c);rect(x,y,w,1,l);rect(x,y,1,h,l);rect(x+w-1,y,1,h,s);rect(x,y+h-1,w,1,s)}
function spark(x,y,n,c){if(n<1)return;rect(x,y-n,1,2*n+1,c);rect(x-n,y,2*n+1,1,c);if(n>2)rect(x-1,y-1,3,3,cream)}
function txt(str,x,y,c=cream,z=1,align=0){str=String(str);x-=str.length*4*z*align;for(const ch of str){const bits=glyph[ch]||glyph['?'];bits.forEach((row,j)=>{for(let i=0;i<8;i++)if(row&(1<<i))rect(x+i*z,y+j*z,z,z,c)});x+=8*z}}
/* Cut text to fit a width in pixels (8 px per character). */
function fit(str,px){str=String(str);const n=floor(px/8);return str.length<=n?str:str.slice(0,Math.max(1,n-1)).trimEnd()+'.'}

/* Animated rooms: Marley's pre-drawn loops, 12 columns of 224x160 frames. Stills for reduced motion. */
const ROOMS=[['WAR ROOM','War-room',72],['STRAY TRAP','Gate',120],['RECORDS','Records',144],['GENE LAB','Gene-lab',120]]
const TABS=['Squad','Gate','Files','Lab']
const ART=ROOMS.map(([,n,frames])=>{const loop=new Image(),still=new Image();loop.src='art/menus/'+n+'-loop.png';still.src='art/menus/'+n+'-background.png';return{loop,still,frames}})
const CLS_COL={brawler:ruby,slinger:ocean,stalker:purple,quack:leaf}
const CLS_KEYS=['brawler','slinger','stalker','quack']

let room=0,tick=0,buttons=[],still=false
const S={page:0,on:null,gate:0,joined:null,file:0,par:[0,1],report:false,msg:null}

function sheetFrame(a,t){return floor(t/2)%6}
/* Short species label: the species for pure animals, Hybrid for the rest. */
function spName(a){const t=TR(a);return t.pure&&t.sp?t.sp[0].toUpperCase()+t.sp.slice(1):'Hybrid'}
/* Draw an animal's idle animation with its feet at (cx, footY). */
function drawAnimal(a,cx,footY,scale,t){
 const L=lookOf(a);if(!L||!L.img)return
 const m=L.m,f=sheetFrame(a,t),k=L.flock?scale/2:scale
 g.imageSmoothingEnabled=false
 g.drawImage(L.img,f*m.w,0,m.w,m.h,round(cx-m.cx*k),round(footY-m.gy*k),m.w*k,m.h*k)
}
function shadow(cx,y,w){g.globalAlpha=.45;ellipse(cx,y,w,2,ink);g.globalAlpha=1}

function panel(x,y,w,h){rect(x-1,y-1,w+2,h+2,ink);rect(x,y,w,h,trim);rect(x+1,y+1,w-2,h-2,plum)}
function hit(x,y,w,h,fn){buttons.push({x,y,w,h,fn})}
function button(x,y,w,h,label,fn,active=true){
 panel(x,y,w,h)
 if(active){rect(x+2,y+2,w-4,h-4,gold);rect(x+2,y+2,w-4,2,lemon);rect(x+2,y+h-5,w-4,3,orange)}
 txt(label,x+w/2,y+(h-8)/2,active?plum:lilac,1,1)
 if(fn)hit(x,y,w,h,fn)
}
function arrow(x,y,d,fn){for(let i=0;i<6;i++)rect(x+(i-3)*d,y+i-5,2,11-i*2,gold);hit(x-14,y-13,28,26,fn)}
function stars(n,x,y){for(let i=0;i<n;i++){const u=x-i*9;rect(u-1,y-3,3,7,gold);rect(u-3,y-1,7,3,gold);rect(u,y,1,1,lemon)}}

function helmBar(){
 rect(0,0,W,24,plum);rect(0,23,W,1,trim)
 for(let i=0;i<5;i++)rect(10+i,12-i,1,1+i*2,gold)
 txt('BACK',18,8,cream);hit(0,0,60,24,()=>homeScreen())
 txt('DAY '+G.BANK.day,104,8,lilac,1,1)
 txt('£'+G.BANK.pounds,152,8,gold,1,1);txt(G.BANK.gm+' GM',216,8,teal,1,2)
}
function helm(){
 helmBar()
 rect(0,160,W,194,night);rect(0,161,W,2,oak);rect(0,164,W,1,trim)
 for(const d of [-1,1]){const x=112+79*d;for(let i=0;i<19;i++)rect(x+(i-9)*d,157+floor(Math.abs(i-9)*.35),2,22,wine);rect(x-5,160,10,15,ruby)}
 panel(38,150,148,29);txt(ROOMS[room][0],112,158,gold,2,1)
 for(const x of [24,200]){ellipse(x,164,6,6,ink);ellipse(x,164,4,4,oak);spark(x,164,3,trim)}
}
function navigation(){
 rect(0,354,W,46,plum);rect(0,354,W,1,trim)
 for(let i=0;i<4;i++){
  const x=28+56*i,y=372,c=i===room?gold:lilac
  if(i===room){rect(x-27,355,54,45,shade);rect(x-27,355,54,3,c)}
  if(i===0){for(const d of [-1,1]){line(x-d*6,y-7,x+d*5,y+4,c,2);line(x+d*6,y+1,x+d*2,y+5,orange,2);line(x+d*5,y+4,x+d*7,y+6,oak,2)}}
  if(i===1){for(let n=-2;n<=2;n++)rect(x+n*4-1,y-5,3,12,c);rect(x-9,y-3,19,2,grey);rect(x-9,y+3,19,2,grey);rect(x-9,y-7,3,2,c);rect(x+7,y-7,3,2,c)}
  if(i===2){rect(x-8,y-6,8,4,c);rect(x-8,y-4,17,11,c);rect(x-6,y-2,13,2,plum);rect(x-7,y+1,15,5,i===room?ochre:grey)}
  if(i===3){box(x-3,y-7,7,7,c,c,c);rect(x-1,y-6,3,6,plum);for(let j=0;j<8;j++)rect(x-3-j*.65,y-1+j,7+j*1.3,1,j<3?c:teal);rect(x-1,y+3,2,2,cream)}
  txt(TABS[i],x,385,i===room?gold:cream,1,1)
  hit(x-28,355,56,45,()=>{room=i;S.report=false;S.msg=null})
 }
}

/* ---- War room: pick the squad ---- */
function squadPool(){return G.BANK.den.filter(a=>a.runs<3&&!inKennel(a))}
function squadUI(){
 const pool=squadPool()
 if(!S.on||S.on.some(n=>!pool.find(a=>a.name===n)))S.on=pool.slice(0,4).map(a=>a.name)
 const isOn=a=>S.on.includes(a.name)
 const pages=Math.max(1,Math.ceil(pool.length/4));S.page=Math.min(S.page,pages-1)
 if(pages>1){arrow(18,194,-1,()=>S.page=(S.page+pages-1)%pages);arrow(130,194,1,()=>S.page=(S.page+1)%pages);txt((S.page*4+1)+'-'+Math.min(pool.length,S.page*4+4)+' OF '+pool.length,74,190,cream,1,1)}
 else txt('FIELD TEAM',10,190,cream)
 txt(S.on.length+' / 4',214,190,teal,1,2)
 pool.slice(S.page*4,S.page*4+4).forEach((a,i)=>{
  const x=9+i%2*106,y=209+floor(i/2)*49
  panel(x,y,100,42);rect(x+1,y+1,4,40,CLS_COL[a.cls]||grey)
  txt(fit(a.name,64),x+11,y+9,cream);txt(fit(CL[a.cls].n,64),x+11,y+25,lilac)
  box(x+78,y+8,12,12,night,slate,slate)
  if(isOn(a)){line(x+80,y+13,x+83,y+16,teal,2);line(x+83,y+16,x+88,y+10,teal,2)}
  if(a.runs)for(let r=0;r<a.runs;r++)rect(x+79+r*4,y+27,3,3,r?danger:orange)
  hit(x,y,100,42,()=>{if(isOn(a)){if(S.on.length>1)S.on=S.on.filter(n=>n!==a.name)}else if(S.on.length<4)S.on.push(a.name);else S.msg='SQUAD IS FULL'})
 })
 if(S.msg)txt(S.msg,112,304,danger,1,1)
 button(9,315,206,30,'START RUN',()=>{const sq=pool.filter(isOn);if(sq.length){stopMenu();beginRun(sq,false)}})
}
/* The squad stands in front of the map for the briefing. */
function squadScene(t){
 const pool=squadPool();if(!S.on)return
 const sq=pool.filter(a=>S.on.includes(a.name));const n=sq.length
 sq.forEach((a,i)=>{const cx=round(112+(i-(n-1)/2)*44);shadow(cx,141,13);drawAnimal(a,cx,142,1,t+i*3)})
}

/* ---- Stray trap: today's strays (Marley's Stray-Trap kit; replaces the old Gate) ----
   Layout in menu pixels: top bar 0-24, the square backdrop 24-248, the metal panel 248-360.
   Kit coordinates are for a 1254 px backdrop and a 1774 px panel; SC and PC convert them. */
const TRAP={bg:new Image(),panel:new Image(),sheet:new Image()}
TRAP.bg.src='art/menus/trap.png';TRAP.panel.src='art/menus/trap-panel.png';TRAP.sheet.src='art/menus/trap-shutters.png';TRAP.dim=new Image();TRAP.dim.src='art/menus/trap-dim.png'
const SC=224/1254,PC=224/1774,TY=24,PY=248
/* The trap art is one art pixel per game pixel, the same size as the animals' pixels. Bays sit on whole pixels. */
const BAYS=[30,88,147].map(x=>({x,y:TY+126,w:47,h:59}))
/* Sign bulbs in order round the board (clockwise from top left), then the lamp above each bay; backdrop pixels. */
const SIGN_BULBS=[[39,76],[56,64],[75,61],[93,59],[112,58],[130,59],[148,61],[166,64],[184,76],[179,89],[162,93],[143,91],[122,90],[96,90],[78,91],[61,93],[43,89]]
const BAY_LAMPS=[[54,110],[112,110],[170,110]]
/* What the sign says. FREE FOOD is Marley's; the rest are bait. Two short lines or one. */
const SIGNS=[['FREE FOOD'],['FREE FOOD','NO CATCH'],['FREE FOOD','NOT A TRAP'],['FREE KEBAB'],['FREE FOOD','ASK NO QUESTIONS'],['TOTALLY SAFE','FREE FOOD'],['FREE BIN JUICE'],['FREE FOOD','NO VETS INSIDE'],['ALL YOU CAN EAT','NO EXIT'],['FREE SAUSAGE','JUST WALK IN'],['FREE FOOD','IGNORE SCREAMS'],['FREE FOOD','TERMS APPLY'],['YOUR MUM IS HERE','AND FREE FOOD'],['FREE FOOD','OWNERS WELCOME']]
/* Each bay's shutter has its own frame: 0-17 closing, 17 shut, 18-36 opening, 36 open. */
const T={shut:[17,17,17],goal:[0,0,0],wait:[0,0,0],last:0,show:null,day:-1,born:0}
function trapEnter(){
 const open=!G.BANK.offers.taken&&(G.BANK.offers.list||[]).length>0
 T.show=open?G.BANK.offers.list.slice(0,3):null
 T.shut=[17,17,17];T.goal=[open?1:0,open?1:0,open?1:0];T.wait=[300,550,800];T.last=performance.now();T.born=T.last
 if(open)S.gate=Math.min(S.gate,T.show.length-1)
}
function trapBusy(){return room===1&&T.shut.some((f,i)=>T.goal[i]?f!==36:f!==17)}
function trapStep(){
 const now=performance.now(),dt=Math.min(200,now-T.last);T.last=now
 for(let i=0;i<3;i++){
  if(T.wait[i]>0){T.wait[i]-=dt;continue}
  const speed=T.goal[i]?30:60          // opens at the kit's 30 fps, slams shut twice as fast
  let f=T.shut[i]
  if(T.goal[i]){if(f===17)f=18;if(f<18)f=18+Math.round((17-f)*18/17);f=Math.min(36,f+dt*speed/1000)}
  else{if(f===36)f=0;if(f>=18)f=Math.round((36-f)*17/18);f=Math.min(17,f+dt*speed/1000)}
  T.shut[i]=f
 }
}
/* Pixel text at any size that lands on whole device pixels: z is menu pixels per glyph pixel. */
function ptxt(str,cx,y,c,z=1,shade=null){
 str=String(str);const snap=v=>Math.round(v*K)/K;z=Math.max(1,Math.round(z*K))/K
 const put=(ox,oy,col)=>{g.fillStyle=col;let x=snap(cx-str.length*4*z)+ox
  for(const ch of str){const bits=glyph[ch]||glyph['?'];for(let j=0;j<8;j++){const row=bits[j];if(row)for(let i=0;i<8;i++)if(row&(1<<i))g.fillRect(x+i*z,snap(y)+oy+j*z,z,z)}x+=8*z}}
 if(shade){put(z,z,shade);put(0,z,shade);put(z,0,shade)}
 put(0,0,c)
}
const fitz=(str,px)=>{const n=String(str).length*8;return n<=px?1:n*5/6<=px?5/6:n*2/3<=px?2/3:.5}
function gateUI(){
 trapStep()
 g.imageSmoothingEnabled=false
 rect(0,0,W,TRAP_H,night)
 if(TRAP.bg.complete&&TRAP.bg.naturalWidth)g.drawImage(TRAP.bg,0,TY,224,224)
 const offers=T.show||[],open=!G.BANK.offers.taken&&offers.length>0,t=still?0:tick
 /* lights: the sign bulbs chase round the board, the red beacon flashes, and each bay lamp is lit only while its shutter is up.
    trap-dim.png is the same backdrop with every light off; patches of it are stamped over the lights that are off. */
 if(TRAP.dim.complete&&TRAP.dim.naturalWidth){const beat=still?0:Math.floor(performance.now()/260),off=(x,y,w,h)=>g.drawImage(TRAP.dim,x,y,w,h,x,TY+y,w,h)
  SIGN_BULBS.forEach((p,i)=>{if(!still&&(i+beat)%3===0)off(p[0]-4,p[1]-4,9,9)})
  BAY_LAMPS.forEach((p,i)=>{if(T.shut[i]===17||(open&&i===S.gate&&!still&&beat%2))off(p[0]-4,p[1]-4,9,9)})
  if(!still&&Math.floor(performance.now()/420)%2)off(156,31,19,16)}
 /* the strays stand in their bays, behind the shutters */
 offers.forEach((a,i)=>{const b=BAYS[i];if(T.shut[i]===17)return
  g.save();g.beginPath();g.rect(b.x,b.y,b.w,b.h);g.clip()
  shadow(round(b.x+b.w/2),209,11);drawAnimal(a,round(b.x+b.w/2),209,1,t+i*4)
  if(open&&i!==S.gate){g.globalAlpha=.42;rect(b.x,b.y,b.w,b.h,night);g.globalAlpha=1}
  g.restore()})
 if(TRAP.sheet.complete&&TRAP.sheet.naturalWidth)BAYS.forEach((b,i)=>{const f=Math.floor(T.shut[i]);g.drawImage(TRAP.sheet,(f%6)*47,Math.floor(f/6)*59,47,59,b.x,b.y,b.w,b.h)})
 /* the chosen bay gets a gold frame and a lit lamp */
 if(open){const b=BAYS[S.gate],x=Math.round(b.x*K)/K,y=Math.round(b.y*K)/K,w=Math.round(b.w*K)/K,h=Math.round(b.h*K)/K,pulse=still?1:.7+.3*sin(tick*.5)
  g.globalAlpha=pulse;g.fillStyle=lemon;g.fillRect(x-1,y-1,w+2,1);g.fillRect(x-1,y+h,w+2,1);g.fillRect(x-1,y,1,h);g.fillRect(x+w,y,1,h)
  g.globalAlpha=1;g.fillStyle=gold;g.fillRect(x-2,y-2,w+4,1);g.fillRect(x-2,y+h+1,w+4,1);g.fillRect(x-2,y-1,1,h+2);g.fillRect(x+w+1,y-1,1,h+2)
  for(let k=0;k<3;k++)rect(round(b.x+b.w/2)-2+k*2,round(b.y+b.h)+4+k,6-k*4>0?6-k*4:2,1,gold)}
 if(open)BAYS.forEach((b,i)=>{if(i<offers.length)hit(b.x-4,b.y-14,b.w+8,b.h+40,()=>{S.gate=i})})
 /* the sign: FREE FOOD first, then a new lie every few seconds */
 const sign=SIGNS[still?0:Math.floor((performance.now()-T.born)/4200)%SIGNS.length],sy=TY+438*SC
 if(sign.length===1)ptxt(sign[0],112,sy-(sign[0].length>11?4:6),lemon,sign[0].length>11?1:1.5,ink)
 else{ptxt(sign[0],112,sy-10,lemon,1,ink);ptxt(sign[1],112,sy+1,cream,1,ink)}
 /* the metal panel under the trap, then the live labels on top of it */
 if(TRAP.panel.complete&&TRAP.panel.naturalWidth)g.drawImage(TRAP.panel,0,PY,224,112)
 const at=(v)=>PY+v*PC,nameY=at(155)-4,starY=at(263),lineY=at(357)-4,stripY=at(481)-4,btnY=at(680)-4
 const btn=(label,fn,live=true)=>{ptxt(label,112,btnY,live?plum:shade,fitz(label,170));if(!live){g.globalAlpha=.5;rect(169*PC,at(570),1437*PC,220*PC,night);g.globalAlpha=1}if(fn)hit(169*PC,at(570),1437*PC,220*PC,fn)}
 if(S.joined){const a=S.joined
  ptxt(a.name,112,nameY,cream,fitz(a.name,138));const n=a.star||1;stars(n,112+(n-1)*4.5,round(starY))
  ptxt('JOINED THE ARMY',112,lineY,teal,1);ptxt('YOU WORK FOR ME NOW. - '+G.CAT,112,stripY+1,gold,fitz('YOU WORK FOR ME NOW. - '+G.CAT,176))
  btn('OPEN THEIR FILE',()=>{S.file=Math.max(0,G.BANK.den.indexOf(a));S.joined=null;room=2});return}
 if(!open){
  ptxt('NO STRAYS TODAY',112,nameY,cream,1)
  ptxt("THE TRAP IS SHUT.",112,lineY-8,lilac,1);ptxt('TODAY\'S STRAY IS TAKEN',112,lineY+3,lilac,fitz('TODAY\'S STRAY IS TAKEN',150))
  ptxt('MORE STRAYS TOMORROW',112,stripY+1,gold,fitz('MORE STRAYS TOMORROW',176))
  btn('TO THE WAR ROOM',()=>room=0);return}
 const a=offers[S.gate],st=baseStats(a)
 ptxt(a.name,112,nameY,cream,fitz(a.name,138))
 {const n=a.star||1;stars(n,112+(n-1)*4.5,round(starY))}
 {const line=(a.hybrid?'Rare hybrid':TR(a).n)+' / '+CL[a.cls].n;ptxt(line,112,lineY,a.hybrid?orchid:gold,fitz(line,176))}
 ;[['HP',st.hp,395,teal],['ATK',st.atk,887,rose],['DEF',st.def,1379,blue]].forEach(([k,v,x,c])=>{const lab=k+' '+v,cx=x*PC,w=lab.length*8
  ptxt(k,cx-w/2+k.length*4,stripY+1,c,1);ptxt(String(v),cx+w/2-String(v).length*4,stripY+1,cream,1)})
 const can=G.BANK.gm>=a.cost
 btn(can?'RECRUIT  '+a.cost+' GM':'NEED '+a.cost+' GM',can?()=>{const i=S.gate
   G.BANK.gm-=a.cost;G.BANK.offers.taken=true;G.BANK.offers.list=[];delete a.cost;G.BANK.den.push(a);saveBank(G.BANK);header();S.joined=a
   T.goal=[0,0,0];T.wait=[700,700,700];T.wait[i]=0;T.last=performance.now()}:null,can)
}
function gateScene(){}

/* ---- Records: every animal's file ---- */
/* The rest home also takes unwanted animals off your hands (Marley): destroying one pays Genetic Material by its
   stars, 3 / 6 / 9. Retired animals have files here too so they can be destroyed. Two taps, because it is for good. */
const DESTROY_GM=[0,3,6,9]
/* What Onyx says over the body. {n} is the animal's name. Marley asked for these: unhinged. */
const EULOGY=[
 '{n} is now a fine paste. Science thanks them. I do not.',
 'Recycled. Like a yoghurt pot, but with more screaming.',
 'I have had hairballs with more potential than {n}.',
 'They were family. Well. They were protein.',
 'Do not look at me like that. You pressed the fucking button.',
 '{n} has gone to live on a farm. The farm is a blender.',
 'Squeezed for every drop. Mostly piss, as it turns out.',
 'A moment of silence. Done. Who is next?',
 'I will remember {n} always. Who? Exactly.',
 'Lovely. That is going straight into something with more legs.',
 'Tell the others it was quick. It was not fucking quick.',
 '{n} gave everything for the cause. Mainly because I took it.']
const wrap=(str,n)=>{const out=[];let line='';String(str).split(' ').forEach(w=>{if((line+' '+w).trim().length>n){out.push(line);line=w}else line=(line+' '+w).trim()});if(line)out.push(line);return out}
function eulogyUI(){const e=S.eulogy;if(!e||performance.now()>e.until){S.eulogy=null;return}
 panel(9,218,206,84);rect(15,225,3,70,danger);txt(G.CAT.toUpperCase(),25,226,gold)
 wrap(e.t,22).slice(0,5).forEach((l,i)=>txt(l,25,240+i*11,cream))
 txt('+'+e.gm+' GM',202,226,teal,1,2);hit(9,218,206,84,()=>{S.eulogy=null})}
const fileList=()=>G.BANK.den.concat(G.BANK.retired||[])
function destroyAnimal(a){
 const B=G.BANK;B.den=B.den.filter(x=>x!==a);B.retired=(B.retired||[]).filter(x=>x!==a)
 if(a.gear&&a.gear.length){B.gearBox=(B.gearBox||[]).concat(a.gear);a.gear=[]}
 const gm=DESTROY_GM[a.star||1]||3;B.gm+=gm;saveBank(B);header()
 const pool=EULOGY.filter(t=>t!==S.lastEulogy),t=pool[floor(Math.random()*pool.length)];S.lastEulogy=t
 S.eulogy={t:t.replace('{n}',a.name),gm,until:performance.now()+7000}
}
function filesUI(){
 const list=fileList();if(!list.length){txt('NO FILES',112,195,cream,1,1);eulogyUI();return}
 S.file=Math.min(S.file,list.length-1)
 const a=list[S.file],change=d=>S.file=(S.file+d+list.length)%list.length
 arrow(19,199,-1,()=>change(-1));arrow(205,199,1,()=>change(1))
 txt(fit(a.name,120)+'  '+(S.file+1)+'/'+list.length,112,195,cream,1,1)
 panel(9,218,206,84);rect(15,225,3,70,CLS_COL[a.cls]||grey)
 txt('Class',25,230,lilac);txt(CL[a.cls].n,202,230,gold,1,2)
 txt('Species',25,248,lilac);txt(fit(TR(a).n+' '+a.sex,104),202,248,cream,1,2)
 const old=(G.BANK.retired||[]).includes(a)
 rect(25,263,175,1,metal);txt(old?'Retired':'Runs',25,274,lilac)
 if(!old)for(let j=0;j<3;j++){const x=154+j*17;box(x,272,12,11,shade,grey,ink);if(j<a.runs)rect(x+2,274,8,7,teal)}
 txt('TAP FOR FULL DOSSIER',112,290,slate,1,1)
 hit(9,218,206,84,()=>{G.GARDEN=null;animalSheet(a)})
 button(9,306,206,20,'CHANGE CLASS',()=>{a.cls=CLS_KEYS[(CLS_KEYS.indexOf(a.cls)+1)%4];saveBank(G.BANK)})
 const pay=DESTROY_GM[a.star||1]||3,busy=inKennel(a),sure=S.kill===a&&performance.now()-S.killAt<4000
 button(9,330,206,20,busy?'BUSY IN THE KENNEL':sure?'SURE? TAP AGAIN':'DESTROY  +'+pay+' GM',busy?null:()=>{
  if(S.kill===a&&performance.now()-S.killAt<4000){S.kill=null;destroyAnimal(a)}else{S.kill=a;S.killAt=performance.now()}},!busy)
 eulogyUI()
}
/* ---- Records terminal (Marley's Records-Terminal kit, 2026-12-19) ----
   The kit art is 1024 x 1536; here it is 224 x 336 on the palette, one art pixel per game pixel, under the top bar.
   Field positions are the kit's fields.json divided by RS. The animal stands on the CRT, in front of the picture. */
const TERM=new Image();TERM.src='art/menus/records-terminal.png'
const RS=1024/224,RY=24,FERAL=[0,15,35]
function recordsUI(){
 rect(0,0,W,TRAP_H,night)
 if(TERM.complete&&TERM.naturalWidth)g.drawImage(TERM,0,RY,224,336)
 const at=(x,y)=>[x/RS,RY+y/RS],now=performance.now(),beat=still?0:floor(now/400)
 const list=fileList(),e=S.eulogy&&now<S.eulogy.until?S.eulogy:(S.eulogy=null)
 if(list.length)S.file=Math.min(S.file,list.length-1)
 const a=list[S.file]
 /* the CRT: glass runs x 31..193, y RY+31..RY+130 */
 g.save();g.beginPath();g.rect(31,RY+31,163,100);g.clip()
 if(e){txt(G.CAT.toUpperCase(),38,RY+38,gold);txt('+'+e.gm+' GM',187,RY+38,teal,1,2)
  wrap(e.t,19).slice(0,6).forEach((l,i)=>txt(l,38,RY+52+i*11,cream));hit(31,RY+31,163,100,()=>{S.eulogy=null})}
 else if(a){const [fx,fy]=at(512,551);shadow(round(fx),round(fy),22);drawAnimal(a,round(fx),round(fy),2,still?0:tick)
  txt((S.file+1)+'/'+list.length,38,RY+36,grass);stars(a.star||1,186,RY+40)}
 else txt('NO FILES',112,RY+76,grass,1,1)
 if(!still){const y=RY+31+floor(now/60)%110;g.globalAlpha=.35;rect(31,y,163,1,grass);g.globalAlpha=1}
 g.restore()
 /* the two green lamps beside the name blink in turn */
 if(!still)[136,887].forEach((x,i)=>{if((beat+i)%4===0){const [u,v]=at(x,692);rect(round(u)-2,round(v)-2,4,4,pine)}})
 if(!a){return}
 const change=d=>{S.file=(S.file+d+list.length)%list.length;S.kill=null}
 if(list.length>1&&!e){[[63,-1],[961,1]].forEach(([x,d])=>{const [u,v]=at(x,384);for(let i=0;i<3;i++)rect(round(u)-d+(i-1)*d,round(v)-2+i,1,5-i*2,plum);hit(u-14,v-22,28,44,()=>change(d))})}
 {const [u,v]=at(512,690);ptxt(a.name,u,v-4,cream,fitz(a.name,146))}
 const st=baseStats(a),cells=[['HP',st.hp,teal],['ATK',st.atk,rose],['DEF',st.def,lilac],['SPD',st.spd,gold],['MOV',st.mov,grass],['LCK',st.luck,pink]]
 cells.forEach(([k,val,c],i)=>{const [u,v]=at(...[[225,799],[512,799],[799,799],[225,916],[512,916],[799,916]][i]),t=k+' '+val,x=round(u-t.length*4);txt(k,x,round(v)-4,c);txt(val,x+(k.length+1)*8,round(v)-4,cream)})
 const old=(G.BANK.retired||[]).includes(a),runs=a.runs||0
 ;[151,214,277].forEach((x,i)=>{const [u,v]=at(x,1023);if(old||i<runs)ellipse(round(u),round(v),2,2,old?grey:teal)})
 {const [x,y,w,h]=[352,1008,543,29].map(n=>n/RS),risk=a.feral?100:old?0:FERAL[runs]||0;if(risk)rect(round(x)+1,round(RY+y)+1,round((w-2)*risk/100),round(h)-2,a.feral?danger:orange)}
 {const [u,v]=at(512,1124),risk=a.feral?'ALREADY FERAL':old?'RETIRED':'FERAL RISK '+(FERAL[runs]||0)+'%'
  const t=!still&&floor(now/3000)%2?risk:TR(a).n+' '+a.sex+' / '+CL[a.cls].n;ptxt(t,u,v-4,a.feral&&t===risk?danger:grass,fitz(t,170))}
 const pay=DESTROY_GM[a.star||1]||3,busy=inKennel(a),sure=S.kill===a&&now-S.killAt<4000
 const key=(i,label,col,fn)=>{const [x,y,w,h]=[[141,1211,742,84],[141,1314,742,84],[141,1416,742,84]][i].map(n=>n/RS);ptxt(label,112,RY+y+h/2-4,col,fitz(label,140));if(fn)hit(x,RY+y,w,h,fn)}
 key(0,'CHANGE CLASS',plum,()=>{a.cls=CLS_KEYS[(CLS_KEYS.indexOf(a.cls)+1)%4];saveBank(G.BANK)})
 key(1,'FULL DOSSIER',plum,()=>{G.GARDEN=null;animalSheet(a)})
 key(2,busy?'BUSY IN KENNEL':sure?'SURE? TAP AGAIN':'DESTROY  +'+pay+' GM',cream,busy?null:()=>{
  if(S.kill===a&&performance.now()-S.killAt<4000){S.kill=null;destroyAnimal(a)}else{S.kill=a;S.killAt=performance.now()}})
}
/* The file's photo is printed on the paper in the typewriter, which moves with the carriage. */
function filesScene(t){
 const a=fileList()[S.file];if(!a)return
 const T=t%144,x=112+17-round(T%48*.72),y=50-floor(T/48)*7
 g.save();g.beginPath();g.rect(x-36,y+1,72,83-y);g.clip()
 rect(x-24,y+4,48,40,cream);rect(x-24,y+43,48,1,tan)
 drawAnimal(a,x,y+44,1,0)
 g.restore()
}

/* ---- Gene lab: choose parents, read the odds, send them to the kennel ---- */
function labPool(){return G.BANK.den.concat(G.BANK.retired).filter(a=>!inKennel(a))}
function labUI(){
 const k=G.BANK.kennel
 if(k){const busy=k.until>Date.now(),left=Math.max(0,Math.ceil((k.until-Date.now())/1000))
  txt('PARENT A',55,186,cyan,1,1);txt('PARENT B',169,186,lavender,1,1)
  k.ids.forEach((n,j)=>txt(fit(n,104),55+114*j,201,cream,1,1))
  panel(9,237,206,65)
  ;[busy?'KENNEL BUSY  '+left+'s':'LITTER READY',busy?'If it\'s rockin\',':'Something has',busy?'don\'t come knockin\'':'happened in there'].forEach((s,j)=>txt(s,112,246+j*19,j?cream:gold,1,1))
  button(9,315,206,30,'TO THE KENNEL',()=>homeScreen());return}
 const pool=labPool()
 if(pool.length<2){panel(9,237,206,65);txt('NEED TWO ANIMALS',112,264,danger,1,1);return}
 S.par=S.par.map(i=>Math.min(i,pool.length-1));if(S.par[0]===S.par[1])S.par[1]=(S.par[0]+1)%pool.length
 const a=pool[S.par[0]],b=pool[S.par[1]],o=breedOdds(a,b)
 for(let j=0;j<2;j++){const x=55+114*j,p=j?b:a
  const swap=d=>{let i=S.par[j];do{i=(i+d+pool.length)%pool.length}while(i===S.par[1-j]);S.par[j]=i;S.report=false}
  arrow(x-46,205,-1,()=>swap(-1));arrow(x+46,205,1,()=>swap(1))
  txt('PARENT '+(j?'B':'A'),x,186,j?lavender:cyan,1,1);txt(fit(p.name,72),x,201,cream,1,1);txt(fit(spName(p),72)+' '+p.sex,x,217,lilac,1,1)}
 panel(9,237,206,65)
 const kind=o.same?'SAME SPECIES':o.grp?'SAME GROUP':'CROSS-GROUP'
 const rows=!o.ok?['NO MATCH','Choose one male','and one female']:S.report?['KENNEL REPORT','Time        '+String(round(o.ms/1000)).padStart(3)+' sec','Cost     '+(o.cost?String(o.cost).padStart(3)+' GM':'  FREE')]:[o.first?'FIRST LITTER: SURE':kind,'Offspring       '+String(o.odds).padStart(3)+'%','Mutation risk   '+String(o.bad).padStart(3)+'%']
 rows.forEach((s,j)=>txt(s,112,246+j*19,j?cream:o.ok?gold:danger,1,1))
 if(!o.ok){const i=pool.findIndex((q,n)=>n!==S.par[0]&&q.sex!==a.sex);button(9,315,206,30,'SWAP PARENT B',i<0?null:()=>{S.par[1]=i;S.report=false},i>=0);return}
 if(!S.report){button(9,315,206,30,'KENNEL REPORT',()=>S.report=true);return}
 const can=G.BANK.gm>=o.cost
 button(9,315,206,30,can?(o.cost?'BREED  '+o.cost+' GM':'BREED  FREE'):'NEED '+o.cost+' GM',can?()=>{G.BANK.gm-=o.cost;G.BANK.kennel={ids:[a.name,b.name],until:Date.now()+o.ms,sure:o.first};G.BANK.bred=(G.BANK.bred||0)+1;saveBank(G.BANK);header();S.report=false;homeScreen();onyxSays('Close the door behind you. And do not hover.')}:null,can)
}
function labScene(t){
 const k=G.BANK.kennel;let pa
 if(k){const all=G.BANK.den.concat(G.BANK.retired);pa=k.ids.map(n=>all.find(a=>a.name===n))}
 else{const pool=labPool();if(pool.length<2)return;pa=S.par.map(i=>pool[i])}
 pa.forEach((a,j)=>{if(!a)return;const x=6+116*j;g.save();g.beginPath();g.rect(x,53,96,96);g.clip();drawAnimal(a,x+48,53+86,2,t+j*5);g.restore()})
}

const UI=[squadUI,gateUI,filesUI,labUI],SCENE=[squadScene,gateScene,filesScene,labScene]
function draw(){
 if(!cvs)return
 if(cvs.height!==HR()*K){cvs.width=W*K;cvs.height=HR()*K;size()}
 g.setTransform(K,0,0,K,0,0)
 buttons=[];g.imageSmoothingEnabled=false
 if(room===1){gateUI();helmBar();return}
 if(room===2){recordsUI();helmBar();return}
 rect(0,0,W,H,night)
 const A=ART[room],img=still?A.still:A.loop,f=tick%A.frames
 if(img.complete&&img.naturalWidth){if(still)g.drawImage(img,0,0);else g.drawImage(img,224*(f%12),160*floor(f/12),224,160,0,0,224,160)}
 try{SCENE[room](still?0:tick)}catch(e){console.warn(e)}
 helm();UI[room]()
}
let timer=0,cvs=null
function stopMenu(){clearInterval(timer);timer=0;window.removeEventListener('resize',size);cvs=null}
/* Fill the phone: as wide and tall as the screen allows. The room screens have
   only the BACK button (Marley's call); the console with the other rooms lives in the garden. */
function size(){if(!cvs)return;const d=devicePixelRatio||1,top=cvs.getBoundingClientRect().top+scrollY,
 avW=Math.min(document.documentElement.clientWidth||innerWidth,560),avH=Math.max(300,innerHeight-top),s=Math.min(avW/W,avH/HR())
 cvs.style.width=floor(W*s*d)/d+'px';cvs.style.height=floor(HR()*s*d)/d+'px'}

return function menuScreen(r=0){
 ensureDen();ensureOffers();G.GARDEN=null
 room=r;tick=0;S.report=false;S.msg=null;S.joined=null
 {const pool=labPool(),m=pool.findIndex(a=>a.sex==='M'),f=pool.findIndex(a=>a.sex==='F');const a=pool[S.par[0]],b=pool[S.par[1]];if(m>=0&&f>=0&&!(a&&b&&a.sex!==b.sex))S.par=[f,m]}
 scr(`<div class="menuwrap"><canvas id="menu" width="${W}" height="${H}" aria-label="Lab menus: war room, stray trap, records and gene lab"></canvas></div><dialog id="petsheet" class="sheet"></dialog>`)
 G.roomMusic(room)
 $('#where').textContent='Under the house'
 cvs=$('#menu');g=cvs.getContext('2d')
 // whole, even number of device pixels per menu pixel: sharp art, and text sizes like 1.5 land on whole pixels
 K=Math.max(2,Math.min(6,2*Math.ceil(Math.min(document.documentElement.clientWidth||innerWidth,560)*(devicePixelRatio||1)/W/2)))
 cvs.width=W*K;cvs.height=HR()*K;size();addEventListener('resize',size);trapEnter()
 still=matchMedia('(prefers-reduced-motion:reduce)').matches
 cvs.addEventListener('click',e=>{const b0=cvs.getBoundingClientRect(),x=W*(e.clientX-b0.left)/b0.width,y=HR()*(e.clientY-b0.top)/b0.height
  const b=buttons.slice().reverse().find(b=>x>=b.x&&y>=b.y&&x<b.x+b.w&&y<b.y+b.h);if(!b)return;S.msg=null;const was=room;b.fn();if(cvs&&room!==was)G.roomMusic(room);if(cvs&&room===1&&was!==1)trapEnter();if(cvs)draw()})
 $('#petsheet').addEventListener('close',()=>{if(cvs)draw()})
 draw();let beat=0;timer=setInterval(()=>{if(!cvs||!cvs.isConnected){stopMenu();return}const third=++beat%3===0
  if(!document.hidden&&!still){if(third){tick++;draw()}else if(trapBusy())draw()}else if(trapBusy()||(third&&room===3&&G.BANK.kennel))draw()},33)
 G.titleCleanup=stopMenu
}
}
