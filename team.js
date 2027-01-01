// Permanent team perks. People already on payroll keep their place on older saves.
const Crew=(()=>{
 const prints=['srxza','oeqkwta'];
 namesOfGifts.push('Il gatto del turno di notte','Fuori rotta');
 gifts.push(
  ['Mia · Grafica','Cinque lavori insieme','È il gatto che dorme sempre sugli scatoloni. Stavolta ho stampato io qualcosa per te.','Stampa da appendere in laboratorio','inkcat',0],
  ['Teo · Commerciale','Cinque lavori insieme','Ho promesso una giornata libera a tutti e due. Intanto ti porto un po’ di mare in laboratorio.','Stampa da appendere in laboratorio','beach',0]
 );
 const capacity=()=>Math.min(2,stage()),vacancy=()=>state.team.length<capacity();
 const canJoin=i=>(i===0||i===1)&&vacancy()&&!staff(i);
 const face=i=>'<span aria-hidden="true" class="crewFace crewFace'+i+'"></span>';
 const stats=i=>state.partners?.[i]||{jobs:0,saves:0,coins:0,perfect:0};
 const earned=i=>staff(i)&&stats(i).jobs>=5;
 const label=i=>!state.team.length&&!isHire(state.target)?'Mia o Teo':people[i-13][0];
 const goalLabel=(i,cost)=>state.cash>=cost?(state.team.length?'Assumi '+label(i):'Scegli · Mia o Teo'):label(i)+' · mancano '+(cost-state.cash)+' G';
 const lock='<svg class="crewLock" width="13" height="15" viewBox="0 0 16 18" aria-hidden="true"><path d="M4 8V5a4 4 0 018 0v3" stroke="currentColor" stroke-width="2.3" fill="none"/><rect x="1" y="7" width="14" height="10" rx="2" fill="currentColor"/><circle cx="8" cy="12" r="1.6" fill="#fff6e3"/></svg>';
 function button(){
  const el=$('help');
  if(state.team.some(Stories.ready))el.innerHTML='Squadra <i class="crewDot" aria-hidden="true"></i>';
  else if(!capacity()&&!state.team.length)el.innerHTML=lock+' Squadra';
  else if(vacancy()&&state.cash>=people[0][2])el.innerHTML='Squadra <i class="crewDot" aria-hidden="true"></i>'
 }
 function hire(i){
  if(!canJoin(i)||state.cash<people[i][2])return false;
  state.cash-=people[i][2];state.team.push(i);
  if(isHire(state.target))delete state.target;
  state.partners??={};state.partners[i]={jobs:0,saves:0,coins:0,perfect:teamDemo&&i?2:0};
  sceneDirty=true;save();sound.hit('buy');buzz(14);return true
 }
 // Called exactly once for each first completion, never from a preview of the payout.
 function work(points,level,saved){
  const report={bonus:0,win:false,gift:[],saved:false};
  for(let i of state.team){
   const current=stats(i);state.partners??={};state.partners[i]=current;
   current.jobs++;Stories.advance(i,points,level,report);
   if(current.jobs===5)report.gift.push(people[i][0]);
   if(i===0&&saved){current.saves++;report.saved=true}
   if(i===1){
    if(level&&points===3){current.perfect++;report.win=current.perfect%3===0}
    report.bonus=level?5+(report.win?60:0):25;
    current.coins+=report.bonus
   }
  }
  return report
 }
 function art(i){
  const c=tex(220);c.getContext('2d').drawImage(compose(prints[i]),0,0,220,220);
  return '<img class="tile crewArt" alt="'+giftName(i+17)+'" src="'+c.toDataURL()+'">'
 }
 const frameButton=i=>'<button class="primary" onclick="Room.open(Crew.prints['+i+'])">Prova sulla parete</button>';
 function mission(i){
  const s=stats(i),done=earned(i);
  return '<div class="crewRecord">'+(i===0?'Stelle salvate · '+s.saves:'Guadagno extra · '+s.coins+' G')+
   (i===1?'<span>Prossimi 60 G · '+(s.perfect%3)+'/3</span>':'')+'</div>'+
   (done?'<button class="crewGift" onclick="'+(state.opened.includes(i+17)?'giftDetail('+(i+17)+')':'claim('+(i+17)+')')+'">'+
     (state.opened.includes(i+17)?'Rivedi il regalo':'Scarta il regalo')+' di '+people[i][0]+' ›</button>':
    '<div class="crewMeter"><span>Regalo personale</span><b>'+s.jobs+'/5 lavori</b><i style="--pct:'+s.jobs*20+'%"></i></div>')
 }
 function card(i,where){
  const [name,role,price]=people[i],mine=staff(i),blocked=!mine&&!canJoin(i),gap=price-state.cash;
  const choose=where==='level'?'Route.install('+(13+i)+',1)':'employ('+i+')';
  let action=mine?Stories.link(i)+mission(i):blocked?'<div class="crewWait">'+lock+' '+(state.team.length?'Dal terzo laboratorio':'Dal secondo laboratorio')+'</div>':
    '<button class="crewPick" '+(gap>0?'disabled':'onclick="'+choose+'"')+'>'+(gap>0?'Mancano '+gap+' G':'Assumi '+name+' · '+price+' G')+'</button>';
  return '<section class="crewCard crewMember'+i+'">'+
   '<div class="crewIdentity">'+face(i)+'<div><small>'+role+'</small><strong>'+name+'</strong></div>'+
   (mine?'<b>✓ In squadra</b>':gap>0||blocked?'<b>'+price+' G</b>':'')+'</div>'+
   '<p>'+(i?'Ti porto <b>5 G</b> per ogni nuovo livello e <b>60 G</b> ogni tre completati con ★★★.':'A ogni livello ti do <b>un indizio gratis</b> e salvo <b>una stella</b> se sbagli mossa.')+'</p>'+
   '<div class="crewBench">'+(i?'Al banco · +25 G per nuova creazione':'Al banco · un aiuto e un errore gratis')+'</div>'+action+'</section>'
 }
 function panel(where){
  if(!teamDemo&&vacancy()&&isHire(goal())&&canBuy())Cue.mark('crew'+state.team.length);
  const demo=where==='demo',shopView=where==='shop',active=where==='level',size=state.team.length;
  const title=demo?(keyDemo?'A chi dai la seconda chiave?':'Con chi vuoi provare?'):!capacity()&&!size?'Qui si lavora da soli':!vacancy()?'La tua squadra':size?'Un posto in più':'Chi assumi per primo?';
  let missing=steps[size?2:1]-count();
  const line=demo?(keyDemo?'Tre macchinari dopo, nel capannone c’è posto per due. Prova con 320 G senza cambiare la tua partita.':'Un livello di prova con 320 G. La tua partita resta invariata.'):
   !vacancy()&&size<2?'Acquista '+(missing===1?'un altro macchinario':'altri '+missing+' macchinari')+' per '+(size?'il secondo posto.':'assumere nella prossima sede.'):
   size===2?'I talenti sono attivi in tutte le sedi.':(size?'':capacity()===1?'Un solo posto. ':'Due posti liberi. ')+'Paghi una volta, il talento resta attivo.';
  const first=size===1?(vacancy()?1-state.team[0]:state.team[0]):!size&&state.target===14?1:0;
  let cards=[first,1-first].filter(i=>!active||canJoin(i)).map(i=>card(i,where)).join('');
  let close=demo?'Crew.exitDemo()':active||shopView?'pop.close()':'home()';
  show((shopView?shopHeader(2):'')+'<div class="crewPanel">'+
    (shopView?'':'<div class="crewIntro"><small>'+(demo?'Anteprima':'Squadra · '+state.cash+' G')+'</small><button onclick="'+close+'">'+(demo?'Esci dalla prova':active?'Torna al gioco':'Chiudi')+'</button></div>')+
    '<h2>'+title+'</h2><p>'+line+'</p>'+cards+
    (!vacancy()&&size<2&&!demo?'<button class="crewLater" onclick="shop()">Vedi i macchinari ›</button>':'')+
    (state.poster&&!demo&&!active?'<h3>Scegli il poster da appendere</h3>'+posters(false):'')+'</div>')
 }
 function welcome(i){
  const name=people[i][0],inLevel=Route.active();
  const first=state.team.length===1;
  const words=i?(first?'«Una chiave tutta mia? Allora domattina apro io. Tu prepara i campioni, ho già un cliente in mente.»':'«Ho già un contatto. Mia prepara i bozzetti e io porto il caffè. Tre tazze, finalmente!»'):
    (first?'«È per me? Allora domani arrivo prima. Voglio provare un colore che ho visto all’alba.»':'«Ho portato una scatola di colori. Teo dice che ci manca solo lo spazio per tenerli!»');
  sound.hit('ring');
  show('<section class="crewHello crewMember'+i+'"><small>'+(first?'La seconda chiave':'La squadra al completo')+' · '+people[i][1]+'</small><div class="keyPortrait">'+face(i)+Imprint.keys(Imprint.index())+'</div>'+
   '<h2>Una chiave per '+name+'</h2><p>'+words+'</p>'+
   '<div class="crewPromise">'+(teamDemo?(i?'Parti da 2/3. Fai tre stelle per vedere il bonus.':'Prova “Indizio” e annulla una mossa.'): (i?'Tre nuovi livelli da tre stelle valgono 60 G in più.':'Tocca il ritratto di Mia per un indizio gratuito.')+'<br>Fra 5 lavori ti aspetta un regalo.')+'</div>'+
   '<button class="primary" onclick="'+(teamDemo?'Route.next()':'pop.close()')+'">'+(teamDemo?'Prova con '+name:inLevel?'Continua':'Torna al laboratorio')+'</button></section>')
 }
 function receipt(report){
  if(!report)return '';
  let msg=[];
  if(report.project)msg.push('Progetto di squadra · +'+report.project+' G');
  if(report.finished)msg.push(report.finished.join(' e ')+' · Stampa pronta in Squadra');
  if(report.saved)msg.push(face(0)+'Mia · ★ salvata');
  if(report.bonus)msg.push(face(1)+(report.win?'Teo · +5 G e +60 G!':'Teo · +5 G · '+(stats(1).perfect%3)+'/3'));
  if(report.gift.length)msg.push('Regalo di '+report.gift.join(' e ')+' in laboratorio');
  return msg.length?'<div class="crewReceipt">'+msg.map(s=>'<span>'+s+'</span>').join('')+'</div>':''
 }
 function exitDemo(){location.replace('./')}
 return {face,label,goalLabel,stats,vacancy,canJoin,button,hire,work,panel,welcome,receipt,earned,prints,frameButton,art,exitDemo}
})();
