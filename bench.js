// Small, inline marks keep the tools legible on a phone, including offline.
const Bench=(()=>{
 const marks={
  map:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17M15 5v17',
  more:'M3 7h18v14H3ZM7 7V4h10v3M3 13q9 3 18 0M12 12v4',
  design:'M8 3l-6 4 3 5 3-2v11h8V10l3 2 3-5-6-4q-4 5-8 0Z',
  crew:'M7 12a4 4 0 1 1 .01 0M1 21v-2a6 6 0 0 1 12 0v2M15 4a4 4 0 0 1 0 8M16 14q6 0 6 7',
  shop:'M4 10v11h16V10M2 8l3-5h14l3 5v2q-3 4-6.5 0-3.5 4-7 0Q5 14 2 10ZM10 21v-6h4v6',
  reset:'M4 5v6h6M4 11a8 8 0 1 1 2 7',
  star:'M12 2l3 6.5 7 1-5 5 .9 7-5.9-3.4-6 3.4 1-7-5-5 7-1Z',
  0:'M3 9h18V4H3ZM5 9v4h14V9M3 17h18M6 21h12',
  1:'M5 4h14v4H5ZM6 8v10q0 3 3 3h6q3 0 3-3V8M6 14q3-2 6 0t6 0',
  2:'M21 13V5q0-2-2-2H5Q3 3 3 5v14q0 2 2 2h8ZM13 21v-6q0-2 2-2h6M7 8h4',
  3:'M12 2a10 10 0 1 0 .01 0M5 16l5-8 3 5 2-3 4 6ZM6 19h12',
  4:'M19 3q4-1 2 3L8 16l-6 5 5-7ZM17 7l2-2M16 6Q1 2 5 10M13 18q3 4 9 2',
  5:'M12 2q2 4 6 8a8 8 0 1 1-12 0Q10 6 12 2ZM8 14q-1 3 3 4',
  contract:'M3 6h18v15H3ZM8 6V3h8v3M3 11h18M9 10v3h6v-3'
 };
 function icon(k){
  return '<svg class="bnMark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+marks[k]+'"/></svg>'
 }
 // Tiny illustrated equipment labels. Each picture corresponds to what is purchased.
 function equipment(i){
  if(isHire(i))return '<div class="bnTeam">'+(state.team.length?Crew.face(i-13):Crew.face(0)+Crew.face(1))+'</div>';
  if(i>9||!i)return '<span class="bnBadge">'+icon(i===15?4:i===12?0:'star')+'</span>';
  const bits=[
   '',
   '<path fill="#f3c880" d="M17 14h25v28H17z"/><path d="M23 15V9a6 6 0 0 1 12 0v6" fill="none"/><path fill="#367363" d="M21 32l7-12 5 8 3-4 4 8Z"/>',
   '<path fill="#5b9383" d="M7 13h44v20H7Z"/><path fill="#f9edce" d="M10 19h37v9H10Z"/><path fill="#fffae9" d="M17 26h23l4 15H13Z"/><circle fill="#df8444" cx="23" cy="33" r="4"/><path d="M34 10v16" stroke="#ffcb5c" stroke-width="5"/>',
   '<path fill="#e1ae61" d="M12 36Q30 8 47 36Z"/><path fill="#74a997" d="M10 16h37v9H10Z"/><path d="M28 15V9h22" stroke-width="5"/>',
   '<path fill="#fef1d4" d="M8 15q0-5 5-5h34q5 0 5 5v25H38V24H22v5H8Z"/><rect x="36" y="13" width="12" height="8" rx="2" fill="#599787"/><path fill="#db7245" d="M12 4h7v6h-7ZM24 4h7v6h-7Z"/><path d="M15 29v8"/><path d="M9 38h22" stroke="#e19539" stroke-width="4"/>',
   '<path fill="#e98350" d="M18 7q1 6 7 12a9 9 0 1 1-14 0Z"/><circle fill="#ffcc5a" cx="38" cy="29" r="13"/><path fill="#42786b" d="M28 35l8-14 4 7 3-3 5 10Z"/>',
   '<path d="M15 11v17a14 14 0 0 0 28 0V11" stroke-width="13" fill="none"/><path d="M15 11v17a14 14 0 0 0 28 0V11" stroke-width="9" stroke="#e27342" fill="none"/><path d="M15 11v7m28-7v7" stroke-width="9" stroke="#fff4d8"/>',
   '<path fill="#e1984c" d="M8 29h32l10 7-10 6H8Z"/><path fill="#ecd7b5" d="M21 6h11l-2 20h-7Z"/><path fill="#ac6940" d="M13 5h28v8H13Z"/>',
   '<path fill="#e8b356" d="M6 12h42v24H6Z"/><ellipse cx="46" cy="24" rx="7" ry="12" fill="#569485"/><path fill="#fff3d3" d="M18 12h17v24H18Z"/><path fill="#609381" d="M20 29l6-11 7 11Z"/>',
   '<path fill="#f8ecc8" d="M23 7l-6 2-12 9 6 9 5-3v15h26V24l5 3 6-9L41 9l-6-2q-6 7-12 0Z"/><circle fill="#daa041" cx="28" cy="24" r="8"/><path d="M21 29l7-10 8 10Z" fill="#447665"/>'
  ];
  return '<svg class="bnMachine" viewBox="0 0 58 51" aria-hidden="true" stroke="#182f2b" stroke-width="1.9" stroke-linejoin="round"><path fill="#88572b" d="M5 38h48v9H5Z"/><path fill="#80b3a5" d="M5 35h48v8H5Z"/>'+bits[i]+'</svg>'
 }
 function goalCard(){
  const i=goal(),gap=i?item(i)[1]-state.cash:0,left=Math.max(0,(steps[stage()+1]||0)-count());
  const title=!i?tr('Laboratorio completo'):isHire(i)?Crew.label(i):item(i)[0];
  const stamp=!i?tr('Tutti i potenziamenti'):isHire(i)?(state.team.length?tr('Seconda assunzione'):tr('Prima assunzione')):i>=10?tr('Potenziamento'):tr('Nuova sede tra ')+(left===1?tr('1 macchina'):left+tr(' macchine'));
  const action=!i?'Shop':gap>0?tr('Mancano ')+gap+' G':(isHire(i)?tr('Scegli'):i<10?tr('Installa'):tr('Attiva'))+' · '+item(i)[1]+' G';
  const pct=gap>0?100*state.cash/item(i)[1]:100;
  return '<button class="goal bnGoal'+(i&&gap<=0?' ready':'')+'" onclick="Bench.target()">'+equipment(i)+'<span class="bnMeter"><small>'+stamp+(gap>0?' · '+item(i)[1]+'&nbsp;G':'')+'</small><span><b>'+title+'</b><span>'+action+'</span></span><span class="rail"><span style="width:'+pct+'%"></span></span></span><span class="bnNext">›</span></button>'
 }
 function target(){if(canBuy()&&goal()<10)Cue.mark('machine');focusGoal()}
 function lab(n,max,customer,types,games,daily,resume){
  $('labActions').innerHTML='<div class="actions bnShortcuts"><button id="studioStyle" onclick="customize()">'+Cue.roller+tr('Personalizza')+Room.tag()+'</button>'+daily+'<button onclick="Route.map()">'+icon('map')+tr('Mappa</button><button class="bnExtra" aria-label="Altri giochi e guida" onclick="Route.more()">')+icon('more')+tr('Altro</button></div>');
  const next=types[n],progress=n%5,idx=n-progress;
  const summary=n===max?tr('18 ordini · ')+Route.medals()+tr(' / 270 stelle'):(progress===4?tr('Consegna per '):!progress&&!resume?tr('Nuovo ordine · '):tr('Ordine di '))+customer;
  const trail=Array.from({length:5},(_,k)=>{
   const z=k+idx;
   return '<span class="'+(z<n?'done':z===n?'now':'')+'">'+(z<n?'✓':icon(z%10===9?'contract':types[z]))+'</span>'
  }).join('');
  const msg=$('msg');
  msg.innerHTML='<button class="bnSlip" onclick="Route.map()"><span><small>'+summary+'</small><b>'+(n===max?tr('Rivedi le collezioni'):n%10===9?tr('Grande commessa'):games[next]+' · '+(progress+1)+tr(' di 5'))+'</b></span>'+(n===max?icon('map'):'<span class="bnSteps" aria-hidden="true">'+trail+'</span>')+'</button>';
  $('tray').innerHTML=goalCard();
  $('go').textContent=n===max?tr('Mappa · 90/90'):(resume?tr('Riprendi'):tr('Gioca'))+' · '+(n+1);
 }
 function tip(line){
  const msg=$('msg');
  if(!msg.isConnected)return;
  msg.querySelector('.bnTip')?.remove();
  const el=document.createElement('span');
  el.className='bnTip';el.textContent=line;msg.appendChild(el)
 }
 function extra(n){
  const features=[
   ['design',tr('Banco libero'),doneCount()+tr(' / 28 lavori · guadagna crediti'),'pop.close();go()'],
   ['0',tr('Ristampa libera'),tr('Scegli una maglietta e prova a firmarla'),'Press.pick()'],
   ['2',tr('Disegna una maglietta'),tr('Combina colori, tessuti e telai'),'editor(0)'],
   ['contract',tr('Bacheca'),tr('Commissioni e contratti'),'board()'],
   ['map',tr('Guida al gioco'),tr('Regole, laboratorio e suggerimenti'),'Officina.tour()'],
   ['more',bi('Impostazioni','Settings'),bi('Lingua, salvataggi, privacy e assistenza','Language, backups, privacy and support'),'Desk.open()']
  ];
  return tr('<div class="giftHead"><h2>Altri giochi</h2><button onclick="pop.close()">Chiudi</button></div><div class="bnList">')+features.map(([k,a,b,fn],i)=>{
    if(i===1&&!Press.available()||[2,3].includes(i)&&!n&&!doneCount()&&!Officina.levels())return '';
    return '<button onclick="'+fn+'">'+icon(k)+'<span><b>'+a+'</b><small>'+b+'</small></span>›</button>'
  }).join('')+'</div>'+((n||doneCount())?sprintButton():'')
 }
 // Tapping and dragging use the same pour validation. A cancelled gesture never spends a move.
 function jars(host,get,pour,drop){
  let hold=null;
  function clear(){
   if(!hold)return;
   for(const el of hold.buttons)el.classList.remove('bnSource','bnTarget','bnPourOk');
   hold=null
  }
  function destination(e){
   const el=document.elementFromPoint(e.clientX,e.clientY)?.closest('button.pcJar');
   return el&&hold?.buttons.includes(el)?Number(el.dataset.act.split(':')[1]):-1
  }
  function drag(e){
   const h=hold;if(!h||e.pointerId!==h.id)return;
   if(!h.el.isConnected||get()!==h.board)return clear();
   if(!h.moving){
    if(Math.hypot(e.clientX-h.x,e.clientY-h.y)<10)return;
    h.moving=true;h.el.classList.add('bnSource');
    h.buttons.forEach((b,k)=>b.classList.toggle('bnPourOk',!!h.can(k)))
   }
   const i=destination(e);
   if(i!==h.to){
    h.buttons[h.to]?.classList.remove('bnTarget');h.to=i;
    if(i>=0&&h.can(i)){h.buttons[i].classList.add('bnTarget');buzz(5)}
   }
  }
  host.addEventListener('pointerdown',e=>{
   const el=e.target.closest('button.pcJar');
   if(!el||hold||!e.isPrimary||e.button!==0||pop.open||el.disabled)return;
   const i=Number(el.dataset.act.split(':')[1]),board=get();
   if(!board?.[i])return;
   hold={el,id:e.pointerId,x:e.clientX,y:e.clientY,moving:false,board,i,to:-1,buttons:[...host.querySelectorAll('button.pcJar')],can:k=>k>=0&&!!pour(board,i,k)};
   el.setPointerCapture?.(e.pointerId)
  });
  host.addEventListener('pointermove',drag);
  host.addEventListener('pointerup',e=>{
   if(hold?.id!==e.pointerId)return;
   drag(e);const h=hold;clear();
   if(!h?.moving)return;
   e.preventDefault();drop(h.i,h.to,h.can(h.to))
  });
  for(let name of ['pointercancel','lostpointercapture'])host.addEventListener(name,e=>{if(hold?.id===e.pointerId)clear()});
  window.addEventListener('blur',clear)
 }
 // Only interpolate skipped holes along a straight run, never solve a turn for the player.
 function thread(a,b,w,visit){
  if(a===b||!Number.isInteger(a)||!Number.isInteger(b)||!Number.isInteger(w)||w<=0)return;
  if(Math.floor(a/w)!==Math.floor(b/w)&&a%w!==b%w)return visit(b);
  const step=Math.sign(b-a)*(a%w===b%w?w:1);
  for(let k=a+step;k!==b+step;k+=step)if(!visit(k))break
 }
 function confirmReset(reset,phases){
  const el=document.querySelector?.('.pcActions [data-act="reset"]');
  if(!el?.isConnected||el.classList.contains('bnConfirm'))return reset();
  const copy=el.innerHTML;
  el.classList.add('bnConfirm');el.textContent=phases?tr('Rifai tutto?'):tr('Ricomincia?');
  setTimeout(()=>{if(el.isConnected){el.classList.remove('bnConfirm');el.innerHTML=copy}},2500)
 }
 function commands(button,icon,crew,history,leg,undoCost,hintCost,repeat){
  const undo=undoCost?tr('<span class="bnRisk">Annulla <b>−1★</b></span>'):icon('undo')+tr('Annulla');
  const clue=repeat?tr('Rivedi indizio'):hintCost===0?tr('Indizio gratis'):hintCost===1?tr('Indizio −1★'):tr('Indizio');
  return button(undo,'back',undoCost?'bnLoses':'',!history?'disabled':'')+
    button(icon('restart')+(leg?tr('Da capo'):tr('Riprova')),'reset')+
    button((repeat?'':crew?Crew.face(0):icon('hint'))+clue,'hint','pcYellow')
 }
 function guide(){
  const hints=[
   [tr('Come guadagno di più?'), tr('Ogni tre vittorie di fila la paga base raddoppia. Gli indizi extra interrompono la serie. Tocca le stelle durante un livello per vedere le correzioni gratuite rimaste.')],
   [tr('Cosa compro con i crediti?'), tr('Tocca il macchinario sotto il gioco. Il primo modello ti aiuta nei livelli, il secondo ti fa guadagnare di più. Entrambi aggiungono prodotti a Creazioni.')],
   [tr('Come faccio mio il laboratorio?'), tr('Apri Personalizza. Puoi cambiare gratis nome, simbolo, pareti e pavimento. Prova gli arredi e appendi le Creazioni. Con il trasloco porti tutto con te.')],
   [tr('Quando posso assumere?'), tr('Dal secondo laboratorio puoi assumere Mia o Teo, con l’ufficio entrambi. Ricevi un regalo dopo cinque lavori insieme. Mia ha un progetto dopo otto lavori, Teo dopo dodici. Tocca il loro volto per parlarne.')],
   [tr('Cosa sono le grandi commesse?'), tr('Ogni dieci livelli arriva una commessa speciale. Le stelle valgono per tutte le prove. Dopo la consegna trovi le cartoline in Regali.')]
  ];
  return tr('<div class="giftHead"><h2>Guida al gioco</h2><button onclick="pop.close()">Chiudi</button></div><p>Ogni ordine dura cinque livelli. Scegli la tua offerta, gioca e consegna. Per ogni nuovo livello incassi crediti.</p><div class="bnFAQ">')+hints.map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('')+tr('</div><button class="primary" onclick="pop.close();Route.next()">Gioca</button><button onclick="Cue.again()">Rivedi i suggerimenti</button> <button onclick="handbook()">Guida al banco</button>')
 }
 return {icon,equipment,goalCard,target,lab,extra,jars,thread,confirmReset,commands,guide,tip}
})();
