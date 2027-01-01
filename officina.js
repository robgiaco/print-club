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
 $('go').textContent=n===100?T('Rigioca','Replay'):n%5===0&&books[m].choices[n/5]==null?T('Leggi l’ordine','Read order'):T('Livello ','Level ')+(n+1);
 $('tip').textContent=T('Tocca una macchina o lo spazio +','Tap a machine or the + space');
 $('labActions').innerHTML='<div class="actions bnShortcuts"><button id="studioStyle" onclick="customize()">'+Cue.roller+tr('Personalizza')+Room.tag()+'</button><button id="rank50" onclick="Officina.rank()">'+T('Classifica','Ranking')+'</button><button id="plus50" onclick="Officina.more()">'+Bench.icon('more')+tr('Altro')+'</button></div>';
 $('msg').innerHTML='<button class="bnSlip" onclick="Officina.open('+m+')"><span><small>'+gear[m][0]+' · '+n+'/100</small><b>'+names[m]+'</b></span><strong>'+h+' / 1.000</strong></button>';
 $('tray').innerHTML='<div class="line50">'+state.owns.filter(i=>i<10).map(i=>btn((i?Bench.equipment(i):Bench.icon(0))+'<span>'+gear[i][0]+'<small>'+books[i].stars.length+' / 100</small></span>','Officina.open('+i+')','unit50'+(i===m?' sel50':''))).join('')+'</div>'+(count()<9?btn('<b>+</b>'+T('Spazio libero','Free space'),'Officina.stock()','bay50'):'');
 $('tray').querySelector('.sel50')?.scrollIntoView?.({inline:'nearest',block:'nearest'});
 $('sub').textContent=stages[stage()]+' · '+(count()+1)+' / 10 '+tr('macchine');
 $('name').textContent=state.labName||'Print Club'
}
function more(){show(title('Print Club',T('Altri percorsi','More to explore'))+
 btn(T('Tour del laboratorio','Workshop tour'),'Officina.tour()')+
 btn(T('Storia della valle · ','Valley story · ')+Route.total()+'/90','Route.map()','')+
 btn(T('Sfida di oggi','Daily challenge'),'Route.daily()','')+
 btn(tr('Potenziamenti'),'shop(1)','')+
 btn(T('Banco libero e disegno','Free play and design'),'Route.more()','')+close())}
