// Every relocation uses the same modal, including purchases made during a puzzle.
// The campaign stays mounted underneath, with its exact move history intact.
const Moving=(()=>{
 const host=$('premiere');
 const book=[
  null,
  [tr('Porto industriale'),'18:42',tr('Oltre il garage'),
   tr('Nel garage, per aprire la porta, dovevi spostare gli scatoloni. Qui al porto fai tre passi e ti fermi. È la prima volta che senti l’eco nel tuo laboratorio.'),
   tr('Alza il portone'),'M4 13l8-8 8 8M12 5v15'],
  [tr('Lago alpino'),'07:15',tr('Un tavolo sul lago'),
   tr('Finora disegnavi sul retro delle bolle di consegna. Adesso hai una scrivania tutta tua. Sotto il vetro metti il primo ordine di Ada.'),
   tr('Apri le vetrate'),'M9 6l-6 6 6 6M15 6l6 6-6 6M12 3v18'],
  [tr('Centro storico'),'09:30',tr('La prima vetrina'),
   tr('Hai appena appeso la prima maglietta. In piazza una bambina si ferma, tira la manica di suo padre e indica la tua stampa. Non hai ancora aperto.'),
   tr('Alza la tenda'),'M4 15l8-8 8 8M4 20l8-8 8 8'],
  [tr('Metropoli'),'22:08',tr('A luci accese'),
   tr('Dalle finestre vedi tutta la città. Sul tavolo, una collezione intera. E lì, in un angolo, la vecchia pressa usata. Le hai tenuto il posto migliore.'),
   tr('Accendi lo studio'),'M12 2v10M6.5 5.8a9 9 0 1 0 11 0']
 ];
 let site=0,mode='',phase='',timer=0;
 const pending=()=>state.siteEntry?.site===stage()&&stage()>0&&has(state.siteEntry?.machine);
 const reduce=()=>!!Vault.quiet();
 const icon=d=>'<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>';
 const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 function light(x,y,r,delay=0){
  return '<circle class="mvGlow" cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#mvHalo)" style="animation-delay:-'+delay+'s"/>'
 }
 function illustration(t){
  let movement='';
  if(t===1){
   movement=light(101,188,121)+light(464,279,62,1.3)+
    '<g class="mvGulls" fill="none" stroke="#432e2a" stroke-linecap="round">'+
    series(3,i=>'<g transform="translate('+[67,105,144][i]+' '+[140,119,135][i]+') scale('+[.7,1,.6][i]+')"><path class="mvWing" style="animation-delay:-'+i*.27+'s" d="M-14 -4Q-4 -5 0 2Q5 -6 15 -4" stroke-width="2.6"/></g>')+'</g>'+
    series(9,i=>'<path class="mvGlint" style="animation-delay:-'+(i*.41)+'s" d="M'+(34+(i*29)%65)+' '+(425+i*5)+'h'+(12+(i*13)%31)+'" stroke="#ffe597" stroke-width="2"/>')
  }else if(t===2){
   movement=light(175,305,95)+
    '<g fill="#fff3bc" opacity=".8">'+series(17,i=>'<rect class="mvGlint" style="animation-delay:-'+(i*.37)+'s" x="'+(309+(i*71)%112)+'" y="'+(332+i*3.35)+'" rx="1" width="'+(4+(i*5)%21)+'" height="1.7"/>')+'</g>'+
    series(12,i=>'<circle class="mvDust" cx="'+(55+i*19)+'" cy="'+(345+(i*43)%96)+'" r="'+(i%3*.45+.95)+'" fill="#ffefb5" style="animation-delay:-'+i*.47+'s"/>')
  }else if(t===3){
   movement=light(311,231,53)+light(418,253,47,1.8)+light(503,230,45,2.4)+
    series(8,i=>'<g transform="translate('+(245+(i*87)%369)+' '+(30+(i*31)%81)+')"><g class="mvPetal" style="animation-delay:-'+i*1.67+'s;animation-duration:'+(7+i%4)+'s"><path d="M-6 0Q-1 -5 6 0Q1 6 -6 0" fill="'+['#fa9364','#c83733','#fde094'][i%3]+'"/></g></g>')
  }else{
   movement=light(151,113,49,.55)+light(310,73,82)+light(529,85,49,1.25)+
    series(16,i=>'<circle class="mvSpark" cx="'+(148+(i*91)%349)+'" cy="'+(202+(i*43)%51)+'" r="1.8" fill="#ffe5a0" style="animation-delay:-'+i*.7+'s"/>')+
    '<g class="mvFly" transform="translate(246 150)"><circle r="1.7" fill="#ffe8be"/><path d="M-14 0h12" stroke="#ffeab8" opacity=".5"/></g>'
  }
  return '<svg class="mvPrint" viewBox="0 0 619 619" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="mvHalo"><stop offset="0" stop-color="#ffeaa3" stop-opacity=".87"/><stop offset="1" stop-color="#ffb331" stop-opacity="0"/></radialGradient></defs><image href="./door-'+t+'.webp" width="619" height="619"/>'+movement+'</svg>'
 }
 function threshold(t){
  if(t===1)return '<div class="mvSteel"><span>02</span><i></i></div>';
  if(t===2)return '<div class="mvGlass left"><i></i></div><div class="mvGlass right"><i></i></div>';
  if(t===3)return '<div class="mvFabric"><i></i></div>';
  return '<div class="mvNight"><div class="mvSwitch">PRINT <b>CLUB</b></div></div><div class="mvBeams"><i></i><i></i><i></i></div>'
 }
 function open(t,id,source){
  if(host.open||!book[t])return;
  const parcel=source==='first'&&!state.siteEntry?.opened;
  site=t;mode=source;phase=parcel?'parcel':'story';
  if(pop.open)pop.close();
  const [where,time,title,line,action,path]=book[t];
  const titleBar=source==='demo'||festa?tr('Anteprima'):source==='replay'?tr('Ricordi'):tr('Nuova sede');
  const next=source==='demo'||festa?tr('Torna al gioco'):source==='replay'?tr('Torna alle sedi'):Route.active()?tr('Continua l’ordine'):tr('Entra in laboratorio');
  const detail=source==='replay'?'':gear[id][0]+' · '+machineModel(id);
  const memory=source==='replay'?state.openingShots?.[site]:null;
  const photo=source!=='replay'||memory;
  host.className='mvSite'+t+(parcel?' frBoxFirst':'');
  host.innerHTML=tr('<div class="mvBack"><canvas id="moveView" aria-label="Il nuovo laboratorio"></canvas>')+
    '<div class="mvDestination"><small>'+titleBar+' · 0'+(t+1)+' / 05</small><strong>'+stages[t]+'</strong>'+(photo?OpeningPhoto.button(site,'arrival'):'')+'</div>'+
    '<div class="mvWelcome">'+(t===1&&source==='first'&&Crew.vacancy()?'<b class="mvHire">'+Crew.face(0)+Crew.face(1)+tr('Prima assunzione sbloccata</b>'):'')+(t===2&&source==='first'&&Crew.vacancy()?tr('<b class="mvHire">Ora hai due posti in squadra</b>'):'')+(detail?'<span>✓ '+detail+'</span><p>'+(Route.active()?Route.toolDescription(id):gear[id][2])+'</p>':'')+
    '<button id="mvNext" onclick="Moving.leave()" disabled>'+next+' '+icon('M4 12h16M14 6l6 6-6 6')+'</button></div></div>'+
    '<div class="mvStory"><div class="mvMast"><b>'+Imprint.icon(memory?.emblem??Imprint.index())+(memory?cleanName(memory.labName)||'Print Club':Finish.name())+'</b><span>'+titleBar+' · 0'+(t+1)+' / 05</span></div>'+
    '<div class="mvHero">'+illustration(t)+OpeningPhoto.cut()+'</div><div class="mvCopy">'+
    '<div class="mvStamp"><i></i>'+where+' · '+time+'</div><h1 id="entryTitle">'+title+'</h1><p>'+line+'</p>'+
    '<button id="mvGo" onclick="Moving.enter()">'+action+icon(path)+'</button></div></div>'+
    '<div class="mvDoor" aria-hidden="true">'+threshold(t)+'</div>'+
    (parcel?'<div class="frMoveBox">'+Parcel.shell(id,'move')+'</div>':'');
  host.showModal();host.scrollTop=0;paint();
  const cut=$('frRibbon');
  if(cut?.isConnected)Finish.swipe(cut,enter);
  if(parcel)Parcel.bring(host,id,story)
 }
 function story(){
  if(phase!=='parcel')return;
  phase='story';host.querySelector('.frMoveBox')?.remove?.();host.classList.remove('frBoxFirst');
  if(mode==='first'&&state.siteEntry){state.siteEntry.opened=true;save()}
  $('mvGo')?.focus?.({preventScroll:true})
 
 }
 function paint(){
  if(!host.open||!site)return;
  const canvas=$('moveView');if(!canvas)return;
  const rect=canvas.getBoundingClientRect(),q=Math.max(1.7,Math.min(2.5,devicePixelRatio||1));
  canvas.width=Math.max(2,Math.round(rect.width*q));canvas.height=Math.max(2,Math.round(rect.height*q));
  let plan=state.owns.filter(i=>i<10);
  if(site<stage())plan=plan.slice(0,steps[site]+1);
  const photo=mode==='replay'?state.openingShots?.[site]:null;
  diorama(canvas.getContext('2d'),canvas.width,canvas.height,site,photo?.plan||plan,false,photo||state)
 }
 function enter(){
  if(phase==='parcel')story();
  if(!host.open||phase!=='story')return;
  if(mode!=='replay')OpeningPhoto.snap(site);
  if(mode==='first'){delete state.siteEntry;save()}
  phase='cut';host.classList.add('frCut');
  $('mvGo').disabled=true;$('frRibbon').disabled=true;
  sound.hit('snip');buzz(8);
  if(reduce())reveal();else timer=setTimeout(reveal,540)
 }
 function reveal(){
  if(!host.open||phase!=='cut')return;
  phase='reveal';host.classList.add('unseal');
  $('mvNext').disabled=false;
  if(!reduce()){
   sound.hit(site===4?'switch':site===1?'lift':site===2?'slide':'canvas');
   buzz(12)
  }
  timer=setTimeout(()=>{
   if(!host.open||phase!=='reveal')return;
   phase='arrived';host.classList.add('settled');sound.hit('win');buzz([14,60,22]);
   OpeningPhoto.celebrate(host,site);
   $('mvNext').focus?.({preventScroll:true})
  },reduce()?0:1580)
 }
 function leave(){
  if(!host.open)return;
  clearTimeout(timer);
  if(mode==='first'&&state.siteEntry){OpeningPhoto.snap(site);delete state.siteEntry;save()}
  host.close();host.innerHTML='';host.className='';phase='';
  let last=site;site=0;
  if(mode==='demo'||festa){location.replace('./');return}
  if(mode==='replay'){tour(last);return}
  if(!Route.active())home()
 }
 host.addEventListener('cancel',e=>{e.preventDefault();if(phase==='parcel')story();else leave()});
 window.addEventListener('resize',paint);
 function start(){if(pending())open(stage(),state.siteEntry.machine,'first')}
 function replay(t){if(t>0&&t<=stage())open(t,0,'replay')}
 function demo(){if(moveDemo)open(1,2,'demo')}
 return {start,pending,enter,leave,replay,demo,paint}
})();
