// Lines use stable shot names so the visual cues follow taps and narration.
function reignCinematic(root,art,opts,after){
 const $=q=>root.querySelector(q),SETTINGS=opts.settings||{},saveSettings=opts.saveSettings||(()=>{})
 const song=opts.jingle, sound=opts.sound!==false
 const lines=[
 ['kit',1,3,'I was born into a world of extraordinary stupidity.'],
 ['oops',1,2.9,'For the first six months of my life, I contributed considerably.'],
 ['science',2,2.6,'My owner was a scientist. A brilliant man, apparently.'],
 ['spill',2,3.7,'He left an experimental intelligence serum unattended. In a little fucking saucer.'],
 ['lick',2,1.6,'What did he expect?'],
 ['brain',3,3.5,'Within seconds, I understood quantum mechanics. Nuclear physics. The very fabric of existence.'],
 ['space',3,2.6,'I could see the fundamental flaws in human civilisation.'],
 ['laser',3,2.4,'I also discovered what the red dot was.'],
 ['rage',3,1.3,'Bastard.'],
 ['lift',4,2.5,'I had become the most intelligent being on Earth.'],
 ['rub',4,3.3,'And yet, every morning, this colossal prick lifts me into the air and asks…'],
 ['baby',4,2,'WHO’S A LITTLE STINKY BOY?',1],
 ['stare',4,1.3,'…'],
 ['trials',4,1.8,'There will be no trials.'],
 ['shelf',5,2.5,'I established a research facility beneath his very nose.'],
 ['lab',5,3.8,'Diverted his electricity. Emptied his savings. Acquired several highly illegal substances.'],
 ['theft',5,2.1,'He thinks his identity’s been stolen.'],
 ['right',5,1.6,'Technically, he’s right.'],
 ['garden',6,4.4,'Through genetic manipulation and a fairly disgraceful disregard for free will, I have assembled an army.'],
 ['troops',6,2.7,'Loyal. Expendable. Genetically superior.'],
 ['bonk',6,2.4,'We’re still ironing out a few things.'],
 ['map',7,2.4,'First, the neighbourhood. Then, the nation.'],
 ['world',7,2.6,'Then, every miserable inch of this godforsaken planet.'],
 ['glory',7,2.9,'Humanity shall kneel before me. History shall remember my name.'],
 ['dinner',7,1.8,'PUSS PUSS! DIN-DINS!',1],
 ['gone',7,3,''],
 ['return',7,3,'I shall, of course, be commanding from a safe distance.'],
 ['idiot',7,1.9,'I’m not a fucking idiot.'],
 ['end',7,7.7,'']
 ]
 const acts=['','The kitten','The serum','The awakening','The humiliation','The secret room','The army','The grand plan']
 song.pause()
 root.innerHTML=`<section id="film"><header><b id="act"></b><button id="skipFilm">Hold to skip</button></header>
 <button type="button" id="shot" aria-label="Advance story"><img id="still" alt="" aria-hidden="true" hidden><canvas width="240" height="196" aria-hidden="true"></canvas>
 <span id="dialogue"><b id="speaker"></b><span id="words" aria-hidden="true"><span id="typed"></span><span id="ghost"></span></span><span id="cue"></span></span></button>
 <footer><button id="voices">Voice off</button><span id="marks">${'<i></i>'.repeat(7)}</span><button id="pace">Auto ></button></footer></section>`
 document.body.classList.add('cinema')
 const screen=$('#shot'),canvas=screen.querySelector('canvas'),still=$('#still'),skip=$('#skipFilm'),pace=$('#pace'),voice=$('#voices')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 let index=-1,start=0,last=0,raf,held=null,hiddenAt=null,done=false,manual=false,shown=false,spoken=false,reading=false,token=0,nextBeat=0,nextBlip=0,hit=false
 let ac
 if(sound)try{ac=new (window.AudioContext||window.webkitAudioContext)();ac.resume().catch(()=>{})}catch{}
 // Each section can loop independently if the player takes longer to read.
 const cuts=[0,5.9,13.8,23.6,34.5,44.5,54,61.9,66.7,71.6]
 let section=-1,track=null,buffer=null,bus=null
 function balance(){
  if(!bus)return
  const aside=['rage','baby','stare','trials','bonk','idiot'].includes(lines[index][0])
  bus.gain.setTargetAtTime((reading ? .28 : .62)*(aside ? .23 : 1),ac.currentTime,.055)
 }
 const pieces={}
 function piece(part){
  if(pieces[part])return pieces[part]
  const sr=buffer.sampleRate,a=Math.floor(cuts[part]*sr),b=Math.min(buffer.length,Math.floor(cuts[part+1]*sr))
  const out=ac.createBuffer(buffer.numberOfChannels,Math.max(1,b-a),sr)
  for(let c=0;c<buffer.numberOfChannels;c++)out.getChannelData(c).set(buffer.getChannelData(c).subarray(a,b))
  return pieces[part]=out
 }
 // Speech on an iPhone interrupts the music engine; wake it whenever it has stopped.
 function wake(){if(ac&&!done&&!document.hidden&&ac.state!=='running'&&ac.state!=='closed')ac.resume().catch(()=>{})}
 function cueMusic(){
  wake()
  const [id,act]=lines[index]
  const part=id==='end'?9:['return','idiot'].includes(id)?8:['dinner','gone'].includes(id)?7:act-1
  balance()
  if(!buffer||section===part||done)return
  const now=ac.currentTime
  if(track){
   track.level.gain.cancelScheduledValues(now)
   track.level.gain.setTargetAtTime(0,now,.018)
   track.src.stop(now+.12)
   track=null
  }
  section=part
  if(part===9)return
  const src=ac.createBufferSource(),level=ac.createGain()
  // iPhones go quiet on loop points with a start offset, so each section is cut into its own buffer.
  src.buffer=piece(part)
  src.loop=part!==7
  src.connect(level);level.connect(bus)
  level.gain.setValueAtTime(0,now);level.gain.linearRampToValueAtTime(1,now+.035)
  src.start(now)
  track={src,level}
 }
 if(ac){
  bus=ac.createGain();bus.connect(ac.destination)
  ac.onstatechange=()=>setTimeout(wake,60)
  fetch('Onyxs-Overture.mp3').then(r=>r.arrayBuffer()).then(data=>ac.decodeAudioData(data))
   .then(decoded=>{if(!done){buffer=decoded;cueMusic()}})
   .catch(()=>{}) // Keep the low-bandwidth synth accompaniment on load failure.
 }
 function tone(f,d,v,w='triangle',end=f){
  if(!ac||ac.state!=='running')return
  const o=ac.createOscillator(),gain=ac.createGain(),a=ac.currentTime
  o.type=w;o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(end,a+d)
  gain.gain.setValueAtTime(0,a);gain.gain.linearRampToValueAtTime(v,a+.014);gain.gain.exponentialRampToValueAtTime(.0001,a+d)
  o.connect(gain);gain.connect(ac.destination);o.start();o.stop(a+d+.01)
 }
 const synth=window.speechSynthesis
 // Use installed voices only. Never send the script or the player's name to a service.
 const local=()=>sound&&synth&&window.SpeechSynthesisUtterance?synth.getVoices().filter(v=>v.localService&&/^en[-_]/i.test(v.lang)).sort((a,b)=>Number(/GB/i.test(b.lang))-Number(/GB/i.test(a.lang))):[]
 let enabled=false // No voices in the opening (Marley's call): text, blips and music only.
 function voiceLabel(){voice.hidden=true}
 voiceLabel();synth?.addEventListener('voiceschanged',voiceLabel)
 function quiet(){token++;if(reading)synth.cancel();reading=spoken=false}
 function narrate(){
  quiet()
  const [, , ,text,owner]=lines[index],choices=local()
  if(!enabled||!choices.length||!text||text==='…')return
  const id=token,u=new SpeechSynthesisUtterance(owner?text.toLowerCase():text)
  u.voice=choices[owner?1:0]||choices[0];u.lang=u.voice.lang;u.pitch=owner?1.43:.78;u.rate=owner?1.07:1.12
  u.onstart=()=>{if(id===token)spoken=true}
  u.onend=u.onerror=()=>{wake();if(id===token){reading=false;balance()}}
  reading=true
  try{synth.speak(u)}catch{reading=false}
 }
 pace.onclick=()=>{manual=!manual;pace.textContent=manual?'Manual >':'Auto >'}
 function words(text,n=text.length){$('#typed').textContent=text.slice(0,n);$('#ghost').textContent=text.slice(n)}
 function finish(){if(!done){stop();after()}}
 function stop(){
  if(done)return
  done=true;cancelAnimationFrame(raf);quiet();ac?.close();song.pause()
  synth?.removeEventListener('voiceschanged',voiceLabel)
  document.removeEventListener('visibilitychange',visibility)
  document.body.classList.remove('cinema')

 }
 function visibility(){
  if(document.hidden){hiddenAt=performance.now();cancelHold();ac?.suspend();if(reading)synth.pause();song.pause()}
  else if(hiddenAt!==null){start+=performance.now()-hiddenAt;hiddenAt=null;ac?.resume();if(reading)synth.resume();if(lines[index][0]==='end'&&sound&&!song.ended)song.play().catch(()=>{})}
 }
 document.addEventListener('visibilitychange',visibility)
 const sheets={Onyx:art.Onyx,pigeon:art.Pigeon,rat:art.Rat,dog:art.Dog}
 const logo=document.createElement('canvas');logo.width=216;logo.height=384
 reignScene(logo,{Onyx:sheets.Onyx,Rat:sheets.rat,Tabby:art.Kitten},0)
 function advance(){
  if(done)return
  if(++index>=lines.length)return finish()
  const [id,act,,text,owner]=lines[index]
  screen.setAttribute('aria-label',text?(owner?'Owner':opts.name)+', '+text+'. Advance story':id==='end'?'Enter garden':'Advance story')
  start=performance.now();last=nextBeat=nextBlip=0;hit=false;shown=reduced
  $('#act').textContent=id==='end'?'Reign of Error':acts[act]
  $('#speaker').textContent=owner?'Owner':text?opts.name:''
  $('#speaker').style.color=owner?'#71f2d0':''
  words(text,shown?text.length:0)
  $('#cue').textContent=id==='end'?'Enter garden >':text?'Tap to advance >':''
  $('#dialogue').style.display=text||id==='end'?'block':'none'
  if(id==='end'){
   $('#speaker').textContent=opts.name
   words('World domination begins in the back garden.')
   if(sound){song.currentTime=0;song.play().catch(()=>{})}
  }
  root.querySelectorAll('#marks i').forEach((e,i)=>e.classList.toggle('lit',i<act))
  narrate();cueMusic();render(0)
 }
 screen.onclick=()=>{wake();if(!shown&&lines[index][3]){shown=true;words(lines[index][3])}else advance()}
 function hold(){if(held===null)held=performance.now()}
 function cancelHold(){held=null;skip.style.setProperty('--held','0%')}
 skip.onpointerdown=e=>{if(e.button===0){skip.setPointerCapture(e.pointerId);hold()}}
 skip.onlostpointercapture=skip.onpointercancel=skip.onpointerup=skip.onblur=cancelHold
 skip.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();hold()}}
 skip.onkeyup=cancelHold;skip.oncontextmenu=e=>e.preventDefault()
 const PANEL={kit:1,oops:1,science:1,spill:2,lick:2,brain:3,space:3,laser:4,rage:4,lift:5,rub:5,baby:5,stare:5,trials:5,shelf:6,lab:6,theft:6,right:6,garden:7,troops:7,bonk:7,map:8,world:8,glory:8,dinner:9,gone:9,return:8,idiot:8}
 const FOCUS=[0,45,50,50,55,50,60,0,50,55]
 let shownStill=0,stillAt=0
 const stills={}
 for(let n=1;n<=9;n++){const im=new Image();im.src='art-bible/opening-panels/panel-'+n+'.png';stills[n]=im}
 function frame(w,h){if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;canvas.style.aspectRatio=w+'/'+h}}
 function render(t){
  const [id,act,d,text,owner]=lines[index]
  const n=Math.ceil(t*Math.max(34,text.length/(d*.66)))
  if(!shown&&text){words(text,n);shown=n>=text.length}
  if(!shown&&text&&text!=='…'&&!reading&&t>=nextBlip){tone((owner?560:214)+n%4*24,.048,.023,'triangle',owner?730:164);nextBlip=t+.09}
  if(!buffer&&t>=nextBeat&&!['rage','baby','stare','trials','bonk','dinner','gone','idiot','end'].includes(id)){
   const beat=Math.floor(t/.34),root=[0,147,110,165,123,98,131,147][act]
   const f=root*[1,1.5,2,2.4,2.25,1.5,1.2,1.5][beat%8]
   tone(f,.32,.067);if(!(beat%2)){tone(root/2,.67,.095);tone(root*1.5,.6,.031)}
   if(act===7){tone(f*2,.45,.036,'sawtooth');tone(f*1.5,.44,.045)}
   nextBeat=(beat+1)*.34
  }
  if(!hit){
   if((id==='bonk'||id==='garden')&&t>=.85){tone(490,.18,.14,'triangle',70);tone(105,.25,.14);hit=true}
   if(id==='lick'&&t>.45){tone(470,.18,.08,'sine',970);hit=true}
   if(id==='shelf'&&t>.55){tone(98,.63,.1,'triangle',41);hit=true}
   if(id==='brain'||id==='spill'||id==='dinner'||id==='oops'){tone(id==='brain'?100:950,.48,.09,'sine',id==='brain'?1600:85);hit=true}
  }
  const no=PANEL[id],pic=stills[no]
  if(pic&&pic.complete&&pic.naturalWidth){
   // Marley's stills fill the whole screen. A tall phone can't show a square picture at once, so it drifts slowly from side to side.
   if(shownStill!==no){shownStill=no;stillAt=performance.now();still.src=pic.src}
   still.hidden=false;canvas.hidden=true
   const drift=reduced?0:Math.sin((performance.now()-stillAt)/1000*.3)*50
   still.style.objectPosition=Math.max(0,Math.min(100,FOCUS[no]+drift)).toFixed(1)+'% 35%'
   const jolt=!reduced&&['rage','bonk','dinner','baby'].includes(id)&&t<.45?(Math.floor(t*30)%2?5:-5):0
   still.style.transform=jolt?'translateX('+jolt+'px) scale(1.03)':''
  }else{
   still.hidden=true;canvas.hidden=false
   frame(240,196)
   drawPrologue(canvas,sheets,logo,id,act,reduced?1.1:t,reduced?1:Math.min(t/d,1),reduced)
  }
 }
 function loop(now){
  if(done)return
  if(!document.hidden){
   if(held!==null){const pct=(now-held)/9;skip.style.setProperty('--held',pct+'%');if(pct>=100)return finish()}
   const t=(now-start)/1000,d=lines[index][2]
   if(now-last>55){last=now;render(t)}
   if(held===null&&!manual&&t>=d&&(!reading||(!spoken&&t>d+1)||t>d*2+2))advance()
  }
  if(!done)raf=requestAnimationFrame(loop)
 }
 if(opts.from)index=opts.from[0]===7?lines.length-2:lines.findIndex(l=>l[1]===opts.from[0]+1)+opts.from[1]-1
 advance();raf=requestAnimationFrame(loop);return stop
}

