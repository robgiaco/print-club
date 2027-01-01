// Shared visual and tactile effects. No reward or game progress is granted here.
const Finish=(()=>{
 const quiet=()=>!!Vault.quiet();
 const name=()=>cleanName(state.labName)||'Print Club';
 const colors=['#ffbd41','#eca13a','#e86743','#56ae8b','#ffe9ac','#f2c573'];
 const praise=[tr('Stampa perfetta!'),tr('Colori perfetti!'),tr('Taglio perfetto!'),tr('Terne perfette!'),tr('Ricamo perfetto!'),tr('Smalto perfetto!')];
 function hit(el,fn,ms){
  setTimeout(()=>{if(el?.isConnected&&el.getClientRects?.().length&&!document.hidden)fn()},ms)
 }
 // Move scraps from a single impact point. The wrapper clips off-screen particles.
 function scatter(host,x,y,n=18,delay=0,palette=colors){
  if(quiet()||!host?.isConnected||!host.animate)return;
  const w=host.clientWidth,h=host.clientHeight;
  const layer=document.createElement('span');layer.className='frBurst';
  layer.setAttribute('aria-hidden','true');host.appendChild(layer);
  const reach=Math.min(w*.53,h*.49,240);
  for(let i=0;i<n;i++){
   const el=document.createElement('i'),a=i*2.399,r=reach*(.48+(i%7)*.087),dx=Math.cos(a)*r,dy=Math.sin(a)*r;
   el.style.cssText='left:'+x+'%;top:'+y+'%;background:'+palette[i%palette.length];
   layer.appendChild(el);
   const frames=[];
   for(let j=0;j<=12;j++){
    const t=j/12,p=1-(1-t)**3;
    frames.push({transform:'translate3d('+dx*p+'px,'+(dy*p-reach*.45*p+reach*1.52*t*t)+'px,0) rotate('+(i*11+340*t)+'deg) scaleX('+Math.cos(8*t+i)+')',opacity:j>8?(12-j)/4:1})
   }
   el.animate(frames,{duration:680+52*(i%6),delay:delay+i%4*21,fill:'both'})
  }
  setTimeout(()=>layer.remove(),delay+1150)
 }
 function seal(){
  return '<span class="frStamp" aria-hidden="true"><i></i><b>'+Imprint.icon(Imprint.index())+'</b></span>'
 }
 function perfect(card,kind='ticket'){
  if(!card?.isConnected||!card.insertAdjacentHTML||card.querySelector('.frStamp'))return;
  card.insertAdjacentHTML('beforeend',seal());
  const badge=card.querySelector('.frStamp');
  const late=kind==='ticket'?790:360;
  badge.style.setProperty('--drop',late-195+'ms');
  if(quiet())return;
  scatter(card,kind==='ticket'?79:70,kind==='ticket'?17:30,19,late);
  hit(badge,()=>{sound.hit('seal');buzz([14,34,6])},late)
 }
 function legacy(score){
  if(score!==3||!pop.open||!pop.isConnected)return;
  const title=pop.querySelector('h2,.milestone,.summary')||pop.querySelector('.person');
  if(!title)return;
  title.classList.add('frSigned');
  perfect(title,'desk')
 }
 // A souvenir of the actual puzzle even when its production machine isn't owned yet.
 function proof(t,s,patches,inks,chip,tiles,w){
  if(t===1)return '<span class="frPigments">'+s.filter(Boolean).map(j=>'<i style="--dye:'+inks[j[0]]+'"></i>').join('')+'</span>';
  if(t===2)return '<div class="frCuts" style="aspect-ratio:'+w+'">'+tiles+'</div>';
  if(t===3)return '<div class="frTrio">'+[...new Set(patches.join(''))].slice(0,3).map(chip).join('')+'</div>';
  if(t===4){
   const pts=s.map(k=>(k%w*12+6)+','+(Math.floor(k/w)*12+6)).join(' ');
   return '<svg class="frThread" viewBox="-4 -4 '+(w*12+8)+' '+(w*12+8)+'"><polyline points="'+pts+'" fill="none" stroke="#a34827" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"/><polyline points="'+pts+'" fill="none" stroke="#fdd097" stroke-dasharray=".9 1.8" stroke-width="1.3"/></svg>'
  }
  if(t===5)return '<span class="frEnamel" style="--dye:'+inks[s[0]]+'">'+Imprint.icon(Imprint.index())+'</span>';
  return ''
 }
 function feature(content){
  return '<div class="frProof" aria-hidden="true">'+content+'</div>'
 }
 function caption(t,hist,par,count){
  if(t===1||t===5){
   const moves=hist+(t===1?(hist===1?tr(' travaso'):tr(' travasi')):(hist===1?tr(' mossa'):tr(' mosse')));
   return moves+(hist===par?tr(' · Minimo raggiunto'):'')
  }
  return count+[tr(' telai in registro'),'',tr(' adesivi incastrati'),tr(' terne cucite'),tr(' punti di filo'),''][t]
 }
 // Shared touch handling for a tear strip and scissors. Using a real button also supports keyboard activation.
 function swipe(el,start,axis='x'){
  let grip=null,suppress=false;
  const read=e=>axis==='x'?e.clientX:e.clientY;
  const reset=()=>{grip=null;el.classList.remove('frHeld');el.style.removeProperty('--pull')};
  function track(e){
   if(!grip||grip.id!==e.pointerId)return 0;
   const d=Math.abs(read(e)-grip.p);
   if(d>7){
    grip.drag=true;el.classList.add('frHeld');
    grip.progress=Math.max(grip.progress,Math.min(1,d/grip.size));
    if(!quiet())el.style.setProperty('--pull',grip.progress);
    if(grip.progress>.35&&!grip.notch){grip.notch=true;buzz(5)}
   }
   return grip.progress
  }
  function stop(e){if(grip?.id===e.pointerId){suppress=true;reset()}}
  el.onpointerdown=e=>{
   if(grip||e.button!==0||!e.isPrimary||el.disabled)return;
   suppress=false;grip={p:read(e),id:e.pointerId,progress:0,size:Math.max(58,Math.min(145,(axis==='x'?el.clientWidth:el.clientHeight)*.48))};
   el.setPointerCapture?.(e.pointerId)
  };
  el.onpointermove=track;
  el.onpointerup=e=>{
   if(e.pointerId!==grip?.id)return;
   const ok=track(e)>=.65;
   suppress=!!grip.drag;
   if(ok){grip=null;el.classList.remove('frHeld');start()}else reset()
  };
  el.onlostpointercapture=el.onpointercancel=stop;
  el.onclick=e=>{if(!e.detail||!suppress)start();suppress=false}
 }
 return {name,praise,perfect,legacy,scatter,quiet,hit,proof,feature,caption,swipe}
})();

