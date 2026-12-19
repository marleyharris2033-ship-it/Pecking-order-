/* Reign of Error menus: War room, Gate, Records and Gene lab.
   Art, palette, layout and the 8px Press Start 2P glyphs come from Marley's menu kit (art/menus).
   index.html calls reignMenus(G) with the game's state and functions and gets back menuScreen(room). */
window.reignMenus=function(G){
const glyph={" ":[0,0,0,0,0,0,0,0],"!":[28,28,28,12,12,0,12,0],"\"":[54,54,54,0,0,0,0,0],"#":[54,127,54,54,54,127,54,0],"$":[8,62,11,62,104,63,8,0],"%":[70,37,19,8,100,82,49,0],"&":[14,27,27,14,91,51,126,0],"'":[12,12,12,0,0,0,0,0],"(":[48,24,12,12,12,24,48,0],")":[6,12,24,24,24,12,6,0],"*":[0,54,28,127,28,54,0,0],"+":[0,24,24,126,24,24,0,0],",":[0,0,0,0,0,12,12,6],"-":[0,0,0,126,0,0,0,0],".":[0,0,0,0,0,12,12,0],"/":[64,32,16,8,4,2,1,0],"0":[28,50,99,99,99,38,28,0],"1":[24,28,24,24,24,24,126,0],"2":[62,99,112,60,30,7,127,0],"3":[126,48,24,60,96,99,62,0],"4":[56,60,54,51,127,48,48,0],"5":[63,3,63,96,96,99,62,0],"6":[60,6,3,63,99,99,62,0],"7":[127,99,48,24,12,12,12,0],"8":[30,35,39,30,121,97,62,0],"9":[62,99,99,126,96,48,30,0],":":[0,12,12,0,12,12,0,0],";":[0,12,12,0,12,12,6,0],"<":[48,24,12,6,12,24,48,0],"=":[0,0,127,0,127,0,0,0],">":[6,12,24,48,24,12,6,0],"?":[62,127,99,48,28,0,28,0],"@":[62,65,93,85,125,1,62,0],"A":[28,54,99,99,127,99,99,0],"B":[63,99,99,63,99,99,63,0],"C":[60,102,3,3,3,102,60,0],"D":[31,51,99,99,99,51,31,0],"E":[127,3,3,63,3,3,127,0],"F":[127,3,3,63,3,3,3,0],"G":[124,6,3,115,99,102,124,0],"H":[99,99,99,127,99,99,99,0],"I":[126,24,24,24,24,24,126,0],"J":[96,96,96,96,96,99,62,0],"K":[99,51,27,15,31,59,115,0],"L":[6,6,6,6,6,6,126,0],"M":[99,119,127,107,107,99,99,0],"N":[99,103,111,123,115,99,99,0],"O":[62,99,99,99,99,99,62,0],"P":[63,99,99,99,63,3,3,0],"Q":[62,99,99,99,123,51,94,0],"R":[63,99,99,115,31,59,115,0],"S":[62,99,3,62,96,99,62,0],"T":[126,24,24,24,24,24,24,0],"U":[99,99,99,99,99,99,62,0],"V":[99,99,99,119,62,28,8,0],"W":[107,107,107,107,127,119,34,0],"X":[99,99,54,28,54,99,99,0],"Y":[102,102,102,60,24,24,24,0],"Z":[127,112,56,28,14,7,127,0],"[":[60,12,12,12,12,12,60,0],"\\":[1,2,4,8,16,32,64,0],"]":[30,24,24,24,24,24,30,0],"^":[28,54,0,0,0,0,0,0],"_":[0,0,0,0,0,0,0,127],"`":[8,16,0,0,0,0,0,0],"a":[0,0,62,96,126,99,126,0],"b":[3,3,63,99,99,99,62,0],"c":[0,0,126,3,3,3,126,0],"d":[96,96,126,99,99,99,126,0],"e":[0,0,62,99,127,3,62,0],"f":[112,24,126,24,24,24,24,0],"g":[0,0,126,99,99,126,96,62],"h":[3,3,63,99,99,99,99,0],"i":[24,0,28,24,24,24,126,0],"j":[48,0,56,48,48,48,48,30],"k":[3,3,99,51,31,51,99,0],"l":[28,24,24,24,24,24,126,0],"m":[0,0,63,109,109,109,109,0],"n":[0,0,63,99,99,99,99,0],"o":[0,0,62,99,99,99,62,0],"p":[0,0,63,99,99,63,3,3],"q":[0,0,126,99,99,126,96,96],"r":[0,0,118,14,6,6,6,0],"s":[0,0,62,3,62,96,63,0],"t":[24,24,126,24,24,24,24,0],"u":[0,0,99,99,99,99,126,0],"v":[0,0,102,102,102,60,24,0],"w":[0,0,107,107,107,107,54,0],"x":[0,0,99,54,28,54,99,0],"y":[0,0,99,99,99,126,96,62],"z":[0,0,127,56,28,14,127,0],"{":[48,24,24,12,24,24,48,0],"|":[24,24,24,24,24,24,24,0],"}":[6,12,12,24,12,12,6,0],"~":[0,0,14,93,56,0,0,0],"\u00a3":[60,102,6,63,6,6,127,0]};
const palette=["#120e21", "#20142d", "#301832", "#372943", "#2a1838", "#493055", "#53435d", "#736985", "#987289", "#565689", "#969acc", "#a99bc0", "#c2bbe2", "#c8caeb", "#784344", "#af7557", "#dcb39d", "#e3967e", "#fff3d8", "#ee9b30", "#ef843e", "#ffb632", "#eeba62", "#ffe593", "#efe345", "#601938", "#6e203e", "#a62a4f", "#c45169", "#ea5058", "#bd5135", "#ad6086", "#dc779d", "#ff999c", "#46c7ac", "#9658b9", "#173d33", "#2b6b45", "#4fa04a", "#9bd34e", "#1d2447", "#2c4f7a", "#5fd3e8", "#3d2433", "#6b3f2f", "#9c6a43", "#3b1f5c", "#5a2e6e", "#6a3a9a", "#7d4596", "#c48ce0", "#f2d0f5"];

const {CL,TR,baseStats,lookOf,inKennel,breedOdds,ensureDen,ensureOffers,saveBank,header,scr,homeScreen,animalSheet,beginRun,onyxSays,$}=G
const [night,plum,ink,shade,deep,metal,slate,grey,mauve,indigo,blue,lilac,pale,ice,brown,tan,paper,salmon,cream,ochre,orange,gold,trim,lemon,yellow,wine,ox,ruby,rose,danger,rust,berry,pink,blush,teal,purple,pine,leaf,grass,lime,navy,ocean,cyan,darkwood,wood,oak,violet,grape,iris,orchid,lavender,light]=palette
const W=224,H=354,DOCK=91,round=Math.round,floor=Math.floor,sin=Math.sin
let g=null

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
const ROOMS=[['WAR ROOM','War-room',72],['THE GATE','Gate',120],['RECORDS','Records',144],['GENE LAB','Gene-lab',120]]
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

function helm(){
 rect(0,0,W,24,plum);rect(0,23,W,1,trim)
 for(let i=0;i<5;i++)rect(10+i,12-i,1,1+i*2,gold)
 txt('BACK',18,8,cream);hit(0,0,60,24,()=>homeScreen())
 txt('DAY '+G.BANK.day,104,8,lilac,1,1)
 txt('£'+G.BANK.pounds,152,8,gold,1,1);txt(G.BANK.gm+' GM',216,8,teal,1,2)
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

/* ---- Gate: today's strays ---- */
function gateUI(){
 const list=G.BANK.offers.list||[]
 if(S.joined){const a=S.joined
  txt(fit(a.name+' JOINED',200),112,195,teal,1,1)
  panel(9,218,206,84);txt('WELCOME TO THE ARMY.',112,236,cream,1,1);txt('YOU WORK FOR ME NOW.',112,254,cream,1,1);txt('- '+fit(G.CAT,150),112,276,gold,1,1)
  button(9,315,206,30,'OPEN THEIR FILE',()=>{S.file=Math.max(0,G.BANK.den.indexOf(a));S.joined=null;room=2});return}
 if(!list.length||G.BANK.offers.taken){
  txt('NO STRAYS TODAY',112,195,cream,1,1)
  panel(9,218,206,84);txt('TODAY\'S RECRUIT',112,238,lilac,1,1);txt('IS TAKEN.',112,252,lilac,1,1);txt('MORE AFTER THE NEXT RUN',112,276,cream,1,1)
  button(9,315,206,30,'TO THE WAR ROOM',()=>room=0);return}
 S.gate=Math.min(S.gate,list.length-1)
 const a=list[S.gate],s=baseStats(a),change=d=>S.gate=(S.gate+d+list.length)%list.length
 arrow(19,199,-1,()=>change(-1));arrow(205,199,1,()=>change(1))
 txt(fit(a.name,120)+'  '+(S.gate+1)+'/'+list.length,112,195,cream,1,1)
 panel(9,218,206,84)
 txt(fit((a.hybrid?'Rare hybrid':TR(a).n)+' / '+CL[a.cls].n,190),112,229,a.hybrid?orchid:gold,1,1)
 const vals=[s.hp,s.atk,s.spd],tops=[20,10,10]
 for(let j=0;j<3;j++){const x=45+j*66
  txt(['HP','ATK','SPD'][j],x,250,lilac,1,1);txt(String(vals[j]),x,264,cream,1,1)
  for(let k=0;k<8;k++)rect(x-23+k*6,282,5,6,k<round(Math.min(1,vals[j]/tops[j])*8)?[teal,rose,blue][j]:metal)}
 const n=a.star||1;stars(n,112+(n-1)*4.5,295)
 const can=G.BANK.gm>=a.cost
 button(9,315,206,30,can?'RECRUIT  '+a.cost+' GM':'NEED '+a.cost+' GM',can?()=>{G.BANK.gm-=a.cost;G.BANK.offers.taken=true;G.BANK.offers.list=[];delete a.cost;G.BANK.den.push(a);saveBank(G.BANK);header();S.joined=a}:null,can)
}
function gateScene(t){
 const a=S.joined||(!G.BANK.offers.taken&&(G.BANK.offers.list||[])[S.gate]);if(!a)return
 shadow(112,147,14);drawAnimal(a,112,148,1,t)
}

/* ---- Records: every animal's file ---- */
function filesUI(){
 const list=G.BANK.den;if(!list.length){txt('NO FILES',112,195,cream,1,1);return}
 S.file=Math.min(S.file,list.length-1)
 const a=list[S.file],change=d=>S.file=(S.file+d+list.length)%list.length
 arrow(19,199,-1,()=>change(-1));arrow(205,199,1,()=>change(1))
 txt(fit(a.name,120)+'  '+(S.file+1)+'/'+list.length,112,195,cream,1,1)
 panel(9,218,206,84);rect(15,225,3,70,CLS_COL[a.cls]||grey)
 txt('Class',25,230,lilac);txt(CL[a.cls].n,202,230,gold,1,2)
 txt('Species',25,248,lilac);txt(fit(TR(a).n+' '+a.sex,104),202,248,cream,1,2)
 rect(25,263,175,1,metal);txt('Runs',25,274,lilac)
 for(let j=0;j<3;j++){const x=154+j*17;box(x,272,12,11,shade,grey,ink);if(j<a.runs)rect(x+2,274,8,7,teal)}
 txt('TAP FOR FULL DOSSIER',112,290,slate,1,1)
 hit(9,218,206,84,()=>{G.GARDEN=null;animalSheet(a)})
 button(9,315,206,30,'CHANGE CLASS',()=>{a.cls=CLS_KEYS[(CLS_KEYS.indexOf(a.cls)+1)%4];saveBank(G.BANK)})
}
/* The file's photo is printed on the paper in the typewriter, which moves with the carriage. */
function filesScene(t){
 const a=G.BANK.den[S.file];if(!a)return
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
 buttons=[];g.imageSmoothingEnabled=false;rect(0,0,W,H,night)
 const A=ART[room],img=still?A.still:A.loop,f=tick%A.frames
 if(img.complete&&img.naturalWidth){if(still)g.drawImage(img,0,0);else g.drawImage(img,224*(f%12),160*floor(f/12),224,160,0,0,224,160)}
 try{SCENE[room](still?0:tick)}catch(e){console.warn(e)}
 helm();UI[room]();dock()
}
let timer=0,cvs=null,dockG=null
/* The same console as the garden, drawn by garden-console.js, so the tabs match on every screen. */
const DOCK_ROOM=[0,3,2,1]            // war room, gate, records, gene lab -> console button
const DOCK_GO=[0,3,2,1]              // console button -> room (War Room, Gene Lab, Records, Recruit)
function dock(){if(dockG&&window.OnyxConsole)OnyxConsole.panel(dockG,still?0:performance.now(),true,DOCK_ROOM[room],!(G.BANK.offers&&G.BANK.offers.taken))}
function mountDock(host){
 const k=Math.max(3,Math.min(8,Math.ceil((host.clientWidth||390)*(devicePixelRatio||1)/256)))
 const c=document.createElement('canvas');c.width=256*k;c.height=104*k;c.style.cssText='display:block;width:100%;image-rendering:pixelated'
 host.append(c);dockG=c.getContext('2d');dockG.setTransform(k,0,0,k,0,0);dockG.imageSmoothingEnabled=false
 const add=(name,x,y,w,h,fn)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',name)
  b.style.cssText='position:absolute;background:transparent;border:0;padding:0;cursor:pointer;touch-action:manipulation;left:'+x/2.56+'%;top:'+y/1.04+'%;width:'+w/2.56+'%;height:'+h/1.04+'%'
  b.onclick=fn;host.append(b)}
 OnyxConsole.names.forEach((n,i)=>add(n,8+i*48,26,48,74,()=>{
  if(i===4){homeScreen();const d=document.querySelector('#gardenSleep');if(d)d.showModal();return}
  room=DOCK_GO[i];S.report=false;S.msg=null;if(cvs)draw()}))
 add('Back to the garden',82,0,92,26,()=>homeScreen())
}
function stopMenu(){clearInterval(timer);timer=0;window.removeEventListener('resize',size);cvs=null;dockG=null}
function size(){if(!cvs)return;const d=devicePixelRatio||1,top=cvs.getBoundingClientRect().top+scrollY,
 avW=Math.min(cvs.parentElement.clientWidth,560),avH=Math.max(300,innerHeight-top),s=Math.max(1,floor(d*Math.min(avW/W,avH/(H+DOCK))))
 cvs.style.width=W*s/d+'px';cvs.style.height=H*s/d+'px';const dk=document.querySelector('#menudock');if(dk)dk.style.width=W*s/d+'px'}

return function menuScreen(r=0){
 ensureDen();ensureOffers();G.GARDEN=null
 room=r;tick=0;S.report=false;S.msg=null;S.joined=null
 {const pool=labPool(),m=pool.findIndex(a=>a.sex==='M'),f=pool.findIndex(a=>a.sex==='F');const a=pool[S.par[0]],b=pool[S.par[1]];if(m>=0&&f>=0&&!(a&&b&&a.sex!==b.sex))S.par=[f,m]}
 scr(`<div class="menuwrap"><div><canvas id="menu" width="${W}" height="${H}" aria-label="Lab menus: war room, gate, records and gene lab"></canvas><div id="menudock" style="position:relative"></div></div></div><dialog id="petsheet" class="sheet"></dialog>`)
 $('#where').textContent='Under the house'
 cvs=$('#menu');g=cvs.getContext('2d');size();addEventListener('resize',size);mountDock($('#menudock'))
 still=matchMedia('(prefers-reduced-motion:reduce)').matches
 cvs.addEventListener('click',e=>{const b0=cvs.getBoundingClientRect(),x=W*(e.clientX-b0.left)/b0.width,y=H*(e.clientY-b0.top)/b0.height
  const b=buttons.slice().reverse().find(b=>x>=b.x&&y>=b.y&&x<b.x+b.w&&y<b.y+b.h);if(!b)return;S.msg=null;b.fn();if(cvs)draw()})
 $('#petsheet').addEventListener('close',()=>{if(cvs)draw()})
 draw();timer=setInterval(()=>{if(!cvs||!cvs.isConnected){stopMenu();return}if(!document.hidden&&!still){tick++;draw()}else if(room===3&&G.BANK.kennel)draw()},100)
 G.titleCleanup=stopMenu
}
}
