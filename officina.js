// The workshop owns the new progression. The original chapters have a separate save.
const Officina=(()=>{
const T=bi, money=x=>'₤ '+(Math.round(x)*1000).toLocaleString('de-DE'), $v=$('valley');
gear[0][0]=T('Pressa usata','Used press');
[500,350,460,500,680,820,910,1150,1430,1800].forEach((cost,i)=>gear[i][1]=cost);
const names=[T('Serigrafia','Screen printing'),T('Bagni di colore','Dye baths'),T('Taglio adesivi','Sticker cutting'),T('Targhette','Walking stick badges'),T('Filo continuo','Embroidery'),T('Spille smaltate','Enamel pins'),T('Serie di magneti','Magnet sets'),T('Pelle a caldo','Hot stamping'),T('Stampa su tazza','Mug printing'),T('Linee coordinate','Matching sets')];
const desc=[
 T('Sovrapponi i telai per riprodurre la maglietta.','Layer the screens to match the shirt.'),
 T('Separa i colori per tingere le shopper.','Separate the dyes for tote bags.'),
 T('Ruota e incastra gli adesivi sul foglio.','Rotate and fit stickers on the sheet.'),
 T('Piega le targhette centrando la pressione giusta.','Bend the badges by hitting the right pressure.'),
 T('Cuci tutta la patch con un solo filo.','Sew each patch in a single thread.'),
 T('Copri la spilla di smalto in poche mosse.','Coat a pin in as few moves as possible.'),
 T('Componi terne di magneti prima di riempire il vassoio.','Make sets of three before filling the tray.'),
 T('Dosa il calore per incidere il cuoio.','Control the heat to stamp leather.'),
 T('Allinea il disegno su una tazza in rotazione.','Align your design on a spinning mug.'),
 T('Ritrova le coppie della collezione a memoria.','Memorise matching designs in a collection.')];
const data=state.shop50??={books:Array.from({length:10},()=>({stars:[],choices:[]})),last:0,met:[],gift:[],seen:[],claimed:[]},books=data.books;
const sum=arr=>arr.reduce((s,n)=>s+n,0),levels=()=>sum(books.map(b=>b.stars.length)),stars50=()=>sum(books.map(b=>sum(b.stars))),last=()=>has(data.last)?data.last:0,ready=()=>studio&&!Route.active()&&!busy;
const btn=(label,fn,cls='primary')=>'<button type="button" class="'+cls+'" onclick="'+fn+'">'+label+'</button>',close=()=>btn(T('Chiudi','Close'),'pop.close()',''),title=(a,b)=>'<small>'+a+'</small><h2>'+b+'</h2>';
const oldText=s=>s.replace(/(\d+)\s*G\b/g,(_,x)=>money(+x)).replace(/\bcrediti\b/gi,'lire').replace(/\bcredits\b/g,'lire');
function translate(el){
 if(el.nodeType===3){let s=oldText(el.data);if(s!==el.data)el.data=s;return}
 if(el.nodeType!==1||/SCRIPT|STYLE|INPUT|TEXTAREA/.test(el.tagName))return;
 for(let a of ['aria-label','title']){let s=el.getAttribute(a);if(s&&s!==oldText(s))el.setAttribute(a,oldText(s))}
 for(let child of el.childNodes)translate(child)
}
if(window.MutationObserver)new MutationObserver(ms=>{for(let m of ms)if(m.type==='childList')m.addedNodes.forEach(translate);else translate(m.target)}).observe(document.body,{subtree:true,characterData:true,childList:true,attributes:true,attributeFilter:['aria-label','title']});
function lab(){
 const m=last(),n=books[m].stars.length,h=levels(),g=data.gift.filter(i=>!data.claimed.includes(i)).length+available().length;
 $('cash').textContent=money(state.cash);$('cash').title=T('Cassa e potenziamenti','Funds and upgrades');
 $('who').innerHTML=(data.met.length?portrait(data.met.at(-1)):'')+'<small>'+tr('Clienti')+'</small>';
 $('joy').hidden=!data.gift.length&&!state.opened.length&&!g;$('joy').innerHTML=giftIcon+'<span>'+tr('Regali')+'</span>'+(g?'<b>'+g+'</b>':'');$('joy').title=tr('Regali')+' · '+g;
 const chapter=Route.total(),client=cast[Math.floor(chapter/5)%6];
 $('go').textContent=chapter===90?T('Rivivi la storia','Replay story'):chapter?T('Continua la storia','Continue story'):T('Inizia la storia','Start story');
 $('tip').textContent=T('Sfide sulle macchine','Machine challenges');
 $('labActions').innerHTML='<div class="actions bnShortcuts"><button id="studioStyle" onclick="customize()">'+Cue.roller+tr('Personalizza')+Room.tag()+'</button><button id="rank50" onclick="Officina.rank()">'+T('Classifica','Ranking')+'</button><button id="plus50" onclick="Officina.more()">'+Bench.icon('more')+tr('Altro')+'</button></div>';
 $('msg').innerHTML='<button class="bnSlip story51" onclick="Route.map()"><span><small>'+T('Storia','Story')+' · '+chapter+'/90</small><b>'+(chapter===90?T('La valle è tua','Your valley'):client[0]+' · '+client[1])+'</b></span><strong>'+T('Mappa','Map')+' →</strong></button>';
 $('tray').innerHTML='<div class="line50">'+state.owns.filter(i=>i<10).map(i=>btn((i?Bench.equipment(i):Bench.icon(0))+'<span>'+gear[i][0]+'<small>'+books[i].stars.length+T(' / 100 · Sfide',' / 100 · Challenges')+'</small></span>','Officina.open('+i+')','unit50'+(i===m?' sel50':''))).join('')+'</div>'+(count()<9?btn('<b>+</b>'+T('Spazio libero','Free space'),'Officina.stock()','bay50'):'');
 $('tray').querySelector('.sel50')?.scrollIntoView?.({inline:'nearest',block:'nearest'});
 $('sub').textContent=stages[stage()]+' · '+(count()+1)+' / 10 '+tr('macchine');
 $('name').textContent=state.labName||'Print Club'
}
function more(){show(title('Print Club',T('Altri percorsi','More to explore'))+
 btn(T('Giro del laboratorio','Workshop tour'),'Officina.tour()')+
 btn(T('Sfida di oggi','Daily challenge'),'Route.daily()','')+
 btn(tr('Potenziamenti'),'shop(1)','')+
 btn(T('Banco libero e disegno','Free play and design'),'Route.more()','')+close())}
let buying=false;
function stock(){
 if(!ready()||count()===9)return;
 buying=true;
 show(title(T('Spazio libero · ','Free space · ')+money(state.cash),T('Scegli una macchina','Pick a machine'))+'<p>'+T('Che cosa ti piacerebbe creare? Ogni macchina ha 100 sfide tutte sue.','Each machine adds 100 levels. Tap to compare models.')+'</p><div class="shopList">'+order.filter(i=>i<10&&!has(i)).map(i=>btn(Bench.equipment(i)+'<b>'+gear[i][0]+'</b><span>'+money(item(i)[1])+'</span><div>'+desc[i]+'</div>','Officina.compare('+i+')','store bnItem')).join('')+'</div>'+close())
}
function perk(i,k=state.models[i]){
 return k===2?T('Incassi ₤ 15.000 in più per ogni nuovo livello.','Earn an extra ₤ 15.000 for each new level.'):
 ([3,7,8,9].includes(i)?T('Un errore extra e ₤ 5.000 in più a livello. ','An extra mistake and ₤ 5.000 per level. '):T('Un aiuto extra e ₤ 5.000 in più a livello. ','An extra hint and ₤ 5.000 per level. '))+(i===9?T('Più tempo per guardare le carte.','Longer card preview.'):[3,7,8].includes(i)?T('Bersaglio più largo.','Wider target.'):i===6?T('Uno spazio in più nel vassoio.','Extra tray slot.'):T('Una correzione in più.','An extra correction.'))
}
function compare(i){
 if(!buying||!ready()||has(i)||!pop.open)return;
 let price=item(i)[1],gap=price-state.cash;
 show('<div class="toolTicket">'+Bench.equipment(i)+title(money(state.cash),gear[i][0])+'<p>'+desc[i]+'</p><div class="pcModels">'+[1,2].map(k=>'<button class="store pcBuy pcModel" '+(gap>0?'disabled':'onclick="Officina.buy('+i+','+k+')"')+'><b>'+(gap>0?tr('Versione'):tr('Compra la versione'))+' '+machineModel(i,k)+'</b><span>'+money(price)+'</span><div>'+perk(i,k)+'</div></button>').join('')+'</div>'+(gap>0?'<p>'+T('Ti mancano ','You need ')+money(gap)+'</p>':'')+btn(tr('Indietro'),'Officina.stock()','')+'</div>')
}
function install(i,k){if(!buying||!ready()||!pop.open||!pop.querySelector('.pcModel')||state.cash<item(i)[1]||has(i)||i<1||i>9)return;buying=false;data.last=i;buy(i,k,true)}
function resume(){Route.next()}
function open(m,section){
 if(!has(m)||m>9||busy)return;
 if(Route.active())Route.leaveStation();
 data.last=m;save();lab();
 let book=books[m],n=book.stars.length,part=section??Math.min(3,Math.floor(n/25));
 show('<div class="path50">'+title(machineModel(m)||gear[m][0],names[m])+'<p>'+desc[m]+'</p>'+Arcade6.link(m)+'<small>'+T('Sfide · ','Challenges · ')+n+' / 100 · '+sum(book.stars)+' ★</small><div class="pages50">'+[0,1,2,3].map(i=>btn((i*25+1)+'–'+(i*25+25),'Officina.open('+m+','+i+')',part===i?'on':'')).join('')+'</div><div class="levels50">'+Array.from({length:25},(_,j)=>{let i=j+part*25;return '<button '+(i>n?'disabled':'onclick="Officina.play('+m+','+i+')"')+' class="'+(i===n?'primary':'')+'">'+(i+1)+'<small>'+(book.stars[i]?'★'.repeat(book.stars[i]):i===n?'▶':'·')+'</small></button>'}).join('')+'</div>'+(n<100?btn((T('Gioca','Play'))+' · '+(n+1),'Officina.play('+m+','+n+')'):'')+btn(T('Classifica','Ranking'),'Officina.rank(0,0,'+(m+1)+')','')+close()+'</div>')
}
// The tour follows the position of each real control as the viewport changes.
const tourSteps=[
 ['.sel50',T('La vecchia pressa','The old press'),T('Ha qualche graffio, ma stampa che è una meraviglia. Tra un ordine e l’altro puoi metterti alla prova qui.','A few scratches, but it prints beautifully. Try a challenge here between orders.'),T('E qui accanto?','What goes next to it?')],
 ['.bay50',T('Un angolo tutto tuo','Room to grow'),T('Ci starebbe una ricamatrice. O un plotter. Quando avrai messo da parte abbastanza lire, scegli tu.','An embroidery machine would fit. Or a cutter. Once you’ve saved up, it’s your call.'),T('Sento bussare…','Someone’s knocking…')],
 ['go',T('È Ada, del rifugio','It’s Ada from the hut'),T('«Scusa, ho visto la luce accesa. Sei tu che disegni le montagne?»','“Sorry, I saw your light on. Are you the one who draws mountains?”'),T('Sì, entra!','Yes, come in!')]
];
const extraSteps=[
 ['cash',T('Il primo incasso','Your first earnings'),T('Le lire che metti via pagano attrezzi e migliorie. Qui puoi dare un’occhiata ai prezzi.','Your lire will buy tools and upgrades. Check the prices here.')],
 ['studioStyle',T('Sulla porta manca un nome','Your sign needs a name'),T('Come chiamerai il laboratorio? Anche pareti, pavimento e simbolo sono gratis.','What will you call it? The walls, floor and emblem are free too.')],
 ['who',T('Facce amiche','Familiar faces'),T('Qui ritrovi i clienti che sono passati da te. Qualcuno torna anche con un regalo.','Meet the people who dropped by. Some even come back with a gift.')],
 ['undo',T('Fatto a mano','Made by you'),T('Una copia di ogni lavoro resta qui. Una maglietta che ti piace puoi anche ristamparla.','A copy of every piece stays here. You can print your favourite shirts again.')],
 ['room',T('Sogni in grande?','Thinking bigger?'),T('Con altre tre macchine si lascia il garage. Le cose a cui tieni vengono con te.','Three new machines will take you out of the garage. Your things move with you.')],
 ['help',T('Un paio di mani in più','A helping hand'),T('Nel capannone ci sarà posto per Mia e Teo. Lei rimedia agli errori, lui sa trattare sul prezzo.','Once you move, Mia can fix a slip and Teo can negotiate a better deal.')],
 ['rank50',T('Fin dove sei arrivato?','How far have you come?'),T('La prima classifica segue la storia. Ogni macchina ha anche i suoi campioni.','Story comes first. Each machine has champions of its own.')],
 ['audioBtn',T('Prima di cambiare telefono','Switching phones?'),T('Qui puoi portare con te la partita, cambiare lingua o abbassare la musica.','Take your game with you, switch languages or turn down the music here.')],
 ['plus50',T('Tra un ordine e l’altro','Between orders'),T('C’è una sfida nuova ogni giorno. Oppure puoi disegnare qualcosa solo per te.','Try a daily challenge or make something just for yourself.')],
 ['go',T('Di nuovo al lavoro','Back to work'),T('Riprendi la storia da qui. Le prove sulle macchine ti aspettano sui loro banchi.','Pick up your story here. For a separate challenge, choose any machine.')]
];
let tourEl=null,first=false,step=0,steps=[];
const tourTarget=k=>k.startsWith('.')?document.querySelector(k):$(k);
function focusTour(){
 if(!tourEl?.isConnected)return;
 const r=tourTarget(steps[step][0]).getBoundingClientRect(),box=tourEl.lastElementChild,above=r.top>innerHeight-r.bottom;
 const margin=12,space=above?r.top:innerHeight-r.bottom;
 Object.assign(tourEl.firstChild.style,{top:r.top-4+'px',left:r.left-4+'px',width:r.width+8+'px',height:r.height+8+'px'});
 box.style.cssText=(above?'bottom:'+(innerHeight-r.top+16):'top:'+(r.bottom+16))+'px;max-height:'+Math.max(108,space-30)+'px;--tail:'+Math.max(25,Math.min(box.offsetWidth-25,r.left+r.width/2-(innerWidth-box.offsetWidth)/2))+'px';
 box.classList.toggle('above51',above)
}
function tour(i=0,init=false){
 if(!tourEl){
  pop.close();home();first=init;if(first){data.touring=true;save()}
  steps=(first?tourSteps:[['.sel50',T('Una sfida tutta tua','Your own challenge'),T('Ogni macchina ha un suo percorso. Puoi provarci quando vuoi, gli ordini ti aspettano.','Each machine has its own challenges. Your orders can wait.')],['.bay50',T('Qui c’è posto','Room to grow'),T('Cosa manca al tuo laboratorio? Qui trovi le macchine in vendita.','What’s missing from your workshop? Browse the machines for sale here.')],...extraSteps]).filter(([k])=>tourTarget(k)?.offsetWidth);
  tourEl=document.createElement('dialog');tourEl.className='tour50';document.body.appendChild(tourEl);tourEl.oncancel=e=>{e.preventDefault();endTour()};tourEl.showModal()
 }
 step=i;const [k,a,b,go]=steps[i],end=i===steps.length-1,action=end?'Officina.endTour(true)':'Officina.tour('+(i+1)+')';
 tourEl.innerHTML='<i role="button" aria-label="'+a+'" onclick="'+action+'"></i><div class="note51"><header>'+(first&&end?portrait(0):Imprint.icon(Imprint.index()))+'<h2>'+a+'</h2>'+btn('×','Officina.endTour()','dismiss51')+'</header><p>'+b+'</p><footer class="walk51">'+(i?btn('←','Officina.tour('+(i-1)+')','prev51'):'')+'<span>'+steps.map((_,j)=>'<i'+(i===j?' class="now"':'')+'></i>').join('')+'</span>'+btn(end&&!first?T('Ho capito','Got it'):go&&first?go:T('Avanti','Next'),action)+'</footer></div>';
 tourEl.querySelector('.dismiss51').setAttribute('aria-label',T('Chiudi la guida','Close guide'));tourEl.querySelector('.primary').focus({preventScroll:true});focusTour()
}
window.addEventListener('resize',focusTour);
function endTour(go=false){
 if(!tourEl)return;delete data.touring;save();tourEl.close();tourEl.remove();tourEl=null;
 if(first&&go){sound.hit('ring');resume()}
}
const tips=[
 [T('Dal fondo ai dettagli','Back to front'),'',T('Per far spuntare il sole dietro le cime, stampalo per primo. Ora guarda il tuo campione e tocca i telai nell’ordine giusto.','For a sun behind the peaks, print the sun first. Now look at your sample and tap the screens in order.')],
 [T('Separa i colori','Sort the dyes'),'① → ②',T('Un colore per barattolo, fino all’orlo. Tocca due barattoli per versare, ma solo sullo stesso colore o nel vuoto.','Tap source then destination. Pour only onto a matching colour or into an empty jar. Fill each jar with one colour or leave it empty.')],
 [T('Nessuno scarto','No waste'),'▟ → ▦',T('Ci staranno tutti? Trascina gli adesivi sul foglio evitando le X. Puoi spostarli anche dopo averli appoggiati.','Drag every sticker onto the sheet. Avoid X marks. Drag a placed sticker to reposition it.')],
 [T('Trova le terne','Make triples'),'● ● ● → ✓',T('Prendi un magnete dalla cima di una pila. Tre uguali liberano spazio. Occhio a non riempire il vassoio!','Tap the tops of the piles. Three matching pieces free space. If the tray fills up, retry.')],
 [T('Dal filo alla stella','Thread to star'),'● ─ ┐ ★',T('Un solo filo dal punto rosso alla stella. Passa per tutti i fori una volta sola, senza diagonali.','Start at the red dot. Tap or drag from one hole to the next without diagonals. Use every point once and finish on the star.')],
 [T('Una sola tinta','One colour'),'★ ◆ → ★ ★',T('Parti dalla stella. Scegli un colore che tocca la tua zona su un lato. Quel colore si unisce alla stella. Conquista tutta la spilla entro il limite.','Choose a colour touching a side of the star zone to merge it. Fill the entire pin within the move limit.')],
 [T('Ruota il pezzo','Rotate a piece'),'▟ ↻ ▙',T('Non ci sta? Tocca il pezzo e poi toccalo ancora per girarlo. Se è già sul foglio, staccalo con un tocco.','Tap a loose piece to select it. Tap it again to rotate 90°. Tap a placed piece to lift it before rotating.')],
 [T('Un colore di troppo','One wrong colour'),'① ② ③',T('Una delle prime tre impronte è sbagliata. Tocca il telaio estraneo nella fila numerata, poi completa la stampa.','One of the first three layers is wrong. Tap it in the numbered row and complete the print.')],
 [T('La pressione giusta','Just enough pressure'),'→ ▣ ←',T('Premi quando la lancetta entra nella fascia dorata. Il centro vale tre stelle. Centra tutte le pieghe.','Press when the needle reaches the gold band. The centre earns three stars. Complete every bend.')],
 [T('Il marchio a caldo','Hot stamping'),'↓ ▰ ↑',T('Tieni premuto per scaldare il punzone. Lascia appena la barra arriva nella fascia dorata. Se la superi bruci la pelle.','Hold to heat the stamp. Release in the gold band. Overshoot and the leather burns.')],
 [T('Segui la rotazione','Follow the rotation'),'◴ → ◎',T('Guarda la tazza ruotare. Tocca ogni volta che il riferimento bianco attraversa il settore dorato.','Watch the mug turn. Tap each time the white mark crosses the gold sector.')],
 [T('La collezione','The collection'),'◆ ? ◆',T('Osserva i disegni prima che le carte si girino. Scopri due carte uguali alla volta e completa tutte le coppie prima di finire i tentativi.','Remember the designs before the cards flip. Reveal matching pairs before running out of turns.')],
 [T('Una sola occhiata','One last look'),'◉ → ◌',T('Dopo due colori il campione si copre. Puoi sbirciarlo ancora una volta.','The sample hides after two colours. You can peek once more.')]
];
let queue=[],after;
function teach(l,rotate=false,cb=null,force=false){
 let list=l.m===9?[11]:l.m===8?[10]:l.m===7?[9]:l.m===3?[8]:[l.t,...(rotate?[6]:[]),...(l.repair?[7]:[]),...(l.m===0&&l.n>=5?[12]:[])];
 queue=list.filter(x=>force||!data.seen.includes(x));after=cb;lesson()
}
function lesson(){
 if(!queue.length){pop.close();let go=after;after=null;go?.();return}
 let id=queue.shift(),[t,s,p]=tips[id];
 const example=id===0?'<div class="sample51">'+['s','sm','smf'].map(z=>'<canvas width="300" height="300" data-stage="'+z+'"></canvas>').join('<span>→</span>')+'</div>':'<div class="demo50">'+s+'</div>';
 show('<div class="explain50"><h2>'+t+'</h2>'+example+'<p>'+p+'</p>'+btn(queue.length?tr('Avanti'):T('Provo io','I’m ready'),'Officina.learn('+id+')')+'</div>');
 if(id===0)for(let cv of pop.querySelectorAll('.sample51 canvas'))cv.getContext('2d').drawImage(compose(cv.dataset.stage),0,0,300,300)
}
function learn(id){if(!data.seen.includes(id))data.seen.push(id);save();lesson()}
function play(m,n){
 if(busy||!Number.isInteger(m)||!Number.isInteger(n)||!has(m)||!books[m]||n<0||n>books[m].stars.length||n>=100)return;
 data.last=m;
 const t=[0,1,2,-1,4,5,3,-1,-1,-1][m],k=n%5,entry={m,n,index:n,b:0,k,t,bet:false,title:names[m]+' · '+(n+1),layers:plates50[0][(n+13*m)%100][0]};
 let p=plates50[t]?.[n];if(t===0){const first=[3,1,2,0];p=plates50[0][first[n]??n];entry.layers=p[0]}
 if(!t){entry.rack=p[1];entry.repair=n>=4&&k===4}
 if(t===1)entry.jars=p;
 if(t===2)entry.cut=p;
 if(t===3)entry.piles=p;
 if(t===4)entry.hoop=p;
 if(t===5)[entry.enamel,entry.par]=p;
 save();Route.station(entry)
}
function corrections(l){
 const base=l.n<10?2:l.n<55?1:0;
 return base+Number(state.models[l.m]===1)+Number(has(12))+Number(staff(0))+Number(has(16)&&l.t===5)
}
const slots=l=>6-Number(l.n>=45)+Number(state.models[6]===1);
const clues=l=>Number(state.models[l.m]===1)+Number(staff(0))+Number(has(10)&&!l.t);
function limit(l,r){return ((l.t===1||l.t===5)?r.par:0)+corrections(l)}
function meter(l,r){let active=l.t===1||l.t===5;
 return active?T('Mosse rimaste ','Moves left ')+Math.max(0,limit(l,r)-r.hist.length-r.undo):l.t===3?T('Posti liberi ','Free slots ')+(slots(l)-r.s.bar.length):T('Correzioni ','Corrections ')+Math.max(0,limit(l,r)-r.undo)
}
function fail(l){if(books[l.m].run?.index===l.n){delete books[l.m].run;save()}$v.insertAdjacentHTML('beforeend','<div class="pcWin"><div class="pcTicket">'+title(gear[l.m][0],T('Riproviamo','Try again'))+'<p>'+T('Hai esaurito il margine di errore. Riparti senza perdere lire.','No moves left. Retry without spending lire.')+'</p>'+btn(tr('Riprova'),'Officina.play('+l.m+','+l.n+')','pcMain')+btn(tr('Laboratorio'),'Route.leaveStation()','pcPlain')+'</div></div>')}
const gifts50=[
 ['La prima luce','First light','srmifga',T('₤ 40.000 di materiali per il laboratorio.','₤ 40.000 in materials for the workshop.')],
 ['Lago di rame','Copper lake','ordlwca',T('Un indizio in più per le stampe della storia.','One extra hint for prints in Story.')],
 ['Una notte in tenda','A night in camp','numifvY',T('₤ 5.000 extra per ogni consegna.','₤ 5.000 extra per delivery.')],
 ['La baita delle guide','The guides’ cabin','bmifBY',T('Una correzione in più per gli adesivi della storia.','One more correction on sticker orders in Story.')],
 ['Il laboratorio sul lago','Lakeside workshop','srdlwVy',T('₤ 60.000 da reinvestire in bottega.','₤ 60.000 to invest in your workshop.')],
 ['Ultima funivia','Last cable car','omifgYa',T('₤ 5.000 per ogni nuovo livello perfetto nella storia.','₤ 5.000 for each new perfect level in Story.')]
];
function claim(i){
 if(!data.gift.includes(i)||data.claimed.includes(i))return;
 data.claimed.push(i);state.cash+=i===0?40:i===4?60:0;sound.hit('gift');save();refresh();gifts()
}
function gifts(){
 if(!data.gift.length)return prize();
 show(title(tr('Regali'),T('Dalla valle','From the valley'))+data.gift.map(i=>{let [a,b,,note]=gifts50[i];return '<div class="art50"><canvas width="300" height="300" id="gift50'+i+'"></canvas><div><small>'+cast[i][0]+' · '+cast[i][1]+'</small><b>'+T(a,b)+'</b><p>'+note+'</p>'+(data.claimed.includes(i)?btn(T('Appendilo','Hang it'),'pop.close();Room.open(Officina.print('+i+'))',''):btn(T('Apri il regalo','Unwrap'),'Officina.claim('+i+')'))+'</div></div>'}).join('')+((state.opened.length||available().length)?btn(T('Altri regali','More gifts'),'prize()',''):'')+close());
 for(let i of data.gift)$('gift50'+i).getContext('2d').drawImage(compose(gifts50[i][2]),0,0)
}
function prints(add){data.claimed.forEach(i=>add(gifts50[i][2],T(...gifts50[i])))}
function arrived(i){if(!data.met.includes(i)){data.met.push(i);save()}}
function delivery(i,points){
 const bonus=(data.claimed.includes(2)?5:0);
 if(!data.gift.includes(i))data.gift.push(i);
 return bonus
}
function finish(l,points){
 const {m,n}=l,a=books[m],fresh=a.stars.length===n,last=n===99,old=a.stars[n]||0;
 if(n>a.stars.length||!has(m)||$v.querySelector('#made50'))return;
 a.stars[n]=Math.max(old,points);
 const gain=fresh?12+points*3+Math.floor(n/10)*2+(m?state.models[m]===2?15:5:0):0;
 if(fresh){state.cash+=gain;delete a.run}
 const layers=l.layers+(!m&&has(17)&&points===3?'G':'');
 if(points>old)archive({title:l.title,productType:m,layers,tray:layers,fabric:m?null:'#fff6df',valley:true},points);
 save();if(fresh||points>old)sync(m+1);sound.hit('win');buzz(points===3?[12,50,12]:10);
 const line=last?T('Maestria!','Mastery!'):points===3?T('Perfetto!','Perfect!'):old&&points>old?T('Nuovo record!','New best!'):T('Fatto!','Done!');
 const go=last?btn(T('Vedi la classifica','See your rank'),'Officina.rank(0,0,'+(m+1)+')','pcMain'):btn(T('Livello ','Level ')+(n+2)+' →','Officina.play('+m+','+(n+1)+')','pcMain');
 $v.insertAdjacentHTML('beforeend','<div class="pcWin"><div class="pcTicket'+(points===3?' frTop':'')+'"><small>'+gear[m][0]+' · '+(n+1)+'/100</small><h2>'+line+'</h2><canvas class="result50" width="420" height="420" id="made50"></canvas><b>'+'★'.repeat(points)+'☆'.repeat(3-points)+(fresh?' · +'+money(gain):'')+'</b>'+go+btn(tr('Laboratorio'),'Route.leaveStation()','pcPlain')+'</div></div>');
 let item=[l.title,layers,layers,m,m?null:'#fff6df'];if(m)edge(item);sample('made50',item);edge(j);
 if(points===3)Finish.perfect($v.querySelector('.pcTicket'))
}
let cancel=()=>{},trial=null;
function special(l,heading){
 let {m,n}=l,live=trial={},win=false,started=false,timer=0,frame=0;
 cancel=()=>{clearTimeout(timer);cancelAnimationFrame(frame);trial=null};
 let act=(code)=>'<button data-act="'+code+'" class="pcRound">'+(code==='exit'?'←':'?')+'</button>';
 $v.className='pc timing50';$v.innerHTML=heading+'<div class="game50">'+title(gear[m][0]+' · '+(n+1)+' / 100',names[m])+'<p id="clue50"></p><div id="field50"></div><strong id="status50"></strong><button class="primary" id="trigger50"></button><button id="rule50">'+T('Come si gioca','How to play')+'</button></div>';
 let field=$('field50'),go=$('trigger50'),status=$('status50'),clue=$('clue50');
 $('rule50').onclick=()=>{if(win)return;if(m===9&&started)return;cancel();teach(l,false,()=>play(m,n),true)};
 function done(pts){
  if(trial!==live||win)return;win=true;cancel();
  if(pts)finish(l,pts);else fail(l)
 }
 let amt=n/99,adv=state.models[m]===1;
 if(m===9){
  let count=8+Number(n>=32)*2;
  const pick=['▲','✹','♥','⬟','✦','☾','♣','☂','♫','✿'],palette=['#205545','#b34932','#90344b','#1d5272','#81521c','#563879','#306333','#bf582b','#1a354e','#a63c72'];
  let seed=50197+n*7947+Math.floor(Math.random()*2047),cards=Array.from({length:count*2},(_,i)=>i%count);
  for(let i=cards.length-1;i>0;i--){let j=(seed=seed*16807%2147483647)%(i+1);[cards[i],cards[j]]=[cards[j],cards[i]]}
  field.className='memory50';field.style.setProperty('--across',count===10?5:4);
  field.innerHTML=cards.map((v,i)=>'<button style="--dye:'+palette[v]+'" aria-label="'+T('Carta ','Card ')+(i+1)+'" disabled><span>'+pick[v]+'</span></button>').join('');
  let prev=null,found=0,wrong=0,lock=true,limit=5-Math.floor(amt*3)+Number(adv)+Number(staff(0)),cells=[...field.children];
  let info=()=>status.textContent=found+'/'+count+' · '+T('Errori rimasti ','Mistakes left ')+(limit-wrong);
  clue.textContent=T('Memorizza i simboli. Dopo il via avrai pochi secondi per guardarli.','After you start, memorise the symbols in a few seconds.');go.textContent=T('Mostra la collezione','Reveal designs');info();
  go.onclick=()=>{
   started=true;$('rule50').hidden=true;go.hidden=true;field.classList.add('look50');clue.textContent=T('Ricorda dove sono le coppie.','Remember where the pairs are.');
   timer=setTimeout(()=>{if(trial!==live)return;field.classList.remove('look50');lock=false;cells.forEach(b=>b.disabled=false);clue.textContent=T('Scopri due carte uguali alla volta.','Find two matching designs at a time.')},3850-1580*amt+Number(adv)*400)
  };
  cells.forEach((b,i)=>b.onclick=()=>{
   if(lock||b.disabled||trial!==live)return;b.disabled=true;b.classList.add('found50');sound.hit('tap');
   if(prev===null){prev=i;return}
   let j=prev;prev=null;
   if(cards[j]===cards[i]){found++;sound.hit('gift');info();if(found===count)done(wrong<2?3:wrong<4?2:1)}
   else{wrong++;info();lock=true;timer=setTimeout(()=>{if(wrong>limit)return done(0);for(let v of [b,cells[j]]){v.disabled=false;v.classList.remove('found50')}lock=false},550)}
  });
  teach(l);return
 }
 let presses=4+Math.floor(n/25),hit=0,bad=0,quality=0,down=false,lock=false,position=0,startTime=null,target=0;
 const width=(.167-.069*amt)*(adv?1.13:1)*(has(11)?1.08:1),allow=Number(n<35)+Number(staff(0))+Number(adv);
 const info=()=>status.textContent=hit+'/'+presses+' · '+T('Errori rimasti ','Mistakes left ')+Math.max(0,allow-bad);
 function setup(){
  target=.27+((n*29+hit*41+bad*11+m*7)%51)/100;
  field.innerHTML='<div class="plate50">'+Bench.equipment(m)+'</div><div class="'+(m===8?'dial50':'bar50')+'"><i></i><b></b></div>';
  field.style.setProperty('--start',(target-width/2)*100+'%');field.style.setProperty('--width',width*100+'%');position=0;startTime=null;
  info();lock=false;go.disabled=false;down=false
 }
 function run(time){
  if(trial!==live)return;
  if((document.hidden||pop.open)&&!lock){startTime=null;down=false}
  if(!lock&&(m!==7||down)&&!pop.open&&!document.hidden){
   if(startTime==null)startTime=time;
   let dt=(time-startTime)/1000,speed=(1.03+.46*amt+.036*((hit*3+n)%5))*(Vault.quiet()?.82:1);
   const phase=dt*speed,arc=phase+.044*Math.sin(phase*6.28)*(n>=3?1:.4),backward=n>=7&&(n+hit)%2;
   if(m===8){position=(arc*.69)%1;if(backward)position=1-position}
   else if(m===7)position=phase*.62+phase*phase*(.08+.055*(hit%3));
   else{position=1-Math.abs(1-(arc%2));if(backward)position=1-position}
   let bar=field.querySelector('b');
   if(m===8)bar.style.transform='rotate('+position*360+'deg)';else bar.style.left=(100*position)+'%';
   if(m===7&&position>=1){bar.style.left='100%';press()}
  }
  if(trial===live)frame=requestAnimationFrame(run)
 }
 function press(){
  if(lock||win||trial!==live||!started)return;
  down=false;lock=true;go.disabled=true;
  const err=Math.abs(position-target)/(width/2);
  if(err>1){bad++;buzz(35);clue.textContent=position<target?T('Troppo presto','Too early'):T('Troppo tardi','Too late')}
  else{hit++;quality+=err;sound.hit('press');buzz(10);clue.textContent=err<.38?T('Perfetto!','Perfect!'):T('Presa!','Got it!')}
  info();
  timer=setTimeout(()=>{if(bad>allow)return done(0);if(hit===presses)return done(bad>0?1:quality/presses<.59?3:2);setup();sayHow()},470)
 }
 function sayHow(){clue.textContent=m===8?T('Tocca nel settore dorato.','Tap in the gold sector.'):m===7?T('Tieni premuto e rilascia nella fascia dorata.','Hold, then release in gold.'):T('Ferma la lancetta nella fascia dorata.','Stop the needle in gold.')}
 setup();sayHow();go.textContent=m===7?T('Tieni premuto','Press and hold'):m===8?T('Trasferisci','Transfer'):T('Piega','Bend');
 let begin=()=>{if(!lock&&started&&trial===live&&!down){startTime=null;position=0;down=true}};
 if(m===7){
  go.onpointerdown=e=>{if(e.isPrimary){go.setPointerCapture?.(e.pointerId);begin()}};go.onpointerup=()=>{if(down)press()};go.onpointercancel=()=>{down=false;startTime=null};
  go.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();begin()}};go.onkeyup=e=>{if(down)press()}
 }else go.onclick=press;
 teach(l,false,()=>{started=true;frame=requestAnimationFrame(run)})
}
const wrap=h=>show('<div class="shop50 rank51">'+h+'</div>'),label=(n,s)=>title(s,n);
const boardBtn=(s,fn,cls='')=>btn(s,'Officina.'+fn,cls);
const api='https://print-club-classifica.golden-bc1.workers.dev/api';
const boardKey='printClubBoard50',key=()=>Vault.preview()?null:Vault.get(boardKey);
const consent='printClubJoin51',joined=()=>key()&&Vault.get(consent)==='yes';
const standings=()=>[[Route.total(),Route.medals()],...books.map(b=>[b.stars.length,sum(b.stars)])];
let chain=Promise.resolve(),seq=0,removing=false;
function request(action,page=0,board=0){
 const token=key(),payload=token&&action!=='view'?{key:token,action,scores:standings(),place:stage()}:null;
 async function send(){
  if(payload&&token!==key())throw Error('withdrawn');
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),9000);
  try{
   const response=await fetch(api+'?board='+board+'&page='+page,{method:payload?'POST':'GET',body:payload?JSON.stringify(payload):undefined,credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal:controller.signal});
   if(!response.ok)throw Error('offline');const out=await response.json();
   if(!out.removed&&(out.board!==board||!Array.isArray(out.rows)))throw Error('version');
   return out
  }finally{clearTimeout(timer)}
 }
 chain=chain.catch(()=>{}).then(send);return chain
}
function sync(board=0){if(joined()&&!removing&&(levels()+Route.total()))request('update',0,board).catch(()=>{})}
async function rank(page=0,op=0,board=0){
 if(removing||!Number.isInteger(board)||board<0||board>10)return;
 const id=++seq,all=standings(),max=board?100:90,[completed,score]=all[board],anything=levels()+Route.total(),opt=T('Partecipa','Join');
 if(op===1&&!key()&&!Vault.preview()&&anything){
  let bytes=crypto.getRandomValues(new Uint8Array(32));if(!Vault.put(boardKey,Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('')))return flash(T('Salvataggio non disponibile','Storage unavailable'))
 }
 if(op===1&&key()&&anything&&!Vault.put(consent,'yes'))return flash(T('Salvataggio non disponibile','Storage unavailable'));
 if(op===3&&key()){
  wrap(label(T('Ritirarti dalle classifiche?','Leave the rankings?'),'Print Club')+'<p>'+T('Rimuovi tutti i tuoi record online. Il laboratorio e le stelle restano qui.','Remove all online records. Your workshop and stars stay here.')+'</p>'+boardBtn(T('Rimuovi i record','Remove entries'),'rank(0,2,'+board+')','primary')+boardBtn(tr('Indietro'),'rank(0,0,'+board+')'));return
 }
 const selector='<div class="switch51">'+btn(T('Storia','Story'),'Officina.rank()','storyTab51'+(board?'':' selected'))+'<select class="'+(board?'selected':'')+'" aria-label="'+T('Classifica della macchina','Machine rankings')+'" onchange="Officina.rank(0,0,+this.value)"><option disabled '+(!board?'selected':'')+'>'+T('Macchine','Machines')+'</option>'+gear.slice(0,10).map(([name],i)=>'<option value="'+(i+1)+'" '+(board===i+1?'selected':'')+'>'+name+'</option>').join('')+'</select></div>';
 const h='<div class="rankHead51"><h2>'+T('Classifiche','Rankings')+'</h2>'+close()+'</div>'+selector+'<div class="me50">'+T('Tu','You')+' · '+completed+' / '+max+' · '+score+' ★</div>';
 const pending=()=>id===seq&&pop.open&&$('online50');
 wrap(h+'<p id="online50">'+(op===2?T('Ritiro in corso…','Withdrawing…'):T('Cerco i risultati…','Fetching scores…'))+'</p>');
 try{
  removing=op===2;
  const out=await request(removing?'delete':joined()?'update':'view',page,board);
  if(out.removed){localStorage.removeItem(boardKey);localStorage.removeItem(consent);removing=false;if(pending())return rank(0,0,board);return}
  if(!pending())return;
  const player=p=>'<div class="player50"><b>'+Number(p.position)+'°</b><span>'+String(p.alias).replace(/[^A-Za-z0-9 ]/g,'')+'<small>'+stages[Number(p.place)]+'</small></span><strong>'+Number(p.levels)+' / '+max+'<small>'+Number(p.stars)+' ★</small></strong></div>';
  const welcome=out.me?'<div class="myRank50">'+T('La tua posizione','Your position')+player(out.me)+'</div>':Vault.preview()?'<p>'+T('Questa è una prova. La classifica si può solo guardare.','In this preview you can only view the rankings.')+'</p>':joined()||!anything?'<p>'+T('Completa il primo livello per entrare qui.','Complete the first level to rank here.')+'</p>':'<p>'+T('Giochi con uno pseudonimo. Pubblicheremo sede, livelli e stelle della storia e delle macchine. Puoi ritirarti da questo browser.','Play under a nickname. Your workshop stage, levels and stars are shared across the rankings until you leave from this browser.')+'</p>'+boardBtn(opt,'rank(0,1,'+board+')','primary wide');
  const pages=(page?boardBtn(T('Indietro','Previous'),'rank('+(page-1)+',0,'+board+')'):'')+((page+1)*25<out.total?boardBtn(T('Avanti','Next'),'rank('+(page+1)+',0,'+board+')'):'');
  wrap(h+welcome+'<h3>'+(board?gear[board-1][0]:T('Storia','Story'))+' · '+out.total+' '+(out.total===1?T('giocatore','player'):T('giocatori','players'))+'</h3>'+out.rows.map(player).join('')+pages+'<small>'+T('A pari livello contano le stelle.','Stars break ties.')+'</small>'+(key()?boardBtn(T('Esci dalle classifiche','Leave rankings'),'rank(0,3,'+board+')','plain'):''))
 }catch{
  if(pending())wrap(h+'<p>'+T('Classifica non raggiungibile. I progressi restano sul dispositivo.','Ranking unavailable. Progress stays on this device.')+'</p>'+boardBtn(T('Riprova','Try again'),'rank('+page+','+(op===2?3:0)+','+board+')'))
 }finally{if(op===2)removing=false}
}
return {lab,open,play,resume,learn,tour,endTour,more,stock,compare,buy:install,perk,rank,sync,arrived,delivery,gifts,claim,print:i=>gifts50[i][2],prints,levels,money,books,met:data.met,teach,finish,meter,special,cancel:()=>cancel(),clues,corrections,slots,limit,fail}
})();