// Parcel presentation is independent from payment. Once a tool is bought, closing is always safe.
const Parcel=(()=>{
 function shell(i,context){
  const n=String(count()).padStart(2,'0'),lab=Finish.name(),k=8+i*2,move=context==='move',local=context==='lab';
  const lesson=state.models[i]===2?tr('+15 G per ogni nuovo livello di ')+Route.machineActivity(i)+tr(' e +35 G al banco.'):Route.nextPerk(i);
  return tr('<div class="frBox" role="region" aria-label="Consegna macchinario">')+
   tr('<div class="frKicker">Consegna n° ')+n+' · '+machineModel(i)+'</div><h2>'+gear[i][0]+'</h2>'+
   '<div class="frStage"><div class="frSun"></div><canvas id="frUnit" width="550" height="550" aria-label="'+gear[i][0]+'"></canvas>'+
    tr('<button class="frParcel" aria-label="Scarta ')+gear[i][0]+'">'+
     '<span class="frLid frUp"><span class="frAddress"><i>'+Imprint.icon(Imprint.index())+tr('</i><span>CONSEGNA PER<b>')+lab+'</b></span></span><i class="frCargo">↑ ↑</i></span>'+
     '<span class="frLid frDown"><i>PRINT CLUB</i><b></b></span>'+
     tr('<span class="frTape"><i></i><b>STRAPPA</b></span><span class="frTab">››</span>')+
    '</button></div>'+
   tr('<div class="frInstruction" aria-live="polite">Scorri sul nastro o tocca il pacco.</div>')+
   '<div class="frUnwrapped" hidden><p><b>'+machineModel(i)+'</b> · '+lesson+'</p>'+
   (local?'<div class="duo">'+[k,k+1].map(n=>'<div>'+pic('preview'+n)+jobs[n][0]+'</div>').join('')+'</div><button class="primary" onclick="studio=false;start('+k+tr(')">Prova subito · ')+jobs[k][0]+'</button>':
    move?tr('<p class="frRoomNote">Qui non ci stiamo più. Le chiavi della nuova sede sono arrivate insieme alla macchina.</p>'):'<p class="frRoomNote">'+Route.toolDescription(i)+'</p>')+
   '</div><button class="frLeave" type="button">'+(move?tr('Salta alla nuova sede'):local?tr('Torna al laboratorio'):tr('Continua senza scartare'))+'</button></div>'
 }
 function arm(parent,i,context,proceed){
  const box=parent?.querySelector('.frBox');
  if(!box?.isConnected)return;
  const strip=box.querySelector('.frParcel'),leave=box.querySelector('.frLeave'),hint=box.querySelector('.frInstruction'),canvas=box.querySelector('canvas');
  diorama(canvas.getContext('2d'),550,550,stage(),[],false,{closeup:i});
  let done=false;
  leave.onclick=proceed;
  function open(){
   if(done||!strip.isConnected||!strip.closest('dialog[open]'))return;
   done=true;strip.disabled=true;strip.setAttribute('aria-hidden','true');strip.style.setProperty('--pull',1);
   box.classList.add('frTorn');
   sound.hit('tear');buzz([7,40,9,38,12]);
   Finish.scatter(box.querySelector('.frStage'),50,51,24,255,['#ffce61','#fcf0ca','#dca86e','#e96438','#5db094']);
   function reveal(){
    if(!box.isConnected||!box.closest('dialog[open]'))return;
    if(context==='move'&&state.siteEntry){state.siteEntry.opened=true;save()}
    hint.textContent=tr('✓ In funzione · ')+gear[i][0];
    box.querySelector('.frUnwrapped').hidden=false;
    leave.textContent=context==='move'?tr('Vai alla nuova sede →'):context==='lab'?tr('Guarda il laboratorio'):tr('Continua l’ordine');
    if(context!=='lab')leave.classList.add('primary');
    if(context==='lab'){
     for(let q=8+2*i;q<=9+2*i;q++){edge(jobs[q]);sample('preview'+q,jobs[q])}edge(j)
    }
    sound.hit('ring');buzz(14);
    if(document.activeElement===document.body||document.activeElement===strip)leave.focus({preventScroll:true})
   }
   if(Finish.quiet())reveal();else setTimeout(reveal,395)
  }
  Finish.swipe(strip,open);
  strip.focus?.({preventScroll:true})
 }
 function deliver(i,context){
  show(shell(i,context));
  arm(pop,i,context,()=>context==='lab'?home():pop.close())
 }
 function bring(host,i,proceed){arm(host,i,'move',proceed)}
 return {deliver,shell,bring}
})();