let buying=false;
function stock(){
 if(!ready()||count()===9)return;
 buying=true;
 show(title(T('Spazio libero · ','Free space · ')+money(state.cash),T('Scegli una macchina','Pick a machine'))+'<p>'+T('Ogni macchina aggiunge 100 livelli. Tocca un modello per confrontare le versioni.','Each machine adds 100 levels. Tap to compare models.')+'</p><div class="shopList">'+order.filter(i=>i<10&&!has(i)).map(i=>btn(Bench.equipment(i)+'<b>'+gear[i][0]+'</b><span>'+money(item(i)[1])+'</span><div>'+desc[i]+'</div>','Officina.compare('+i+')','store bnItem')).join('')+'</div>'+close())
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
function resume(){let m=last();if(books[m].stars.length===100)open(m);else play(m,books[m].stars.length)}
function open(m,section){
 if(!has(m)||m>9||busy)return;
 if(Route.active())Route.leaveStation();
 data.last=m;save();lab();
 let book=books[m],n=book.stars.length,part=section??Math.min(3,Math.floor(n/25));
 show('<div class="path50">'+title(machineModel(m)||gear[m][0],names[m])+'<p>'+desc[m]+'</p><small>'+n+' / 100 · '+sum(book.stars)+' ★</small><div class="pages50">'+[0,1,2,3].map(i=>btn((i*25+1)+'–'+(i*25+25),'Officina.open('+m+','+i+')',part===i?'on':'')).join('')+'</div><div class="levels50">'+Array.from({length:25},(_,j)=>{let i=j+part*25;return '<button '+(i>n?'disabled':'onclick="Officina.play('+m+','+i+')"')+' class="'+(i===n?'primary':'')+'">'+(i+1)+'<small>'+(book.stars[i]?'★'.repeat(book.stars[i]):i===n?'▶':'·')+'</small></button>'}).join('')+'</div>'+(n<100?btn((n%5===0&&book.choices[n/5]==null?T('Leggi l’ordine','Read order'):T('Gioca','Play'))+' · '+(n+1),'Officina.play('+m+','+n+')'):'')+close()+'</div>')
}
// The tour follows the position of each real control as the viewport changes.
const tourSteps=[
 ['cash',T('La cassa','Your till'),T('₤ significa lire. Ogni ordine ti paga. Qui vedi il saldo e puoi acquistare potenziamenti.','₤ means lire. Every order pays you. Check your balance here and buy upgrades.')],
 ['.sel50',T('Le tue macchine','Your machines'),T('Tocca una macchina qui o nel garage. Ogni macchina ha 100 livelli. Il bottone giallo riprende il tuo lavoro.','Tap a machine here or on the floor. Each has 100 levels. The gold button resumes your work.')],
 ['.bay50',T('Scegli come crescere','Plan your next step'),T('Solo gli spazi tratteggiati con il + aprono il catalogo. Confronta le versioni prima di spendere.','Only the dashed + spaces open the catalogue. Compare models before spending your lire.')],
 ['studioStyle',T('Dagli il tuo nome','Make it yours'),T('Nome, simbolo, pareti e pavimento sono gratis. Puoi appendere le stampe dei clienti.','Your name, emblem, walls and floor are free. Hang client prints here too.')],
 ['who',T('Le persone della valle','People of the valley'),T('Qui trovi chi hai già incontrato. I regali compaiono in alto a destra dopo la prima consegna.','Find people you have met here. Gifts appear at the top right after your first delivery.')],
 ['undo',tr('Creazioni'),T('Qui ritrovi i prodotti che hai realizzato. Scegli una maglietta per ristamparla.','Browse finished pieces here. Choose a shirt to print again.')],
 ['room',T('Le nuove sedi','New workshops'),T('Tre acquisti ti portano al capannone. Porti con te macchine, insegna, arredi e poster.','Three machines take you to the warehouse. Your equipment, sign, furniture and posters come along.')],
 ['help',tr('Squadra'),T('Dal capannone puoi assumere. Mia protegge le stelle, Teo aumenta gli incassi.','Hire at the warehouse. Mia protects stars, Teo raises earnings.')],
 ['rank50',T('La classifica','Leaderboard'),T('Confronta i tuoi livelli con gli altri laboratori. Partecipare è facoltativo.','Compare completed levels with other workshops. Joining is optional.')],
 ['plus50',tr('Altro'),T('Qui puoi rivedere il tour, giocare la storia della valle e provare la sfida di oggi.','Replay the tour, explore Valley Story or try today’s challenge.')],
 ['audioBtn',T('Impostazioni e salvataggi','Settings and saves'),T('Regola musica ed effetti, cambia lingua o esporta la partita prima di cambiare telefono.','Adjust audio, change language or export your game before switching phones.')],
 ['go',T('Apriamo?','Ready to open?'),T('Leggi la richiesta, scegli come aiutare il cliente e completa cinque livelli per consegnare.','Read the request, choose how to help and finish five levels to deliver.')]
];
let tourEl,step=0,first=false,steps=[];
function focusTour(){
 if(!tourEl?.isConnected)return;
 let e=steps[step][0],r=(e[0]==='.'?document.querySelector(e):$(e)).getBoundingClientRect();
 Object.assign(tourEl.firstChild.style,{top:r.top-4+'px',left:r.left-4+'px',width:r.width+8+'px',height:r.height+8+'px'});
 tourEl.lastChild.style.cssText=r.top+r.height/2<innerHeight/2?'bottom:6%':'top:6%'
}
function tour(i=0,init=false){
 if(!i&&!tourEl){
  home();first=init;if(first){data.touring=true;save()}steps=tourSteps.filter(([k])=>k[0]!=='.'||document.querySelector(k));
  tourEl=document.createElement('dialog');tourEl.className='tour50';document.body.appendChild(tourEl);tourEl.oncancel=e=>{e.preventDefault();endTour()};tourEl.showModal()
 }
 step=i;let [,a,b]=steps[i],end=i===steps.length-1;
 tourEl.innerHTML='<i></i><div>'+title('Print Club · '+(i+1)+' / '+steps.length,a)+'<p>'+b+'</p>'+btn(end?(first?T('Leggi l’ordine di Ada','Read Ada’s order'):T('Torna al laboratorio','Back to workshop')):T('Avanti →','Next →'),end?'Officina.endTour(true)':'Officina.tour('+(i+1)+')')+'<section>'+(i?btn(tr('Indietro'),'Officina.tour('+(i-1)+')',''):'')+btn(T('Salta il tour','Skip tour'),'Officina.endTour()','')+'</section></div>';focusTour();tourEl.querySelector('button').focus()
}
window.addEventListener('resize',focusTour);
function endTour(go=false){delete data.touring;save();tourEl.close();tourEl.remove();tourEl=null;if(first&&go){sound.hit('ring');play(0,0)}}
const tips=[
 [T('Dal fondo ai dettagli','Back to front'),'☀ → ▲ → ♠',T('Guarda il campione. Tocca i telai o trascinali verso il basso. Ciò che stampi per ultimo copre il resto. Scegli solo i colori che servono.','Study the sample. Tap or drag screens down. The last colour covers earlier layers. Some screens are decoys.')],
 [T('Separa i colori','Sort the dyes'),'① → ②',T('Tocca il barattolo di partenza e poi quello di arrivo. Versa solo sullo stesso colore o nel vuoto. Ogni barattolo deve finire pieno di un colore o vuoto.','Tap source then destination. Pour only onto a matching colour or into an empty jar. Fill each jar with one colour or leave it empty.')],
 [T('Nessuno scarto','No waste'),'▟ → ▦',T('Trascina tutti gli adesivi sul foglio. Evita le X. Sposta un pezzo già posato trascinandolo direttamente sul foglio.','Drag every sticker onto the sheet. Avoid X marks. Drag a placed sticker to reposition it.')],
 [T('Trova le terne','Make triples'),'● ● ● → ✓',T('Tocca gli oggetti in cima alle pile. Tre uguali liberano spazio. Se il vassoio si riempie devi riprovare.','Tap the tops of the piles. Three matching pieces free space. If the tray fills up, retry.')],
 [T('Dal filo alla stella','Thread to star'),'● ─ ┐ ★',T('Parti dal punto rosso. Tocca o trascina da un foro al successivo, senza diagonali. Usa ogni punto una volta sola. Lascia la stella per ultima.','Start at the red dot. Tap or drag from one hole to the next without diagonals. Use every point once and finish on the star.')],
 [T('Una sola tinta','One colour'),'★ ◆ → ★ ★',T('Parti dalla stella. Scegli un colore che tocca la tua zona su un lato. Quel colore si unisce alla stella. Conquista tutta la spilla entro il limite.','Choose a colour touching a side of the star zone to merge it. Fill the entire pin within the move limit.')],
 [T('Ruota il pezzo','Rotate a piece'),'▟ ↻ ▙',T('Tocca per selezionare un pezzo libero. Toccalo di nuovo per girarlo di 90°. Per ruotarne uno già posato, toccalo per staccarlo.','Tap a loose piece to select it. Tap it again to rotate 90°. Tap a placed piece to lift it before rotating.')],
 [T('Un colore di troppo','One wrong colour'),'① ② ③',T('Una delle prime tre impronte è sbagliata. Tocca il telaio estraneo nella fila numerata, poi completa la stampa.','One of the first three layers is wrong. Tap it in the numbered row and complete the print.')],
 [T('La pressione giusta','Just enough pressure'),'→ ▣ ←',T('Premi quando la lancetta entra nella fascia dorata. Il centro vale tre stelle. Centra tutte le pieghe.','Press when the needle reaches the gold band. The centre earns three stars. Complete every bend.')],
 [T('Il marchio a caldo','Hot stamping'),'↓ ▰ ↑',T('Tieni premuto per scaldare il punzone. Lascia appena la barra arriva nella fascia dorata. Se la superi bruci la pelle.','Hold to heat the stamp. Release in the gold band. Overshoot and the leather burns.')],
 [T('Segui la rotazione','Follow the rotation'),'◴ → ◎',T('Guarda la tazza ruotare. Tocca ogni volta che il riferimento bianco attraversa il settore dorato.','Watch the mug turn. Tap each time the white mark crosses the gold sector.')],
 [T('La collezione','The collection'),'◆ ? ◆',T('Osserva i disegni prima che le carte si girino. Scopri due carte uguali alla volta e completa tutte le coppie prima di finire i tentativi.','Remember the designs before the cards flip. Reveal matching pairs before running out of turns.')]
];
let queue=[],after;
function teach(l,rotate=false,cb=null,force=false){
 let list=l.m===9?[11]:l.m===8?[10]:l.m===7?[9]:l.m===3?[8]:[l.t,...(rotate?[6]:[]),...(l.repair?[7]:[])];
 queue=list.filter(x=>force||!data.seen.includes(x));after=cb;lesson()
}
function lesson(){
 if(!queue.length){pop.close();let go=after;after=null;go?.();return}
 let id=queue.shift(),[t,s,p]=tips[id];
 show('<div class="explain50">'+title(T('Al banco','At the bench'),t)+'<div class="demo50">'+s+'</div><p>'+p+'</p>'+btn(queue.length?tr('Avanti'):T('Provo io','I’m ready'),'Officina.learn('+id+')')+'</div>')
}
function learn(id){if(!data.seen.includes(id))data.seen.push(id);save();lesson()}
const chapters=[
 ['Il sentiero di Ada','Ada’s trail','Una frana ha chiuso il sentiero. Ho i soldi per ringraziare chi lo riapre o per una serie da vendere per riparare il ponte.','A landslide closed the trail. I can thank the volunteers or sell a series to repair the bridge.','Per i volontari','For the volunteers','Per il ponte','For the bridge','Hanno riconosciuto i volontari fin dal fondovalle.','They spotted our volunteers from the valley floor.','Abbiamo già ordinato le prime assi.','We’ve ordered the first planks.'],
 ['Il giro del lago','Around the lake','Tre ragazze non possono pagare la quota. Facciamo un lotto per la squadra o una serie da vendere ai tifosi?','Three girls cannot afford the fee. Make a team batch or a series for the fans?','Per tutta la squadra','For the whole team','Serie per i tifosi','A fan edition','Sono partite tutte, una di fianco all’altra.','Every girl started, side by side.','Con le vendite paghiamo il pulmino per la finale.','Sales covered the van to the final.'],
 ['La pioggia di luglio','July rain','Temporale sul campeggio. Il cartone è bagnato. Riutilizziamo gli imballi asciutti o consegniamo subito con scatole nuove?','The storm soaked our boxes. Reuse the dry ones or ship now with new packaging?','Recuperiamo il cartone','Reuse the cardboard','Partiamo oggi','Ship today','I bambini hanno decorato le scatole recuperate.','The kids decorated the old boxes.','Il furgone ha preso l’ultimo traghetto.','The van made the last ferry.'],
 ['Un banco in piazza','A stall in the square','Al mercato resta un solo posto. Lo dividiamo con la nuova bottega o teniamo tutta la vetrina?','One market stall is left. Share it with the new shop or take the entire space?','Dividiamo il banco','Share the stall','Espongo la serie intera','Show the full collection','La sarta accanto mi ha lasciato il suo numero per te.','The seamstress left her number for you.','Hanno chiesto il tuo nome in tre.','Three people asked for your name.'],
 ['La firma','The signature','Il disegno è di una giovane illustratrice. Le diamo una quota su ogni pezzo o compriamo subito la licenza?','A young illustrator made the design. Pay royalties or buy the licence now?','Una quota per pezzo','Pay royalties','Licenza per la stagione','A seasonal licence','È la prima volta che guadagna da ogni copia.','She’s earning from every copy for the first time.','Ha preso uno studio in affitto.','She rented her own studio.'],
 ['Prima dell’alba','Before sunrise','Il club festeggia la centesima salita. Dedichiamo la serie al soccorso o la vendiamo per finanziare la prossima spedizione?','It’s our hundredth climb. Dedicate the series to mountain rescue or sell it to fund an expedition?','Per il soccorso','For mountain rescue','Per la spedizione','For the expedition','Il tuo disegno è in centrale.','Your design is at the station.','Nello zaino c’è spazio anche per la tua firma.','Your emblem will travel with us.']
];
const letters=[
 ['Al telefono rendi i conti ai tuoi fratelli. Poi chiedi se hanno tenuto il primo scontrino.','You tell your brothers the figures. Then ask if they kept that first receipt.'],
 ['Da Milano arriva un pacco. Dentro, il vecchio grembiule della latteria.','A parcel arrives from Milan. Inside is your old dairy apron.'],
 ['Un bambino riconosce le tue montagne su una maglia. Ti chiede una matita.','A child spots your peaks on a shirt and asks for a pencil.'],
 ['Oggi al rifugio riconosci un disegno su uno zaino consumato. È tuo.','You spot a familiar drawing on a battered backpack. It’s yours.'],
 ['Uno dei tuoi fratelli chiede di passare una settimana al banco. Gli prepari il grembiule.','One brother wants to spend a week at the bench. You get his apron ready.'],
 ['Alla finestra della latteria c’è una foto del tuo laboratorio. Dietro si vedono le cime.','A picture of your workshop hangs in the dairy window. The peaks rise behind it.']
];
const commissions50=[
 null,
 ['Abbiamo finito i sacchetti per la gara. Tingiamo le shopper rimaste in cantina o facciamo un lotto speciale per gli sponsor?','We need bags for the race. Dye our leftover totes or make a range for sponsors?','Recupero le shopper','Reuse the totes','Serie per gli sponsor','Sponsor edition','Non ci è rimasta una shopper in cantina.','We used up every bag.','Lo sponsor ci paga le iscrizioni dei ragazzi.','The sponsor covered the junior entry fees.'],
 ['Gli adesivi del campeggio piacciono ai bambini. Li mettiamo sulle mappe gratuite o li vendiamo per sistemare le altalene?','The kids love our camp stickers. Give them away with maps or sell them for a new swing?','Sulle mappe','On the maps','Per le altalene','Fund the swings','Adesso i piccoli fanno da guida ai genitori.','The kids are guiding their parents.','La prima altalena è già montata.','The first swing is up.'],
 ['Un falegname ci ha regalato i bastoni. Dedichiamo le targhette a lui o incidiamo il nome del cliente sul momento?','A carpenter donated the sticks. Honour him on the badges or add the hikers’ names?','La firma del falegname','His signature','Incisioni su misura','Custom lettering','Si è commosso quando ha letto il suo nome.','He was moved to see his name.','Ho già una lista di nomi per domani.','I have a list for tomorrow.'],
 ['Una toppa può coprire lo strappo di uno zaino. Facciamo un pomeriggio di riparazioni o una serie da collezione?','One patch can save a torn backpack. Host a repair day or make a limited edition?','Rammendiamo insieme','Repair day','Patch numerate','Numbered patches','Quindici zaini sono tornati sui sentieri.','Fifteen packs are back on the trail.','Una signora ha preso la numero uno per suo nipote.','A woman bought number one for her grandson.'],
 ['Una spilla per i soci di ieri o una per i nuovi iscritti? Il vecchio stampo regge ancora un lotto.','One run left in the old mould. Pins for our oldest members or a recruiting drive?','Per i veterani','For the veterans','Apriamo le iscrizioni','New memberships','Mio nonno l’ha messa sul cappello.','Grandad put his on his hat.','Quest’anno ci sono due cordate in più.','Two new teams this year.'],
 ['Ho trovato una vecchia foto del rifugio. Regaliamo i magneti a chi lo costruì o li vendiamo per rifare il tetto?','I found an old photo. Give the magnets to the builders or sell them to fund the roof?','Ai costruttori','For the builders','Per il tetto','For the roof','Uno di loro ha riconosciuto suo padre nella foto.','One of them recognised his father.','La prima falda è pronta prima della neve.','Half the roof is ready before the snow.'],
 ['Dal sellaio avanzano strisce di pelle. Ne facciamo portachiavi per i ciclisti o usiamo cuoio nuovo per una serie su misura?','Our saddler has offcuts. Make keyrings for the riders or use new leather for a custom range?','Uso gli avanzi','Use the offcuts','Serie su misura','Custom range','Nemmeno un ritaglio da buttare.','Not a scrap wasted.','I corridori hanno voluto le loro iniziali.','The riders asked for their initials.'],
 ['Le tazze del campeggio sono tutte sbeccate. Le sostituiamo per gli ospiti o vendiamo una serie per comprare un forno?','The camp mugs are chipped. Replace them or sell a souvenir range to buy an oven?','Le tazze per gli ospiti','New guest mugs','Finanziamo il forno','Fund the oven','Stamattina tutti volevano fare colazione qui.','Everyone came for breakfast.','Ti tengo il primo pane caldo.','The first loaf is yours.'],
 ['Vorrei una linea dello chalet. Invitiamo i bambini del paese a disegnare o lanciamo una collezione per la fiera?','Shall we let local kids design our chalet range or launch a collection for the fair?','Disegni del paese','Village drawings','Collezione per la fiera','Fair collection','Hanno disegnato tutti la stessa cima, in venti modi diversi.','Twenty versions of the same peak.','Il primo ordine è arrivato prima di pranzo.','Our first order came before lunch.']
];
const nextStories=[
 ['Le guide hanno perso l’ultimo autobus. Facciamo una piccola serie per chi le riporta a casa o la vendiamo per finanziare una corsa serale?','The guides missed the bus. Thank the volunteer drivers or sell a range to fund an evening bus?','Per chi dà un passaggio','Thank the drivers','Una corsa serale','An evening bus','Nessuno è rimasto al passo.','Everyone got home.','Sabato parte la prima corsa serale.','The first late bus runs on Saturday.'],
 ['Due ragazze vorrebbero correre. Dedichiamo il lotto a chi presta le bici o lo vendiamo per comprarne una al club?','Two girls want to race. Thank the bike lenders or sell a range to buy a club bike?','Grazie a chi presta','Thank the lenders','Una bici per il club','A club bike','Hanno prestato anche i caschi.','They lent us helmets too.','La bici ha già fatto il giro del lago.','That bike has been around the lake.'],
 ['Le luci del campeggio disturbano le lucciole. Regaliamo la serie a chi ci aiuta a spegnerle o la vendiamo per cambiare le lampade?','Our lights disturb the fireflies. Thank the volunteers or fund new lamps?','Per i volontari','For the volunteers','Lampade nuove','New lamps','Al buio si è illuminato tutto il prato.','The meadow lit up in the dark.','Adesso illuminiamo soltanto i vialetti.','The new lamps just light the paths.'],
 ['Una burrasca ha rovinato il pontile. Facciamo un lotto per i falegnami o una raccolta fondi estiva?','Waves broke the jetty. A thank-you for the carpenters or a summer fundraiser?','Ai falegnami','For the carpenters','Raccolta estiva','Summer fundraiser','Hanno lavorato anche domenica.','They worked through Sunday.','Abbiamo rifatto persino il parapetto.','We even replaced the railings.'],
 ['In bottega arriva un apprendista. Gli lasciamo le prime copie per fare pratica o prepariamo tutto per la mostra?','We have a new apprentice. Set a few pieces aside for practice or prepare the whole exhibition?','Insegniamogli','Teach him','La mostra completa','Full exhibition','Il ragazzo ha portato il primo pezzo a casa.','The apprentice took his first piece home.','Il curatore chiede il tuo numero.','The curator wants your number.'],
 ['Per la traversata del lago ci servono vedette. Un pensiero per loro o una vendita per comprare una radio?','We need lookouts for the crossing. Thank them or sell the batch to buy a radio?','Per le vedette','For the lookouts','Radio di bordo','A radio','Si sono presentati in dodici.','Twelve turned up.','Prima chiamata alle sei. Tutti al sicuro.','First call at six. All safe.'],
 ['La neve ha fermato il treno. Dedichiamo la serie a chi ospita i viaggiatori o la vendiamo per pagare la legna?','Snow stopped the trains. Thank our hosts or fund firewood?','Un dono a chi ospita','Thank the hosts','Legna per tutti','Firewood for all','Ogni famiglia ha aperto una porta.','Every family opened a door.','Il camino resterà acceso un’altra settimana.','A week’s worth of firewood.'],
 ['Il percorso sul ghiaccio è troppo stretto. Un lotto per i battipista o una vendita per affittare una nuova pista?','Our ice track is narrow. Thank the trail crew or raise money to rent a wider track?','Per i battipista','For the trail crew','Una pista più grande','Larger track','Hanno allargato la curva più difficile.','They widened the tricky corner.','Ci siamo allenate tutte insieme.','We trained together.'],
 ['Il corriere non sale con la neve. Aspettiamo domani o consegniamo a piedi per la festa di stasera?','Snow stopped the courier. Wait until morning or walk up for the party?','Aspettiamo domani','Wait until tomorrow','Salgo io','I’ll walk up','È arrivato tutto col primo sole.','It came at sunrise.','Sei arrivato appena prima della torta.','Just in time for cake.'],
 ['Al mercatino una sarta ha perso il posto. Le lasciamo mezzo banco o esponiamo tutto il lotto in vetrina?','A tailor lost her stall. Share ours or display the whole range?','Metà alla sarta','Share the stall','Espongo tutto','Display it all','Ha venduto l’ultima sciarpa prima del tramonto.','Her last scarf sold before dusk.','C’era la fila fino alla fontana.','The queue stretched to the fountain.'],
 ['Ho trovato un disegno di mia nonna. Lo dedichiamo alla scuola o facciamo una tiratura numerata per il museo?','I found my grandmother’s sketch. Give it to the school or make a numbered museum edition?','Per la scuola','For the school','Per il museo','For the museum','I bambini hanno ricalcato ogni tratto.','The children traced every line.','Il museo lo ha esposto accanto alla prima prova.','The museum displayed it beside our first proof.'],
 ['Per la fiaccolata abbiamo un solo lotto. Lo regaliamo alle guide o lo vendiamo per mantenere il sentiero?','One batch for the torchlight walk. Give it to the guides or sell it for trail repairs?','Alle guide','For the guides','Adotta il sentiero','Adopt the trail','Le guide ti invitano alla prossima salita.','The guides invited you on their next climb.','Con questa serie il sentiero resterà aperto.','You kept the trail open.']
];
function story(m,b){
 let i=(m+b)%6,s=chapters[i];if(b<6&&(!m||b))return {i,title:T(...s),line:T(...s.slice(2)),choices:[T(...s.slice(4)),T(...s.slice(6))],results:[T(...s.slice(8)),T(...s.slice(10))]};
 let script=b===0?commissions50[m]:nextStories[i+(b>=12?6:0)];
 let reasons=[
 [T('La scuola di montagna ha esaurito il budget. Puoi riservarci metà del lotto o fare una serie numerata per raccogliere fondi?','The mountain school ran out of funds. Reserve half the batch or sell a numbered series?'),T('Metà alla scuola','Half for the school'),T('Serie numerata','Numbered edition'),T('Li abbiamo distribuiti ai ragazzi prima della salita.','We shared them with the kids before the climb.'),T('Con il ricavato paghiamo le uscite di ottobre.','We can pay for our October hikes.')],
 [T('La neve ha isolato due frazioni. Aspettiamo che la strada riapra o saliamo a piedi per la festa?','Snow closed two roads. Wait for them to reopen or hike up in time for the festival?'),T('Una sola spedizione','One shipment'),T('Porto tutto in spalla','I’ll carry it'),T('Con un viaggio solo abbiamo risparmiato benzina.','We saved fuel with a single trip.'),T('Sei arrivato giusto in tempo per la foto!','Just in time for the photo!')]];
 if(b>=18){let [line,a,c,r,u]=reasons[b-18];return {i,title:names[m],line,choices:[a,c],results:[r,u]}}
 const say=j=>T(script[j],script[j+1]);
 return {i,title:names[m],line:say(0),choices:[say(2),say(4)],results:[say(6),say(8)]}
}
function play(m,n){
 if(busy||!has(m)||!books[m]||n<0||n>books[m].stars.length||n>=100)return;
 const b=Math.floor(n/5),s=story(m,b),who=cast[s.i],a=books[m],q=a.choices[b];data.last=m;
 if(q==null){
  if(!data.met.includes(s.i))data.met.push(s.i);save();
  const prior=b>=6?'<p class="echo50">'+T('Ti ricordi? ','Remember? ')+story(m,b-6).results[a.choices[b-6]]+'</p>':'';
  show('<div class="order50"><div>'+portrait(s.i)+title(who[1]+' · '+names[m],who[0])+'</div>'+prior+'<p>«'+s.line+'»</p><small>'+T('Ordine ','Order ')+(b+1)+'/20 · '+T('Livelli ','Levels ')+(n+1)+'–'+(n+5)+'</small>'+s.choices.map((label,j)=>btn('<b>'+label+'</b><span>'+money(j?80:30)+T(' alla consegna · ',' on delivery · ')+(j?m===6?T('Un indizio gratis in meno','One fewer free hint'):T('Meno margine di errore','Less room for error'):[3,7,8,9].includes(m)?T('Un errore in più per livello','One extra mistake per level'):T('Un aiuto gratis in ogni livello','A free hint every level'))+'</span>','Officina.answer('+m+','+n+','+j+')','answer50')).join('')+'</div>');
  return
 }
 const t=[0,1,2,-1,4,5,3,-1,-1,-1][m],index=n%100,k=n%5,entry={m,n,index,b:s.i,k,t,bet:q===1,title:names[m]+' · '+(n+1),layers:plates50[0][(n+13*m)%100][0],who:s.i};
 let p=plates50[t]?.[n];
 if(!t){entry.rack=p[1];entry.repair=n>=4&&k===4}
 if(t===1)entry.jars=p;
 if(t===2)entry.cut=p;
 if(t===3)entry.piles=p;
 if(t===4)entry.hoop=p;
 if(t===5)[entry.enamel,entry.par]=p;
 save();Route.station(entry)
}
function answer(m,n,q){let b=n/5;if(!Number.isInteger(b)||books[m].choices[b]!=null||n!==books[m].stars.length)return;books[m].choices[b]=q;save();play(m,n)}
function corrections(l){
 return Math.max(0,3-Math.floor(l.n/34)-Number(l.bet)+Number(state.models[l.m]===1)+Number(has(12))+2*Number(staff(0))+Number(data.claimed.includes(3)&&l.t===2)+Number(has(16)&&l.t===5))
}
const slots=l=>7-Number(l.n>=30)-Number(l.n>=75)+Number(state.models[6]===1);
const clues=l=>Number(!l.bet)+Number(staff(0))+Number(state.models[l.m]===1)+Number(data.claimed.includes(1)&&l.t===0)+Number(has(10)&&!l.t);
function limit(l,r){return ((l.t===1||l.t===5)?r.par:0)+corrections(l)}
function meter(l,r){let active=l.t===1||l.t===5;
 return active?T('Mosse rimaste ','Moves left ')+Math.max(0,limit(l,r)-r.hist.length-r.undo):l.t===3?T('Posti liberi ','Free slots ')+(slots(l)-r.s.bar.length):T('Correzioni ','Corrections ')+Math.max(0,limit(l,r)-r.undo)
}
function fail(l){if(books[l.m].run?.index===l.n){delete books[l.m].run;save()}$v.insertAdjacentHTML('beforeend','<div class="pcWin"><div class="pcTicket">'+title(gear[l.m][0],T('Riproviamo','Try again'))+'<p>'+T('Hai esaurito il margine di errore. Riparti senza perdere lire.','No moves left. Retry without spending lire.')+'</p>'+btn(tr('Riprova'),'Officina.play('+l.m+','+l.n+')','pcMain')+btn(tr('Laboratorio'),'Route.leaveStation()','pcPlain')+'</div></div>')}
const gifts50=[
 ['La prima luce','First light','srmifga',T('₤ 40.000 di materiali per il laboratorio.','₤ 40.000 in materials for the workshop.')],
 ['Lago di rame','Copper lake','ordlwca',T('Un indizio extra sulla pressa.','One more hint on the press.')],
 ['Una notte in tenda','A night in camp','numifvY',T('₤ 5.000 extra per ogni consegna.','₤ 5.000 extra per delivery.')],
 ['La baita delle guide','The guides’ cabin','bmifBY',T('Una correzione extra al plotter.','One more correction on the plotter.')],
 ['Il laboratorio sul lago','Lakeside workshop','srdlwVy',T('₤ 60.000 da reinvestire in bottega.','₤ 60.000 to invest in your workshop.')],
 ['Ultima funivia','Last cable car','omifgYa',T('₤ 5.000 per ogni nuovo livello perfetto.','₤ 5.000 per each new perfect level.')]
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
function finish(l,points,assist=false){
 const {m,n,who}=l,a=books[m],fresh=a.stars.length===n,delivery=n%5===4,s=story(m,Math.floor(n/5)),last=n===99,old=a.stars[n]||0;
 a.stars[n]=Math.max(old,points);
 let gain=0,gift=false,report=null;
 if(fresh){
  report=Crew.work(points,true,assist);
  gain=16+points*4+Math.floor(n/10)*2+(m?state.models[m]===2?15:5:0)+(report.bonus||0)+(report.project||0)+(data.claimed.includes(5)&&points===3?5:0);
  if(delivery){
   gain+=(l.bet?80:30)+(data.claimed.includes(2)?5:0);
   if(!data.gift.includes(who)){gift=true;data.gift.push(who)}
  }
  state.cash+=gain;delete a.run
 }
 let layers=l.layers+(!m&&has(17)&&points===3?'G':'');
 if(!m||delivery||points>old)archive({title:l.title,productType:m,layers,tray:layers,fabric:m?null:'#fff6df',valley:true},points);
 save();if(fresh||points>old)sync();sound.hit('win');buzz(points===3?[12,50,12]:10);
 const serial=levels(),next=last||delivery||!fresh;
 const tell=delivery&&fresh?'<p><b>'+cast[who][0]+'</b> · «'+s.results[Number(l.bet)]+'»</p><p class="echo50">'+T(...letters[(sum(books.map(b=>Math.floor(b.stars.length/5)))-1)%letters.length])+'</p>':next?'':'<p>'+T('Per ','For ')+cast[who][0]+' · '+(n%5+1)+'/5</p>';
 $v.insertAdjacentHTML('beforeend','<div class="pcWin"><div class="pcTicket'+(points===3?' frTop':'')+'"><small>'+gear[m][0]+' · '+(n+1)+'/100</small><h2>'+(last?T('Maestria','Mastery'):delivery?T('Consegnato!','Delivered!'):points===3?T('Perfetto!','Perfect!'):T('Fatto!','Done!'))+'</h2><canvas class="result50" width="420" height="420" id="made50"></canvas><b>'+'★'.repeat(points)+'☆'.repeat(3-points)+(fresh?' · +'+money(gain):'')+'</b>'+tell+(gift?'<small>'+T('Trovi un regalo in laboratorio','A gift awaits in the workshop')+'</small>':'')+(report?Crew.receipt(report):'')+btn(next?tr('Torna al laboratorio'):T('Continua con ','Continue with ')+cast[who][0]+' · '+(n+2),next?'Route.leaveStation()':'Officina.play('+m+','+(n+1)+')','pcMain')+'</div></div>');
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
  let count=6+Number(n>=20)*2+Number(n>=60)*2;
  const pick=['▲','✹','♥','⬟','✦','☾','♣','☂','♫','✿'],palette=['#205545','#b34932','#90344b','#1d5272','#81521c','#563879','#306333','#bf582b','#1a354e','#a63c72'];
  let seed=50197+n*7947,cards=Array.from({length:count*2},(_,i)=>i%count);
  for(let i=cards.length-1;i>0;i--){let j=(seed=seed*16807%2147483647)%(i+1);[cards[i],cards[j]]=[cards[j],cards[i]]}
  field.className='memory50';field.style.setProperty('--across',count===10?5:4);
  field.innerHTML=cards.map((v,i)=>'<button style="--dye:'+palette[v]+'" aria-label="'+T('Carta ','Card ')+(i+1)+'" disabled><span>'+pick[v]+'</span></button>').join('');
  let prev=null,found=0,wrong=0,lock=true,limit=6-Math.floor(amt*4)+Number(!l.bet)+Number(adv)+Number(staff(0)),cells=[...field.children];
  let info=()=>status.textContent=found+'/'+count+' · '+T('Errori rimasti ','Mistakes left ')+(limit-wrong);
  clue.textContent=T('Memorizza i simboli. Dopo il via avrai pochi secondi per guardarli.','After you start, memorise the symbols in a few seconds.');go.textContent=T('Mostra la collezione','Reveal designs');info();
  go.onclick=()=>{
   started=true;$('rule50').hidden=true;go.hidden=true;field.classList.add('look50');clue.textContent=T('Ricorda dove sono le coppie.','Remember where the pairs are.');
   timer=setTimeout(()=>{if(trial!==live)return;field.classList.remove('look50');lock=false;cells.forEach(b=>b.disabled=false);clue.textContent=T('Scopri due carte uguali alla volta.','Find two matching designs at a time.')},4600-2150*amt+Number(adv)*400)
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
 let presses=3+Math.floor(n/25),hit=0,bad=0,quality=0,down=false,lock=false,position=0,startTime=null,target=0;
 const width=(.214-.103*amt)*(adv?1.18:1)*(l.bet?.89:1)*(has(11)?1.08:1),allow=Number(!l.bet)+Number(staff(0))+Number(adv);
 const info=()=>status.textContent=hit+'/'+presses+' · '+T('Errori rimasti ','Mistakes left ')+Math.max(0,allow-bad);
 function setup(){
  target=.24+((n*29+hit*41+m*7)%53)/100;
  field.innerHTML='<div class="plate50">'+Bench.equipment(m)+'</div><div class="'+(m===8?'dial50':'bar50')+'"><i></i><b></b></div>';
  field.style.setProperty('--start',(target-width/2)*100+'%');field.style.setProperty('--width',width*100+'%');position=0;startTime=null;
  info();lock=false;go.disabled=false;down=false
 }
 function run(time){
  if(trial!==live)return;
  if(!lock&&(m!==7||down)&&!pop.open&&!document.hidden){
   if(startTime==null)startTime=time;
   let dt=(time-startTime)/1000,speed=(.87+.65*amt+.059*hit)*(Vault.quiet()?.81:1);
   position=m===8?(dt*speed*.59)%1:m===7?Math.max(0,dt*speed*.74):1-Math.abs(1-(dt*speed)%2);
   let bar=field.querySelector('b');
   if(m===8)bar.style.transform='rotate('+position*360+'deg)';else bar.style.left=(100*position)+'%';
   if(m===7&&position>=1)press()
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
const total=levels,overall=()=>books.map(b=>b.stars.length),wrap=h=>show('<div class="shop50">'+h+'</div>'),label=(n,s)=>title(s,n);
const boardBtn=(s,fn,cls='')=>btn(s,'Officina.'+fn,cls);
 const api='https://print-club-classifica.golden-bc1.workers.dev/api';
 const boardKey='printClubBoard50',key=()=>Vault.preview()?null:Vault.get(boardKey);
 let chain=Promise.resolve(),seq=0;
 function request(action,page=0){
  let token=key(),payload=token&&action!=='view'?{key:token,action,tracks:overall(),stars:stars50(),place:stage()}:null;
  async function send(){
   let controller=new AbortController(),timer=setTimeout(()=>controller.abort(),9000);
   try{
    let response=await fetch(api+'?page='+page,{method:payload?'POST':'GET',body:payload?JSON.stringify(payload):undefined,credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal:controller.signal});
    if(!response.ok)throw Error('offline');return await response.json()
   }finally{clearTimeout(timer)}
  }
  chain=chain.catch(()=>{}).then(send);return chain
 }
 function sync(){if(key()&&total())request('update').catch(()=>{})}
 async function rank(page=0,action='show'){
  if(action==='join'&&!key()&&!Vault.preview()&&total()){
   let bytes=crypto.getRandomValues(new Uint8Array(32));if(!Vault.put(boardKey,Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('')))return flash(T('Salvataggio non disponibile','Storage unavailable'))
  }
  if(action==='delete'&&key()){
   wrap(label(T('Esci dalla classifica?','Leave leaderboard?'),T('Classifica','Ranking'))+'<p>'+T('Rimuovi solo il tuo record online. Il laboratorio resta qui.','Only the online entry will be deleted. Your workshop stays here.')+'</p>'+boardBtn(T('Rimuovi il record','Remove entry'),'rank(0,2)','primary')+boardBtn(T('Annulla','Cancel'),'rank()'));return
  }
  const id=++seq,h=label(T('Classifica','Rankings'),T('Livelli superati · Poi stelle','Levels first · Then stars'))+'<div class="me50">'+T('Tu','You')+' · '+total()+' / 1.000 · '+stars50()+' ★</div>';
  wrap(h+'<p id="online50">'+T('Controllo i risultati…','Checking results…')+'</p>'+close());
  try{
   let out=await request(action==='remove'?'delete':total()?'update':'view',page);
   if(out.removed){localStorage.removeItem(boardKey);if(id===seq&&pop.open&&$('online50'))return rank();return}
   if(id!==seq||!pop.open||!$('online50'))return;
   const player=p=>'<div class="player50"><b>'+Number(p.position)+'°</b><span>'+String(p.alias).replace(/[^A-Za-z0-9 ]/g,'')+'<small>'+stages[Number(p.place)]+' · '+T('Record ','Best ')+Number(p.best)+'/100</small></span><strong>'+Number(p.levels)+'<small>'+Number(p.stars)+' ★</small></strong></div>';
   let welcome=out.me?'<div class="myRank50">'+T('La tua posizione','Your position')+player(out.me)+'</div>':Vault.preview()?'<p>'+T('Nelle anteprime puoi solo guardare.','Previews are read only.')+'</p>':!total()?'<p>'+T('Finisci il primo livello di una macchina per partecipare.','Finish a machine level to join.')+'</p>':
    '<p>'+T('Se partecipi, pubblichiamo con uno pseudonimo automatico il record di questa partita, le stelle e la sede. Aggiornamento automatico. Puoi ritirarti da questo browser.','Join to share your score, stars and location under a generated alias. Updates are automatic. Leave from this browser.')+' <a href="./privacy.html" target="_blank" rel="noopener">Privacy</a></p>'+boardBtn(T('Partecipa','Join'),'rank(0,1)','primary wide');
   wrap(h+welcome+'<h3>'+out.total+' '+(out.total===1?T('laboratorio','workshop'):T('laboratori','workshops'))+'</h3>'+out.rows.map(player).join('')+(page?boardBtn(T('Precedenti','Previous'),'rank('+(page-1)+')'):'')+((page+1)*25<out.total?boardBtn(T('Successivi','Next'),'rank('+(page+1)+')'):'')+
   (key()?boardBtn(T('Esci dalla classifica','Withdraw'),'rank(0,3)','plain'):'')+close())
  }catch{if(id===seq&&pop.open&&$('online50'))wrap(h+'<p>'+T('Classifica non raggiungibile. I progressi restano sul dispositivo.','Ranking unavailable. Progress stays on this device.')+'</p>'+boardBtn(T('Riprova','Try again'),'rank()')+close())}
 }
return {lab,open,play,answer,resume,learn,tour,endTour,more,stock,compare,buy:install,perk,rank:(p,a)=>rank(p,[null,'join','remove','delete'][a]??'show'),gifts,claim,print:i=>gifts50[i][2],prints,levels,money,books,met:data.met,teach,finish,meter,special,cancel:()=>cancel(),clues,corrections,slots,limit,fail}
})();
