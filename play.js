state.lessons??=[];
let lessonOpen=false;
const firstPrint=()=>!project&&lv===0&&!state.stars[0]&&!repeat;
function handbook(){show(tr('<small>Print Club · Guida</small><h2>Dal garage allo studio</h2><div class="book"><b>01 · Il cliente</b><p>Tocca Gioca o scegli un banco. Rispondi al cliente e guarda il campione prima di iniziare.</p><b>02 · La lavorazione</b><p>Guida ti mostra il gesto senza costi. Aiuto interviene sul lavoro e può costare stelle dopo la prima maglietta.</p><b>03 · La consegna</b><p>Consegna il prodotto per incassare i crediti. I clienti tornano con nuovi ordini e a volte ti lasciano un regalo.</p><b>04 · Il prossimo traguardo</b><p>Nello Shop scegli la prossima macchina. Ogni acquisto apre due lavori e ti avvicina alla nuova sede.</p><b>05 · Stelle e Bacheca</b><p>Inizi con 3 stelle. Ogni imprecisione ne costa una, fino a un minimo di una. Con 3 consegne perfette di fila ottieni 45 G. La reputazione apre le commissioni a 5 stelle e i contratti a 8.</p></div><button class="primary" onclick="pop.close()">Torna al laboratorio</button><button onclick="opening()">Rivedi l’intro</button>'))}
function opening(){Imprint.cover()}
function liftDoor(){
 const first=!state.intro&&!Route.total()&&!doneCount()&&!keyDemo&&!!document.documentElement;
 sound.hit('lift');state.intro=true;Imprint.commit();save();pop.close();home();
 if(keyDemo){
  const reduced=Vault.quiet();
  $('mainGame').inert=true;
  setTimeout(()=>{$('mainGame').inert=false;Crew.panel('demo')},reduced?0:1350)
 }else if(first){
  const game=$('mainGame');game.inert=true;
  setTimeout(()=>{game.inert=false;if(!Route.active()&&!pop.open&&studio)Route.next()},Vault.quiet()?0:1340)
 }else $('go').focus?.()
}
function guideKey(){return mode==='print'&&!firstPrint()?'register2':mode==='print'?(auto?'print':'manual'):mode==='trace'?(type===2?'plotter2':'needle2'):mode==='press'?('timing'+type):mode}
const lessonBook={
print:[tr('Stampa a strati'),tr('Ogni telaio aggiunge un colore.'),tr('Parti dallo sfondo e aggiungi i dettagli. L’ultimo colore copre quelli sotto. Tocca il campione per ingrandirlo.'),'layers'],
manual:[tr('Usa la racla'),tr('La racla spinge il colore attraverso il telaio.'),tr('Seleziona un colore, poi trascina il dito dall’alto verso il basso sulla maglietta. In alternativa tocca Stampa.'),'swipe'],
paint:[tr('Smalta il metallo'),tr('Qui ogni zona ha il suo colore.'),tr('Scegli uno smalto in basso e tocca la zona corrispondente sul pezzo. Ripeti per ogni colore, poi tocca Verifica.'),'paint'],
line:[tr('Firma una collezione'),tr('Il cliente vuole tre prodotti che raccontino la stessa storia.'),tr('Osserva il campione e scegli i tre oggetti con lo stesso disegno. Tocca di nuovo per deselezionare, poi premi Conferma.'),'line']};
function example(kind){
let svg={
meter:tr('<rect x="26" y="41" width="228" height="22" rx="8" fill="#ccc9bb"/><rect x="111" y="41" width="58" height="22" fill="#31875b"/><rect class="slider" x="137" y="32" width="6" height="40" rx="3"/><text x="140" y="91">FERMA</text>'),
ring:'<circle cx="140" cy="55" r="41" stroke="#cbc7b9" stroke-width="8" fill="none"/><circle class="followRing" cx="140" cy="55" r="41" stroke="#d87916" stroke-width="7" stroke-dasharray="258" transform="rotate(-90 140 55)" fill="none"/><circle class="orbit" cx="140" cy="14" r="8" fill="#f8ac0b"/><path d="M130 53H151M145 46L152 53 145 60" fill="none" stroke="#1d1d1b" stroke-width="3"/>',
swipe:'<rect x="82" y="13" width="116" height="84" fill="#fff" stroke="#b37a4a" stroke-width="6"/><rect class="inkDown" x="86" y="17" width="108" height="76" fill="#36776c"/><g class="blade"><rect x="76" y="14" width="128" height="12" rx="4" fill="#262b28"/><rect x="88" y="8" width="104" height="8" rx="3" fill="#f8ac0b"/></g>',
paint:'<circle cx="63" cy="55" r="20" fill="#efaa36"/><circle cx="185" cy="55" r="40" fill="#fff" stroke="#292823" stroke-width="4"/><path class="flood" d="M147 55a38 38 0 0 1 76 0Z" fill="#efaa36"/><path d="M147 55H223L185 87Z" fill="#316156"/><circle class="finger" cx="63" cy="55" r="10" stroke="#121b21" fill="white" stroke-width="3"/>',
layers:[44,140,236].map((x,n)=>'<g transform="translate('+x+' 48)"><rect x="-36" y="-36" width="72" height="72" rx="6" fill="#fff"/><circle cy="-5" r="23" fill="#efaa36"/>'+(n?'<path d="M-31 16L-6 -21 7 0 16 -11 31 16Z" fill="#3c7774"/>':'')+(n===2?'<path d="M-32 21L-22 4 -14 15 0 0 13 14 23 4 32 21Z" fill="#143f3c"/>':'')+'<text y="51">'+(n+1)+'</text></g>').join(''),
line:[0,1,2,3].map(n=>'<g transform="translate('+(43+65*n)+' 52)"><rect x="-28" y="-32" width="56" height="64" rx="7" fill="#fff" stroke="'+(n===2?'#bbb':'#328161')+'" stroke-width="3"/>'+(n===2?'<circle r="14" fill="#e67640"/>':'<path d="M-20 13L0 -16 20 13Z" fill="#28665b"/>')+'</g>').join('')};
return '<svg class="demo" viewBox="0 0 280 110" aria-hidden="true">'+svg[kind]+'</svg>'}
function lesson(manual=false){
if(studio||busy||pop.open||needsReply()||paid||state.story!==null)return;
let key=guideKey(),l=lessonBook[key];if(!l||(!manual&&(state.lessons.includes(key)||(firstPrint()))))return;
lessonOpen=true;show('<div class="lesson"><small>'+types[type]+' · '+(manual?tr('Guida'):tr('Prima volta'))+'</small><h2>'+l[0]+'</h2>'+example(l[3])+'<b>'+l[1]+'</b><p>'+l[2]+tr('</p><button class="primary" onclick="backToWork()">Prova tu</button></div>'))}
function backToWork(){lessonOpen=false;let k=guideKey();if(!state.lessons.includes(k)){state.lessons.push(k);save()}pop.close();refresh()}
function coach(){
let first=firstPrint(),on=first&&!studio&&mode==='print';
$('how').hidden=!studio&&mode==='done';$('go').className='primary'+((studio&&!doneCount())||(!studio&&mode==='done'&&!paid&&first)?' beacon':'');
if(studio&&!doneCount()){$('go').textContent=tr('Apri ad Ada');say(tr('Qualcuno bussa. Tocca «Apri ad Ada» per il primo ordine.'))}
if(studio&&doneCount()===1&&count()===0&&!available().length)say(tr('Consegna ordini e spendi i crediti nello Shop per ampliare il garage.'));
if(on&&!sel){say([tr('1/3 · Tocca Sole. Lo sfondo si stampa per primo.'),tr('2/3 · Ora Roccia. Le cime coprono parte del sole.'),tr('3/3 · Tocca Bosco per aggiungere gli alberi in primo piano.')][seq.length]||tr('Confronta la stampa con il campione.'))}
if(!studio&&mode==='done'&&first&&!paid){say(tr('Ci sei! Tocca Consegna per mostrare ad Ada la tua prima stampa.'));$('tray').textContent=tr('La tua prima maglietta')}
dress();if(studio)Route.setGarage();if(!studio&&!pop.open&&!needsReply()&&!busy)lesson()}