// Keep a small, immutable recipe for the picture instead of a bitmap in localStorage.
const OpeningPhoto=(()=>{
 const place=['',tr('Porto industriale'),tr('Lago alpino'),tr('Centro storico'),tr('Metropoli')];
 const notes=['',tr('La prima volta che abbiamo sentito l’eco.'),tr('Il primo disegno sul tavolo nuovo.'),tr('Ci siamo fermati a guardare la nostra vetrina.'),tr('La pressa del garage è ancora qui.')];
 function snap(t){
  if(t!==stage()||!t||t>4||state.openingShots?.[t])return;
  const {decor,floor,lights,corner,sign,picture,poster,keeps,models,team,owns}=state;
  state.openingShots??={};
  state.openingShots[t]={photo:true,plan:owns.filter(i=>i<10),emblem:Imprint.index(),labName:cleanName(state.labName),decor,floor,lights,corner,sign,picture,poster:poster||0,keeps:keeps.slice(),models:{...models},team:team.slice(),goldCount:state.valley?.gold?.length||0,level:Route.total()};
  save()
 }
 function paint(t,canvas){
  const shot=state.openingShots?.[t];if(!shot||!canvas)return;
  const w=1000,h=1220;canvas.width=w;canvas.height=h;
  const g=canvas.getContext('2d'),scene=tex(920);
  diorama(scene.getContext('2d'),920,920,t,shot.plan,false,shot);
  g.fillStyle='#fff7e2';g.fillRect(0,0,w,h);
  g.drawImage(scene,40,40);
  g.strokeStyle='#5538183d';g.lineWidth=2;g.strokeRect(40,40,920,920);
  // Fixed grain makes the same print reproducible on every viewing.
  for(let i=0;i<5000;i++){g.fillStyle=i%2?'#311d0c0e':'#ffeba80e';g.fillRect((i*149%997),i*i%1217,1+i%4,2)}
  g.save();g.translate(842,153);g.rotate(.108);box(g,-84,-63,168,122,10,'#112e2de0');
  txt(g,tr('SEDE'),0,-15,22,'#ffecb9',144);txt(g,'0'+(t+1),0,40,55,'#ffca65',148);g.restore();
  g.save();g.translate(112,1089);Imprint.wall(g,shot.emblem,126);g.restore();
  g.fillStyle='#80502e';g.textAlign='left';g.font='800 24px system-ui';g.fillText(tr('INAUGURAZIONE   /   ')+place[t].toUpperCase(),210,1020,735);
  g.fillStyle='#173f36';g.font='bold 59px Georgia, serif';g.fillText(shot.labName||'Print Club',208,1093,735);
  g.fillStyle='#5e5038';g.font='italic 31px Georgia, serif';g.fillText(notes[t],211,1150,734)
 }
 function button(t,where){
  return '<button class="frRecall" onclick="OpeningPhoto.show('+t+',\''+where+'\')">'+
   tr('<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h4l2-3h6l2 3h4v14H3Z"/><circle cx="12" cy="13" r="4"/></svg> Foto dell’inaugurazione</button>')
 }
 let origin='',objectURL='';
 const album=$('frAlbum');
 function showPhoto(t,source){
  if(!state.openingShots?.[t]||album.open)return;
  origin=source;
  album.innerHTML=tr('<div class="frPage"><div class="frAlbumHead"><b>Ricordi · ')+stages[t]+tr('</b><button onclick="OpeningPhoto.close()">Chiudi</button></div><canvas id="frPrint" aria-label="Foto del laboratorio il giorno dell’inaugurazione"></canvas><a id="frDownload" download="Print-Club-Sede-0')+(t+1)+'.png">'+bi('Salva foto ↓','Save photo ↓')+'</a></div>';
  album.showModal();const p=$('frPrint');paint(t,p);
  const link=$('frDownload');
  if(!p.toBlob||!URL.createObjectURL)link.href=p.toDataURL('image/png');
  else p.toBlob(blob=>{
   if(!link.isConnected||!album.open)return;
   link.href=blob?(objectURL=URL.createObjectURL(blob)):p.toDataURL('image/png')
  },'image/png')
 }
 function close(){
  if(!album.open)return;album.close();album.innerHTML='';
  if(objectURL){URL.revokeObjectURL(objectURL);objectURL=''}
  if(origin==='arrival')$('mvNext')?.focus?.({preventScroll:true});
  origin=''
 }
 album.addEventListener('cancel',e=>{e.preventDefault();close()});
 function cut(){
  return tr('<button id="frRibbon" aria-label="Taglia il nastro" type="button"><i></i><i></i><span class="frScissors">')+
  '<svg viewBox="0 0 88 60" aria-hidden="true"><g><path d="M31 35L83 9Q85 17 74 23L32 44Z" fill="#dde2d8" stroke="#42413e" stroke-width="2"/><circle cx="22" cy="44" r="10" stroke="#ffbf3d" stroke-width="7" fill="none"/></g>'+
  tr('<g><path d="M31 17L74 38Q85 44 83 51L30 26Z" fill="#fff5df" stroke="#35342d" stroke-width="2"/><circle cx="22" cy="16" r="10" stroke="#ffbe47" stroke-width="7" fill="none"/></g><circle cx="49" cy="30" r="4" fill="#a46a24"/></svg></span><b>Taglia il nastro →</b></button>')
 }
 function celebrate(host,t){
  if(Finish.quiet())return;
  const palette=[null,['#ffce67','#f9915f','#ffedd3','#2e8179'],['#93e4e6','#fbf7d8','#56c4c6','#ffe679'],['#e74f48','#fee4a8','#ffa39e','#ef9347'],['#a8c0ff','#ff9eaa','#fddc98','#ea79b6']][t];
  const room=host.querySelector('.mvBack');
  Finish.scatter(room,18,44,18,0,palette);Finish.scatter(room,82,44,18,60,palette);
  const photo=room.querySelector('.frRecall');
  if(photo)Finish.hit(photo,()=>{sound.hit('camera');buzz(9);photo.classList.add('frReady')},620)
 }
 return {snap,paint,button,show:showPhoto,close,cut,celebrate}
})();
