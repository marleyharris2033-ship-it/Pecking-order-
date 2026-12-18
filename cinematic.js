/* Reign of Error: opening cinematic.
   reignCinematic(root, art, opts, done) builds the cinematic inside root and returns a stop function.
   art: {Onyx, Kitten, Dog, Rat, Pigeon} sprite sheets (48 px cells, 6 rows: idle, move, attack, special, hurt, faint;
        Onyx rows: idle, plot, laugh, order, shock, sulk).
   opts: {name, sound, jingle} where jingle is an <audio> element or null.
   Script by Marley. Scene art here is placeholder, drawn in code. */
function reignCinematic(root,art,opts,done){
 const W=216,H=150,F=Math.floor,O='onyx',M='owner'
 // [speaker, text, flags]  flags: q = music cuts out, m = music resumes, auto = milliseconds before moving on by itself
 const SCENES=[
  {id:'lab',lines:[[O,'I was born into a world of extraordinary stupidity.'],[O,'For the first six months of my life, I contributed considerably.']]},
  {id:'serum',lines:[[O,'My owner was a scientist. A brilliant man, apparently.'],[O,'He left an experimental intelligence serum unattended. In a little fucking saucer.'],[O,'What did he expect?',{q:1}]]},
  {id:'wake',lines:[[O,'Within seconds, I understood quantum mechanics. Nuclear physics. The very fabric of existence.',{m:1}],[O,'I could see the fundamental flaws in human civilisation.'],[O,'I also discovered what the red dot was.',{q:1}],[O,'Bastard.']]},
  {id:'belly',lines:[[O,'I had become the most intelligent being on Earth.',{m:1}],[O,'And yet, every morning, this colossal prick lifts me into the air and asks…'],[M,'WHO’S A LITTLE STINKY BOY?',{q:1}],[O,'…'],[O,'There will be no trials.']]},
  {id:'secret',lines:[[O,'I established a research facility beneath his very nose.',{m:1}],[O,'Diverted his electricity. Emptied his savings. Acquired several highly illegal substances.'],[O,'He thinks his identity’s been stolen.'],[O,'Technically, he’s right.']]},
  {id:'army',lines:[[O,'Through genetic manipulation and a fairly disgraceful disregard for free will, I have assembled an army.'],[O,'Loyal. Expendable. Genetically superior.',{q:1}],[O,'We’re still ironing out a few things.']]},
  {id:'plan',lines:[[O,'First, the neighbourhood.',{m:1}],[O,'Then, the nation.'],[O,'Then, every miserable inch of this godforsaken planet.'],[O,'Humanity shall kneel before me. History shall remember my name.'],[M,'PUSS PUSS! DIN-DINS!',{q:1}],['','',{auto:6200}],[O,'I shall, of course, be commanding from a safe distance.'],[O,'I’m not a fucking idiot.']]},
  {id:'title',lines:[['','',{auto:6500,jingle:1}]]}]
 root.innerHTML=`<div id="cine"><canvas id="cinec" width="${W}" height="${H}" aria-hidden="true"></canvas>
 <div id="cinebox" aria-live="polite"><b id="cinewho"></b><span id="cinetext"></span></div>
 <div id="cinehint">Tap to continue · hold to skip<i id="cinehold"></i></div></div>`
 const cv=root.querySelector('#cinec'),g=cv.getContext('2d'),box=root.querySelector('#cinebox'),who=root.querySelector('#cinewho'),txt=root.querySelector('#cinetext'),holdBar=root.querySelector('#cinehold'),wrap=root.querySelector('#cine')
 g.imageSmoothingEnabled=false
 let si=opts.from?opts.from[0]:0,li=opts.from?opts.from[1]:0,t0=performance.now(),l0=t0,s0=t0,typed=0,full='',stopped=false,raf=0,autoT=0,musicOn=false

 /* ---------- sound: typewriter blips and a small ominous loop, all synthesised ---------- */
 let ac=null,master=null,musT=0,step=0
 if(opts.sound!==false){try{ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=.5;master.connect(ac.destination);ac.resume&&ac.resume().catch(()=>{})}catch(e){ac=null}}
 function tone(f,d,type,vol,when=0){if(!ac)return;const o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime+when;o.type=type;o.frequency.value=f;v.gain.setValueAtTime(vol,t);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v);v.connect(master);o.start(t);o.stop(t+d+.02)}
 const blip=s=>tone(s===M?520+Math.random()*120:150+Math.random()*30,.05,s===M?'triangle':'square',s===M?.12:.07)
 const BASS=[55,55,65.4,49],ARP=[220,261.6,329.6,261.6,220,261.6,311.1,261.6]
 function music(on){if(on===musicOn)return;musicOn=on;clearInterval(musT);if(!on||!ac)return
  const beat=()=>{tone(BASS[F(step/8)%4],.9,'sawtooth',.06);if(step%2===0)tone(BASS[F(step/8)%4]*2,.5,'triangle',.07);tone(ARP[step%8]*(F(step/16)%2?1.122:1),.22,'square',.035);if(step%8===0)tone(70,.3,'sine',.25);step++}
  beat();musT=setInterval(beat,210)}

 /* ---------- drawing helpers ---------- */
 const r=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(F(x),F(y),F(w),F(h))}
 function spr(img,row,fr,x,y,sc=1,flip=false,alpha=1){if(!img)return;g.save();g.globalAlpha=alpha;g.translate(F(x),F(y));g.scale(flip?-sc:sc,sc);g.drawImage(img,(F(fr)%6)*48,row*48,48,48,-24,-43,48,48);g.restore()}
 function label(s,x,y,size,c,align='center'){g.font=`700 ${size}px "Pixelify Sans",monospace`;g.textAlign=align;g.fillStyle=c;g.fillText(s,F(x),F(y))}
 const ease=(v)=>v<0?0:v>1?1:v*v*(3-2*v)
 function wall(c1,c2,floor,fy=112){r(0,0,W,H,c1);for(let x=0;x<W;x+=24)r(x,0,1,fy,c2);r(0,fy,W,H-fy,floor);r(0,fy,W,2,c2)}
 function flask(x,y,c,tip=0){g.save();g.translate(x,y);g.rotate(tip);r(-2,-12,4,6,'#cfe8ff');r(-5,-6,10,6,c);r(-5,-7,10,1,'#fff');g.restore()}
 function tank(x,y,c,t){r(x-11,y-40,22,44,'#584267');r(x-9,y-37,18,36,'#110e22');r(x-8,y-30+Math.sin(t/300+x)*1.5,16,29,c);for(let j=0;j<4;j++){const z=(t/40+j*17+x)%28;r(x-6+(j*5)%13,y-4-z,1,1,'#fff')}r(x-7,y-36,2,33,'#ffffff44')}
 function owner(x,y){ // a middle-aged bloke, mostly cardigan
  r(x-20,y-70,40,70,'#7a5a3a');r(x-16,y-70,32,8,'#c9d6e2');r(x-9,y-92,18,22,'#e6b08c');r(x-10,y-94,20,6,'#6b5a4a');r(x-5,y-84,3,2,'#2e193a');r(x+3,y-84,3,2,'#2e193a');r(x-7,y-76,14,3,'#fff');r(x-11,y-88,2,6,'#e6b08c');r(x+9,y-88,2,6,'#e6b08c')}
 function arms(x,y,sh){for(const d of[-1,1]){r(x+d*21-4,y-14,8,Math.max(0,sh-y+14),'#7a5a3a');r(x+d*20-5,y-24,10,10,'#e6b08c')}}

 /* ---------- scenes: draw(now since scene start, line index, ms since line start) ---------- */
 const DRAW={
  lab(t,l,lt){wall('#241936','#332343','#1a1228');
   for(let j=0;j<5;j++){r(20+j*40,24,22,2,'#584267');flask(31+j*40,24,['#83ffca','#ff614b','#b677ff','#ffbc46','#83ffca'][j])}
   r(30,96,156,6,'#947298');r(34,102,6,48,'#584267');r(176,102,6,48,'#584267');
   flask(150,96,'#b677ff');flask(164,96,'#ffbc46');r(120,86,18,10,'#332343');r(122,88,14,6,'#25bf9e');
   const up=l===0?ease(lt/2600):1,y=150-54*up,wig=up<1?Math.sin(lt/90)*2:0;
   spr(art.Kitten,up<1?1:0,t/160,70+wig,y+(up<1?0:0))},
  serum(t,l,lt){wall('#241936','#332343','#1a1228',118);r(0,104,W,8,'#947298');r(0,112,W,6,'#584267');
   const kx=l===0?30+ease(lt/3000)*110:l===1?146:146;
   [[60,'#ff614b'],[88,'#b677ff'],[114,'#ffbc46']].forEach(([x,c],j)=>{const hit=l>0||kx>x-6;const a=hit?Math.min(1.5,l>0?1.5:(kx-(x-6))/10):0;flask(x,104,c,a);if(a>1.2){r(x+6,103,14,1,c)}})
   // the saucer
   r(160,100,24,3,'#fff4bb');r(163,98,18,2,l>1&&lt>600?'#fff4bb':'#5dff8a');if(!(l>1&&lt>600)){g.globalAlpha=.25+.1*Math.sin(t/200);r(154,86,36,14,'#5dff8a');g.globalAlpha=1}
   spr(art.Kitten,l===0?1:l===1?2:0,t/(l===1?110:170),kx,104);
   if(l===2){g.globalAlpha=.3+.2*Math.sin(t/120);r(kx-16,70,32,34,'#5dff8a');g.globalAlpha=1}},
  wake(t,l,lt){r(0,0,W,H,'#07050f');for(let j=0;j<40;j++){const a=(j*97)%W,b=(j*53)%H;r(a,b,1,1,j%3?'#584267':'#fff4bb')}
   if(l<2){g.save();g.translate(W/2,H/2);g.rotate(t/4000);for(let j=0;j<12;j++){g.rotate(Math.PI/6);r(20,-1,90,2,j%2?'#5dff8a33':'#b677ff33')}g.restore()
    const EQ=['E=mc²','iħ∂ψ/∂t=Ĥψ','∇·E=ρ/ε₀','e^iπ+1=0','ΔxΔp≥ħ/2','F=ma','S=k log W','λ=h/p','a²+b²=c²','∫e^x dx'];
    for(let j=0;j<7;j++){const k=F(t/700+j*1.7),ph=((t/700+j*1.7)%1);g.globalAlpha=Math.sin(ph*Math.PI);label(EQ[(k*3+j)%EQ.length],20+((k*61+j*37)%176),14+((k*29+j*23)%120),8,j%2?'#83ffca':'#fff4bb');g.globalAlpha=1}}
   const sc=2+(l===0?ease(lt/1500):1);spr(art.Kitten,l===3?4:0,l===3?1:t/200,W/2,H/2+20*sc,sc);
   if(l===0&&lt<400){g.globalAlpha=1-lt/400;r(0,0,W,H,'#fff');g.globalAlpha=1}
   if(l>=2){const dx=l===3?150:W/2+Math.sin(lt/400)*80,dy=l===3?40:60+Math.sin(lt/270)*40;g.globalAlpha=.35;r(dx-4,dy-4,9,9,'#ff2a2a');g.globalAlpha=1;r(dx-2,dy-2,5,5,'#ff2a2a');r(dx-1,dy-1,2,2,'#ffd0d0')}},
  belly(t,l,lt){
   if(l===4){r(0,0,W,H,'#0b0714');const z=3+ease(lt/2500)*1.2;spr(art.Onyx,0,0,W/2,H/2+26*z,z);g.globalAlpha=.5;r(0,0,W,16,'#000');r(0,H-16,W,16,'#000');g.globalAlpha=1;return}
   wall('#d8c7a0','#c2ad84','#8a6a4a',116);r(14,40,40,30,'#fff4bb');r(16,42,36,26,'#9fd3e6');r(150,60,50,56,'#a04a5a');r(150,54,50,10,'#b85c6c');
   const lift=l===0?0:l===1?ease((lt-600)/1200):1,shake=l===2?Math.sin(t/50)*2:0,oy=114-lift*52;
   const by=178+(l===1?(1-ease(lt/600))*60:0);
   if(l>0)owner(108,by);
   spr(art.Onyx,l===0?1:4,l===3?0:t/150,108+shake,oy,1);
   if(l>0&&lift>0)arms(108+shake,oy,by-70);
   if(l===2)for(let j=0;j<6;j++){const z=(t/14+j*31)%90;label('♥',30+j*32,120-z,10,'#ff614b')}},
  secret(t,l,lt){wall('#3a2a1e','#2a1e16','#241936',118);
   const open=l===0?ease((lt-1400)/1600):1;
   // hidden room behind
   r(58,22,100,96,'#0d1a16');g.globalAlpha=.5+.2*Math.sin(t/300);r(58,22,100,96,'#143a2c');g.globalAlpha=1;tank(84,112,'#25bf9e',t);tank(132,112,'#b677ff',t);r(100,70,16,12,'#110e22');r(102,72,12,8,t%900<450?'#5dff8a':'#25bf9e');
   if(l>0)spr(art.Onyx,l===3?2:1,t/170,108,116,1);
   // bookcase
   const bx=58+open*104;r(bx,20,100,98,'#6b4a2e');for(let s=0;s<4;s++){r(bx+4,24+s*23,92,20,'#3a2a1e');for(let b=0;b<11;b++){const tip=(s===1&&b===5&&l===0&&lt>500)?-4:0;r(bx+6+b*8,27+s*23+tip,6,17,['#a12549','#25bf9e','#ffbc46','#584267','#2f7fc2'][(b+s*2)%5])}}
   if(l===0&&open===0)spr(art.Onyx,3,t/200,44,116,1)},
  army(t,l,lt){r(0,0,W,H,'#8fd0e8');r(0,40,W,H,'#5aa84a');for(let x=0;x<W;x+=12){r(x,24,10,24,'#b0825a');r(x+2,20,6,4,'#b0825a')}r(0,34,W,3,'#8a6242');r(188,10,10,42,'#8a6242');
   for(let j=0;j<30;j++)r((j*37)%W,56+(j*23)%90,2,3,'#4a9440');
   const pan=l===0?(1-ease(lt/2500))*30:0;g.save();g.translate(-pan,0);
   spr(art.Dog,2,t/150,44,128,1);r(60,124,6,4,'#6b4a2e');
   spr(art.Rat,3,t/260,104,134,1,true);
   // the pigeon and the fence post
   const cyc=l===2?lt:t,ph=(cyc%2600)/2600,bonk=ph>.55&&ph<.75;const px=ph<.55?130+ph/.55*42:ph<.75?170:170-(ph-.75)/.25*40;
   spr(art.Pigeon,bonk?4:1,t/110,px,96,1,ph>=.75);if(bonk){label('✶',184,66,10,'#fff4bb')}
   g.restore()},
  plan(t,l,lt){wall('#1a1228','#241936','#110e22',120);
   r(18,12,180,90,'#584267');r(22,16,172,82,'#16324a');for(let x=22;x<194;x+=14)r(x,16,1,82,'#1d3f5c');for(let y=16;y<98;y+=14)r(22,y,172,1,'#1d3f5c');
   const land='#3f8f5a';[[34,28,34,22],[44,50,18,30],[92,24,30,20],[96,46,24,34],[124,22,54,30],[160,62,22,14]].forEach(([x,y,w,h])=>{r(x,y,w,h,land);r(x+2,y-2,w-6,2,land);r(x+3,y+h,w-8,2,land)})
   const reach=l===0?ease(lt/900)*8:l===1?8+ease(lt/900)*22:l>=2?30+ease((l===2?lt:9e3)/1600)*150:0;
   g.save();g.beginPath();g.rect(22,16,172,82);g.clip();g.globalAlpha=.55;g.fillStyle='#ff2a2a';g.beginPath();g.arc(100,34,reach,0,7);g.fill();g.globalAlpha=1;g.restore();r(99,33,3,3,'#fff4bb');
   let ox=108,row=3,flip=false,show=true;
   if(l===3)row=2;if(l===4)row=4;
   if(l===5){if(lt<700){ox=108+ease(lt/700)*150;row=1}else if(lt<3900){show=false}else{ox=258-ease((lt-3900)/2000)*150;row=5;flip=true}}
   if(l>5)row=l===7?5:0;
   if(show)spr(art.Onyx,row,t/170,ox,134,1.5,flip);
   if(l===4)label('!',108,56,16,'#ffbc46')},
  title(t,l,lt){r(0,0,W,H,'#110e22');g.globalAlpha=ease(lt/700);
   label('REIGN',W/2,52,34,'#a12549');label('REIGN',W/2,50,34,'#ffce5f');label('OF',W/2,68,12,'#fff4bb');label('ERROR',W/2,100,34,'#a12549');label('ERROR',W/2,98,34,'#ff5941');g.globalAlpha=1;
   const fall=lt<1800?-20:Math.min(140,-20+((lt-1800)/1000)**2*420);const down=fall>=140;
   spr(art.Pigeon,down?5:4,down?5:t/90,150,down?142:fall,1);if(down&&lt<3600)label('✶',150,120,10,'#fff4bb')}}

 /* ---------- flow ---------- */
 function setLine(){const L=SCENES[si].lines[li],fl=L[2]||{};l0=performance.now();typed=0;full=L[1];clearTimeout(autoT)
  who.textContent=L[0]===O?opts.name||'Onyx':L[0]===M?'Owner':'';who.className=L[0];box.className=L[0]===M?'owner':'';box.style.visibility=full?'visible':'hidden';txt.textContent=''
  if(fl.q)music(false);if(fl.m)music(true)
  if(fl.jingle&&opts.jingle&&opts.sound!==false){try{opts.jingle.currentTime=0;opts.jingle.play().catch(()=>{})}catch(e){}}
  if(fl.auto)autoT=setTimeout(next,fl.auto)}
 function next(){if(stopped)return;const S=SCENES[si];if(li<S.lines.length-1){li++}else if(si<SCENES.length-1){si++;li=0;s0=performance.now()}else{finish();return}setLine()}
 function finish(){if(stopped)return;stop();done()}
 function stop(){stopped=true;cancelAnimationFrame(raf);clearTimeout(autoT);clearInterval(musT);clearTimeout(holdT);if(ac){try{ac.close()}catch(e){}ac=null}}
 function frame(now){if(stopped||!cv.isConnected){if(!stopped)stop();return}
  const want=Math.min(full.length,F((now-l0)/32));
  if(want>typed){typed=want;txt.textContent=full.slice(0,typed);if(typed%2===0&&full[typed-1]!==' ')blip(SCENES[si].lines[li][0])}
  g.setTransform(1,0,0,1,0,0);DRAW[SCENES[si].id](now-s0,li,now-l0);
  const fade=Math.min(1,(now-s0)/350);if(fade<1){g.globalAlpha=1-fade;r(0,0,W,H,'#000');g.globalAlpha=1}
  raf=requestAnimationFrame(frame)}
 // tap to advance, hold to skip
 let holdT=0,downAt=0,held=false
 wrap.onpointerdown=e=>{e.preventDefault();downAt=performance.now();held=false;holdBar.classList.add('on');holdT=setTimeout(()=>{held=true;finish()},900)}
 const up=()=>{clearTimeout(holdT);holdBar.classList.remove('on');if(stopped||held||!downAt)return;downAt=0
  if(typed<full.length){l0=performance.now()-full.length*32-1}else next()}
 wrap.onpointerup=up;wrap.onpointercancel=()=>{clearTimeout(holdT);holdBar.classList.remove('on');downAt=0}
 wrap.oncontextmenu=e=>e.preventDefault()
 music(true);setLine();raf=requestAnimationFrame(frame)
 return stop
}
