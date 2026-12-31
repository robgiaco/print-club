const pay=()=>60+Math.max(0,j[1].length-3)*10+(type>1?15:0)+(staff(1)?25:0)+(state.models[type]===2?35:0);
const doneCount=()=>state.stars.filter(Boolean).length,staff=i=>state.team.includes(i);
const people=[['Mia','Grafica',175,'Puoi usare un Aiuto per lavoro senza perdere stelle.'],['Teo','Commerciale',260,'Guadagni 25 G in più per ogni nuova creazione.']];
const gifts=[
['Ada · Rifugio Sole','Il primo grazie','Ho appeso la tua prima creazione accanto al bancone. Questo è per te!','Buono materiali · 45 G','cash',45],
['Nina · Club alpino','Tre stelle','Hai centrato ogni dettaglio. Ti presto la mia lente per i lavori difficili.','Lente · un aiuto gratuito su un lavoro','shield',1],
['Leo · Bottega 8','Passaparola','I miei clienti chiedono chi ha fatto la grafica. Ho già un ordine per te.','Ordine speciale · +90 G alla prossima novità','bonus',90],
['Marta · Chalet Verde','Natale al rifugio','Qui è iniziato il mercatino di Natale. Ti mando un abete in miniatura!','Abete per la sede e 60 G','pine',60],
['Ada · Rifugio Sole','Il nostro anniversario','Ti ricordi il primo ordine? Festeggiamo insieme con un colore tutto tuo.','Poster esclusivo Tramonto viola','violet',0],
['Teo e Lia · Bike Club','Festa di primavera','Abbiamo fatto il pieno di iscrizioni. Ti abbiamo lasciato due pass per il backstage.','Due lavori con un aiuto gratuito ciascuno','shield',2],
['Nina · Club alpino','La vetta','Hai vestito tutti i nostri volontari. Ti mando la bandiera della spedizione.','Bandiera sul tetto del laboratorio','flag',0],
['Tutti i clienti','Collezione completa','Le tue 28 creazioni sono in mostra. Abbiamo fatto incidere una targa per il tuo studio.','Targa d’oro sulla parete','plaque',0]];
gifts.push(
 ['Lia · Bike Club','Il giro del lago','Al traguardo ci aspettavi anche tu. Questa ruota è per il tuo banco!','Patch del giro · 60 G','wheel',60],
 ['Marta · Chalet Verde','La terrazza','La luna era uguale alla tua stampa. Ti mando la spilla della serata.','Spilla della luna · 90 G','moon',90],
 ['Nina · Club alpino','L’ultima cima','Questa è la prima toppa di chi è arrivato fin quassù.','Distintivo di vetta · 140 G','peak',140]
);
gifts.push(
 ['Lia · Bike Club','La pista sul lago','Ho ritagliato un abete dal copertone della mia prima bici.','Abete di gomma · 100 G','tyre',100],
 ['Marta · Chalet Verde','A fine stagione','Il primo sole visto dal molo nuovo. L’ho fatto incidere per te.','Sole del molo · 120 G','sun',120],
 ['Nina · Club alpino','La traversata','Una tenda da tasca. Per ricordarti la notte dopo la regata.','Tenda sul lago · 150 G','tent',150],
 ['Lia · Bike Club','Prima neve','Quel gatto ha seguito le bici fino al traguardo. Ora è la nostra mascotte.','Gatto delle nevi · 120 G','cat',120],
 ['Marta · Chalet Verde','L’ultimo impianto','Una corsa in cabina tutta per te. La sera le luci sembrano stelle.','Cabina di latta · 160 G','cabin',160],
 ['Nina · Club alpino','La fiaccolata','Ci hai accompagnati fino alla fine. Ora il tuo nome è sul sentiero.','Edizione della fiaccolata · 250 G','trail',250]
);
function available(){let n=doneCount(),m=state.valley?.scores?.length||0;return [n>0,state.stars.includes(3),n>=4,n>=7,n>=10,n>=14,n>=20,n>=28,m>=10,m>=20,m>=30,m>=40,m>=50,m>=60,m>=70,m>=80,m>=90].map((v,i)=>v?i:-1).filter(i=>i>=0&&!state.opened.includes(i))}
const namesOfGifts=['Buono materiali','Lente','Ordine speciale','Abete di Natale','Tramonto viola','Pass per il backstage','Bandiera della vetta','Targa d’oro','Ruota del giro','Luna di smalto','Vetta d’oro','Abete di gomma','Sole del molo','Tenda sul lago','Gatto delle nevi','Cabina di latta','Medaglia della fiaccolata'];
function giftName(i){return i===16?(state.valley.picks[17]===0?'Oro delle guide':'Stella del sentiero'):namesOfGifts[i]}
function presentArt(i){if(i>7)return Route.gift(i);return i===7?'<svg class="tile" viewBox="0 0 120 120" aria-label="Targa dorata"><rect width="120" height="120" fill="#fbedd1"/><rect x="8" y="21" width="104" height="80" rx="6" fill="#a57426"/><rect x="10" y="19" width="100" height="78" rx="5" fill="#ffcc57" stroke="#996719"/><path d="M21 57L42 33 55 48 69 29 99 57Z" fill="#185351"/><text x="60" y="82" text-anchor="middle" fill="#44340b" font-size="17" font-weight="bold">28 / 28</text></svg>':artwork([3,4,5,6,2,7,8][i])}
function prize(){
if(busy)return;let wait=available(),received=state.opened.slice().reverse();if(!wait.length&&!received.length)return;
show('<div class="giftHead"><h2>Regali</h2><button onclick="pop.close()">Chiudi</button></div><small>'+received.length+' ricevuti · '+hearts()+' ♥</small>'+
(wait.length?'<h3>Da scartare</h3>'+wait.map(i=>'<button class="parcelRow" onclick="claim('+i+')">'+giftIcon+'<span>Da '+gifts[i][0]+'</span><b>Scarta</b></button>').join(''):'')+
(received.length?'<h3>La tua collezione</h3><div class="collection">'+received.map(i=>'<button onclick="giftDetail('+i+')">'+presentArt(i)+'<b>'+giftName(i)+'</b><span>Da '+gifts[i][0]+'</span></button>').join('')+'</div>':'')+'<p>'+buffs()+'</p>')}
function giftDetail(i,fresh=false){if(!state.opened.includes(i))return;let [from,title,note,desc]=gifts[i];show('<small>'+title+'</small><div class="keepsake">'+presentArt(i)+'</div><h2>'+giftName(i)+'</h2><b>Da '+from+'</b><p>«'+note+'»</p><div class="bond">'+desc+'</div>'+(fresh?rewardLink():'')+(fresh&&available().length?'<button class="wide" onclick="claim()">Scarta il prossimo</button>':'')+'<button onclick="prize()">Tutti i regali</button> <button onclick="pop.close()">Chiudi</button>')}
function claim(i=available()[0]){if(!available().includes(i))return;let [from,title,_,desc,key,n]=gifts[i];sound.hit('gift');state.opened.push(i);if(key==='shield'||key==='bonus')state[key]+=n;else{state.cash+=n;state.keeps.push(key)}if(key==='violet')state.poster=3;save();refresh();giftDetail(i,true)}
function buffs(){return [state.shield?state.shield+' pass Aiuto disponibili':'',state.bonus?'Prossima novità +'+state.bonus+' G':'',state.tips?'Bonus 3 stelle +'+state.tips+' G':''].filter(Boolean).join(' · ')}
function home(){pop.close();studio=true;sceneDirty=true;refresh()}
function nextJob(){let next=jobs.findIndex((a,k)=>!state.stars[k]&&has(a[3]));if(lv%2===0&&lv>=10&&!state.stars[lv+1])next=lv+1;return next}
function resumeJob(){let k=nextJob();if(k<0)return invitation(pending()[0]??owner(repeatIndex()));studio=false;start(k)}
const events=[
['Ada · Rifugio Sole','Una parete vuota','«Ho trovato due poster in soffitta. Quale vuoi per il garage?»',['Cime alpine','Poster verde e crema','mount'],['Onde al sole','Poster arancio e nero','wave']],
['Lia · Bike Club','Ti presento un amico','«Al negozio accanto è piaciuto il tuo lavoro. Vuoi la loro piccola tiratura o tenti la gara di design?»',['Piccola tiratura','+55 G sulla prossima novità','bonus'],['Gara di design','+125 G alla prossima novità da tre stelle','tips']],
['Bruno · Camping','Una consegna in ritardo','«La scatola è arrivata dopo la festa. Come rimediamo?»',['Consegna di persona','Il cliente torna con un ordine da +55 G','bonus'],['Offri una prova colore','Un pass per usare Aiuto senza perdere stelle','shield']],
['Officina · Imprevisto','È finito il nero','La tipografia vicina ti propone uno scambio.',['Presta un telaio','Ricevi subito 35 G','cash'],['Collabora con loro','+125 G sulla prossima novità da tre stelle','tips']],
['Marta · Chalet Verde','Una seconda vetrina','«Facciamo un’edizione limitata insieme? Oppure preferisci il mio corso di grafica?»',['Edizione limitata','+55 G sulla prossima novità','bonus'],['Corso di grafica','Un pass per usare Aiuto senza perdere stelle','shield']],
['Leo · Bottega 8','Un pacco ammaccato','«Il prodotto è perfetto, la confezione meno. Hai un’idea?»',['Crea una scatola illustrata','+125 G alla prossima novità da tre stelle','tips'],['Ricicla il cartone','Recuperi 35 G in materiali','cash']]];
function roll(n){if(n===1)return null;if(n===2||n>=27||n<state.due)return null;state.due=n+2+Math.floor(Math.random()*3);if(!state.deck.length)state.deck=[1,2,3,4,5];return state.deck.splice(Math.floor(Math.random()*state.deck.length),1)[0]}
function branch(){if(state.story>=10)return meeting(state.story-10);let a=events[state.story],idx=[0,1,2,-1,3,4][state.story];show((idx>=0?'<center>'+portrait(idx)+'</center>':'')+'<small>'+a[0]+'</small><h2>'+a[1]+'</h2><p>'+a[2]+'</p>'+a.slice(3).map(([name,result],i)=>'<button class="store" onclick="decide('+i+')">'+name+'<div>'+result+'</div></button>').join(''))}
function decide(i){if(state.story===null)return;if(state.story>=10)return remember(state.story-10,i);let [name,result,key]=events[state.story][i+3];if(key==='mount'||key==='wave')state.poster=i+1;else state[key]+=({bonus:55,tips:125,shield:1,cash:35})[key];state.story=null;save();home();receipt(name,result)}
function farewell(i){
let f=state.friends[i];if(f?.visits===1)return [
['Le guide passano a ritirare tutto prima della salita.','Porto il pacco giù al lago. I ragazzi ti aspettano alla finale.'],
['Con queste siamo davvero una squadra.','La consegno io sul podio. Proprio davanti al lago.'],
['Hai visto? Alla fine è servito anche il cartone.','Grazie del viaggio. Il caffè al campeggio lo offro io.'],
['Avevi ragione sulla prova. Il colore sta bene nella stanza.','Il numero uno è pronto. Lo porto di sopra.'],
['Il vicino vuole già sapere quando riapri.','La gallerista ha liberato un posto vicino all’ingresso.'],
['In cordata si arriva lontano.','Sei arrivato fino in fondo. Come promesso, ti aspetto in cima.']][i][f.choice];
return ['Ti aspetto al rifugio!','Si parte!','Ci vediamo al campeggio.','Sta benissimo nella hall.','È già in vetrina!','Siamo in cima!'][i]}
function finale(){show('<small>28 creazioni · 5 sedi</small><h2>Ti ricordi quella mattina?</h2>'+person(0,'La maglietta che mi hai stampato è ancora appesa al rifugio. Quando chiedono chi l’ha fatta, racconto di un garage e di una serranda mezza chiusa.')+'<div class="crowd">'+cast.map((_,i)=>portrait(i)).join('')+'</div><p>Hai aperto la porta a sei persone. Oggi sono tutte qui per te.</p><button class="primary" onclick="menu()">Rivedi le 28 creazioni</button><button onclick="home()">Torna al laboratorio</button>')}
// The free workbench has one onward action. Referrals wait in the address book.
function onward(){
 let n=nextJob();
 if(doneCount()===jobs.length&&!repeat)return '<button class="primary" onclick="finale()">Festeggia con i clienti →</button>';
 if(n>=0)return '<button class="primary" onclick="resumeJob()">Continua · '+jobs[n][0]+' →</button>';
 if(Route.total()<90)return '<button class="primary" onclick="home();Route.next()">Continua · Livello '+(Route.total()+1)+' →</button>';
 return '<button class="primary" onclick="home()">Rientra in laboratorio →</button>'
}
function benchProgress(){
 let i=goal();if(!i)return '';
 let [name,cost]=item(i);
 return '<div class="benchGoal"><b>'+name+'</b> · '+(cost<=state.cash?'Disponibile in laboratorio':'Mancano '+(cost-state.cash)+' G')+'<div class="rail"><div style="width:'+Math.min(100,100*state.cash/cost)+'%"></div></div></div>'
}
function receipt(title,desc){
 let display=title.startsWith('★');
 show('<div class="result"><small>'+(display?'Ordine completato':'Scelta confermata')+' · Saldo '+state.cash+' G</small>'+(display?person(owner(lv),repeat?farewell(owner(lv)):scripts[lv][3]):'')+'<div class="summary">'+(display?pic('finalWork'):'')+'<div><b>'+title+'</b><div>'+desc+'</div></div></div>'+benchProgress()+onward()+'</div>');
 if(display)sample('finalWork')
}
function win(){if(firstPrint()){errors=0;aids=0;if(!state.lessons.includes("print"))state.lessons.push("print")}if(needsReply())return present(true);if(paid)return;sound.hit('win');paid=true;let who=owner(lv),contract=repeat?deal(who):null,perk=contract?.[2],earnedStars=rating();if(repeat){state.runs++;if(state.friends[who])state.friends[who].visits++}let old=state.stars[lv],free=Number(repeat&&bond(who)===0)+Number(perk==="guide")+Number(staff(0))+Number(state.models[type]===1),use=aids>free&&state.shield>0&&!old,score=earnedStars,gain=old?(repeat?(bond(who)===1?20:0)+(perk==='bulk'?100:perk==='guide'?90:perk==='bet'&&score===3?140:75):0):pay()+score*10+state.bonus+(score===3?state.tips:0),love=Math.max(0,score-old);
state.stars[lv]=Math.max(old,score);let extras=rewardSkill(score,!!gain)+(gain&&gate&&exact===gate&&gates.length===gate?20:0);gain+=extras;state.cash+=gain;if(!old){if(state.replies[lv]!=null)state.bonds[who]={kind:state.replies[lv],job:lv};if(use)state.shield--;state.bonus=0;if(score===3)state.tips=0;state.story=!state.friends[who]?10+who:roll(doneCount())}save();sceneDirty=true;refresh();
let title='★'.repeat(score)+'☆'.repeat(3-score),desc=j[0]+' · '+(gain?'+'+gain+' G':'Già in Creazioni')+(extras?' · bonus '+extras+' G incluso':'')+(love?' · +'+love+' ♥':'')+(use?' · Pass usato':'')+(repeat&&bond(who)===1?' · inclusi 20 G di fiducia':'');
if(state.story>=10){state.delivery=title+' · '+desc;save();return branch()}if(state.story!==null)show(person(who,scripts[lv][3])+'<small>'+desc+'</small><h2>'+title+'</h2>'+pic('won')+'<button class="primary" onclick="branch()">'+events[state.story][0]+' ti scrive →</button>');else receipt(title,desc);
if(state.story!==null)sample('won');if(navigator.vibrate)navigator.vibrate([22,32,28])}
pop.oncancel=e=>{if(runCash){e.preventDefault();return bankRun()}if(lessonOpen){e.preventDefault();return backToWork()}if(pop.innerHTML.includes('class="cover"')){e.preventDefault();return liftDoor()}if(state.story!==null||needsReply())e.preventDefault();else if(pop.innerHTML.includes('briefArt'))acceptBrief()};
function employ(i){if(staff(i)||state.cash<people[i][2])return;sound.hit('buy');state.team.push(i);state.cash-=people[i][2];save();home();say(people[i][0]+' è in squadra! '+people[i][3])}
function decorate(i){state.poster=i;save();home()}
function team(){show('<small>Squadra · Hai '+state.cash+' G</small><h2>'+(state.team.length===2?'La tua squadra':'Chi vuoi assumere?')+'</h2><p>Paghi una sola volta. Il bonus resta attivo in ogni sede.</p>'+people.map(([name,job,cost,desc],i)=>'<div class="hire"><small>'+job+'</small><b>'+name+'</b><p>'+desc+'</p>'+(staff(i)?'<div class="bond">In squadra · Bonus attivo</div>':'<button '+(state.cash<cost?'disabled':'onclick="employ('+i+')"')+'>Assumi '+name+' · '+cost+' G</button>'+(state.cash<cost?'<small>Ti mancano '+(cost-state.cash)+' G</small>':''))+'</div>').join('')+(state.poster?'<h3>Scegli il poster da appendere</h3>'+posters(false):'')+'<p><button onclick="home()">Torna al laboratorio</button></p>')}
function tour(t=stage(),award=false){
let n=steps[t]-count(),locked=n>0,info=['Una pressa e il primo ordine.','Più spazio per le lavorazioni.','Una parete di vetro separa i progetti dalla produzione.','Le tue collezioni entrano in vetrina.','Un tavolo per comporre le linee dedicate.'];
let tabs=stages.map((a,i)=>'<button aria-label="'+(i>stage()?'Sede bloccata '+(i+1):a)+'" class="'+(i===t?'on ':'')+(i>stage()?'future':'')+'" onclick="tour('+i+')">0'+(i+1)+'</button>').join('');
show('<small>'+(locked?'Da sbloccare':award?'Nuova sede sbloccata':t===stage()?'La tua sede':'Sede precedente')+' · 0'+(t+1)+' / 05</small><h2>'+(locked?'Sede misteriosa':stages[t])+'</h2>'+(locked?'':'<small>'+places[t]+'</small>')+'<div class="view '+(locked?'secret':'')+'"><canvas id="tourpic" width="840" height="700"></canvas>'+(locked?'<div class="lock"><svg width="32" height="36" viewBox="0 0 32 36"><path d="M7 17V12a9 9 0 0 1 18 0v5" fill="none" stroke="#f8ac0b" stroke-width="4"/><rect x="2" y="15" width="28" height="20" rx="4" fill="#f8ac0b"/><circle cx="16" cy="24" r="3" fill="#191919"/></svg></div>':'')+'</div><div class="tabs">'+tabs+'</div><p>'+(locked?'Acquista '+(n===1?'un altro macchinario':'altri '+n+' macchinari')+' per scoprire questa sede.':award?['','Le chiavi del garage sono ancora in tasca. Per la prima volta hai spazio per tutte le tue idee.','Hai una scrivania tutta tua. Sotto il vetro tieni il primo ordine di Ada.','Una persona si ferma davanti alla vetrina. Indossa una delle tue magliette.','Dalle finestre illuminate vedi tutta la città. Ti ricordi quando bastava una pressa?'][t]:info[t])+'</p>'+(locked?'<button class="primary" onclick="shop()">Vedi i macchinari</button>':'')+'<button class="'+(locked?'plain':'primary')+'" onclick="pop.close()">'+(award?'Entra nella nuova sede':'Torna al laboratorio')+'</button>');
let plan=state.owns.filter(i=>i<10);if(t!==stage())plan=[...new Set([...plan,...order])].slice(0,steps[t]+1);
let canvas=$('tourpic');if(locked){canvas.width=24;canvas.height=20}
diorama(canvas.getContext('2d'),canvas.width,canvas.height,t,plan)}
function shop(tab=0){if(busy)return;show('<button style="float:right" onclick="pop.close()">Chiudi</button><small>'+state.cash+' G · '+state.stars.filter(Boolean).length+' lavori al banco · '+Route.total()+' livelli</small><h2>Il tuo laboratorio</h2>'+(state.valley?.voucher?'<p>Sconto materiali di '+state.valley.voucher+' G già incluso sui macchinari.</p>':'')+(goal()?'<button onclick="targetList()">★ '+aim()+' · Cambia</button> ':'')+rewardLink()+'<div class="tabBar">'+['Macchine','Potenziamenti','Squadra'].map((n,k)=>'<button class="'+(k===tab?'on':'')+'" onclick="'+(k===2?'team()':'shop('+k+')')+'">'+n+'</button>').join('')+'<small>'+(tab?'Bonus permanenti':'Due nuovi ordini per macchina')+'</small>'+order.filter(i=>tab?i>9:i<10).sort((a,b)=>Number(has(a))-Number(has(b))).map(i=>{let [name,price,desc]=item(i);return i?'<button class="store" '+(has(i)?(i<10?'onclick="pop.close();studio=true;enter('+i+')" ':'disabled'):price>state.cash?'disabled':'onclick="compare('+i+')"')+'><span>'+(has(i)?i<10?'Apri':'Attivo':price+' G')+'</span>'+name+(state.models[i]===1?' · Precisione':state.models[i]===2?' · Serie':'')+'<div>'+desc+'</div></button>':''}).join('')+repeatOffer()+'<button onclick="pop.close()">Chiudi</button>')}
function compare(i){
 if(i>9)return buy(i);
 show('<small>'+item(i)[1]+' G · Acquisto definitivo'+(state.valley?.voucher?' · sconto di '+state.valley.voucher+' G incluso':'')+'</small><h2>'+gear[i][0]+'</h2><p>'+gear[i][2]+'</p><p><b>'+Route.toolDescription(i)+'</b></p><button class="store" style="border-left:7px solid #45c7c0" onclick="buy('+i+',1)">Precisione<div>'+Route.nextPerk(i)+' +5 G nei livelli dedicati. Al banco hai bersagli più larghi e un aiuto extra.</div></button><button class="store" style="border-left:7px solid #ff962e" onclick="buy('+i+',2)">Serie<div>+15 G nei livelli dedicati e +35 G al banco.</div></button><button onclick="shop()">Indietro</button>')
}
function buy(i,model=1){let before=stage();if(!purchaseTool(i,model))return;sound.hit('buy');save();sceneDirty=true;pop.close();studio=true;zoomT=0;fresh=i;popScale=.12;if(i<10)start(8+i*2);else refresh();arrival(i,before)}
// Reputation opens new commissions. Best campaign scores count once.
state.chain??=0;state.commissions??=0;state.portfolio??=[];state.badges??=[];state.fame??=0;
state.decor??=0;state.floor??=0;state.tourStep??=0;state.eventWins??=0;
const rep=()=>hearts()+state.fame+(state.valley?.scores?.reduce((a,b)=>a+b,0)||0);
const stars=n=>'★'.repeat(n)+'☆'.repeat(3-n);
function freeHints(){
 return Number(repeat&&bond(owner(lv))===0)+Number(repeat&&deal(owner(lv))?.[2]==='guide')+Number(staff(0))+Number(accurate())
}
function rating(){
 if(firstPrint()&&!project)return 3;
 const unshielded=Math.max(0,aids-freeHints()-Number(!project&&!state.stars[lv]&&state.shield>0));
 return Math.max(1,3-Math.max(0,errors-Number(has(12)))-unshielded*2)
}
function rewardSkill(score,valid){
 if(!valid)return 0;
 state.chain=score===3?state.chain+1:0;
 if(repeat&&score===3)state.fame++;
 return state.chain>0&&state.chain%3===0?45:0
}
function scoreNote(showIt=true){
 if(!showIt)return '';
 return '<div class="payout">★ '+rep()+' reputazione · '+(state.chain&&state.chain%3===0?'Serie perfetta! +45 G inclusi':(state.chain%3)+'/3 perfetti per +45 G')+'</div>'+(!canBuy()?unlockNote():'')
}
function unlockNote(){
 let n=rep()>=8?8:rep()>=5?5:0;
 if(!n||(state.seenBoard||0)>=n)return '';
 return '<button class="bounty wide" onclick="home();board()">'+(n===5?'Novità · Crea su richiesta':'Novità · Primo contratto')+' →</button>'
}
function canBuy(){let i=goal();return i>0&&state.cash>=item(i)[1]}
function rewardLink(){
 if(!canBuy())return '';
 let i=goal();
 return '<button class="primary claim" onclick="focusGoal()">'+(isHire(i)?'Assumi ':i>9?'Potenzia · ':'Sblocca ')+item(i)[0]+' · '+item(i)[1]+' G</button>'
}
function labUI(){
 let i=goal(),gap=i?item(i)[1]-state.cash:0;
 $('how').hidden=true;
 $('labActions').innerHTML='<div class="actions"><button onclick="customize()">Personalizza</button><button onclick="handbook()" aria-label="Guida">?</button></div>'+
 (doneCount()?'<div class="actions"><button onclick="editor(0)">✎ Crea</button><button class="teal" onclick="board()">Bacheca'+(state.tourStep%3?' '+state.tourStep%3+'/3':rep()>=5&&!state.commissions?' •':'')+'</button></div>':'');
 if(!doneCount())return;
 $('labActions').innerHTML+=sprintButton();
 $('sub').textContent=stages[stage()]+' · ★ '+rep();
 $('name').textContent=state.labName||'Print Club';
 $('go').textContent=project&&!paid?'Riprendi':repeat&&!paid?'Riordino':state.stars[lv]?(nextJob()>=0?'Nuovo ordine':'Riordino'):'Gioca';
 const btn=$('tray').querySelector('.goal');
 if(btn&&canBuy())btn.classList.add('ready');
 if(state.tourStep%3)say('Contratto · '+state.tourStep%3+'/3 · Continua dalla Bacheca');
 else if(gap>0&&gap<=75)say('Basta un riordino per '+item(i)[0]+'!');
 else if(canBuy())say('Obiettivo raggiunto! Tocca la barra per acquistare.');
 else say('Serie perfetta '+(state.chain%3)+'/3 · '+(rep()<5?'Commissioni a 5 stelle':'Tre consegne a 3 stelle valgono +45 G'))
}
const decor=[
 ['Originale','',''],['Abete','#24554e','#78ad98'],['Terracotta','#9f4935','#e7a075'],['Oltremare','#253753','#658cb2']
];
const floors=[['Originale'],['Rovere','#edc68f','#dfb273'],['Pietra','#899699','#7b888b'],['Salvia','#b3c8ac','#a4bb9d']];
const wallColor=n=>decor[state.decor][n+1],floorColor=(x,y)=>floors[state.floor][1+((x/32+y/32)%2)];
function cleanName(s){return String(s||'').replace(/[^a-zA-Z0-9 À-ÖØ-öø-ÿ.-]/g,'').trim().slice(0,14)}
function customize(){
 if(busy)return;
 let picker=(arr,k)=>'<div class="swatches">'+arr.map(([s,v],i)=>'<button class="'+(state[k]===i?'on':'')+'" onclick="paintRoom(\''+k+'\','+i+')"><i style="background:'+(v||'#e3dace')+'"></i>'+s+'</button>').join('')+'</div>';
 show('<small>La tua sede · '+stages[stage()]+'</small><h2>Fallo tuo</h2><canvas id="decorPic" width="650" height="450"></canvas><input id="labTitle" maxlength="14" placeholder="Nome del laboratorio" aria-label="Nome del laboratorio" oninput="refreshDecor()"><small>Pareti</small>'+picker(decor,'decor')+'<small>Pavimento</small>'+picker(floors,'floor')+'<button class="primary" onclick="finishRoom()">Salva e rientra</button>'+(state.poster?'<button onclick="finishRoom();team()">Cambia poster</button>':''));
 $('labTitle').value=state.labName||'';refreshDecor()
}
function refreshDecor(){
 let old=state.labName;state.labName=cleanName($('labTitle').value);
 diorama($('decorPic').getContext('2d'),650,450,stage(),state.owns.filter(i=>i<10));state.labName=old
}
function paintRoom(key,n){state[key]=n;state.labName=cleanName($('labTitle').value);save();refresh();customize()}
function finishRoom(){state.labName=cleanName($('labTitle').value);save();home()}
// Low-frequency animation stops behind dialogs and when the page is hidden.
function idleLab(){
 if(studio&&!Route.active()&&!pop.open&&!busy&&!document.hidden&&!$('audioPanel').open){
  clock=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?0:performance.now()/1500;draw()
 }
 setTimeout(idleLab,96)
}
function animateShop({g,nx,ny,cube,pot,bar,shadow,pt,gold,dark,paper}){
 let x=nx*.5+Math.sin(clock*.51)*nx*.24,y=ny-3,dir=Math.cos(clock*.51)>0?1:-1;
 if(dir<0)x-=5;
 shadow(x-10,y-7,20,10);
 for(let n=0;n<4;n++)cube(x+(n%2?5:-6),y-6+(n>1?6:1),Math.sin(clock*10+n*3)+1,3,3,6,dark);
 cube(x-8,y-6,6,16,8,7,'#c06439');cube(x+7*dir-5,y-7,11,10,10,9,'#dc7941');
 for(let dx of [-5,2]){cube(x+7*dir+dx,y-6,20,3,3,4,dark);pot(x+7*dir+dx+1,y+4,16,1.3,1,dark)}
 bar(x-7*dir,y-2,9,x-13*dir,y-3,19+3*Math.sin(clock*4),3,dark);
 for(let id of state.badges){let u=nx-18-14*id;pot(u,10,highShelf(),5,8,[gold,'#75ccc2','#ed7250'][id])}
 function highShelf(){return [113,135,140,151,154][stage()]}
}
function arrival(i,before){
 if(i>9){fresh=-1;refresh();flash('Potenziamento attivo');return}
 let a=$('arrival');
 a.hidden=false;
 a.innerHTML='<div class="delivery"><svg viewBox="0 0 160 83" width="136" aria-hidden="true"><rect x="4" y="6" width="97" height="60" rx="5" fill="#ffb628"/><path d="M104 21h23l25 26v20h-48" fill="#fcf1d8"/><path d="M110 27h14l16 17h-30" fill="#296762"/><path d="M4 63h151v6H4" stroke="#191d20" stroke-width="4"/><text x="14" y="43" font-size="18" font-weight="900">PRINT CO.</text><g stroke="#191d20" stroke-width="8" fill="#fff8e4"><circle cx="32" cy="69" r="10"/><circle cx="126" cy="69" r="10"/></g></svg></div><b>'+gear[i][0]+' in arrivo</b>';
 sound.hit('lift');
 anim(1650,p=>{let k=cl((p-.36)*2);popScale=.04+.96*k+.19*Math.sin(pi*k);clock+=.04},()=>{
  fresh=-1;a.hidden=true;refresh();sound.hit('win');buzz([14,50,24]);
  if(stage()>before){tour(stage(),true);let btn=$('pop').querySelector('.primary');btn.onclick=()=>installed(i);return}
  installed(i)
 })
}
function installed(i){
 const k=8+2*i;
 show('<small>Installazione completata · '+(state.models[i]===1?'Precisione':'Serie')+'</small><h2>'+gear[i][0]+'</h2><div class="duo">'+[k,k+1].map(n=>'<div>'+pic('preview'+n)+jobs[n][0]+'</div>').join('')+'</div><p>'+gear[i][2]+'</p><button class="primary" onclick="studio=false;start('+k+')">Prova subito · '+jobs[k][0]+'</button><button onclick="home()">Guarda il laboratorio</button>');
 for(let n of [k,k+1]){edge(jobs[n]);sample('preview'+n,jobs[n])}edge(j)
}