function controls(){
let t=$('tray');t.innerHTML='';$('mainGame').classList.toggle('bnLab',!!studio);
if(studio)return;
if(mode==='stack')return buildStack(t);
if(mode==='pull')return;
if(hasMeter()){t.innerHTML='<div class="meter"><div id="zone"></div><i id="needle"></i></div>';let r=radius();$('zone').style.left=((center()-r)*100)+'%';$('zone').style.width=200*r+'%';$('needle').style.left=(100*phase)+'%';return}
if(mode==='line'){
for(let [n,i] of options().entries()){let t1=[...jobs[i]];t1[3]=[0,1,2,4,4,1][n];if((lv===26?[0,14,19]:[7,13,27]).includes(i)){t1[1]=j[1];t1[0]=j[0]}else if(lv===26&&i===23){t1[1]='beqt'}let b=document.createElement('button');b.innerHTML=pic('p'+n)+types[t1[3]];b.className=choice.includes(i)?'sel':'';b.onclick=()=>{sound.hit('tap');if(choice.includes(i))choice=choice.filter(k=>k!==i);else if(choice.length<3)choice.push(i);refresh()};t.appendChild(b);sample('p'+n,t1)}return}
if(mode!=='print'&&mode!=='paint'){t.textContent=mode==='done'?tr('Pronto per la consegna'):'';return}
for(let id of j[2]){let b=document.createElement('button'),v=inks[id];b.className=sel===id?'sel':'';
if(mode==='paint')b.innerHTML='<div class="swatch" style="background:'+v.v+'"></div>'+v.name;
else{b.innerHTML=(seq.includes(id)?'<i>'+(seq.indexOf(id)+1)+'</i>':'')+'<canvas width="340" height="340"></canvas>'+v.name;b.disabled=seq.includes(id);let g=b.querySelector('canvas').getContext('2d');box(g,4,4,332,332,16,'#c38b52');box(g,20,20,300,300,5,'#ece8d8');g.drawImage(v.a,20,20)}
if(firstPrint()&&mode==="print"&&!sel&&id===j[1][seq.length])b.className+=" beacon";b.onclick=()=>select(id);t.appendChild(b)}
}
function refresh(){sound.apply();$('newBuild').hidden=!studio||!window.updatePending;$('who').innerHTML=portrait(studio?(pending()[0]??owner(lv)):owner(lv))+(studio?tr('<small>Clienti</small>'):'');$('auto').hidden=studio||mode!=='print';$('auto').textContent=auto?tr('Racla manuale'):tr('Un tocco');
$('cash').textContent=state.cash+' G · Shop';let waiting=available().length;$('joy').hidden=!waiting&&!state.opened.length;$('joy').innerHTML=giftIcon+tr('<span>Regali</span>')+(waiting?'<b>'+waiting+'</b>':'');$('joy').title=tr('Regali · ')+waiting+tr(' da aprire');
$('sub').textContent=studio?'Stage 0'+(stage()+1)+' / 05 · '+(count()+1)+' '+(count()?tr('macchine'):tr('macchina')):cast[owner(lv)][0]+' · '+types[type];$('name').textContent=studio?stages[stage()]:(repeat?'↻ ':state.stars[lv]?tr('Prova · '):'')+j[0];$('room').textContent=studio?tr('Tutte le sedi'):tr('Sede');
$('sample').hidden=studio;$('tip').textContent=studio?tr('Tocca un banco per giocare'):state.stars[lv]?'★'.repeat(state.stars[lv])+' · '+types[type]:tr('Premio ')+pay()+' G';
let label={print:seq.length===j[1].length?tr('Verifica'):tr('Stampa'),trace:tr('Passo'),paint:tr('Verifica'),press:tr('Ferma'),line:tr('Conferma'),done:tr('Consegna')};
$('go').textContent=studio?(nextJob()<0?tr('Riordino'):tr('Gioca')):mode==='done'&&paid?tr('Continua'):auto&&mode==='print'&&seq.length<j[1].length?tr('Campione'):label[mode];$('go').disabled=!studio&&((mode==='print'&&!auto&&!sel&&seq.length!==j[1].length)||(mode==='line'&&choice.length!==3));
$('undo').textContent=studio?tr('Creazioni'):mode==='done'?tr('Rifai'):tr('Annulla');$('help').textContent=studio?tr('Squadra'):has(10)&&sel&&mode==='print'?tr('Prova'):tr('Aiuto');if(studio)Crew.button();
let msg={print:seq.length===j[1].length?tr('Controlla il risultato e verifica la stampa.'):sel?tr('Trascina la racla verso il basso o tocca Stampa.'):tr('Tocca i colori in ordine. L’ultimo copre quello sotto.'),paint:sel?tr('Tocca sul metallo la zona da riempire con ')+inks[sel].name.toLowerCase()+'.':tr('Scegli uno smalto e tocca la zona da colorare.'),trace:(type===2?tr('Taglia'):tr('Cuci'))+tr(' il bordo in senso orario o usa Passo.'),press:({3:tr('Curva la targhetta'),6:tr('Fissa il magnete'),7:tr('Imprimi la pelle'),8:tr('Allinea il transfer')})[type]+tr(' fermando il cursore sul verde.'),line:tr('Scegli i tre oggetti con il disegno del campione.'),done:tr('Creazione completata. Consegnala per ricevere il premio.')};
say(studio?places[stage()]+' · '+(available().length?tr('Apri i regali in alto'):j[0]):msg[mode]);controls();draw();coach();if(hasMeter()&&!studio&&!lessonOpen)meter()}
// The same score rules apply to swipes and to one-handed timing.
let project=null, round=0, eased=false, rhythm=false, worn=0, toastId, clock=0;
const accurate=()=>state.models[type]===1;
const level=()=>Math.min(5,Math.floor((doneCount()+state.runs+(state.commissions||0))/3)+(project?.event?1:0));
const hasMeter=()=>['press','align','transfer','mount'].includes(mode)||mode==='trace'&&rhythm||mode==='print'&&auto&&!!sel&&!firstPrint();
const firstMode=()=>['print','align','trace','press','trace','paint','paint','press','transfer','line'][type];
function start(i,reorder=false,custom=null){
 if(!has(jobs[i][3])&&!custom)return shop();
 project=custom;repeat=reorder;paid=false;pop.close();frameId++;meterId++;lv=i;
 j=project?[project.title,project.layers,project.tray,0,project.fabric]:jobs[i];type=j[3];
 gate=exact=0;gates=[];if(!project){state.last=i;save()}
 sel='';errors=aids=pct=progress=stamp=round=worn=0;lift=1;busy=guide=eased=false;
 rhythm=auto=!!state.tapOnly;choice=[];painted={};past=[];drag=null;mode=firstMode();
 seq=mode==='paint'||mode==='trace'||type===3?j[1]:'';
 if(mode==='print'&&!firstPrint())mode='stack';
 if(mode==='stack'||mode==='align')resetRack();
 edge(j);sample('target');sceneDirty=true;refresh();if(!studio)present()
}
function switchControl(){
 if(busy||drag)return;
 if(mode==='pull')resetPull();if(mode==='trace')rhythm=!rhythm;else auto=!auto;
 state.tapOnly=mode==='trace'?rhythm:auto;save();if(firstPrint()&&sel&&auto)return pass();refresh()
}
function flash(s,bad=false){
 const el=$('flash');el.textContent=s;el.hidden=false;el.className=bad?'miss':'';
 clearTimeout(toastId);toastId=setTimeout(()=>el.hidden=true,1050)
}
function buzz(n){if(state.sound?.fx!==false&&Vault.get('pcVibration')!=='off')navigator.vibrate?.(n)}
function miss(msg){
 errors++;worn++;buzz(24);refresh();flash(msg,true);
 if(worn>=2)say(tr('Riprova con il bersaglio più largo. Puoi usare Aiuto.'))
}
function assist(){
 if(eased)return lesson(true);
 aids++;eased=true;refresh();flash(tr('Precisione assistita'))
}
function select(id){
 if(needsReply())return present(true);
 if(busy||studio||drag||mode==='print'&&seq.includes(id))return;
 if(firstPrint()&&mode==='print'&&id!==j[1][seq.length])return say(tr('Parti da ')+inks[j[1][seq.length]].name+bi('. Segui il bordo giallo.','. Follow the yellow edge.'));
 sel=id;guide=false;pct=0;drag=null;
 if(mode==='paint')return refresh();
 lift=1;refresh();anim(155,p=>lift=1-p,()=>auto&&firstPrint()?pass():refresh())
}
function pass(){
 if(!sel||busy)return;
 let from=pct;if(!drag?.inked)sound.hit('ink');drag=null;guide=false;
 anim(Math.max(100,365*(1-from)),p=>pct=from+p*(1-from),()=>{sound.hit('hinge');anim(335,p=>lift=1-(1-p)**2,()=>{
   seq+=sel;sel='';pct=0;worn=0;buzz(8);
   if(seq.length===j[1].length){
     if(matches(seq,j[1])){mode='done';sound.hit('drop');flash(tr('Stampa pronta'))}
     else return mismatch()
   }
   refresh()
 })})
}
function mismatch(){
 let n=0;while(seq[n]&&seq[n]===j[1][n])n++;
 let bad=seq;seq=seq.slice(0,n);errors++;refresh();
 show(tr('<small>Due strati si coprono</small><h2>Riparti da ')+inks[j[1][n]].name+'</h2><div class="duo"><div>'+pic('mine')+tr('La tua prova</div><div>')+pic('ideal')+tr('Campione</div></div><p>Conservi gli strati giusti. Parti dallo sfondo e lascia i dettagli per ultimi.</p><button class="primary" onclick="pop.close()">Correggi dal colore ')+(n+1)+'</button>');
 sample('ideal');product($('mine').getContext('2d'),type,bad,j[0])
}
// Meter rhythm changes with experience. There's no countdown between attempts.
let meterId=0;
const center=()=>[.47,.65,.36,.57,.42,.69][(lv+seq.length+round+Math.round(progress*4))%6];
const radius=()=>Math.min(.27,.151-level()*.015+(has(11)?.037:0)+(accurate()?.032:0)+(eased?.105:0)+Math.min(.072,.024*worn));
const speed=()=> (.00235+.00024*level())*(accurate()?.78:state.models[type]===2?1.09:1)*(eased?.64:1);
const pullZone=()=>{
 if(firstPrint())return [.6,1];
 // Shift the finishing band between layers to reward sight over rote gestures.
 let k=(lv*5+seq.length+state.runs+(project?.step||0))%4;
 let at=[.84,.77,.88,.71][k],r=radius()*.75;
 return [Math.max(.5,at-r),Math.min(.988,at+r)]
};
function meter(){
 let id=++meterId;
 function update(t){
  if(lessonOpen||id!==meterId||!hasMeter()||studio||busy||!$('needle'))return;
  phase=.5-.485*Math.cos(t*speed());
  $('needle').style.left=phase*100+'%';
  if((mode==='align'||mode==='transfer'||mode==='mount')&&!pop.open)draw();
  requestAnimationFrame(update)
 }
 requestAnimationFrame(update)
}
function strike(){
 if(Math.abs(phase-center())>radius())return miss(phase<center()?tr('A sinistra del verde'):tr('A destra del verde'));
 worn=0;buzz(12);sound.hit(mode==='trace'?(type===4?'sew':'cut'):'press');
 if(mode==='print')return pass();
 if(mode==='trace'){
   progress=cl(progress+.25);if(progress>=1)completePath();else{refresh();flash(tr('Tratto preciso'))}return
 }
 if(mode==='align'){mode='stack';refresh();flash(tr('Tela centrata'));return}
 if(mode==='transfer'){seq=j[1];mode='press';refresh();flash(tr('Transfer centrato'));return}
 anim(480,p=>stamp=Math.sin(p*pi),()=>{
  if(type===3&&round===0){round++;refresh();flash(tr('Prima curva riuscita'));return}
  seq=j[1];mode='done';refresh();flash(type===6?tr('Magnete fissato'):tr('Impronta perfetta'))
 })
}
function completePath(){
 drag=null;buzz(14);progress=1;
 if(type===2){mode='peel';progress=0}else{mode='done';sound.hit('snip');buzz([5,160,14])}
 refresh()
}
function peel(){
 drag=null;let from=progress;sound.hit('peel');buzz([6,28,8]);anim(400,p=>progress=from+(1-from)*p,()=>{mode='done';progress=1;refresh();buzz(12)})
}
function undo(){
 if(busy)return;if(studio)return menu();if(isStack())return puzzleUndo();
 if(mode==='done'||!['paint','line','print'].includes(mode))return start(lv,repeat&&!paid,project);
 if(mode==='paint'){if(past.length){painted=past.pop();errors++}}
 else if(mode==='line')choice.pop();
 else if(sel){sel='';lift=1;pct=0}
 else if(seq){errors++;seq=seq.slice(0,-1)}
 refresh()
}
function follow(x,y){
 let a=(Math.atan2(x-210,210-y)+2*pi)/(2*pi)%1;
 if(progress>.87&&a<.10)a=1;
 let d=Math.abs(Math.hypot(x-210,y-210)-145);
 let tol=18+radius()*115;
 if(d<tol&&a>=progress&&a-progress<(drag.engaged?.145:.065)){
   if(a>progress)sound.hit(type===4?'sew':'cut');
   progress=a;drag.engaged=true;
   if(progress>.975)completePath();else draw()
 }else if(d>tol+10&&drag.engaged){drag=null;miss(tr('Fuori bordo · riprendi dal punto'))}
 else if(!drag.engaged)say(tr('Riparti dal punto arancione. Segui la freccia verso destra.'))
}
function finishPull(){
 let [lo,hi]=pullZone(),amount=pct;
 if(amount>=lo&&amount<=hi)return pass();
 drag=null;pct=0;
 if(amount<.22||firstPrint()){draw();say(tr('Appoggia il dito in alto e trascina verso il basso.'));return}
 miss(amount<lo?tr('Passata corta'):tr('Troppo in basso'))
}
function releaseDrag(e){
 if(!e.isPrimary||!drag)return;
 if(!studio&&!busy){
   if(mode==='pull'&&!auto){
     pullAt(...coords(e));
     if(!drag||studio||mode!=='pull')return;
     if(gate===gates.length-1&&gates[gate].near!=null){clearGate(gates[gate].near);return}
     if(gate>0)flash(tr('Tieni il dito sullo schermo'));resetPull();refresh();return
   }
   if(mode==='print'&&sel&&!auto)finishPull();
   if(mode==='peel'){if(progress>=.65)peel();else{progress=0;draw()}}
 }
 drag=null
}

