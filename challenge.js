// Print Club 3.1 — separate planning and dexterity, with a short optional run.
let planInk='', rackInk='', gates=[], gate=0, lineX=210, lineY=88, practiceMiss=0;
let movingRAF=0, runCash=0, exact=0;
const isStack=()=>mode==='stack'||mode==='pull';
const runJobNow=()=>!!project?.sprint;
const demanding=()=>runJobNow()?project.index+2:Math.min(5,level()+Number(repeat));
const artSlots=()=>j[1].length;
function mix(list){
 let a=Array.from(list);
 for(let i=a.length-1;i>0;i--){let n=Math.floor(Math.random()*(i+1));[a[n],a[i]]=[a[i],a[n]]}
 return a
}
function resetRack(){
 planInk='';practiceMiss=0;exact=0;
 let relatives={s:'obn',o:'seb',b:'ns',n:'bs',m:'di',d:'mi',w:'lr',f:'pt',p:'ft',l:'qh',k:'q',e:'so',h:'ql',x:'p',u:'s',a:'r'};
 let wrong=mix(new Set([...j[1]].flatMap(i=>[...(relatives[i]||'')]).filter(i=>!j[1].includes(i))));
 let want=Math.min(9-artSlots(),demanding()>=2?3:2);
 for(let k of mix('dmrablhfet'))if(!wrong.includes(k)&&!j[1].includes(k))wrong.push(k);
 rackInk=mix([...j[1],...wrong.slice(0,want)]).join('');
 if(rackInk.startsWith(j[1]))rackInk=rackInk.slice(1)+rackInk[0]
}
function buildStack(t){
 t.innerHTML='';
 let nav=document.createElement('div');nav.className='rack';
 nav.style.gridTemplateColumns='repeat('+(rackInk.length<=6?rackInk.length:Math.ceil(rackInk.length/2))+',minmax(0,1fr))';
 for(let id of rackInk){
  let b=document.createElement('button'),v=inks[id],n=planInk.indexOf(id);
  b.className=n>=0?'used':'';
  b.innerHTML='<canvas width="300" height="300"></canvas>'+v.name+(n>=0?'<b>'+(n+1)+'</b>':'');
  b.querySelector('canvas').getContext('2d').drawImage(v.a,0,0);
  b.onclick=()=>pickInk(id);nav.appendChild(b)
 }
 t.appendChild(nav)
}
function pickInk(id){
 if(busy||mode!=='stack'||studio||!rackInk.includes(id))return;
 if(planInk.includes(id))planInk=planInk.replace(id,'');
 else if(planInk.length<artSlots())planInk+=id;
 else return flash(tr('Ritocca un telaio per toglierlo'),true);
 sound.hit('tap');refresh()
}
function stackPreview(){
 let size=Math.min(W*.43,H*.53),mid=H*.49;
 c.save();c.resetTransform();
 box(c,0,0,W,H,0,'#132c27bd');
 let font=Math.min(W/30,H/20);
 for(let i of [0,1]){
  let x=W*(i?.736:.264),y=mid-size*.5;
  box(c,x-size/2,y,size,size,9*S,i?'#f8f2e4':'#fffaf0');
  let layers=i?planInk:j[1];
  if(layers)c.drawImage(compose(layers),x-size*.47,y+.035*size,size*.94,size*.94);
  else txt(c,'?',x,mid+size*.12,size*.37,'#d7cdb6');
  txt(c,i?tr('LA TUA PROVA'):tr('CAMPIONE'),x,y-font*.77,font,i?'#ffbf35':'#fff9ed')
 }
 let w=Math.min(W/(artSlots()+.9),H*.15),p=mid+size*.5+w*.27;
 for(let i=0;i<artSlots();i++){
  let x=W/2+w*(i-artSlots()/2);
  box(c,x+w*.07,p,w*.86,w*.86,w*.13,planInk[i]?'#fff5da':i===planInk.length?'#ffb32a':'#0c211f');
  if(planInk[i])c.drawImage(inks[planInk[i]].a,x+w*.1,p+w*.03,w*.8,w*.8);
  else txt(c,String(i+1),x+w*.5,p+w*.56,w*.34,i===planInk.length?'#263931':'#ffffff98')
 }
 c.restore()
}
function verifyStack(){
 if(planInk.length!==artSlots())return;
 // Check the final ink coverage, so visually equivalent stacking orders work.
 if(!matches(planInk,j[1])){
  if(runJobNow())return loseRun(tr('La grafica non coincide'),true);
  errors++;practiceMiss++;sound.hit('press');refresh();
  return flash([...planInk].some(k=>!j[1].includes(k))?tr('C’è un telaio sbagliato'):tr('Controlla le sovrapposizioni'),true)
 }
 sound.hit('drop');mode='pull';makeGates();refresh()
}
function makeGates(){
 let n=Math.min(5,3+Math.floor(demanding()/2));
 let sign=Math.random()<.5?1:-1;
 // Always require a direction change, then vary the route instead of repeating a fixed zigzag.
 let bend=n>=4?2+Math.floor(Math.random()*(n-2)):-1;
 gates=Array.from({length:n},(_,i)=>{
  let side=sign*(i%2?-1:1)*(i>bend?-1:1);
  let dx=i===bend&&Math.random()<.72?Math.random()*24-12:side*(41+Math.random()*(23+demanding()*3));
  return {x:210+dx,y:132+187*i/(n-1)}
 });
 resetPull()
}
function resetPull(){
 lineX=210;lineY=76;gate=0;drag=null;exact=0;pct=0;for(let a of gates)delete a.near
}
function gateRadius(){
 return Math.min(42,32-demanding()*2+(has(11)?4:0)+(accurate()?4:0)+(eased?10:0)+(runJobNow()?0:Math.min(8,practiceMiss*2)))
}
function guidePath(){
 let g=pv, r=gateRadius();
 g.save();
 // Color is progressively revealed below the pressure rail.
 g.save();g.beginPath();g.rect(90,94,240,Math.max(0,lineY-94));g.clip();g.drawImage(compose(planInk),115,115,190,190);g.restore();
 g.lineWidth=4;g.setLineDash([6,7]);g.strokeStyle='#14373285';g.beginPath();g.moveTo(210,76);
 for(let a of gates)g.lineTo(a.x,a.y);
 g.stroke();g.setLineDash([]);
 for(let [i,a] of gates.entries()){
  if(i<gate)continue;
  let now=i===gate;
  dot(g,a.x,a.y,r+2,'#163730');dot(g,a.x,a.y,r,now?'#ffb72c':'#f9f4e3');
  dot(g,a.x,a.y,r*.45,now?'#1a463a':'#d1d8ce');
  txt(g,String(i+1),a.x,a.y+5,14,now?'#fffcf3':'#19382e')
 }
 let col=inks[planInk[Math.min(gate,planInk.length-1)]].v;
 box(g,100,lineY+4,220,10,5,'#18251b38');box(g,100,lineY-5,220,10,4,'#1b3532');
 box(g,105,lineY+3,210,4,2,col);
 dot(g,lineX,lineY,17,'#193d36');dot(g,lineX,lineY,13,'#fff6dc');dot(g,lineX,lineY,8,'#ff912a');
 if(!gate&&!drag&&!auto){
  box(g,147,26,126,28,12,'#153730');
  txt(g,tr('PARTI QUI'),210,46,15,'#fff6dc')
 }
 g.restore()
}
function pullAt(x,y){
 if(mode!=='pull'||!drag||auto)return;
 let prevY=lineY,prevX=lineX;
 lineY=cl(y+drag.dy,65,363);lineX=cl(x+drag.dx,70,350);
 // Test the whole stroke segment against each circle, including coalesced touch samples.
 let dx=lineX-prevX,dy=lineY-prevY;
 while(gate<gates.length){
  let a=gates[gate],r=gateRadius(),u=cl(((a.x-prevX)*dx+(a.y-prevY)*dy)/(dx*dx+dy*dy||1));
  let d=Math.hypot(prevX+u*dx-a.x,prevY+u*dy-a.y);
  if(d<=r)a.near=Math.min(a.near??Infinity,d);
  if(a.near!=null){
    if(a.near>r*.45&&Math.hypot(lineX-a.x,lineY-a.y)<=r)break;
    if(!clearGate(a.near))return
  }else if(lineY>a.y+r){clearGate(Infinity);return}
  else break
 }
 draw()
}
function clearGate(distance){
 if(distance>gateRadius()){
  const failed=gate+1;
  if(runJobNow()){loseRun(tr('Fuori dal punto ')+failed);return false}
  errors++;practiceMiss++;resetPull();buzz(25);refresh();flash(tr('Mancato il ')+failed+tr(' · riprova'),true);return false
 }
 if(distance<gateRadius()*.45)exact++;
 gate++;sound.hit('ink');buzz(7);
 if(gate===gates.length){
  drag=null;seq=planInk;mode='done';sound.hit('win');refresh();
  if(runJobNow())finishLeg();else flash(exact+tr(' centri perfetti su ')+gate);
  return false
 }
 if(auto){lineY=gates[gate].y;lineX=210+132*Math.sin(performance.now()*(.0028+.00022*demanding())*(eased?.63:accurate()?.81:1)+gate*1.6);refresh()}
 else{
  let nodes=$('tray').querySelector('.steps')?.children;
  if(nodes?.length===gates.length){nodes[gate-1].className='hit';nodes[gate].className='here'}
  say(tr('Punto ')+(gate+1)+tr(' di ')+gates.length+tr(' · segui il tratteggio'))
 }
 return true
}
function pullClock(){
 let token=++movingRAF;
 function drift(t){
  if(token!==movingRAF||studio||mode!=='pull'||!auto||busy)return;
  if(!pop.open){
    lineY=gates[gate].y;
    lineX=210+132*Math.sin(t*(.0028+.00022*demanding())*(eased?.63:accurate()?.81:1)+gate*1.6);draw()
  }
  requestAnimationFrame(drift)
 }
 requestAnimationFrame(drift)
}
function puzzleUI(){
 let stack=mode==='stack',run=runJobNow();
 $('rank').title=run?tr('Premio di questa maglietta'):tr('Stelle previste alla consegna');
 if(run){
   $('sub').textContent=tr('Sfida · ')+(project.index+1)+'/3';$('name').textContent=project.title;
   $('who').innerHTML='⚡';$('rank').textContent=prizes[project.index]+' G';
   $('room').textContent=tr('Esci')
 }
 $('sample').hidden=true;$('go').disabled=stack&&planInk.length!==artSlots();
 $('auto').hidden=stack;$('auto').textContent=auto?tr('Usa il dito'):tr('Un tocco');
 $('go').textContent=stack?(planInk.length===artSlots()?tr('Verifica →'):planInk.length+' / '+artSlots()+tr(' telai')):auto?tr('Centra'):tr('Ricomincia');
 $('undo').textContent=stack?tr('Indietro'):tr('Telai');$('undo').disabled=stack&&!planInk;
 $('help').textContent=run?tr('Regole'):tr('Aiuto');
 if(stack)say(tr('Scegli ')+artSlots()+tr(' telai su ')+rackInk.length+tr(' in ordine. Tocca di nuovo per toglierne uno.'));
 else{
  $('tray').innerHTML='<div class="steps">'+gates.map((a,i)=>'<b class="'+(i<gate?'hit':i===gate?'here':'')+'">'+(i+1)+'</b>').join('')+'</div>';
  say(auto?tr('Tocca Centra quando il mirino è nel punto giallo.'):tr('Trascina il mirino attraverso i punti in ordine, senza staccare il dito.'));
  if(auto)pullClock()
 }
}
function puzzleUndo(){
 if(mode==='stack')planInk=planInk.slice(0,-1);
 else{resetPull();mode='stack'}
 refresh()
}
function puzzleHelp(){
 if(runJobNow())return rulesSprint();
 if(mode==='pull'&&eased)return lesson(true);
 if(aids>=freeHints()+Number(!project&&!state.stars[lv]&&state.shield>0)&&rating()>1)
  return show(tr('<h2>Vuoi un aiuto?</h2><p>Otterrai una stella al massimo. Puoi sempre riprovare senza aiuti.</p><button class="primary" onclick="pop.close();giveClue()">Usa aiuto</button><button onclick="pop.close()">Annulla</button>'));
 giveClue()
}
function giveClue(){
 if(mode==='pull')return assist();
 let n=0;while(planInk[n]&&planInk[n]===j[1][n])n++;
 if(n===artSlots())return say(tr('Il disegno è pronto. Tocca Verifica.'));
 aids++;planInk=j[1].slice(0,n+1);refresh();flash(tr('Strato ')+(n+1)+' · '+inks[j[1][n]].name)
}
Object.assign(lessonBook,{
 stack:[tr('Trova i telai'),tr('Alcuni telai sono degli intrusi.'),tr('Ricrea il campione a sinistra. Scegli prima lo sfondo, poi le forme che gli passano davanti. Puoi cambiare idea fino a Verifica.'),'layers'],
 pull:[tr('Segui i punti'),tr('Il mirino arancione guida la racla.'),tr('Passa nei cerchi in ordine, senza alzare il dito. Con «Un tocco» puoi invece fermare il mirino quando arriva al centro.'),'swipe']
})