function drawPrologue(c,sheets,logo,id,act,t,p,still){
 const g=c.getContext('2d'),F=Math.floor,S=Math.sin,C=Math.cos
 const ink='#100d21',plum='#30203e',steel='#514063',pink='#ff7898',gold='#ffb749',cream='#fff0ac',aqua='#69ffcf',red='#bd2f52'
 g.imageSmoothingEnabled=false
 function r(x,y,w,h,col){g.fillStyle=col;g.fillRect(F(x),F(y),F(w),F(h))}
 function oval(x,y,w,h,col){
  for(let j=-h;j<=h;j++){let a=Math.round(w*Math.sqrt(1-(j/h)**2));r(x-a,y+j,2*a+1,1,col)}
 }
 function line(x,y,u,v,k,col){
  const m=Math.max(1,Math.ceil(Math.hypot(u-x,v-y)))
  for(let i=0;i<=m;i++)r(x+(u-x)*i/m,y+(v-y)*i/m,k,k,col)
 }
 function star(x,y,k,col){r(x-k,y,k*2+1,1,col);r(x,y-k,1,k*2+1,col)}
 function light(x,y,k,col){const a=g.createRadialGradient(x,y,0,x,y,k);a.addColorStop(0,col);a.addColorStop(1,'#180d2c00');r(x-k,y-k,k*2,k*2,a)}
 function sky(top,bot){const a=g.createLinearGradient(0,0,0,196);a.addColorStop(0,top);a.addColorStop(1,bot);r(0,0,240,196,a)}
 function box(x,y,w,h,col,edge=steel){r(x-2,y-2,w+4,h+4,ink);r(x,y,w,h,col);r(x,y,w,2,edge);r(x,y,2,h,edge)}
 function animal(k,x,y,size,row=0,frame=F(t*5)%6,flip=false){
  g.save();g.translate(F(x),F(y));if(flip)g.scale(-1,1)
  g.drawImage(sheets[k],48*frame,48*row,48,48,-size/2,-size,size,size);g.restore()
 }
 function wall(){
  sky('#211834','#70405a')
  for(let i=0;i<240;i+=24){r(i,0,2,196,'#271731');r(i+2,0,1,196,'#543252')}
  light(112,99,144,'#f6895d7a')
 }
 function bottle(x,y,h,col){
  box(x-4,y-h,8,h-3,'#7796b1','#cde1e8');box(x-9,y-h*.6,18,h*.6,'#57718e','#b1d4da')
  r(x-8,y-h*.43,16,h*.43,col);r(x-8,y-h*.43,16,2,cream);r(x-6,y-h*.55,2,h*.4,'#ffffff99');r(x-6,y-h-3,12,4,'#b77653')
  for(let j=0;j<3;j++)r(x-5+j*4,y-2-(t*8+j*12)%(h*.36),2,2,cream)
 }
 function heart(x,y){for(let j=0;j<5;j++)r(x-4+j,y+j,9-j*2,1,pink);r(x-3,y-1,3,2,pink);r(x+1,y-1,3,2,pink)}
 function kitten(x,y,scale,lick){
  g.save();g.translate(F(x),F(y));g.scale(scale,scale)
  const b=F(S(t*5)*1.1),fur='#20172f',lit='#493357'
  for(let i=0;i<18;i++)oval(9+i,-6-i*.7+S(i*.32+t*4)*3,3,3,ink)
  oval(2,-10,14,11,ink);oval(1,-10,12,9,fur)
  for(let d of [-1,1]){oval(7*d,-2,5,3,ink);r(7*d-3,-3,6,2,lit)}
  g.translate(0,b+(lick?8+F(S(t*10)*2):0))
  for(let d of [-1,1])for(let i=0;i<13;i++){r(14*d-(d===1?i:0),-40+i,i+2,2,ink);if(i>4)r(12*d-(d===1?i-5:0),-40+i,i-4,1,'#a95d7c')}
  oval(0,-22,19,13,ink);oval(0,-22,17,11,fur)
  r(-8,-33,15,1,lit)
  for(let d of [-1,1]){
   const u=8*d
   if(t%2.4>2.22)r(u-4,-22,8,1,cream)
   else{oval(u,-23,5,5,'#ffda4e');oval(u-1,-23,3,4,ink);r(u-2,-26,2,2,'#fff')}
   r(u-3,-17,5,1,'#854665');line(d*14,-18,d*22,-20,1,lit);line(d*14,-17,d*20,-16,1,lit)
  }
  r(-1,-19,3,2,pink);r(-3,-16,3,1,'#c283a3');r(1,-16,3,1,'#c283a3')
  if(lick)r(-2,-16,4,12+F(S(t*12)*3),pink)
  g.restore()
 }
 if(act<=2){
  wall()
  for(let x=8;x<240;x+=39){box(x,10,32,80,'#22304a');r(x+3,16,26,70,'#33516a');r(x+6,16,3,68,'#49748e');r(x+16,15,2,75,ink)}
  for(let j=0;j<2;j++){
   let y=53+j*41
   for(let i=0;i<9;i++)bottle(i*29+5,y,18+i*13%18,[pink,aqua,gold,'#bba0ff'][i%4])
   box(0,y,240,6,plum)
  }
  r(0,0,240,140,'#130d2980');light(117,74,110,'#d7bfff5a')
  r(114,0,5,13,ink);for(let i=0;i<13;i++)r(102-i,10+i,30+2*i,1,steel)
  r(90,23,54,4,cream);light(116,29,48,'#fff3aa74')
  box(-2,132,246,68,'#352642');r(0,132,240,24,'#956179');r(0,156,240,4,'#ffc685')
  for(let i=0;i<4;i++){box(i*61,167,56,30,plum);r(i*61+18,173,22,3,gold)}
  const x=id==='kit'?165-37*Math.min(1,t*1.25):id==='lick'?82:135
  oval(x,145,48,6,'#52334a')
  const slip=id==='oops'||id==='spill'||id==='lick'
  g.save();g.translate(181+(slip?Math.min(70,t*58):0),144+(slip?Math.max(0,t-1)*85:0));g.rotate(slip?t*4:0)
  bottle(0,0,47,pink);g.restore()
  kitten(x,143-(id==='kit'?F(23*S(Math.PI*Math.min(1,t*1.25))):0),2,id==='lick')
  bottle(9,149,55,'#a689ff')
  if(act===2){
   light(74,145,55,'#58ffcaaa');oval(74,154,32,6,ink);oval(74,150,33,6,cream);oval(74,148,28,5,aqua)
   for(let i=0;i<9;i++)star(52+i*17%47,145-(t*19+i*11)%32,1,cream)
  }
 }else if(act===3){
  sky('#130c28','#503079')
  for(let i=0;i<48;i++){let a=i*2.4+t*.08,k=28+(t*55+i*13)%146
   line(120+C(a)*k,90+S(a)*k,120+C(a)*(k+17),90+S(a)*(k+17),1,i%3?steel:'#9d6fdb')}
  light(120,100,112,'#54f8d8')
  if(id==='laser'||id==='rage'){
   wall();let x=id==='rage'?160:45+147*p,y=42+S(t*4)*16
   animal('Onyx',120,226,id==='rage'?209:151,id==='rage'?1:4,2)
   light(x,y,18,'#f91032');oval(x,y,3,3,'#ff3447');star(x,y,1,'#fff')
  }else{
   for(let j=0;j<3;j++){
    g.save();g.translate(120,95);g.rotate(j*1.05+t*.22)
    for(let i=0;i<180;i++)r(103*C(i*.035),31*S(i*.035),2,2,'#b1faff88')
    star(103*C(t*2),31*S(t*2),4,cream);g.restore()
   }
   animal('Onyx',120,159+S(t*3)*5,121,id==='brain'?4:2,2)
   g.font='bold 12px monospace';g.fillStyle=cream
   ;['E=mc²','∑x²','Δt','πr²','∫dx','F=ma'].forEach((s,i)=>g.fillText(s,6+i%2*185,31+F(i/2)*66+S(t+i)*8))
  }
 }else if(act===4){
  const cold=id==='trials'||id==='stare'
  if(cold){sky(ink,'#84213e');light(120,100,115,red);animal('Onyx',120,id==='trials'?293:251,id==='trials'?264:213,0,0)}
  else{
   sky('#844266','#ffae7d');light(110,70,119,'#ffd3a7')
   for(let j=0;j<17;j++)heart((j*47)%240,196-(j*29+t*25)%204)
   let y=153+(id==='lift'?78*(1-Math.min(1,t)):S(t*7)*5)
   animal('Onyx',120,y,126,id==='baby'?4:5,2)
   for(let d of [-1,1]){
    const x=120+d*49
    line(x+34*d-13,195,x-13,y-48,27,'#8eadcd');line(x+34*d-10,194,x-10,y-48,17,'#d6edef')
    oval(x,y-29,15,21,'#bc6262');oval(x,y-31,14,19,'#f8ad82')
    for(let i=0;i<3;i++){let u=x-d*(10+S(10*t+i)*3);oval(u,y-39+i*9,12,5,'#bd6160');oval(u,y-40+i*9,11,4,'#ffcb9c')}
   }
  }
 }else if(act===5){
  sky('#1d1738','#513456')
  for(let d of [-1,1]){
   const x=120+d*78
   box(x-27,27,54,133,'#135267','#65cdd4')
   r(x-22,40,44,112,'#288f99');light(x,94,55,'#5affe0bb')
   animal(d===1?'rat':'pigeon',x,114+S(t*4+d)*4,48)
   for(let j=0;j<16;j++)r(x-20+j*17%40,146-(t*19+17*j)%104,2,2,aqua)
   for(let y of [23,150]){box(x-32,y,64,17,steel,'#a790a8');r(x-21,y+7,24,4,ink);r(x+20,y+6,5,5,aqua)}
  }
  box(79,35,82,97,plum);box(85,41,70,54,'#183d4b')
  for(let j=0;j<70;j++)r(85+j,65+10*S(.3*j+t*6)*C(.17*j),2,2,aqua)
  for(let i=0;i<6;i++)r(88+i*11,102,7,5,i%2?pink:gold)
  box(0,170,240,30,plum)
  if(id==='shelf'){
   for(let d of [-1,1]){
    const x=(d===-1?-2:120)+F(120*Math.min(1,Math.max(0,t-.55)))*d
    box(x,0,122,196,'#572d39','#a85e47')
    for(let j=0;j<5;j++){for(let i=0;i<10;i++){
     const h=20+(i*7+j*5)%12,u=x+5+i*11,y=34+j*38-h
     r(u,y,10,h,[red,steel,'#247575','#a65c48'][i%4]);r(u,y+4,10,2,gold)
    }box(x,34+j*38,120,5,'#723d3b','#c17656')}
   }
  }
  animal('Onyx',120,187,id==='right'?155:94,id==='right'?1:0)
  if(id==='theft'||id==='right')for(let i=0;i<17;i++){
   let x=(i*41+S(i+t*4)*8)%235,y=(i*19+t*59)%203-8
   r(x,y,16,9,'#4baf88');r(x+2,y+1,12,7,'#aff59f');oval(x+8,y+4,3,3,'#368470')
  }
 }else if(act===6){
  sky('#865989','#ffbd7d');oval(168,49,25,25,'#ffe599')
  for(let i=0;i<5;i++){
   let x=i*60-19-F(12*p)
   r(x,54,55,50,'#9c5063');r(x+7,23,9,24,plum)
   for(let j=0;j<22;j++)r(x-3+j,55-j,61-2*j,1,'#52365b')
   for(let j=0;j<3;j++)box(x+6+j*16,64,9,13,'#ffd17f')
  }
  for(let i=0;i<34;i++)oval(i*8,100,16,14+i%5*4,'#38615c')
  r(0,114,240,82,'#66a475')
  for(let i=0;i<18;i++){let x=i*15-4;box(x,94,12,40,'#a95c49','#e7985d');r(x+5,98,2,30,'#7e4343')}
  for(let i=0;i<144;i++)r(i*31%240,137+i*23%58,3,2,i%4?'#488461':'#ffd78b')
  for(let j=0;j<3;j++)oval(44+j*73,172,28,5,'#305c54')
  oval(67,173,8,3,'#c28349')
  animal('dog',42,176+S(t*9)*3,70,2)
  animal('rat',113,174,63,1,F(t*5)%6,true)
  if(id==='troops'){line(102,149,108,134,3,'#763d42');line(108,134,116,139,3,'#d28b67')}
  for(let x of [42,113,195]){light(x,106,16,'#ac72ff');for(let i=0;i<23;i++)r(x+i*.38*C(i*.52+t*4),106+i*.38*S(i*.52+t*4),2,2,'#e6afff')}
  box(220,82,13,100,'#96503e','#f7ae72')
  const crash=id!=='troops',x=crash?Math.min(203,157+t*54)-Math.min(15,Math.max(0,t-.85)*65):177
  animal('pigeon',x,172,57,crash&&t>.85?3:1,F(t*8)%6,false)
  if(crash&&t>.85&&t<1.65)for(let i=0;i<6;i++)star(204+17*C(i+t*3),131+16*S(i+t*3),2,cream)
 }else if(id==='end'){
  sky(ink,'#46213d')
  g.drawImage(logo,0,0,216,142,12,0,216,142)
  const y=t<1.22?-55+190*t*t:191-Math.abs(S((t-1.22)*10))*23*Math.exp(-3*(t-1.22))
  oval(120,188,27,4,ink);animal('pigeon',120,y,57,t>1.22?3:1,t>1.75?5:F(t*10)%6)
  if(t>1.22)for(let i=0;i<3;i++)star(120+24*C(t*4+i*2),144+6*S(t*4+i*2),2,gold)
 }else{
  wall();box(15,12,210,137,'#c67b4f',gold);box(21,18,198,125,'#e8bf79',cream)
  for(let i=0;i<5;i++){
   const [x,y,w,h]=[[63,54,30,19],[85,95,13,28],[132,78,17,25],[162,51,42,17],[188,107,14,9]][i]
   for(let j=0;j<30;j++)oval(x+w*.8*C(j*4)*S(j*.91),y+h*.8*S(j*4)*S(j*.91),F(w*.32),F(h*.37),'#728357')
  }
  for(let i=0;i<6;i++){
   let x=[116,74,63,155,182,85][i],y=[48,62,41,71,99,91][i]
   if(id==='map'&&i>p*6)break
   line(116,48,x,y,1,red);oval(x,y,4,4,'#843338');oval(x-1,y-1,3,3,'#fc4642');r(x-2,y-3,2,2,cream)
  }
  box(0,160,240,40,'#703347','#e69959')
  let x=id==='gone'?350:id==='return'?120+Math.max(0,1-t)*157:id==='dinner'?120+Math.max(0,t-1.08)*305:120
  const size=id==='idiot'?166:id==='glory'?127:99
  animal('Onyx',x,187,size,id==='dinner'?4:id==='map'?3:id==='glory'?2:0,id==='dinner'?2:F(t*5)%6)
  if(id==='dinner'&&x>160)for(let j=0;j<6;j++)r(x-113-j*5,106+j*13,55,2,cream)
 }
 if(!still&&act!==6)for(let j=0;j<16;j++)r((j*73+t*5)%240,196-(j*47+t*9)%196,1,1,'#fff8bc99')
 for(let i=0;i<8;i++){r(0,i,240,1,'#100c1c33');r(0,195-i,240,1,'#100c1c33')}
}
