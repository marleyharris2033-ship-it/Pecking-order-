function reignScene(c,art,clock,react=-1,focus='',song=-1){
 const g=c.getContext('2d'),mid=c.width>>1,t=clock%108,F=Math.floor
 g.imageSmoothingEnabled=false;g.setTransform(1,0,0,1,mid,0)
 const dark='#110e22',ink='#20152f',deep='#332343',steel='#584267',light='#947298',gold='#ffbc46',lemon='#fff4bb',ruby='#a12549',red='#ff614b',mint='#83ffca',jade='#25bf9e'
 function r(x,y,w,h,col){g.fillStyle=col;g.fillRect(F(x),F(y),F(w),F(h))}
 function dot(x,y,col){r(x,y,1,1,col)}
 function box(x,y,w,h,col,l,d){r(x-2,y+2,w+4,h-4,dark);r(x,y,w,h,dark);r(x,y+2,w,h-4,col);r(x+2,y+1,w-4,2,l);r(x+2,y+h-4,w-4,2,d)}
 function glint(x,y,n,color){if(n<1)return;r(x-n,y,n*2+1,1,color);r(x,y-n,1,n*2+1,color);if(n>2)r(x-1,y-1,3,3,'#ffffff')}
 function glow(x,y,rad,col){let v=g.createRadialGradient(x,y,0,x,y,rad);v.addColorStop(0,col);v.addColorStop(1,'#130f2500');r(x-rad,y-rad,rad*2,rad*2,v)}
 const glyphs={
 A:'0e11111f111111',B:'1e11111e11111e',C:'0f10101010100f',D:'1e11111111111e',E:'1f10101e10101f',F:'1f10101e101010',G:'0f10101711110f',H:'1111111f111111',I:'1f04040404041f',J:'0702020212120c',K:'11121418141211',L:'1010101010101f',M:'111b1515111111',N:'11191915131311',O:'0e11111111110e',P:'1e11111e101010',Q:'0e11111115120d',R:'1e11111e141211',S:'0f10100e01011e',T:'1f040404040404',U:'1111111111110e',V:'11111111110a04',W:'1111111515150a',X:'11110a040a1111',Y:'11110a04040404',Z:'1f01020408101f',' ':'00000000000000'}
 function text(str,x,y,size,col,gap=1){
 let u=x-F((str.length*(5*size+gap)-gap)/2)
 for(let ch of str){let rows=glyphs[ch].match(/../g);rows.forEach((a,j)=>{for(let i=0;i<5;i++)if(parseInt(a,16)&16>>i)r(u+i*size,y+j*size,size,size,col)});u+=5*size+gap}}
 r(-mid,0,c.width,384,dark)
 for(let j=-Math.ceil(mid/24);j<=Math.ceil(mid/24);j++){
 let x=j*24;r(x,0,23,238,j%2?'#241936':'#2b1d3b')
 for(let y=11;y<238;y+=45){r(x+1,y,22,1,deep);dot(x+3,y+3,steel);dot(x+20,y+3,steel)}
 }
 glow(0,177,130,'#994581');glow(0,59,105,'#681e45')
 for(let d of [-1,1]){
 g.save();g.scale(d,1)
 for(let x=91;x<mid+20;x+=47){
 r(x,0,10,223,dark);r(x+1,0,6,217,steel);r(x+2,0,1,217,light);r(x+7,0,2,217,deep)
 for(let y=9;y<219;y+=36)box(x,y,10,7,deep,light,steel)}
 for(let j=0;j<2;j++){
 let h=109+j*14
 for(let x=29;x<102;x++){let y=h-F(((x-29)/73)**2*49)+F(Math.sin(x/9)*4);r(x,y,2,3,dark);dot(x,y+1,j?steel:ruby)}
 }
 for(let x=120;x<mid+60;x+=82){
 for(let y=40;y<220;y+=58){
 box(x,y,62,46,deep,steel,ink);box(x+4,y+5,39,30,dark,steel,ink)
 for(let j=0;j<32;j++)dot(x+7+j,y+20+Math.sin((j+t)*.4)*4,jade)
 for(let j=0;j<4;j++)r(x+48,y+8+j*6,8,3,(t+j)%21<4?red:steel)
 }}
 g.restore()}
 // brass lightning rod crown
 let oy=Math.round(Math.sin(clock*Math.PI/27)*1.5)
 g.save();g.translate(0,oy)
 for(let j=0;j<13;j++){let h=F(j*.65);r(-h,5+j,h*2+1,1,gold);if(j>3)r(-j,10+j,j*2+1,1,gold)}
 for(let d of [-1,1])for(let j=0;j<13;j++)r(d*14-F(j/2),10+j,1+j,1,gold)
 r(-16,20,33,2,lemon);r(-16,23,33,1,'#c26734');r(-2,15,5,5,ruby);r(-1,15,3,3,red)
 function logo(word,y,unit,colors){
 let centres=[-2,-1,0,1,2]
 function pass(expand,dy,col){for(let j=0;j<5;j++){
 let u=centres[j]*(unit*5+5)-F(unit*2.5),z=y+Math.abs(j-2)+dy
 glyphs[word[j]].match(/../g).forEach((a,row)=>{for(let bit=0;bit<5;bit++)if(parseInt(a,16)&16>>bit){
 let x=u+bit*unit
 r(x-expand,z+row*unit-expand,unit+1+2*expand,unit+2*expand,col||colors[row])
 if(!col&&(!row||!(parseInt(glyphs[word[j]].slice(row*2-2,row*2),16)&16>>bit)))r(x,z+row*unit,unit+1,1,lemon)
 }})}}
 pass(3,5,dark);pass(3,0,dark);pass(1,4,'#782442');pass(1,1,'#a33b3c');pass(0,0,null)}
 logo('REIGN',28,5,['#fff6cc','#fff1ba','#ffe9a4','#ffdd79','#ffce5f','#ffb943','#f39539'])
 for(let d of [-1,1]){r(d*52-31,77,63,2,'#ba5437');r(d*52-29,77,59,1,gold);glint(d*19,77,2,gold)}
 text('OF',0,71,2,lemon,3)
 logo('ERROR',91,6,['#ffab62','#ff8c4b','#ff7444','#ff5941','#f34543','#e8354b','#d1294a'])
 glint(-71,29,4-Math.abs(t-8),lemon);glint(76,97,5-Math.abs(t-39),lemon)
 g.restore()
 // Gene tanks, bubbles and indicator lights
 for(let d of [-1,1]){
 const x=d*80
 glow(x,188,53,d<0?'#1eaf93aa':'#9365ff99')
 let a=d<0?mint:'#efcaff',b=d<0?jade:'#b677ff',m=d<0?'#176269':'#64448e'
 box(x-22,151,44,93,steel,light,deep)
 r(x-19,160,38,71,dark);r(x-17,161,34,66,m)
 for(let k=0;k<34;k++){let y=168+Math.round(1.4*Math.sin(k/5+t*.26));r(x-17+k,y,1,227-y,b);r(x-17+k,y,1,2,a)}
 for(let y=177;y<227;y+=3)r(x-17,y,34,1,'#1b284324')
 r(x-16,162,2,63,a);r(x+13,162,3,63,m)
 for(let j=0;j<12;j++){let z=(clock*(1+j%2)+j*23)%58,u=x-12+(j*13)%25+Math.sin((z+j)*.18)*2
 if(j%3===0){r(u-1,222-z,3,3,a);dot(u,223-z,b)}else dot(u,224-z,a)}
 const img=d<0?art.Rat:art.Tabby
 g.save();g.translate(x,196+Math.round(3*Math.sin(clock*.13+d)));g.scale(-d,1)
 g.globalAlpha=.88;g.drawImage(img,Math.floor((clock/4+(d+1))%6)*48,0,48,48,-17,-17,34,34)
 g.restore();r(x-11,163,3,59,'#ffffff44');r(x-7,163,1,59,'#ffffff55')
 for(let h of [148,226]){box(x-23,h,46,12,steel,light,deep);for(let k=-15;k<=15;k+=5)r(x+k,h+4,3,4,(k+15)===Math.floor(clock/3)%7*5?a:ink)}
 box(x-15,142,30,7,deep,steel,ink)
 }
 for(let j=0;j<22;j++){let u=((j*77+clock/3)%212)-106,z=235-((clock/2+13*j)%103);if(Math.abs(u)<59)glint(u,z,j%5?1:2,j%2?'#d77986':'#f9b866')}
 for(let z=0;z<6;z++){r(-mid,236+z*6,c.width,6,[light,steel,deep,ink,'#170f27',dark][z]);for(let x=-mid;x<mid;x+=21)r(x,238,2,9,deep)}
 box(-48,233,96,16,ruby,gold,'#631b35')
 for(let d of [-1,1]){r(d*46-1,244,4,7,gold);glint(d*45,239,2,lemon)}
 const q=react>=0&&react<17?react:t
 let row=react>=0&&react<17?2:t<19?1:t>=55&&t<73?2:t>=84&&t<96?3:0
 let frame=F((row===0?clock:row===1?t:row===2&&q>17?t-55:row===3?t-84:q)/(row===3?2:3))%6
 // Follow audio time so buffering and slow frames cannot shift the punchline.
 if(song>=0){
  const beat=(song-.045)/.364
  if(beat<5){row=0;frame=F(song*4)%4}
  else if(beat<11){row=1;frame=F((beat-5)*2)%6}
  else if(beat<15.32){row=2;frame=1+F((beat-11)*4)%4}
  else if(beat<17.94){
   // Wide-eyed freeze, then an uncomfortable double blink.
   const shut=(song>=6.03&&song<6.2)||(song>=6.36&&song<6.49)
   row=shut?5:4;frame=2
  }else if(beat<19.18){row=3;frame=1+F((beat-17.94)*3)}
  else{row=1;frame=4}
 }
 if(art.Onyx)g.drawImage(art.Onyx,frame*48,row*48,48,48,-54,139,108,108)
 if(song>=0)glint(20,166,5-Math.round(Math.min(...[2.6,3.34,7.06].map(s=>Math.abs(song-s)))*26),lemon)
 else if(row===1)glint(20,166,5-Math.abs(t-9),lemon)
 glow(0,277,101,'#6e2d5955')
 for(let side of [-1,1])for(let j=0;j<8;j++)r(side*(88+j*3),257+j*3,3,3,deep)
 function button(y,label,id,main){
 let lit=focus===id
 box(-84,y+3,168,32,main?'#972c43':'#32203c',ink,ink)
 box(-84,y,168,32,main?(lit?lemon:'#ffbf42'):lit?steel:'#382443',main?lemon:light,main?'#df7331':deep)
 for(let d of [-1,1]){let u=d*74;r(u-1,y+14,3,3,main?ruby:light);dot(u-1,y+14,lemon)}
 text(label,0,y+9,2,main?ink:lemon,2)}
 button(260,'START','go',true);button(302,'SETTINGS','notes',false)
 for(let d of [-1,1])for(let j=0;j<5;j++)r((88+Math.round(Math.sin(t*.2)*2)+j)*d,271+j,2,10-j*2,gold)
}