// Optional consecutive orders. Only the provisional prize is ever at risk.
const prizes=[35,85,180];
const nightSets=[
 [[tr('Luna Park'),'nxz'],[tr('Larici'),'omp'],[tr('Litorale'),'bqt'],[tr('Dopo il sole'),'odf'],[tr('In vetta'),'smi']],
 [[tr('Fuori rotta'),'oekw'],[tr('Baita'),'ndpa'],[tr('Marea'),'beqw'],[tr('Alba rosa'),'omip'],[tr('Luce fredda'),'numf']],
 [[tr('Notte al lago'),'numlw'],[tr('Passo ovest'),'omifa'],[tr('Luce radente'),'ordpa'],[tr('Cala rossa'),'oeqht'],[tr('Prima neve'),'bmipa']]
];
function sprintButton(){
 return tr('<button class="sprint" onclick="rulesSprint()"><b>⚡ Sfida · 3 magliette</b><span>Fino a 180 G →</span></button>')
}
function rulesSprint(){
 if(busy||state.story!==null||(!doneCount()&&!Route.total()))return;
 let inside=runJobNow();
 show(tr('<small>Serie speciale · ')+(state.wonSprints||0)+tr(' vinte</small><h2>Ti fermi o ci provi?</h2>')+
 '<div class="purse"><span>35 G</span>→<span>85 G</span>→<span>180 G</span></div>'+
 tr('<p>Tre grafiche a sorpresa, una più difficile dell’altra. Dopo ogni maglietta puoi incassare o continuare.</p>')+
 tr('<p>Un disegno sbagliato alla verifica o un punto mancato azzera solo il premio della sfida. I tuoi crediti restano al sicuro.</p>')+
 (inside?tr('<button class="primary" onclick="pop.close()">Riprendi</button><button onclick="leaveRun()">Abbandona la sfida</button>'):tr('<button class="primary" onclick="launchRun(0)">Prova la prima · 35 G</button><button onclick="pop.close()">Chiudi</button>')))
}
function launchRun(n){
 runCash=0;
 let [title,layers]=mix(nightSets[n])[0];
 studio=false;
 start(0,false,{sprint:true,index:n,title,layers,tray:layers,fabric:['#fff5da','#c7dddc','#f3bf97'][n]})
}
function returnToShop(){
 project=null;studio=true;runCash=0;drag=null;start(state.last||0)
}
function leaveRun(){if(runCash)return bankRun();returnToShop()}
function loseRun(why,compare=false){
 let n=project.index,actual=planInk,expected=j[1];
 sound.hit('press');buzz(26);returnToShop();
 show(tr('<small>Sfida · ')+(n+1)+'/3</small><h2>'+why+'</h2>'+
 (compare?'<div class="duo"><div>'+pic('expectedInk')+tr('Campione</div><div>')+pic('actualInk')+tr('La tua prova</div></div>'):'')+
 '<p>'+(n?tr('Premio provvisorio perso. '):'')+tr('Il saldo resta di ')+state.cash+tr(' G.</p><button class="primary" onclick="launchRun(0)">Nuova sfida →</button><button onclick="home()">Laboratorio</button>'));
 if(compare){$('expectedInk').getContext('2d').drawImage(compose(expected),0,0,420,420);$('actualInk').getContext('2d').drawImage(compose(actual),0,0,420,420)}
}
function finishLeg(){
 let n=project.index;
 runCash=prizes[n];archive(project,3);
 if(n===2)return bankRun();
 show(tr('<small>Sfida · ')+(n+1)+'/3 · '+exact+tr(' centri perfetti</small><h2>')+runCash+tr(' G in palio</h2>')+pic('winSprint')+
 tr('<p>La prossima ha ')+(4+n)+tr(' strati. Se sbagli, perdi i ')+runCash+tr(' G della sfida.</p>')+
 '<button class="primary" onclick="launchRun('+(n+1)+tr(')">Provo per ')+prizes[n+1]+tr(' G →</button><button onclick="bankRun()">Incasso ')+runCash+' G</button>');sample('winSprint')
}
function bankRun(){
 if(!runCash||!runJobNow())return;
 let won=runCash,perfect=project.index===2;
 if(perfect)state.wonSprints=(state.wonSprints||0)+1;
 state.cash+=won;save();returnToShop();sound.hit('gift');
 show(tr('<small>Saldo · ')+state.cash+' G</small><h2>'+(perfect?tr('Tre su tre! '):tr('Incassati '))+'+'+won+tr(' G</h2><p>Le magliette riuscite sono in Creazioni.</p>')+rewardLink()+'<button class="'+(canBuy()?'wide':'primary')+tr('" onclick="launchRun(0)">Nuova sfida</button><button onclick="home()">Laboratorio</button>'));if(perfect)Finish.legacy(3)
}