// The playroom shares only an arcade medal with the workshop. Story saves and ranked runs stay separate.
window.Arcade6=(()=>{
 const games=[
 ['inchiostro','Giro d’inchiostro'],['stoffa','Scampoli'],['taglio','Taglio vivo'],['raffica','Ferri in volo'],['filo','Filo rosso'],
 ['gocce','Smalto a rimbalzo'],['magneti','Caccia ai componenti'],['punzone','Impronta a caldo'],['gira','Gira la tazza'],['atelier','Cambio turno']
 ];
 let dialog=null;
 function best(m){try{return Math.max(0,Math.min(3,Number(JSON.parse(localStorage.getItem('pc.sala6.awards3')||'{}')[games[m][0]])||0))}catch{return 0}}
 function medal(m){const n=best(m);return '★'.repeat(n)+'☆'.repeat(3-n)}
 function link(m,first=false){
 if(!games[m]||!has(m))return '';
 let label=first?bi('Nuovo gioco sbloccato','Arcade unlocked · IT'):bi('Gioco della macchina','Arcade preview · IT');
 return '<button class="arcade6" data-arcade="'+m+'" type="button" onclick="Arcade6.play('+m+')" style="background:#17493e;color:#fff4d8;display:flex;align-items:center;justify-content:space-between;gap:6px;border:1px solid #2e5442;border-radius:13px;width:100%;margin:7px 0;padding:9px 13px;text-align:left;line-height:1.2"><span><small style="display:block;letter-spacing:1px;color:#ffcd68;font:800 10px system-ui;text-transform:uppercase">'+label+'</small><b style="font:700 18px Georgia">'+games[m][1]+' ›</b></span><span class="arcadeStars" style="color:#ffcb54;letter-spacing:1px;font-size:15px;white-space:nowrap">'+medal(m)+'</span></button>'
 }
 function close(){if(dialog?.open)dialog.close()}
 function play(m){
 if(!games[m]||!has(m)||dialog)return;
 const d=document.createElement('dialog'),f=document.createElement('iframe');
 dialog=d;d.id='arcadeRoom';d.setAttribute('aria-label',games[m][1]);
 d.style.cssText='position:fixed;inset:0;box-sizing:border-box;width:100vw;height:100dvh;max-width:none;max-height:none;border:0;padding:0;margin:0;border-radius:0;background:#102e2a;overflow:hidden;transform:none';
 const back=document.createElement('button');back.textContent=bi('Torna al laboratorio','Back to workshop');back.onclick=close;
 back.style.cssText='position:absolute;left:20%;top:44%;width:60%';d.append(back);
 f.title=games[m][1];f.allow='fullscreen';f.style.cssText='display:block;width:100%;height:100%;border:0;position:relative;background:transparent';
 f.src='./sala.html?lab=1#'+games[m][0];
 d.append(f);document.body.append(d);
 d.addEventListener('close',()=>{d.remove();dialog=null;for(let e of document.querySelectorAll('[data-arcade="'+m+'"] .arcadeStars'))e.textContent=medal(m)},{once:true});
 d.showModal();
 }
 return {link,play,close}
})();