function options(){return lv===26?[0,11,14,12,19,23]:[7,10,20,13,16,27]}
function go(){if(busy)return;if(needsReply())return present(true);if(studio){if(project&&!paid)return toggle();if(repeat&&!paid)return toggle();if(state.stars[lv])return resumeJob();return enter(type)}

 if(mode==='stack')return verifyStack();
 if(mode==='pull'){if(!auto){resetPull();return refresh()}return clearGate(Math.abs(lineX-gates[gate].x))}
 if(hasMeter())return strike();
 if(mode==='peel')return peel();
 if(mode==='trace')return switchControl();if(mode==='print'&&sel)return zoom();
 if(mode==='print')return zoom();
if(mode==='done'&&runJobNow())return bankRun();if(mode==='done')return project?finishDesign():paid?resumeJob():win();
if(mode==='line'){if(choice.length!==3||!choice.every(i=>(lv===26?[0,14,19]:[7,13,27]).includes(i))){errors++;refresh();return say(tr('Controlla il soggetto dei tre prodotti e riprova.'))}seq=j[1];mode='done';return refresh()}
if(mode==='paint'){if(![...j[1]].every(id=>painted[id]===id)){errors++;refresh();return say(tr('Ci sono zone diverse dal campione. Usa Aiuto per il prossimo colore.'))}seq=j[1];mode=type===6?'mount':'done';return refresh()}
}
function help(approved=false){if(busy)return;if(studio)return team();if(isStack())return puzzleHelp();if(mode==='done')return shareJob();if(mode==='peel')return lesson(true);if(!firstPrint()&&aids>=freeHints()+Number(!project&&!state.stars[lv]&&state.shield>0)&&rating()>1&&!(mode==='print'&&sel&&has(10))&&!eased&&approved!==true)return show(tr('<h2>Vuoi un aiuto?</h2><p>Hai esaurito gli aiuti gratuiti. Con questo aiuto puoi ottenere una stella. La guida è sempre gratuita.</p><button class="primary" onclick="pop.close();help(true)">Usa aiuto · 1 stella</button><button onclick="pop.close();lesson(true)">Guida gratuita</button> <button onclick="pop.close()">Annulla</button>'));if(hasMeter()||mode==='trace'||mode==='print'&&sel&&!has(10))return assist();
if(mode==='print'&&sel&&has(10)){guide=!guide;draw();return say(guide?tr('Anteprima accesa. Tocca Prova per spegnerla.'):tr('Anteprima spenta.'))}
if(mode==='print'){if(seq.length===j[1].length&&matches(seq,j[1]))return say(tr('È giusta! Tocca Verifica.'));if(!j[1].startsWith(seq))return say(tr('Annulla la passata e chiedi un nuovo suggerimento.'));aids++;select(j[1][seq.length])}
if(mode==='paint'){let id=[...j[1]].find(k=>painted[k]!==k);if(id){aids++;sel=id;past.push({...painted});painted[id]=id;refresh();say(tr('Ho riempito la zona ')+inks[id].name+'.')}else say(tr('È pronta per la verifica.'))}
if(mode==='line'){aids++;choice=lv===26?[0,14,19]:[7,13,27];refresh()}
}
function coords(e){let r=P.getBoundingClientRect();return invert((e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height)}
P.onpointerdown=e=>{if(pop.open||busy||!e.isPrimary)return;P.setPointerCapture(e.pointerId);if(studio){let r=P.getBoundingClientRect();hit((e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height);return}let [x,y]=coords(e);
if(mode==='stack')return;
if(mode==='pull'){
 if(auto)return;
 if(Math.hypot(x-210,y-76)>66)return flash(tr('Parti dal mirino in alto'),true);
 drag={dx:cl(210-x,-8,8),dy:cl(76-y,-8,8)};draw();return
}
drag={x:e.clientX,left:x,y,rot};
if(mode==='trace'&&!rhythm)follow(x,y);
if(mode==='paint'&&sel){let i=Math.floor((x-115)*300/190),k=Math.floor((y-115)*300/190);if(i<0||i>299||k<0||k>299)return;let key=[...j[1]].reverse().find(id=>inks[id].mask[(k*300+i)*4+3]>100);if(key){sound.hit('drop');past.push({...painted});if(sel!==key)flash(tr('Colore diverso dal campione'),true);painted[key]=sel;refresh()}else say(tr('Tocca più vicino al centro del disegno.'))}}

P.onpointermove=e=>{
 if(!drag||busy||!e.isPrimary||studio)return;
 let [x,y]=coords(e);
 if(mode==='pull')return pullAt(x,y);
 if(mode==='print'&&sel&&!auto){
  pct=cl((y-drag.y)/190);
  if(pct>.04&&pct>(drag.inked||0)+.07){sound.hit('ink');drag.inked=pct}
  let [lo,hi]=pullZone(),inside=pct>=lo&&pct<=hi;
  if(inside&&!drag.green)buzz(9);
  drag.green=inside;draw()
 }
 if(mode==='trace'&&!rhythm){follow(x,y);let bar=$('tray').querySelector('.stitch i');if(bar)bar.style.width=progress*100+'%';if(mode==='trace'&&drag?.engaged)say(tr('Segui il bordo · ')+Math.round(progress*100)+'%')}
 if(drag&&mode==='peel'){progress=cl((x-drag.left)/280);draw()}
};
P.onpointerup=releaseDrag;
P.onpointercancel=()=>{drag=null;if(!busy){if(mode==='pull')resetPull();pct=0;if(mode==='peel')progress=0;draw()}};

function drawTrace(){
 const a=-pi/2+progress*2*pi;
 pv.save();
 dot(pv,210,210,161,'#1926221c'); // outside ring with stitched detail
 for(let i=0;i<2;i++){
  pv.beginPath();pv.arc(210,210,145,-pi/2,i?a:1.5*pi);
  pv.strokeStyle=i?'#ffae22':'#fff';pv.lineWidth=i?13:5;pv.setLineDash(type===4?[4,3]:[9,4]);pv.stroke()
 }
 pv.setLineDash([]);pv.translate(210+145*Math.cos(a),210+145*Math.sin(a));pv.rotate(a+pi/2);
 dot(pv,0,0,23,'#172a27');dot(pv,0,0,18,'#ffb535');
 path(pv,'M-9 -4H1V-10L12 0L1 10V4H-9Z','#172a27');pv.restore()
}
function drawFixture(){
 const x=210+(phase-center())*185;
 if(mode==='align'||mode==='transfer'||mode==='mount'){
   pv.save();pv.setLineDash([6,6]);pv.lineWidth=3;pv.strokeStyle='#126a55';pv.strokeRect(115,115,190,190);
   pv.globalAlpha=.85;
   if(mode==='mount'){
     dot(pv,x,210,65,'#212828');dot(pv,x,210,59,steel(pv));dot(pv,x,210,48,'#323431');txt(pv,'N   |   S',x,216,18,'white')
   }else{box(pv,x-95,115,190,190,3,'#def1eb99');pv.drawImage(compose(j[1]),x-95,115,190,190)}
   pv.restore()
 }
 if(mode==='peel'){
  let p=progress*310;
  pv.save();pv.beginPath();pv.rect(41,42,338,336);pv.arc(210,210,145,0,pi*2);pv.clip('evenodd');
  pv.fillStyle='#efe5ca';pv.fillRect(41+p,42,338-p,336);pv.fillStyle=grad(pv,41+p,0,76+p,0,'#aeb4ac','#fff','#efe8d8');pv.fillRect(41+p,42,35,336);pv.restore();
  let fold=43+p;pv.save();pv.beginPath();pv.rect(41,42,338,336);pv.clip();
  pv.fillStyle=grad(pv,fold-16,0,fold+36,0,'#1c1c1c00','#5e431d44','#ffedc8bb','#ffffff','#fffd','#a3a19100');
  pv.beginPath();pv.moveTo(fold-13,42);pv.quadraticCurveTo(fold+16,207,fold-13,378);pv.lineTo(fold+39,378);pv.quadraticCurveTo(fold+13,221,fold+35,42);pv.fill();pv.restore();
  if(p<225)txt(pv,'→',68+p,96,40,'#203d36')
 }
}
function drawStop(){
 if(!sel||mode!=='print'||auto||lift>.1)return;
 let [lo,hi]=pullZone(),y=n=>-76+152*n;
 let x=112;
 flat(x-4,-76,10,12,152,'#1c322f');flat(x-6,y(lo),10,16,(hi-lo)*152,'#29bd87');
 let line=y(pct);
 rod(81,line,10,125,line,10,2.6,'#fffbef');
 rod(102,line,10,125,line,10,1.3,'#1c322f');
 if(!drag){let [u,v]=point(-117,-26,20);txt(c,'↓',u,v,32*S,'#264943')}
}
function roomDraw(){
 c.fillStyle=grad(c,0,0,W,H,'#a56e43','#d4a674','#bb8559');c.fillRect(0,0,W,H);
 c.save();c.globalAlpha=.17;c.fillStyle=c.createPattern(grain,'repeat');c.fillRect(0,0,W,H);c.restore();
 for(let y=0;y<H;y+=S*58){c.fillStyle='#4c231942';c.fillRect(0,y,W,S*1.6);c.fillStyle='#fff4c044';c.fillRect(0,y+S*2,W,S)}
 let mat=['#274942','#244c47','#284557','#343b3c','#783e37','#2a4b51','#2a4b51','#413933','#244a4b','#23394a'][type];
 flat(-185,-187,0,379,391,'#0003');flat(-190,-192,1,380,388,mat);
 for(let i=-180;i<=180;i+=15){
   flat(-188,i,2,376,.7,'#fcfff018');flat(i,-190,2,.7,382,'#fcfff018')
 }
 for(let x of [-176,153])for(let y of [-178,178]){
   flat(x,y,3,23,2,'#e7d8af');flat(x+(x<0?0:21),y+(y<0?0:-20),3,2,22,'#e7d8af')
 }
 if(type===4){for(let i=0;i<2;i++){c.beginPath();c.arc(...point(0,0,2),S*(142+i*6),0,pi*2);c.strokeStyle=i?'#edb372':'#ac7541';c.lineWidth=S*6;c.stroke()}}
}
function dress(){
 if(!studio)Cue.clear();
 const trace=mode==='trace', swipe=mode==='print',touch=trace?rhythm:auto;
 $('undo').disabled=false;
 $('cash').disabled=$('who').disabled=$('joy').disabled=runJobNow();
 $('labActions').hidden=!studio;$('rank').hidden=studio;$('precision').hidden=true;
 $('how').textContent=studio?tr('Personalizza'):tr('Guida');
 $('auto').hidden=studio||(!swipe&&!trace)||(trace&&!rhythm);
 $('auto').textContent=touch?tr('Usa il dito'):tr('Un tocco');
 if(studio){
   $('how').hidden=true;return
 }
 if(project){$('who').innerHTML=project.kind||project.event?portrait(project.customer):'✎';$('sub').textContent=project.event?tr('Contratto · ')+(project.step%3+1)+'/3':project.kind?cast[project.customer][0]+tr(' · Su richiesta'):tr('Edizione libera');$('name').textContent=j[0]}
 $('rank').textContent=stars(rating())+(project?.event?' / min. 2':'');
 $('rank').title=tr('Stelle previste alla consegna');
 $('undo').textContent=['paint','line','print'].includes(mode)?tr('Annulla'):tr('Rifai');
 $('help').textContent=mode==='done'?tr('Condividi'):has(10)&&sel&&swipe?tr('Prova'):tr('Aiuto');
 if(isStack())return puzzleUI();if(mode==='done'){
   $('tray').textContent=!paid&&gate&&gates.length===gate&&exact===gate&&(type===0||type===1)&&!project&&(repeat||!state.stars[lv])?tr('Tutti i centri perfetti · +20 G'):project?tr('Salva la tua edizione'):rating()===3?tr('Lavoro impeccabile'):mistakeText();
   if(project)$('go').textContent=project.event&&rating()<2?tr('Riprova'):project.kind||project.event?tr('Consegna'):tr('Salva');
   return
 }
 let label='',tip='';
 if(swipe){
   if(!sel){label=tr('Campione');if(!firstPrint())tip=tr('Scegli lo strato ')+(seq.length+1)+tr(' di ')+j[1].length+tr(' · dal fondo ai dettagli')}
   else if(auto){label=tr('Stampa');tip=tr('Tocca Stampa quando il cursore è nel verde.')}
   else{
    label=tr('Campione');tip=firstPrint()?tr('Trascina la racla dall’alto in basso.'):tr('Trascina in basso. Rilascia quando la linea a destra è nel verde.');
   }
 }
 if(trace){
   label=rhythm?(type===4?tr('Cuci'):tr('Taglia')):tr('Un tocco');
   tip=rhythm?tr('Tocca ')+label+tr(' sul verde · ')+Math.round(progress*100)+'%':tr('Segui la freccia in senso orario · ')+Math.round(progress*100)+'%'
 }
 if(mode==='peel'){tip=tr('Tira la pellicola da sinistra a destra.');label=tr('Spellicola')}
 if(['align','mount','transfer','press'].includes(mode)){
   label=({align:tr('Allinea'),mount:tr('Monta'),transfer:tr('Centra'),press:type===7?tr('Imprimi'):tr('Premi')})[mode];
   tip=(mode==='align'?tr('Tela'):mode==='mount'?tr('Retro magnetico'):mode==='transfer'?'Transfer':type===3?tr('Curva ')+(round+1)+'/2':type===7?tr('Punzone'):tr('Calore'))+tr(' · Tocca ')+label+tr(' sul verde.')
 }
 if(tip)say(tip);
 if(label){$('go').textContent=label;$('go').disabled=false}
 if(!hasMeter()&&(trace||mode==='peel'))$('tray').innerHTML='<div class="stitch"><i style="width:'+Math.round(progress*100)+'%"></i></div>';
 if(hasMeter()&&mode==='print')say(tr('Strato ')+(seq.length+1)+' · '+inks[sel].name+tr(' · Tocca Stampa sul verde.'))
}
function mistakeText(){
 return aids>freeHints()+Number(state.shield>0&&!repeat&&!project&&!state.stars[lv])?tr('Aiuto extra usato'):errors+' '+(errors===1?tr('imprecisione'):tr('imprecisioni'))
}
Object.assign(lessonBook,{
 peel:[tr('Spellicola'),tr('La lama ha completato il taglio.'),tr('Trascina verso destra per rimuovere lo scarto oppure tocca Spellicola.'),'swipe'],
 timing8:[tr('Fissa il transfer'),tr('Manca il calore.'),tr('Tocca Premi quando il cursore entra nel verde.'),'meter'],
 manual:[tr('La racla'),tr('Un colore per volta.'),tr('Seleziona uno strato, poi trascina la racla verso il basso. Con Un tocco puoi stampare anche senza trascinare.'),'swipe'],
 register2:[tr('Ora conta la precisione'),tr('Dal secondo ordine c’è un bersaglio.'),tr('Trascina verso il basso. Rilascia nel verde a destra. Con Un tocco premi Stampa sul verde. Il bersaglio si sposta a ogni colore. Ogni errore costa una stella.'),'meter'],
 needle2:[tr('Guida l’ago'),tr('Parti dalla freccia arancione.'),tr('Segui il bordo in senso orario. Puoi alzare il dito e riprendere da dove eri. Con Un tocco cuci quattro tratti a ritmo.'),'ring'],
 plotter2:[tr('Segui la lama'),tr('Parti dalla freccia arancione.'),tr('Traccia il cerchio in senso orario o usa Un tocco a ritmo. Alla fine stacca la pellicola verso destra.'),'ring'],
 align:[tr('Tendi la tela'),tr('Centra il telaio prima di stampare.'),tr('Tocca Allinea sul verde. Poi scegli gli strati come per le magliette.'),'meter'],
 transfer:[tr('Avvolgi il disegno'),tr('Un passaggio per centrare, uno per fissare.'),tr('Tocca Centra sul verde. Poi premi nel momento giusto per trasferire la grafica.'),'meter'],
 timing3:[tr('Doppia curva'),tr('Due pressioni, una per lato.'),tr('Premi quando il cursore entra nel verde. La seconda volta il bersaglio cambia posizione.'),'meter'],
 timing7:[tr('Marchio a caldo'),tr('Il punzone è pronto.'),tr('Tocca Imprimi sul verde per incidere la pelle.'),'meter'],
 mount:[tr('Completa il magnete'),tr('Hai smaltato il davanti. Ora monta il retro.'),tr('Tocca Monta quando il cursore passa sul verde.'),'meter']
})
