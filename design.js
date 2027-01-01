// Creative briefs and themed contracts share the real screen-printing bench.
const fabrics=[[tr('Panna'),'#fff6df'],[tr('Salvia'),'#abc5aa'],[tr('Pesca'),'#f4ac89'],[tr('Ghiaccio'),'#bad6df'],[tr('Lilla'),'#d7c6ea']];
const choices=['sonb','mdekx','flptz','awi'];
const drops=[
 [tr('Alba in quota'),0,tr('Le guide riaprono il sentiero. Ci serve una divisa che si veda già a valle.'),'Sole|Roccia','sm','#193c37','#f5b940'],
 [tr('Notturna al lago'),1,tr('Si parte al chiaro di luna. Voglio vedere il lago sulle maglie di tutta la squadra.'),'Notte|Lago','nl','#20345a','#abd7dd'],
 [tr('Costa selvaggia'),2,tr('Montiamo le tende sulla spiaggia. Porta il tramonto e una palma, al resto penso io.'),'Tramonto|Palma','ot','#963d2a','#ffca7b']
];
const prompts=[
 [tr('Alta via'),5,'Cime|Abeti','dp'],[tr('Onda lunga'),1,'Cielo|Onda','bk'],[tr('Gatto nero'),3,'Gatto|Occhi','xz'],[tr('Sottobosco'),0,'Sole|Bosco','sf'],[tr('Fuoco sul lago'),2,'Tramonto|Lago','ol'],[tr('Stelle alpine'),4,'Notte|Roccia','nm']
];
const specials=[['smf','smpa','smifw'],['nml','ndla','numlw'],['oet','okta','oeqht']];
let draft;
function eventIndex(){return Math.floor(state.tourStep/3)%drops.length}
function posterClip(d){
 return '<svg class="festival" viewBox="0 0 320 115" role="img" aria-label="'+d[0]+'"><rect width="320" height="115" fill="'+d[5]+'"/><circle cx="244" cy="58" r="44" fill="'+d[6]+'"/><path d="M92 115L195 51L213 73L248 22L264 59L285 44L320 91V115" fill="#121e29"/><path d="M231 46L248 22L258 46L247 40L242 48L238 42" fill="#fffae5"/><path d="M0 114Q85 79 174 103T320 88" stroke="'+d[6]+'" stroke-width="8" fill="none"/><text x="15" y="34" fill="'+d[6]+'" font-size="11" font-weight="800" letter-spacing="2">PRINT CLUB / LIVE</text><text x="14" y="67" font-weight="900" font-size="20" fill="#fff9ed">'+d[0]+'</text></svg>'
}
function board(){
 if(busy)return;
 let e=eventIndex(),d=drops[e],part=state.tourStep%3,p=prompts[state.commissions%prompts.length];
 let unlock=rep()>=5,open=rep()>=8;state.seenBoard=open?8:unlock?5:0;save();
 show(tr('<div class="giftHead"><h2>Bacheca</h2><button onclick="home()">Chiudi</button></div><small>Reputazione ★ ')+rep()+' · '+state.chain%3+tr('/3 perfetti</small>')+
 '<div class="ticket">'+posterClip(d)+person(d[1],d[2])+tr('<b>Contratto · ')+part+tr('/3 capi</b><p>Ottieni almeno due stelle per capo. Guadagni 60 G per capo e 120 G extra alla fine, più un trofeo.</p><button class="primary" ')+(open?'onclick="contract()"':'disabled')+'>'+(open?tr('Stampa ')+[tr('la divisa'),tr('la versione staff'),tr('l’edizione finale')][part]:tr('Servono 8 stelle'))+'</button></div>'+
 '<button class="store" '+(unlock?'onclick="editor(1)"':'disabled')+tr('><span>+100 G</span>Su richiesta · ')+p[0]+'<div>'+(unlock?cast[p[1]][0]+tr(' chiede ')+p[2].split('|').map(tr).join(bi(' e ',' and '))+bi('. Il resto lo scegli tu.','. You choose the rest.'):tr('Disponibile a 5 stelle'))+'</div></button>'+
 tr('<button class="store" onclick="editor(0)">Stampa libera<div>Combina forme e colori, salva e condividi.</div></button>')+
 tr('<p>La reputazione somma le stelle migliori dei 28 ordini, le commissioni e i contratti. Ogni riordino perfetto aggiunge una stella.</p><small>Trofei · ')+state.badges.length+'/3</small>'+
 state.badges.map(i=>'<div class="badge">★ '+drops[i][0]+'</div>').join('')+tr('<button onclick="home()">Torna al laboratorio</button>'))
}
function contract(){
 if(rep()<8)return;
 let e=eventIndex(),r=state.tourStep%3,d=drops[e],layers=specials[e][r];
 studio=false;start(0,false,{title:['Crew','Staff',tr('Finale')][r]+' 0'+(e+1),layers,tray:[...layers].reverse().join(''),fabric:fabrics[(r+e)%5][1],event:true,step:state.tourStep,customer:d[1]})
}
function editor(kind=0){
 if(busy||kind&&rep()<5)return;
 let p=prompts[state.commissions%prompts.length];
 draft={title:kind?p[0]:tr('Dolomiti'),kind,fabric:0,ids:kind?['b','d','f','']:['s','m','f',''],customer:kind?p[1]:0};
 editView()
}
function editView(){
 let p=prompts[state.commissions%prompts.length];
 show('<div class="giftHead"><h2>'+(draft.kind?tr('Su richiesta'):tr('Crea la tua tee'))+tr('</h2><button onclick="home()">Chiudi</button></div>')+
 (draft.kind?'<div class="request">'+portrait(p[1])+'<div><small>'+cast[p[1]][0]+tr(' · 100 G</small>Voglio ')+p[2].split('|').map(tr).join(bi(' e ',' and '))+bi('. Scegli tu il resto.','. You choose the rest.')+'</div></div>':'')+
 '<div class="sampleStudio">'+pic('customArt')+'</div>'+
 (draft.kind?'':'<input id="designName" maxlength="14" value="'+cleanName(draft.title)+tr('" oninput="draft.title=cleanName(this.value);previewTee()" aria-label="Titolo della creazione">'))+
 '<div class="fabricRow">'+fabrics.map(([s,v],i)=>'<button aria-label="'+s+'" style="background:'+v+'" onclick="draft.fabric='+i+';previewTee()"></button>').join('')+'</div>'+
 choices.map((group,n)=>'<div class="elements">'+[...(n===3?'_':'')+group].map(id=>'<button data-ink="'+id+'" onclick="pick('+n+',this)">'+(id==='_'?tr('Niente'):inks[id].name)+'</button>').join('')+'</div>').join('')+
 tr('<button id="submitArt" class="primary" onclick="printDraft()">Stampa</button>')+
 (!draft.kind?tr('<button onclick="saveDraft()">Salva senza stampare</button>'):'')+tr('<button class="plain" onclick="board()">Bacheca</button>'));
 previewTee()
}
function pick(n,b){draft.ids[n]=b.dataset.ink==='_'?'':b.dataset.ink;previewTee()}
function asDesign(){
 let layers=draft.ids.join('');
 return {title:draft.title||'Print Club',fabric:fabrics[draft.fabric][1],layers,tray:[...layers].reverse().join(''),customer:draft.customer,kind:draft.kind,number:state.commissions}
}
function validDesign(){
 if(!draft.kind)return true;
 return [...prompts[state.commissions%prompts.length][3]].every(id=>draft.ids.includes(id))
}
function previewTee(){
 let a=asDesign();sample('customArt',asJob(a));
 for(let b of pop.querySelectorAll('[data-ink]'))b.classList.toggle('picked',draft.ids.includes(b.dataset.ink.replace('_','')));
 pop.querySelectorAll('.fabricRow button').forEach((b,i)=>b.classList.toggle('picked',i===draft.fabric));
 $('submitArt').disabled=!validDesign();
 $('submitArt').textContent=validDesign()?tr('Porta al banco →'):tr('Abbina i due elementi richiesti')
}
function printDraft(){if(validDesign()){studio=false;start(0,false,asDesign())}}
function asJob(a){return [a.title,a.layers,a.tray,a.productType||0,a.fabric]}
// Localise only game-assigned titles. A player's own text stays exactly as entered.
function translateArchive44(){
 const reverse=Object.create(null);
 for(let [it,en] of Object.entries(words44))if(!reverse[en])reverse[en]=it;
 for(let a of state.portfolio||[]){
  if(!a?.valley&&a?.issue==null&&!a?.kind)continue;
  if(typeof a.title!=='string')continue;
  const parts=a.title.split(' · ');
  a.title=parts.map(part=>English?(words44[part]||part):(reverse[part]||part)).join(' · ')
 }
}
function archive(a,score){
 let n=state.portfolio.findIndex(d=>d.title===a.title&&d.fabric===a.fabric&&d.layers===a.layers&&d.issue===a.issue);
 if(n>=0)score=Math.max(state.portfolio.splice(n,1)[0].score,score);
 state.portfolio.unshift({...a,score});save()
}
function saveDraft(){archive(asDesign(),0);detail(0,true)}
function finishDesign(){
 if(paid)return home();
 let a=project,s=rating(),earned=0,headline=tr('Creazione salvata'),i=eventIndex();
 if(a.event&&s<2)return show(tr('<h2>Serve un’altra prova</h2><p>Il contratto richiede due stelle. Puoi rifare questo capo senza perdere quelli già consegnati.</p><button class="primary" onclick="start(0,false,project)">Riprova il capo</button><button onclick="home();start(state.last||0);board()">Bacheca</button>'));
 if(a.event&&a.step===state.tourStep){
   state.tourStep++;earned=60;headline=drops[i][0]+' · '+(a.step%3+1)+'/3';
   if(state.tourStep%3===0){earned+=120;state.eventWins++;headline=tr('Trofeo · ')+drops[i][0];if(!state.badges.includes(i))state.badges.push(i)}
 }else if(a.kind&&a.number===state.commissions){
   state.commissions++;earned=100;headline=tr('Commissione accettata')
 }
 if(earned){state.fame+=s;earned+=rewardSkill(s,true);state.cash+=earned}
 paid=true;archive(a,s);sound.hit('win');project=null;studio=true;start(state.last||0);
 show('<small>'+headline+'</small><h2>'+stars(s)+(earned?' · +'+earned+' G':'')+'</h2>'+pic('posted')+
 (earned?scoreNote():tr('<p>La stampa libera non consuma materiali e non assegna crediti.</p>'))+
 rewardLink()+'<button class="'+(canBuy()?'wide':'primary')+'" onclick="board()">'+(a.event&&state.tourStep%3?tr('Continua il contratto'):tr('Bacheca'))+tr('</button><button onclick="detail(0,true)">Condividi</button> <button onclick="home()">Laboratorio</button>'));
 sample('posted',asJob(a));Finish.legacy(s)
}
function menu(page=0,limited=false){
 if(busy)return;
 let ids=jobs.map((a,i)=>i).filter(i=>state.stars[i]),collection=state.portfolio.filter(a=>!limited||a.issue!=null),mine=collection.slice(page*9,page*9+9);
 show(tr('<div class="giftHead"><h2>Creazioni</h2><button onclick="pop.close()">Chiudi</button></div>')+
 (state.portfolio.some(a=>a.issue!=null)?'<button class="dayFilter" onclick="menu(0,'+(!limited)+')">'+(limited?tr('Tutte le creazioni'):tr('Edizioni stagionali'))+'</button>':'')+
 (doneCount()||Officina.levels()||Route.total()?tr('<button class="primary" onclick="editor()">Crea una maglietta</button>'):'')+
 (Press.available(limited)?'<button class="reprintBtn" onclick="Press.pick(0,'+page+','+limited+tr(')">↻ Ristampa · Scegli la maglietta</button>'):'')+
 (mine.length?'<small>'+(limited?tr('Edizioni stagionali'):tr('Le mie edizioni'))+' · '+collection.length+'</small><div class="personal">'+mine.map((a,i)=>'<button onclick="detail('+state.portfolio.indexOf(a)+',true,'+page+','+limited+')">'+pic('own'+i)+a.title+(a.edition?'<br><small>'+a.edition+'</small>':'')+'<br>'+stars(a.score)+Press.label(a)+'</button>').join('')+'</div>'+(page?'<button onclick="menu('+(page-1)+','+limited+tr(')">Indietro</button> '):'')+(collection.length>(page+1)*9?'<button onclick="menu('+(page+1)+','+limited+tr(')">Altre edizioni</button>'):''):'')+
 (!limited&&ids.length?tr('<small>Ordini · ')+ids.length+' / 28</small><div id="grid">'+ids.map(i=>'<button onclick="detail('+i+',false,'+page+','+limited+')">'+pic('j'+i)+jobs[i][0]+'<br>'+stars(state.stars[i])+Press.label({layers:jobs[i][1],productType:jobs[i][3]})+'</button>').join('')+'</div>':(mine.length?'':tr('<p>Completa la prima stampa per aprire il tuo archivio.</p>')))+tr('<button onclick="home()">Laboratorio</button>'));
 if(!limited)for(let i of ids){edge(jobs[i]);sample('j'+i,jobs[i])}edge(j);
 mine.forEach((a,i)=>{let item=asJob(a);if(item[3])edge(item);sample('own'+i,item)});edge(j)
}
function detail(i,mine,page=0,limited=false){
 let a=mine?asJob(state.portfolio[i]):jobs[i];
 card(a,mine?state.portfolio[i].score:state.stars[i],'<button onclick="menu('+page+','+limited+tr(')">Creazioni</button> ')+(mine?'':'<button onclick="studio=false;start('+i+tr(')">Riprova · senza crediti</button>')),(!a[3]?'<button class="reprintBtn" onclick="Press.saved('+i+','+!!mine+tr(')">↻ Ristampa a mano</button>'):'')+(state.picture===a[1]?tr('<small>✓ Appesa in laboratorio</small>'):'<button class="hangDetail" onclick="Room.frame('+i+','+!!mine+')">'+Cue.roller+tr('Appendi in laboratorio · Gratis</button>')))
}
function shareJob(){card(j,rating(),tr('<button onclick="pop.close()">Torna al lavoro</button>'))}
function card(a,score,back,frameButton=''){
 show(tr('<small>Cartolina da condividere</small><canvas id="postcard" width="960" height="1200"></canvas>')+frameButton+tr('<div id="exportNote" aria-live="polite"></div><button id="shareBtn" class="primary">Condividi immagine</button><a id="download" download="Print-Club.png">Salva PNG</a><p>')+back+'</p>');
 let canvas=$('postcard'),g=canvas.getContext('2d');g.scale(2,2);
 g.fillStyle='#153f3d';g.fillRect(0,0,480,600);dot(g,240,246,178,'#edaa40');
 for(let i=0;i<28;i++){g.save();g.translate(240,246);g.rotate(i*pi/14);box(g,186,-1,50,2,1,'#faf1d433');g.restore()}
 txt(g,'PRINT  CLUB    /    '+(state.labName||tr('DOLOMITI')).toUpperCase(),240,37,16,'#fff2dc',425);
 g.save();g.translate(30,46);edge(a);product(g,a[3],a[1],a[0],false,a[4]);edge(j);g.restore();
 txt(g,a[0].toUpperCase(),240,493,38,'#fff3dc',430);
 txt(g,score?stars(score):tr('EDIZIONE LIBERA'),240,532,22,'#ffb835');
 txt(g,'robgiaco.github.io/print-club/',240,575,17,'#fff8ea');
 let data=canvas.toDataURL('image/png');$('download').href=data;
 let file;
 try{let raw=atob(data.split(',')[1]);file=new File([Uint8Array.from(raw,c=>c.charCodeAt(0))],'Print-Club.png',{type:'image/png'})}catch{}
 let can=file&&navigator.share&&navigator.canShare?.({files:[file]});
 if(!can){$('shareBtn').hidden=true;$('download').className='primary';$('exportNote').textContent=tr('Salva la cartolina e inviala dalla galleria.')}
 $('shareBtn').onclick=async()=>{try{await navigator.share({files:[file],title:'Print Club'})}catch(e){if(e.name!=='AbortError'&&$('exportNote'))$('exportNote').textContent=tr('Usa Salva PNG per inviare la cartolina.')}}
}
