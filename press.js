// Print Club · banco serigrafico. The campaign and the edition table share the same blade.
// Coordinates are relative to the 300 x 300 stencil. The wet film never enters the puzzle state.
const Press=(()=>{
 const reduce=()=>!!Vault.quiet();
 const sheet='<canvas class="wetPass" width="684" height="800" aria-hidden="true"></canvas>';
 const ease=t=>1-(1-t)**3, smooth=t=>t*t*(3-2*t);
 function frames(el,ms,paint,done=()=>{}){
  const start=performance.now();
  function frame(t){
   if(!el.isConnected)return;
   const p=ms?cl((t-start)/ms):1;paint(p);
   if(p<1)requestAnimationFrame(frame);else done()
  }
  frame(start)
 }
 // Cached lamination and fittings. Fine highlights on the moving ridge are painted separately.
 let tool;
 function timber(){
  if(tool)return tool;
  tool=tex(640,126);const g=tool.getContext('2d');g.scale(2,2);
  box(g,9,24,302,33,4,'#35221950');
  box(g,11,30,298,23,2,grad(g,0,33,0,53,'#132d2b','#42645d','#244741','#122b2b'));
  box(g,4,10,312,34,6,grad(g,0,10,0,44,'#4e3019','#f2d89e','#765130','#382205'));
  box(g,5,30,310,10,3,grad(g,0,29,0,40,'#484333','#ffebbd','#b59366','#e7c892','#624125'));
  box(g,1,1,318,31,9,'#694726');
  box(g,2,1,316,28,8,grad(g,0,1,0,29,'#ffe3a2','#f1b970','#d99650','#e4a462','#ab6936','#955229'));
  box(g,8,3,304,1.8,1,'#fff0c391');
  for(let i=0;i<20;i++){
   let x=9+i*59%270,y=5+i*11%21;
   stroke(g,'M'+x+' '+y+'q24 '+(i%5-2)+' '+Math.min(310-x,35+i*6%80)+' 0',i%3?'#83410c41':'#ffedb84d',.7)
  }
  for(const x of [19,301]){
   dot(g,x,16,6.6,'#ffe4a0');dot(g,x,15,6.5,'#693b22');dot(g,x,15,5,grad(g,x-4,9,x+5,20,'#fff1c8','#d8c8a9','#775c42'));
   stroke(g,'M'+(x-3)+' 17l6 -4','#56472c',1.8)
  }
  txt(g,'P R I N T    C L U B',160,19,10,'#773c1c');
  return tool
 }
 function blade(g,y,color,k,tilt,flow){
  g.save();g.translate(150,y);g.rotate(tilt);g.translate(-150,0);g.scale(1,1-k*.09);
  for(let i=3;i>0;i--)box(g,-4-i*2,-42,308+i*4,50+i*3,11,'#1c130e16');
  g.drawImage(timber(),-10,-55,320,63);
  // Raised meniscus with a changing leading edge and glints.
  const h=5+3*k;
  g.beginPath();g.moveTo(6,-6);g.quadraticCurveTo(-3,6,10,7);
  for(let x=10;x<291;x+=4)g.lineTo(x,h+Math.sin(x*.071+flow)*1.5+Math.cos(x*.17-flow)*.8+Math.sin(x*.022+flow)*1.6);
  g.quadraticCurveTo(303,7,294,-6);g.closePath();g.fillStyle=color;g.fill();g.clip();
  g.fillStyle=grad(g,0,-6,0,11,'#1308078c','#471b1326','#fffcdd41','#ffffff0e','#160c0675');g.fillRect(0,-6,300,20);
  for(let i=0;i<12;i++){
   let x=7+i*23+4*Math.sin(i+flow),y=1.5+1.6*Math.sin(x*.078+flow);
   box(g,x,y,4+12*Math.sin(i+flow*.28)**2,1.6,1,i%3?'#ffffff97':'#fffad3cb')
  }
  g.restore()
 }
 function gauge(){
  let last=0,t=performance.now(),v=0;
  return p=>{
   let now=performance.now(),dt=Math.max(6,now-t);
   let speed=Math.abs(p-last)*1000/dt;
   v=v*Math.pow(.5,dt/36)+Math.min(6,speed)*(1-Math.pow(.5,dt/36));
   if(p!==last)sound.friction(v);last=p;t=now;return v
  }
 }
 function gloss(g,img,y,opacity){
  g.save();g.drawImage(img,0,0,300,300);
  g.globalCompositeOperation='source-atop';g.globalAlpha*=opacity;
  g.fillStyle=grad(g,0,y-88,9,y-27,'#fff0','#fff2','#fff6','#fffcdb09','#2815071a');
  g.fillRect(0,0,300,300);g.restore()
 }
 function pass(el,id,p,k,dx,alpha=1){
  const g=el.getContext('2d'),ink=inks[id],y=p*300;
  g.setTransform(2,0,0,2,42,112);g.clearRect(-21,-56,342,400);
  g.save();g.beginPath();g.rect(0,0,300,y);g.clip();
  if(alpha&&!reduce())gloss(g,ink.a,y,alpha);else g.drawImage(ink.a,0,0);
  g.restore();
  if(alpha&&!reduce()){
   g.globalAlpha=alpha;blade(g,y,ink.v,cl(k*.24+.28),cl(dx*.0004,-.024,.024),p*9);g.globalAlpha=1
  }
 }
 function hand(el,id){
  const meter=gauge();
  return (p,dx)=>pass(el,id,p,meter(p),dx)
 }
 function auto(el,id,from){
  if(!el?.isConnected)return;
  const manual=!!from;
  frames(el,reduce()?0:manual?Math.round(165+165*(1-from)):635,t=>{
   let x=cl(t/.85),p=manual?from+(1-from)*ease(x):.54*x+.46*smooth(x);
   pass(el,id,p,2+Math.sin(x*pi),0,(manual?1:cl(t*13))*cl((1-t)*6))
  })
 }
 function lift(el,from,ink){
  const lid=el.querySelector('.pressLid');if(!lid?.isConnected)return;
  const print=tex(300);print.getContext('2d').drawImage(ink,0,0);
  lid.appendChild(print);lid.style.animationDelay=(from?.11:.52)+'s';
  const flash=document.createElement('div');flash.className='prGlint';flash.style.animationDelay=(from?.29:.68)+'s';el.appendChild(flash)
 }
 // Different inks, same separations. Re-colour individual pigments, retaining cutouts and fine details.
 const finishes=[tr('Originale'),tr('Rame'),'Aurora'];
 const stock=['#fff6df','#173d39','#1a2442'];
 const dyes=[
  [],
  ['#522938','#884129','#be6135','#e09552','#ffce81','#fff0bc','#fff5dc'],
  ['#582e72','#33428b','#127997','#21b9b1','#98efac','#fff0ac','#fef9eb']
 ];
 function pigment(r,g,b,n){
  if(!n)return 'rgb('+[r,g,b]+')';
  const l=.25*r+.61*g+.14*b;
  let i=l<58?0:l<89?1:l<125?2:l<164?3:l<201?4:l<231?5:6;
  if(n===2&&r>g+55)return l>145?'#ff9572':'#ee537b';
  if(n===2&&i===5&&b<171)return '#79f9d8';
  return dyes[n][i]
 }
 function plate(id,n){
  const img=tex(300),g=img.getContext('2d'),src=inks[id];g.drawImage(src.a,0,0);
  let color=src.v;
  if(n){
   const data=g.getImageData(0,0,300,300),a=data.data,cache=new Map();
   for(let i=0;i<a.length;i+=4){
    if(!a[i+3])continue;
    const k=a[i]*65536+a[i+1]*256+a[i+2];
    let d=cache.get(k);
    if(!d){d=parseInt(pigment(a[i],a[i+1],a[i+2],n).slice(1),16);cache.set(k,d)}
    a[i]=d>>16;a[i+1]=d>>8&255;a[i+2]=d&255
   }
   g.putImageData(data,0,0);g.fillStyle=src.v;g.fillRect(0,0,1,1);
   color=pigment(...g.getImageData(0,0,1,1).data.slice(0,3),n);g.clearRect(0,0,1,1);
   g.globalCompositeOperation='source-atop';
   g.fillStyle=n===1?grad(g,0,0,260,150,'#631d2144','#ffdd8f22','#fffeca83','#56162d45','#ffe2a12a','#ffc37356','#79351b55'):
    grad(g,22,50,175,270,'#b55eff53','#57ebff18','#5fffa943','#4032c946');
   g.fillRect(0,0,300,300)
  }
  g.globalCompositeOperation='source-atop';g.globalAlpha=.23;g.fillStyle=g.createPattern(grain,'repeat');g.fillRect(0,0,300,300);
  return {img,color,id}
 }
 const cotton='M144 32Q210 68 276 32L344 58L407 147L334 191L303 151L309 389Q210 406 111 389L117 151L86 191L13 147L76 58Z';
 function garment(canvas,fabric){
  const g=canvas.getContext('2d');g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,420,420);g.save();
  g.shadowColor='#17252491';g.shadowBlur=22;g.shadowOffsetY=15;path(g,cotton,fabric);g.restore();
  g.save();g.clip(new Path2D(cotton));
  g.fillStyle=grad(g,0,0,370,210,'#fff6df4a','#fff3','#8545110b','#120c1f00','#08112424');g.fillRect(0,0,420,420);
  path(g,'M143 31Q210 54 277 31Q269 82 210 82Q151 82 143 31','#10091738');
  box(g,194,49,32,14,2,'#f8eaca');txt(g,'CLUB',210,59,8,'#173634');
  stroke(g,'M142 32Q152 83 210 83Q268 83 278 32','#0e061434',14);
  stroke(g,'M142 30Q152 81 210 81Q268 81 278 30',fabric,11);
  for(let k of [-1,1]){
   g.save();g.translate(210,0);g.scale(k,1);
   path(g,'M91 150L120 74L111 148L155 128L97 164L95 338L77 365L88 158L41 136Z',grad(g,58,136,135,150,'#2e150600','#3a171129','#0907164f','#0000'));
   path(g,'M91 148L56 101L82 155L57 172Z','#fffeea22');
   path(g,'M100 388L43 347L86 364L75 350L104 365Z','#160b1c13');
   stroke(g,'M135 59Q101 88 93 151','#0002',2);
   stroke(g,'M133 57Q98 88 91 151','#fff3',1);
   g.setLineDash([2,2]);stroke(g,'M138 60Q104 90 96 151M118 180L194 136M117 177L193 133','#0c061e59',.85);
   g.restore()
  }
  g.setLineDash([2,2]);stroke(g,'M114 373Q210 389 306 373M114 377Q210 393 306 377M136 32C152 111 268 111 284 32','#26141a55',.9);
  g.globalAlpha=.15;g.fillStyle=g.createPattern(grain,'repeat');g.fillRect(0,0,420,420);
  g.globalAlpha=.11;g.fillStyle='#fffae650';for(let i=0;i<420;i+=2)g.fillRect(i,0,.45,420);
  g.restore()
 }
 // All moving parts use the same origin. Static elements are redrawn only between pulls.
 function screen(canvas,part,n){
  const g=canvas.getContext('2d');g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,420,450);
  g.save();g.translate(60,75);
  g.fillStyle=n?'#dcebe118':'#e6c89118';g.fillRect(-18,-31,336,356);
  for(let i=-16;i<320;i+=2.5){
   g.fillStyle='#45391b0a';g.fillRect(i,-32,.75,360);g.fillRect(-17,i,334,.75)
  }
  g.globalAlpha=n?.21:.12;g.drawImage(part.img,0,0);g.globalAlpha=1;
  for(let x of [0,300])for(let y of [0,300]){
   g.save();g.translate(x,y);stroke(g,'M-6 0H6M0 -6V6',n?'#ffefc59c':'#72442385',1.25);g.restore()
  }
  g.restore();
  function rail(x,y,w,r){
   g.save();g.translate(x,y);g.rotate(r);
   box(g,0,1,w,23,4,'#653821');box(g,0,0,w,21,3,grad(g,0,0,0,22,'#f5cb91','#c88c56','#db9854','#a5673e','#784423'));
   for(let i=0;i<55;i++){
    let x=4+i*37%(w-20),dy=2+i*7%16;
    stroke(g,'M'+x+' '+dy+'q19 '+(i%4-2)+' '+Math.min(w-3-x,34+i*7%69)+' 0',i%3?'#71381036':'#ffe69f50',.8)
   }
   for(let x of [11,w-11]){
    dot(g,x,11,4.2,'#65381d');dot(g,x,10,3.8,grad(g,x-4,6,x+4,12,'#fff6cd','#9e8d75','#645546'));
    stroke(g,'M'+(x-2)+' 9l4 2','#64523e',1)
   }
   g.restore()
  }
  rail(49,25,400,pi/2);rail(394,25,400,pi/2);rail(26,23,368,0);rail(26,401,368,0);
  for(let x of [88,332]){
   box(g,x-23,11,46,26,4,'#422a1e');box(g,x-22,10,44,25,4,grad(g,x-22,8,x+22,30,'#d7ceb1','#79776b','#e6dec3'));
   box(g,x-25,10,50,11,3,grad(g,0,10,0,21,'#564931','#fff5cf','#686356','#312a22'));
   for(let dx of [-13,13])dot(g,x+dx,29,2.4,'#48382e')
  }
  box(g,162,405,96,24,4,'#3b2619');box(g,163,404,94,22,4,grad(g,0,404,0,426,'#fae2ad','#c59151','#875627'));
  txt(g,'P C    /    0 '+(n+1),210,418,10,'#542c14');
  for(let side of [-1,1]){
   g.save();g.translate(210,375);g.scale(side,1);
   for(let i=0;i<14;i++)box(g,164,-274+i*19,i%2?7:12,1.3,1,'#56381f9c');
   path(g,'M188 -16L188 16H158L142 0L158 -16Z','#7e3f17');
   path(g,'M187 -16L187 14H158L143 0L158 -16Z','#ffbf3e');
   stroke(g,'M153 0H187','#aa550f',2);g.restore()
  }
  g.fillStyle='#ffbc391f';g.fillRect(48,360,324,30);
  g.setLineDash([5,4]);stroke(g,'M54 375H366','#efa12bc4',1.65);g.setLineDash([])
 }
 // Each separation can earn three signed editions. No credit, star or order changes.
 const key=a=>'ink-'+a.layers+'-'+(a.fabric||stock[0]);
 const record=a=>state.pressMarks?.[key(a)]||[-1,-1,-1];
 const count=a=>record(a).filter(x=>x===a.layers.length).length;
 function label(a){
  const n=tee(a)&&count(a);
  return n?tr('<span class="prAward">✦ Firmate ')+n+'/3</span>':''
 }
 function mark(n){
  const best=record(job);
  if(best[mode]>=n)return;
  state.pressMarks??={};best[mode]=n;state.pressMarks[key(job)]=best;
  save()
 }
 function sign(){
  const g=$('prTee').getContext('2d');
  g.save();g.translate(265,359);g.rotate(-.07);
  box(g,-34,-10,69,29,2,'#170c0640');
  box(g,-35,-12,69,29,2,'#15322c');box(g,-33,-10,65,25,2,grad(g,-31,-10,33,12,'#fcdfa4','#d9973e','#ffe6ab'));
  g.setLineDash([2,1]);stroke(g,'M-30 -7H29V12H-30Z','#79461b',.65);
  txt(g,(state.labName||'PRINT CLUB').toUpperCase(),0,1,7.5,'#4b2b14',56);
  txt(g,'✦   0'+(mode+1)+'   ✦',0,9,6.6,'#653313');g.restore()
 }
 function souvenir(){
  const paper=tex(960,1200),g=paper.getContext('2d');
  g.scale(2,2);
  const c=['#efb245','#d9844d','#89e8cd'][mode];
  g.fillStyle=grad(g,0,0,370,610,'#245449','#112f2b','#10322f');g.fillRect(0,0,480,600);
  g.globalAlpha=.16;g.fillStyle=g.createPattern(grain,'repeat');g.fillRect(0,0,480,600);g.globalAlpha=1;
  g.strokeStyle=c;g.lineWidth=.85;g.strokeRect(17,17,446,566);
  for(const x of [17,463])for(const y of [17,583])dot(g,x,y,3.8,c);
  txt(g,(state.labName||'PRINT CLUB').toUpperCase(),240,57,20,'#fff2d6',390);
  dot(g,240,265,165,c);
  g.save();g.translate(30,57);g.drawImage($('prTee'),0,0,420,420);g.drawImage(plateArt,115,115,190,190);g.restore();
  txt(g,job.title.toUpperCase(),240,482,31,'#fff1d2',404);
  txt(g,'✦   '+finishes[mode].toUpperCase()+tr('   /   EDIZIONE FIRMATA   ✦'),240,517,15,c,400);
  txt(g,'P R I N T   C L U B',240,564,11,'#feefd6');
  const a=document.createElement('a');a.download='Print-Club-'+finishes[mode]+'.png';
  a.href=paper.toDataURL('image/png');room.appendChild(a);a.click();a.remove()
 }
 const room=$('pressRoom');
 let job,mode,plates,step,grip,locked,shown,marks,plateArt,grade,lighting,front=0;
 const tee=a=>a&&!a.productType&&a.layers&&[...a.layers].every(id=>inks[id]);
 const sampleJob=i=>({title:jobs[i][0],layers:jobs[i][1],productType:jobs[i][3],fabric:jobs[i][4]});
 const demos=[2,8,3,5];
 let model=0,refreshAlbum=null;
 function demo(){open(sampleJob(demos[model]))}
 function saved(i,mine){
  if(mine||state.stars[i])open(mine?state.portfolio[i]:sampleJob(i))
 }
 function available(limited=false){
  return state.portfolio.some(a=>tee(a)&&(!limited||a.issue!=null))||!limited&&jobs.some((a,i)=>!a[3]&&state.stars[i])
 }
 function shirts(limited){
  const list=state.portfolio.filter(a=>tee(a)&&(!limited||a.issue!=null));
  if(!limited)jobs.forEach((a,i)=>{if(state.stars[i]&&!a[3])list.push(sampleJob(i))});
  return [...new Map(list.map(a=>[key(a),a]).reverse()).values()].reverse()
 }
 function pick(page=0,album=0,limited=false){
  const list=shirts(limited),off=page*9,part=list.slice(off,off+9);
  if(!part.length)return menu(album,limited);
  const pager=(p,label)=>'<button onclick="Press.pick('+p+','+album+','+limited+')">'+label+'</button>';
  show(tr('<div class="giftHead"><h2>Ristampa libera</h2><button onclick="menu(')+album+','+limited+tr(')">Creazioni</button></div>')+
   tr('<p class="bnNote">Scegli una maglietta. Centra tutte le passate per ottenere una firma. Una per finitura.</p><div class="personal bnPrints">')+part.map((a,i)=>{
    const seals=record(a).map((n,k)=>'<i class="'+(n===a.layers.length?'signed':'')+'" title="'+finishes[k]+'">'+(n===a.layers.length?'✦':'')+'</i>').join('');
    return '<button aria-label="'+a.title+' · '+count(a)+bi(' su 3 firmate',' of 3 signed')+'" onclick="Press.chosen('+(i+off)+','+album+','+limited+')">'+pic('bnProof'+i)+'<b>'+a.title+'</b><span>'+seals+'</span></button>'
   }).join('')+'</div><div class="bnPager">'+(page?pager(page-1,tr('‹ Indietro')):'')+'<small>'+(page+1)+' / '+Math.ceil(list.length/9)+'</small>'+(list.length>off+9?pager(page+1,tr('Altre ›')):'')+'</div>');
  part.forEach((a,i)=>sample('bnProof'+i,asJob(a)))
 }
 function chosen(i,album,limited){
  const a=shirts(limited)[i];if(!a)return;
  open(a);if(room.open)refreshAlbum=()=>pick(Math.floor(i/9),album,limited)
 }
 function latest(page,limited){
  const first=state.portfolio.filter(a=>!limited||a.issue!=null).slice(page*9,page*9+9).find(tee);
  if(first)open(first);else if(!limited)saved(jobs.findIndex((a,i)=>a[3]===0&&state.stars[i]),false);
  if(room.open)refreshAlbum=()=>menu(page,limited)
 }
 function open(a){
  if(!tee(a)||room.open)return;
  job=a;
  room.innerHTML=tr('<section class="prDesk"><div class="prTop"><button id="prSound" data-mute aria-label="Musica ed effetti">')+$('audioBtn').innerHTML+tr('</button><div><small>RISTAMPA LIBERA</small><h2 id="prTitle"></h2></div><button id="prClose" aria-label="')+(pressDemo?tr('Torna al gioco'):tr('Chiudi ristampa'))+'"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6L18 18M6 18L18 6"/></svg></button></div>'+
   '<div class="prBench"><div class="prStage" id="prStage"></div></div>'+
   '<div class="prInfo" aria-live="polite"><div id="prMarks"></div><strong id="prText"></strong><p id="prHint"></p></div>'+
   '<div class="prBase"><div id="prChoice">'+finishes.map((s,i)=>'<button aria-pressed="false"><i></i>'+s+'</button>').join('')+'</div><div id="prRow"></div></div></section>';
  $('prTitle').textContent=a.title;
  $('prClose').onclick=leave;$('prSound').onclick=()=>sound.settings();
  room.oncancel=e=>{e.preventDefault();leave()};
  room.showModal();reset(0)
 }
 function leave(){
  if(!room.open)return;
  cancel();room.close();room.innerHTML='';plateArt=plates=job=lighting=null;
  if(pressDemo)location.replace('./');
  else if(refreshAlbum){const redraw=refreshAlbum;refreshAlbum=null;redraw()}
 }
 function reset(n){
  cancel();mode=n;grade=record(job)[mode];step=0;marks=[];locked=shown=false;
  plates=[...job.layers].map(id=>plate(id,n));plateArt=tex(300);
  const el=$('prStage');
  el.className='prStage';el.innerHTML='<div id="prCotton"><canvas id="prTee" width="840" height="840"></canvas><canvas id="prDesign" width="600" height="600"></canvas></div>'+
    '<div id="prLid"><canvas id="prMesh" width="840" height="900"></canvas><canvas id="prTool" width="840" height="900"></canvas><span class="prArrow" aria-hidden="true"><svg width="26" height="32" viewBox="0 0 26 32" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M13 4V27M4 18L13 27L22 18"/></svg></span></div>'+
    tr('<button id="prTouch" aria-label="Stendi il colore"></button>');
  garment($('prTee'),n?stock[n]:job.fabric||stock[0]);
  const b=$('prTouch');
  b.onpointerdown=down;b.onpointermove=move;b.onpointerup=up;
  b.onpointercancel=b.onlostpointercapture=e=>{if(grip?.pid===e.pointerId)cancel()};
  b.onclick=e=>{if(!e.detail&&!shown)tap()};
  $('prRow').innerHTML=tr('<button class="prAction" id="prTap">Stendi con un tocco</button>');
  $('prTap').onclick=tap;
  [...$('prChoice').children].forEach((el,i)=>{
   el.setAttribute('aria-pressed',String(i===n));el.classList.toggle('prSigned',record(job)[i]===plates.length);el.onclick=()=>{
    if(locked||grip||i===mode)return;
    sound.hit('tap');reset(i)
   }
  });
  loadPlate();controls()
 }
 function controls(){
  [...$('prChoice').children].forEach(el=>{el.disabled=!!(grip||locked||(step>0||front>0)&&!shown)});
  if($('prTap'))$('prTap').disabled=!!(grip||locked)
 }
 function marksLine(){
  $('prMarks').innerHTML=plates.map((p,i)=>'<span style="--dye:'+p.color+'" class="'+(step===i?'current':i<step?'applied':'')+'">'+(marks[i]===true?'★':i<step?'✓':'')+'</span>').join('');
 }
 function loadPlate(){
  front=0;
  const ink=plates[step];
  screen($('prMesh'),ink,mode);
  $('prTouch').setAttribute('aria-label',tr('Stendi ')+inkName()+' · '+(step+1)+tr(' di ')+plates.length);
  marksLine();paint(0);
  $('prText').textContent=(step+1)+' / '+plates.length+'  ·  '+inkName();
  $('prHint').textContent=step===0?tr('Rilascia sulla linea dorata. Puoi solo scendere.'):marks.at(-1)===true?tr('★ Centrata! Fai il pieno di stelle per firmarla.'):marks.at(-1)===null?tr('Prova a trascinare fino alla linea dorata.'):tr('Fuori centro. Rilascia tra i segni dorati.');
  $('prStage').classList.toggle('prGuide',step===0)
 }
 function inkName(){return inks[plates[step].id].name}
 function paint(p,k=0,dx=0,fade=1){
  const part=plates[step],g=$('prDesign').getContext('2d'),t=$('prTool').getContext('2d');
  g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,300,300);g.drawImage(plateArt,0,0);
  if(p>0){
   g.save();g.beginPath();g.rect(0,0,300,cl(p)*300);g.clip();
   g.drawImage(part.img,0,0);g.restore()
  }
  t.setTransform(2,0,0,2,120,150);t.clearRect(-60,-75,420,450);
  if(!fade)return;
  t.save();t.globalAlpha=fade;
  let y=300*p;
  if(p>0){
   t.save();t.beginPath();t.rect(0,0,300,cl(p)*300);t.clip();
   gloss(t,part.img,y,.72);t.restore()
  }
  if(!locked&&p>1.05){
   for(let x of [-36,336]){dot(t,x,300,12,'#9b3b24');txt(t,'×',x,305,16,'#fff2dc')}
  }else if(!locked&&inBand(p)){
   for(let x of [-36,336]){dot(t,x,300,15,'#ffb73355');dot(t,x,300,11,'#1d5147');txt(t,'★',x,305,14,'#ffd472')}
  }
  blade(t,y,part.color,cl(.1+k*.24),cl(dx*.00082,-.044,.044),p*10+dx*.014);
  t.restore()
 }
 function inBand(p){return p>=.95&&p<=1.05}
 function down(e){
  if(locked||grip||e.button!==0||!e.isPrimary)return;
  const r=e.currentTarget.getBoundingClientRect(),toLine=r.top+r.height*375/450-e.clientY;
  // A pull starting on the handle or the ink meets the guide at the fingertip.
  grip={pid:e.pointerId,x:e.clientX,y:e.clientY,h:cl(toLine,r.height*.27,r.height*.85),r,start:front,position:front,meter:gauge(),moved:false};
  e.currentTarget.setPointerCapture?.(e.pointerId);
  if(shown){lighting=null;return}
  controls();$('prStage').classList.remove('prGuide');sound.hit('contact');buzz(5)
 }
 function move(e){
  let h=grip;if(!h||e.pointerId!==h.pid)return;
  let dy=e.clientY-h.y,dx=e.clientX-h.x;
  if(!h.moved&&Math.hypot(dy,dx)<6)return;
  h.moved=true;
  if(shown){$('prHint').textContent=tr('Scegli una finitura per ristampare.');shine(cl((e.clientX-h.r.left)/h.r.width),cl((e.clientY-h.r.top)/h.r.height));return}
  // Ink is permanent. Keep the furthest contact, including points the browser
  // groups in one event. Passing the far edge can never be undone on release.
  const at=y=>cl(h.start+(y-h.y)/h.h,0,1.14);
  let peak=front;
  for(const sample of e.getCoalescedEvents?.()||[])peak=Math.max(peak,at(sample.clientY));
  h.position=at(e.clientY);
  peak=Math.max(peak,h.position);
  if(peak<=front)return;
  if(peak>1.05&&front<=1.05){
   $('prStage').classList.remove('prOn');$('prHint').textContent=tr('Oltre la linea. Questa passata è fuori centro.');
   sound.hit('tap');buzz([7,36,7])
  }else if(inBand(peak)&&front<.95){
   buzz(9);sound.hit('register');$('prHint').textContent=tr('★ Ora lascia!');
   $('prStage').classList.add('prOn')
  }
  front=peak;paint(Math.min(front,1.08),h.meter(front),dx)
 }
 function up(e){
  if(!grip||e.pointerId!==grip.pid)return;
  move(e);const h=grip;grip=null;sound.liftBlade();
  if(shown){
   if(!h.moved)glow();
   else if(!reduce())$('prCotton').style.transform='';
   return
  }
  if(!h.moved){commit(front,null);return}
  if(!front){controls();return}
  commit(front,inBand(front)&&inBand(h.position))
 }
 function cancel(){
  if(!grip)return;
  grip=null;sound.liftBlade();
  if(!room.open)return;
  if(shown){$('prCotton').style.transform='';return}
  controls();
  if(front<=1.05)$('prHint').textContent=front?tr('Riprendi da qui. Il colore resta sul tessuto.'):tr('Rilascia sulla linea dorata. Puoi solo scendere.')
 }
 window.addEventListener('blur',cancel);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel()});
 function tap(){if(locked||grip||shown)return;sound.hit('contact');buzz(5);commit(front,null)}
 function commit(from,hit){
  const auto=hit===null,el=$('prTool'),end=step+1===plates.length;
  locked=true;controls();$('prStage').classList.remove('prGuide','prOn');
  if(auto)sound.hit('ink');
  const ms=reduce()?0:auto?565:Math.round(132+265*Math.max(0,1-from));
  frames(el,ms,t=>{
   let x=cl(t/.85),p=from+Math.max(0,1-from)*(auto?x*.52+.48*smooth(x):ease(x));
   paint(Math.min(p,1.08),1.6+Math.sin(pi*x),0,end?1:cl((1-t)*4))
  },()=>{
   marks.push(hit);plateArt.getContext('2d').drawImage(plates[step].img,0,0);
   step++;marksLine();buzz(hit?[7,38,10]:7);
   if(end){reveal();return}
   sound.hit(hit?'register':'tap');loadPlate();locked=false;controls();
   if(!reduce())el.animate?.([{transform:'translateY(-13px)',opacity:.1},{transform:'translateY(3px)',opacity:1},{transform:'none'}],{duration:208,easing:'ease-out'})
  })
 }
 function reveal(){
  const tag=$('prTee').getContext('2d');
  txt(tag,job.title.toUpperCase(),210,314,11,mode?'#ffedd0':'#183839',156);
  if(marks.every(Boolean))sign();
  sound.hit('hinge');$('prStage').classList.add('prLift');$('prText').textContent=tr('Via il telaio…');$('prHint').textContent='';
  frames($('prTool'),reduce()?0:715,()=>{},()=>{
   shown=true;locked=false;controls();$('prLid').hidden=true;
   const stars=marks.filter(Boolean).length,all=stars===marks.length,manual=marks.some(m=>m!==null);
   const report=stars+tr(' su ')+marks.length+tr(' al centro');
   const best=grade>=0&&stars>grade;
   if(manual){mark(stars);grade=record(job)[mode]}
   if(all)$('prChoice').children[mode].classList.add('prSigned');
   const total=count(job),still=total<3;
   $('prText').textContent=all?(still?tr('Perfetta! Firmate ')+total+tr(' su 3'):tr('Tris di firme!')):best?tr('Nuovo record · ')+report:manual?report:tr('Stampa pronta!');
   $('prHint').textContent=all?tr('Passa il dito per muovere la luce.'):manual?tr('Record ')+grade+'/'+marks.length+tr(' · Centra ogni passata per firmarla.'):tr('Centra ogni passata a mano per firmarla.');
   $('prTouch').setAttribute('aria-label',tr('Muovi la luce sulla maglietta'));
   $('prTouch').onclick=e=>{if(!e.detail)glow()};
   $('prRow').innerHTML=tr('<button id="prAgain" class="prAction">↻  Ancora</button>')+(pressDemo?tr('<button id="prNext">Altro disegno →</button>'):tr('<button id="prBack">Torna indietro</button>'));
   if(all){
    const keep=document.createElement('button');keep.id='prKeep';keep.textContent=tr('Salva PNG');keep.onclick=souvenir;
    $('prStage').appendChild(keep)
   }
   $('prAgain').onclick=()=>reset(mode);
   if(pressDemo)$('prNext').onclick=()=>{model=(model+1)%demos.length;job=sampleJob(demos[model]);$('prTitle').textContent=job.title;reset(mode)};
   else $('prBack').onclick=leave;
   sound.hit(all?'win':'register');buzz(all?[10,35,14]:8);glow();if(all)Finish.perfect($('prStage'),'desk')
  })
 }
 function shine(x,y=.5){
  const g=$('prDesign').getContext('2d');g.clearRect(0,0,300,300);g.drawImage(plateArt,0,0);
  g.save();g.globalCompositeOperation='source-atop';
  let at=(x-.5)*625+150+(y-.5)*155;
  g.fillStyle=grad(g,at-65,121,at+65,172,'#fff0','#fff2',mode===1?'#fffccdce':mode===2?'#d3fffaa4':'#fff6e575','#fff1','#fff0');
  g.fillRect(0,0,300,300);g.restore();
  if(!reduce()&&grip)$('prCotton').style.transform='perspective(750px) rotateY('+((x-.5)*18)+'deg) rotateX('+((.5-y)*12)+'deg)'
 }
 function glow(){
  const id=lighting={};frames($('prDesign'),reduce()?0:950,t=>{if(!grip&&lighting===id)shine(smooth(t))})
 }
 return {tee,label,available,pick,chosen,open,saved,latest,demo,sheet,hand,auto,lift}
})();
