const Route=(()=>{
// Compact puzzle state: jars are bottom-first strings. Searches keep symmetric jars equivalent.
function pour(jars,a,b){
 let x=jars[a],y=jars[b],c=x.slice(-1);
 if(!x||a===b||y.length===4||y&&!y.endsWith(c))return null;
 let n=1;while(y.length+n<4&&x[x.length-n-1]===c)n++;
 let out=jars.slice();out[a]=x.slice(0,-n);out[b]=y+x.slice(-n);return out
}
function sorted(jars){return jars.every(j=>!j||j.length===4&&j===j[0].repeat(4))}
function sortPlan(start,limit=25000){
 const queue=[[start,[]]],key=a=>a.slice().sort().join('|'),seen=new Set([key(start)]);
 for(let k=0;k<queue.length&&k<limit;k++){
  let [s,path]=queue[k];if(sorted(s))return path;
  for(let i=0;i<s.length;i++){
   let x=s[i];if(!x||x===x[0].repeat(4))continue;
   for(let j=0;j<s.length;j++){
    if(!s[j]&&(s.indexOf('')!==j||x===x[0].repeat(x.length)))continue;
    let a=pour(s,i,j);if(!a)continue;
    let id=key(a);if(seen.has(id))continue;
    seen.add(id);queue.push([a,path.concat([[i,j]])])
   }
  }
 }
 return null
}
function patchPick(s,i){
 let stacks=s.piles.slice(),c=stacks[i].slice(-1);
 if(!c||s.bar.length>=slots())return null;
 stacks[i]=stacks[i].slice(0,-1);
 let bar=(s.bar+c).split('').sort().join('').replace(c.repeat(3),'');
 return {piles:stacks,bar}
}
function patchPlan(start,limit=9000){
 let seen=new Set(),budget=limit;
 function search(s){
  if(s.bar.length>=slots()||--budget<0)return null;
  let id=s.piles.join('|');if(seen.has(id))return null;
  seen.add(id);
  let choices=s.piles.map((p,i)=>p?[i,patchPick(s,i)]:null).filter(Boolean);
  if(!choices.length)return s.bar?null:[];
  let rank=([i,x])=>x.bar.length*100-(s.bar.includes(s.piles[i].slice(-1))?10:0)-s.piles[i].length;
  for(let [i,next] of choices.sort((a,b)=>rank(a)-rank(b))){
   let tail=search(next);if(tail)return [i,...tail]
  }
  return null
 }
 return search(start)
}
function shape(points,turn=0){
 let p=points.map(([x,y])=>[[x,y],[-y,x],[-x,-y],[y,-x]][turn%4]),X=Math.min(...p.map(a=>a[0])),Y=Math.min(...p.map(a=>a[1]));
 return p.map(([x,y])=>[x-X,y-Y]).sort((a,b)=>a[1]-b[1]||a[0]-b[0])
}
function makeSheet(lines,rotation){
 let w=lines[0].length,h=lines.length,all=lines.join(''),parts=[];
 for(let id of [...new Set(all)].sort()){
  if(id==='#')continue;
  let points=[];for(let i=0;i<all.length;i++)if(all[i]===id)points.push([i%w,Math.floor(i/w)]);
  parts.push(shape(points,rotation?((id.charCodeAt(0)*3+1)%4):0))
 }
 let holes=[...all].map((c,i)=>c==='#'?i:-1).filter(i=>i>=0);
 return {w,h,parts,holes,rotation}
}
function footprint(sheet,i,x,y,r){
 let cells=shape(sheet.parts[i],r).map(([dx,dy])=>[x+dx,y+dy]);
 if(cells.some(([a,b])=>a<0||b<0||a>=sheet.w||b>=sheet.h))return null;
 return cells.map(([a,b])=>a+b*sheet.w)
}
function fitting(sheet,placed,i,x,y,r){
 let cells=footprint(sheet,i,x,y,r);
 return cells&&!cells.some(c=>sheet.holes.includes(c)||placed.some((q,k)=>i!==k&&q&&q.cells.includes(c)))?{x,y,r,cells}:null
}
function fitPlan(sheet,placed,limit=1){
 let options=[],n=sheet.w*sheet.h,used=new Set([...sheet.holes,...placed.flatMap(p=>p?p.cells:[])]),solutions=[];
 for(let i=0;i<sheet.parts.length;i++){
  if(placed[i])continue;
  let seen=new Set();
  for(let r=0;r<(sheet.rotation?4:1);r++)for(let y=0;y<sheet.h;y++)for(let x=0;x<sheet.w;x++){
   let z=fitting(sheet,placed,i,x,y,r);
   if(z&&!seen.has(z.cells.join())){seen.add(z.cells.join());options.push({i,...z})}
  }
 }
 function scan(opts,path){
  if(solutions.length>=limit)return;
  if(used.size===n){solutions.push(path);return}
  let best=null;
  for(let c=0;c<n;c++)if(!used.has(c)){
   let list=opts.filter(q=>q.cells.includes(c));if(!list.length)return;
   if(!best||best.length>list.length)best=list
  }
  for(let q of best){
   q.cells.forEach(c=>used.add(c));
   scan(opts.filter(p=>p.i!==q.i&&p.cells.every(c=>!used.has(c))),[...path,q]);
   q.cells.forEach(c=>used.delete(c))
  }
 }
 scan(options,[]);return solutions
}
// Every set starts and ends with a print. The second answer changes the last artwork and fee.
const chapters=[
 ['Alba al rifugio','Riapriamo il rifugio. Vorrei regalare qualcosa a chi ha liberato il sentiero dalla neve.','Una maglia per le guide','Una serie sulla neve','Le indossiamo domani, alle sei in punto.'],
 ['Il giro del lago','Al giro di domenica c’è chi pedala per la prima volta. Voglio farli sentire della squadra.','La divisa di tutti','Una maglia per il podio','Le consegno alla partenza. Qui si aspetta anche chi va piano.'],
 ['Notti in tenda','Al campeggio hanno spento le luci per vedere le stelle. Ci è piaciuto tanto che lo rifacciamo.','Una serie per gli ospiti','Una stampa al chiaro di luna','Il prossimo raduno lo facciamo sotto le stelle.'],
 ['La terrazza','Venerdì apro la terrazza dello chalet. Ho cinque tavoli e una vista da far girare la testa.','Una linea per lo staff','Una serie per la prima sera','Stasera le mettiamo tutte. Anche il cuoco ne vuole una.'],
 ['La grande commessa','Gli altri negozi hanno visto la mia vetrina. Ora vogliono una collezione per tutta la valle!','Vestiamo la valle','Una collezione numerata','Avevo tenuto una maglia per me. Venduta anche quella.'],
 ['L’ultima cima','Questa volta arriviamo in vetta insieme. A chi ha aperto il sentiero vorrei lasciare un ricordo.','Una stampa per la cordata','L’edizione della vetta','Guarda quanti siamo partiti da quel piccolo garage.']
];
const sortLayouts=[["acbd","dbcb","aacd","adbc","",""],["bdca","dabd","acbc","dcab","",""],["adba","bceb","eccd","dcab","aeed","",""],["eeba","cbcd","dacd","bead","cbae","",""],["ecba","edab","deae","cabc","dcdb","",""],["edbf","cffc","ceda","afaa","ebcd","bedb","",""]];
const sheetLayouts=[["BCCC","BBAC","BBAA","DDDA"],["EEDDD","ECCAD","BBCAA","BBCAA"],["BAACC","BBACC","BEAAD","EEDDD"],["AACCB","FA#CB","FACCB","FEDDB","EEEDD"],["EEEBGG","FEBBBG","FF#BCC","DFDAAC","DDDAAC"],["DG#HHH","DGGCCC","DGA#CB","DFAACB","FFAEBB","FEEE#B"]];
const patchLayouts=[["dea","cac","adb","bde","bec"],["dcb","ebd","bad","efe","acf","acf"],["gce","ade","bga","abe","bcf","fdc","fdg"],["ccdfdg","bbaabe","efaeag","gdecea","dfbgdb","bfgcca","egfdcf"],["gedebh","bfdabh","aefchg","decgbg","baeagc","dhedfd","abhchc","ffgfac"],["edagdeba","hhcdbfgh","effcdcce","affgegac","dhbdaghb","gbbfaech"]];
const names=['Stampa','Inchiostri','Adesivi','Patch'];
const batches=[
 ['Sole alto','srmf','mdfrps','Creste di luce','omif','bmif','msfoidb'],
 ['Lago vivo','bmlw','mbqwlso','Sulle ruote','odlwc','smlwc','lcdwsobm'],
 ['Fuoco al campo','nupv','pvnudmb','Cielo aperto','numifv','orumfv','nvofiurmp'],
 ['Riva sud','beqht','hbeotqkl','Terrazza','srdlf','nudlp','sulndprfm'],
 ['Corsa a valle','omilc','cmlosdfi','In funivia','brmfg','numfg','gmurfbndp'],
 ['Prima traccia','ormifa','mnafirosp','La vetta','srmifga','numifga','giuframns']
];

const sequence=['01230','02130','03120','01320','02310','03210'];
const codes=sequence.join('').split('').map(Number);
const id2=(n)=>String(n).padStart(2,'0');
// The quoted consequence always uses the same numbers as settlement.
// Previously accepted offers keep their original art and payout.
const briefs=[
 ['Alba al rifugio','I volontari hanno riaperto il sentiero. Ho abbastanza budget per le loro maglie oppure per una serie da vendere al rifugio.',
 ['Vestiamo i volontari',35,'Lia ti concede una correzione in più per livello.','Le guide sono già sul sentiero con le tue maglie. Ho parlato di te a Lia.'],
 ['Finanziamo il rifugio',80,'Un telaio in più nella stampa finale.','Le prime vendite ci pagano le assi per la terrazza.']],
 ['Il giro del lago','Per le nuove iscritte la divisa costa troppo. Posso usare il contributo dello sponsor per loro o per il premio della gara.',
 ['Divise per tutte',30,'Bruno ti dà un indizio gratis per livello.','Questa volta partiamo tutte con la stessa maglia. Anche la figlia di Bruno.'],
 ['Premio per il podio',85,'Un telaio in più nella stampa finale.','La vincitrice ha appena regalato la maglia alla sua allenatrice.']],
 ['Notti in tenda','Il corriere ha schiacciato le scatole. Le maglie sono perfette. Facciamo pacchi di recupero o stampiamo nuove confezioni per il negozio?',
 ['Riutilizziamo le scatole',30,'Recuperi 65 G di materiali per una macchina.','Ho salvato tutto il cartone. Il fornitore ti scala 65 G dalla prossima macchina.'],
 ['Confezioni da regalo',80,'Un telaio in più nella stampa finale.','Gli ospiti hanno preso anche le ultime due confezioni.']],
 ['La terrazza','Per riaprire lo chalet posso affidarti tutto il lavoro o dividere la tiratura con la bottega che ha perso il suo banco.',
 ['Dividiamo il lavoro',35,'La bottega ti manda 10 G per ciascuno dei prossimi 5 livelli.','Hanno rimesso in moto il banco. Ti girano parte dei prossimi incassi.'],
 ['Una serie tutta nostra',90,'Un telaio in più nella stampa finale.','La terrazza è piena. Le tue maglie si riconoscono da fondo valle.']],
 ['La grande commessa','La grafica è di una giovane illustratrice. Vuole scegliere fra una quota sulle vendite e un compenso fisso più alto.',
 ['Una quota su ogni capo',35,'Nina ti offre una correzione extra per livello.','Ora ogni maglia porta la sua firma. Nina vuole conoscervi entrambe.'],
 ['Compriamo la licenza',90,'Un telaio in più nella stampa finale.','Con il primo compenso ha comprato una tavoletta da disegno.']],
 ['L’ultima cima','Il club festeggia la centesima salita. Destiniamo la serie alla squadra di soccorso o la mettiamo in vendita per finanziare la prossima spedizione?',
 ['Vestiamo il soccorso',40,'La bandiera del club resta sul tuo laboratorio.','Al tuo laboratorio lasciamo la nostra bandiera. Da oggi sei dei nostri.'],
 ['Finanziamo la spedizione',110,'Un telaio in più nella stampa finale.','Con questa tiratura abbiamo pagato il viaggio. Alla prossima cima!']]
];
const debtNotes=[
 '«Ho visto le maglie delle guide. Avrai una correzione extra in ogni livello del mio ordine.»',
 '«Grazie per la divisa di mia figlia. Ti do un indizio gratuito in ogni livello.»',
 '',
 '«La bottega di Marta ti riconosce 10 G in più a livello per questo ordine.»',
 '«L’illustratrice ci segue in vetta. Hai una correzione extra per ogni livello.»'
];
const committed=b=>C.terms?.[b]===1;
const helped=b=>committed(b)&&C.picks[b]===0;
const extraFrames=['a','a','a','a','i','p'];
function artworkFor(b,q){
 let seq=batches[b][4+q];if(!q)return seq;
 return b===4?seq.replace('m','mi'):b===5?seq.replace('f','fp'):seq+extraFrames[b]
}
function orderFee(b,q){return briefs[b][2+q][1]+(b===2||b===5?55:b===4?80:0)}
function showBrief(){
 let b=L.b,i=L.index,[title,line]=briefs[b],thanks=helped(b-1)&&debtNotes[b-1];
 let offers=[0,1].map(q=>{
  let [answer,fee,impact]=briefs[b][q+2],final=artworkFor(b,q);
  return btn(canvasTag('offer'+q,420)+'<b>'+answer+'</b><strong>+'+orderFee(b,q)+' G</strong><span>'+(q?final.length+' telai alla consegna invece di '+artworkFor(b,0).length+'.':impact)+'</span>','pick:'+q)
 }).join('');
 mount(topBar()+'<div class="pcBrief"><div class="pcStory pcDecision"><small>Ordine '+(b+1)+'/6 · Livelli '+(i+1)+'–'+(i+5)+'</small><h1>'+title+'</h1>'+person(b,line)+(thanks?'<div class="pcEcho">'+thanks+'</div>':'')+'<div class="pcOffers">'+offers+'</div><p>Scegli la tua risposta. Il premio si somma alla paga dei cinque livelli.</p></div></div>','pcTalk');
 for(let k=0;k<2;k++)plot('offer'+k,artworkFor(b,k),true)
}

// A purchased tool turns a puzzle into a finished product for the customer's collection.
const benchType=[-1,1,2,0,3,0,3,2,1,0];
const aidByTool=['','Due travasi extra per le tre stelle.','Un indizio di posa gratuito e una correzione in più.','Un telaio da togliere senza perdere stelle.','Ottavo posto nel vassoio e un indizio gratuito.','Un indizio gratuito sulla stampa.','Una correzione in più nelle patch.','Due correzioni in più negli incastri.','Un indizio gratuito nei travasi.','Due correzioni in più sulle stampe.'];
function precise(i){return has(i)&&state.models[i]===1}
function slots(){return precise(4)?8:7}
function toolsFor(t){return state.owns.filter(i=>i>0&&i<10&&benchType[i]===t)}
function gainFor(t){return toolsFor(t).reduce((sum,i)=>sum+(state.models[i]===2?15:5),0)}
function freeMoves(t){
 return [Number(precise(3))+2*Number(precise(9)),2*Number(precise(1)),Number(precise(2))+2*Number(precise(7)),Number(precise(6))][t]
}
function toolDescription(i){
 let t=benchType[i];
 if(t==null||t<0)return '';
 return 'Quando completi un livello di '+names[t].toLowerCase()+', aggiungi '+['','una shopper','un adesivo','una targhetta da bastone','una patch','una spilla','un magnete','un souvenir in pelle','un gadget','una linea dedicata'][i]+' a Creazioni.'
}
function presentLevel(i,from){
 let t=benchType[i],k=codes.findIndex((kind,index)=>index>=from&&kind===t);
 return k<0?'Al banco e nelle rigiocate':'Dal livello '+(k+1)
}
function ribbon(big=false,canOpen=true,previous=state.cash){
 let i=goal();if(!i)return '<span class="pcFullShop">Laboratorio completo</span>';
 let [title,price]=item(i),gap=price-state.cash;
 let percent=v=>Math.max(0,Math.min(100,v*100/price)).toFixed(1)+'%';
 let ready=gap<=0;
 let label=ready?(i>12?'Assumi':i>9?'Attiva':'Installa')+' · '+price+' G':('Mancano '+gap+' G');
 let value='<span class="goalLabels"><b>'+title+'</b><span>'+label+(canOpen&&ready?' ›':'')+'</span></span><i><em style="--was:'+percent(previous)+';width:'+percent(state.cash)+'"></em></i>';
 let style='pcGrowth'+(ready?' pcReady':'')+(big?' pcWideGoal':'');
 return canOpen?btn(value,'equipment:'+i,style,'aria-label="'+title+' · '+label+'"'):'<div class="'+style+'">'+value+'</div>'
}
function nextPerk(i){
 if(i===13)return 'Un indizio gratuito per ogni livello.';
 if(i===14)return '5 G extra per ogni nuovo livello.';
 if(i>9)return [null,'Un indizio gratuito nelle stampe.','Bersagli più ampi nelle prove al banco.','Una correzione in più in ogni livello.'][i-9];
 return aidByTool[i]
}
function seeTool(i){
 if(!active||!L||!R||i!==goal()||holding||R.failed||won&&L.k!==4)return;
 let [name,cost]=item(i),ready=state.cash>=cost,one=i>=10,title=one?nextPerk(i):toolDescription(i);
 let header='<small>Laboratorio · '+state.cash+' G</small><h2>'+name+'</h2><p>'+title+'</p>';
 let msg=i<10?'<div class="pcToolNote">'+presentLevel(i,total())+' · '+(state.valley.voucher?'sconto di '+state.valley.voucher+' G incluso':'due nuovi lavori al banco')+'</div>':'';
 let purchase=(model,label,info)=>'<button class="store pcBuy" onclick="Route.install('+i+','+model+')"><span>'+cost+' G</span>'+label+'<div>'+info+'</div></button>';
 show('<div class="toolTicket">'+header+msg+
  (!ready?'<p>Ancora <b>'+ (cost-state.cash)+' G</b> per '+name+'.</p>'+(one?'':'<p>Precisione · '+nextPerk(i)+'<br>Serie · 15 G in più per livello di '+names[benchType[i]].toLowerCase()+'.</p>'):
   one?purchase(1,i>12?'Assumi':'Attiva',name):
   purchase(1,'Compra Precisione',nextPerk(i)+' +5 G a ogni nuovo livello di questo tipo.')+purchase(2,'Compra Serie','+15 G a ogni nuovo livello di questo tipo e +35 G al banco.'))+
  '<button class="'+(ready?'plain':'primary')+'" onclick="pop.close()">'+(ready?'Conserva i crediti':'Continua')+'</button></div>')
}
function install(i,model){
 if(!active||!L||!R||!pop.open||!Number.isInteger(i)||i!==goal()||![1,2].includes(model)||won&&L.k!==4)return;
 let [title,cost]=item(i),before=stage();
 if(state.cash<cost)return;
 if(i>12){if(staff(i-13))return;state.team.push(i-13);state.cash-=cost}
 else if(!purchaseTool(i,model))return;
 sound.hit('buy');buzz(14);save();sceneDirty=true;
 if(!won){render();rememberRun()}
 else{
  let el=root.querySelector('.pcTicket .pcGrowth');
  if(el)el.outerHTML='<div class="pcEquipped">✓ '+title+' · Saldo '+state.cash+' G</div>';
  let cash=root.querySelector('.pcCash');if(cash)cash.textContent=state.cash+' G'
 }
 let promotion=stage()>before;
 show('<div class="toolTicket"><small>'+ (promotion?'Nuova sede · ':'')+stages[stage()]+'</small><h2>'+title+(i>12?' è in squadra!':' in funzione!')+'</h2><canvas width="620" height="390" id="pcNewShop"></canvas><p>'+(i<10?presentLevel(i,total())+' · '+toolDescription(i):nextPerk(i))+'</p><button class="primary" onclick="pop.close()">Continua</button></div>');
 diorama($('pcNewShop').getContext('2d'),620,390,stage(),state.owns.filter(k=>k<10));
 const panel=$('pcNewShop');
 setTimeout(()=>{if(pop.open&&panel.isConnected&&pop.contains(panel))pop.close()},promotion?2900:2000)
}
function madeToOrder(){
 let results=[];
 for(let i of toolsFor(L.t)){
  let art=L.t===0?L.layers:artworkFor(L.b,C.picks[L.b]);
  if(!committed(L.b)&&L.t!==0)art=batches[L.b][L.bet?5:4];
  let title=types[i]+' · '+(L.t?cast[L.b][1]:L.title);
  let sample={title,layers:art,tray:art,productType:i,fabric:null,valley:true};
  archive(sample,score());results.push(sample)
 }
 return results
}
function workPreview(id,a){
 let el=$(id);if(!el)return;
 let job=asJob(a);edge(job);sample(el.id||id,job);edge(j)
}

function levelInfo(index){
 let b=Math.floor(index/5),k=index%5,t=codes[index],d=batches[b],bet=C.picks[b]===1;
 let title=k===0?d[0]:k===4?d[3]:['','Tinte','Taglio','Ricamo'][t]+' · '+cast[b][1];
 let layers=k===4?d[bet?5:4]:d[1],rack=k===4?d[6]:d[2];
 if(k===4&&bet&&committed(b)){
  layers=artworkFor(b,1);
  let required=new Set(layers),extras=[...rack].filter(c=>!required.has(c));
  while(extras.length+required.size>9)extras.pop();
  let use=new Set([...required,...extras]);rack=[...new Set(rack+layers)].filter(c=>use.has(c)).join('');
  if(!d[6].includes(extraFrames[b]))rack=rack.slice(-1)+rack.slice(0,-1)
 }
 return {index,b,k,t,title,layers,rack,bet,hard:index===14||index===29,large:index===24}
}

// Additional screen-print separations for the valley, the bike club and the campsite.
ink('v','Tenda','#f5a928',(g,v)=>{
 path(g,'M87 238L146 140H186L252 238Z',v);
 path(g,'M125 238L148 190L175 238Z','#802f31');
 stroke(g,'M143 142L203 238M145 141L183 141L252 238H87L146 140','#ffedb5',5)
});
ink('c','Bici','#142d42',(g,v)=>{
 g.lineCap='round';
 for(let x of [98,203]){
  dot(g,x,199,41,'#fff6df');
  dot(g,x,199,35,v);dot(g,x,199,27,'#f8cb6a')
 }
 stroke(g,'M98 199L125 153H181L144 199H98M144 199L117 137M105 137H128M203 199L171 123H191','#fff6df',16);
 stroke(g,'M98 199L125 153H181L144 199H98M144 199L117 137M105 137H128M203 199L171 123H191',v,9)
});
ink('g','Cabina','#e9462c',(g,v)=>{
 stroke(g,'M10 123L288 41M175 74V107','#193743',7);
 box(g,120,99,112,96,23,'#fdf6e3');box(g,125,104,102,86,19,v);
 box(g,133,116,85,42,10,'#143747');box(g,171,116,8,42,1,v);
 box(g,145,171,60,5,2,'#ffecba')
});
for(let key of 'vcg')inks[key].mask=inks[key].a.getContext('2d').getImageData(0,0,300,300).data;
const stampColors=['#ed6846','#f9b23c','#4faf90','#397eae','#9a7ebc','#ad484a','#28615b','#6abacd'];
const badgeName=['Vetta','Abete','Sole','Luna','Tenda','Gatto','Bici','Cabina'];
const badgePaths=[
 '<path fill="#fff5df" d="M6 48L24 15L33 31L42 20L59 48Z"/><path fill="#204646" d="M6 48L18 26L23 34L29 27L34 36L40 32L45 35L48 31L59 48Z"/>',
 '<path fill="#194b40" d="M32 6L17 27H23L13 39H20L9 51H28V58H36V51H55L44 39H51L41 27H47Z"/><path fill="#fff3cd" d="M32 6L23 19L30 17L35 21L41 19Z"/>',
 '<g stroke="#fff7cf" stroke-width="4" stroke-linecap="round"><path d="M32 5V11M32 53V59M5 32H11M53 32H59M13 13L18 18M46 46L51 51M13 51L18 46M46 18L51 13"/></g><circle cx="32" cy="32" r="15" fill="#ffdb6b"/>',
 '<path fill="#fff3c2" d="M33 8A24 24 0 1 0 56 39Q25 47 33 8Z"/><path fill="#fff" d="M45 10L48 18L56 21L48 24L45 32L42 24L34 21L42 18Z"/>',
 '<path fill="#ffdc80" d="M4 50L26 12H39L61 50Z"/><path fill="#342e43" d="M18 50L26 30L34 50Z"/><path stroke="#b65c39" stroke-width="3" d="M26 12L47 50"/>',
 '<path fill="#172f40" d="M10 12L24 21H40L54 12V37Q53 54 32 54Q11 54 10 37Z"/><path fill="#ffcf40" d="M16 31Q26 29 28 37Q18 38 16 31M48 31Q38 29 36 37Q46 38 48 31M29 40H35L32 44Z"/>',
 '<g fill="none" stroke="#fff3c9" stroke-width="3"><circle cx="16" cy="41" r="11"/><circle cx="48" cy="41" r="11"/><path d="M16 41L25 22H40L32 41H16M32 41L22 15H17H29M48 41L37 10H45"/></g>',
 '<path stroke="#213643" stroke-width="4" d="M4 20L60 5M32 12V23"/><rect x="13" y="21" width="38" height="32" rx="8" fill="#fff3ca"/><path fill="#e24f2e" d="M17 29H30V42H17ZM34 29H47V42H34Z"/>'
];
function badge(i,patch=true){
 let rim=patch?'<circle cx="36" cy="36" r="35.6" fill="#192f28"/><circle cx="36" cy="36" r="32" fill="'+stampColors[i]+'" stroke="#eec280" stroke-width="4"/><circle cx="36" cy="36" r="32.4" fill="none" stroke="#674727" stroke-opacity=".72" stroke-dasharray=".84 1.56" stroke-width="4.4"/><circle cx="36" cy="36" r="32.65" fill="none" stroke="#fff1cd" stroke-dasharray="1.25 1.15" stroke-dashoffset="1.34" stroke-width="3"/><circle cx="36" cy="36" r="29" fill="none" stroke="#613917" stroke-opacity=".35" stroke-width="1"/>':'';
 return '<svg viewBox="0 0 72 72" aria-hidden="true">'+rim+'<g transform="translate(4 4)">'+badgePaths[i]+'</g></svg>'
}
const chip=c=>badge(c.charCodeAt(0)-97);
const canvasTag=(id,size=360)=>'<canvas width="'+size+'" height="'+size+'" id="pc'+id+'"></canvas>';
function plot(id,sequence,shirt=false,color=null){
 let el=$('pc'+id);if(!el)return;
 let g=el.getContext('2d');g.clearRect(0,0,el.width,el.height);
 if(shirt)product(g,0,sequence,'',false,color);
 else g.drawImage(compose(sequence),0,0,el.width,el.height)
}
function pieceIcon(i,r){
 let p=shape(sheet.parts[i],r),w=(Math.max(...p.map(c=>c[0]))+1)*32,h=(Math.max(...p.map(c=>c[1]))+1)*32;
 // Join adjacent cells into a single die-cut silhouette.
 let seam=p.flatMap(([x,y])=>[[1,0],[0,1]].filter(([u,v])=>p.some(([a,b])=>a===x+u&&b===y+v)).map(([u,v])=>'M'+(x*32+16)+' '+(y*32+16)+'l'+u*32+' '+v*32)).join(' ');
 let squares=p.filter(([x,y])=>[[1,0],[1,1],[0,1]].every(([u,v])=>p.some(([a,b])=>a===x+u&&b===y+v)));
 let boxes=(color,stroke)=>p.map(([x,y])=>'<rect x="'+(x*32+2.6)+'" y="'+(y*32+2.6)+'" width="26.8" height="26.8" rx="5" fill="'+color+'" stroke="'+color+'" stroke-width="'+stroke+'"/>').join('')+'<path d="'+seam+'" stroke="'+color+'" stroke-width="'+(26.8+stroke)+'"/>'+squares.map(([x,y])=>'<rect x="'+(x*32+27)+'" y="'+(y*32+27)+'" width="10" height="10" fill="'+color+'"/>').join('');
 let medoid=p.slice().sort((a,b)=>Math.hypot(a[0]*32+16-w/2,a[1]*32+16-h/2)-Math.hypot(b[0]*32+16-w/2,b[1]*32+16-h/2))[0];
 return '<svg viewBox="0 0 '+w+' '+h+'" style="aspect-ratio:'+w+'/'+h+'" aria-hidden="true">'+boxes('#fffbed',5)+boxes(stampColors[i],1)+p.map(([x,y])=>'<circle cx="'+(x*32+16)+'" cy="'+(y*32+16)+'" r="2" fill="#fff5dd" fill-opacity=".29"/>').join('')+'<g transform="translate('+medoid[0]*32+' '+medoid[1]*32+') scale(.5)">'+badgePaths[i]+'</g></svg>'
}
const C=state.valley??={scores:[],picks:[],chain:0,run:null};
const root=$('valley');
let L=null,R=null,sheet=null,sel3=-1,note='',highlight=[],won=false,holding=null,stamp=null,postTimer=0,turnTimer=0,active=false;
const medals=()=>C.scores.reduce((a,b)=>a+b,0);
const total=()=>C.scores.length;
const icon=(key)=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+({
 close:'M6 6L18 18M6 18L18 6',map:'M3 5L9 3L15 6L21 4V19L15 21L9 18L3 20ZM9 3V18M15 6V21',undo:'M9 5L3 11L9 17M3 11H15Q21 11 21 17V19',restart:'M3 11A9 9 0 1 1 5 18M3 4V11H10',hint:'M9 17Q9 15 7 13A7 7 0 1 1 17 13Q15 15 15 17ZM10 21H14',rotate:'M5 8A8 8 0 1 1 4 15M5 2V8H11',audio:'M3 9H7L12 5V19L7 15H3ZM16 9Q19 12 16 15M19 6Q24 12 19 18',home:'M3 11L12 3L21 11V21H3ZM8 21V13H16V21M8 17H16'
 })[key]+'"/></svg>';
function btn(label,action,cl='',attrs=''){
 return '<button class="'+cl+'" data-act="'+action+'" '+attrs+'>'+label+'</button>'
}
function svgBtn(name,key,action=key){return btn(icon(key),action,'pcRound','aria-label="'+name+'"')}
function topBar(map=false){
 return '<div class="pcBar">'+svgBtn('Laboratorio','home','exit')+
 '<div class="pcBrand">PRINT <span>CLUB</span><em>3.2</em></div><b class="pcCash">'+state.cash+' G</b>'+
 svgBtn('Musica ed effetti','audio')+(map?'':svgBtn('Mappa dei livelli','map'))+'</div>'
}
function showPanel(){
 if(busy||state.story!==null)return false;
 pop.close();active=true;root.hidden=false;$('mainGame').inert=true;
 document.body.classList.add('inValley');return true
}
function clearTimers(){
 clearTimeout(postTimer);clearTimeout(turnTimer);holding=null;stamp=null;note='';highlight=[];sel3=-1
}
function exit(){
 clearTimers();active=false;root.hidden=true;root.innerHTML='';$('mainGame').inert=false;document.body.classList.remove('inValley');home()
}
function mount(html,kind){
 root.className='pc '+kind;root.innerHTML=html;root.scrollTop=0
}
function setGarage(){
 if(!studio)return;
 let n=total(),i=Math.min(5,Math.floor(n/5));
 $('who').innerHTML=portrait(i)+'<small>Clienti</small>';
 $('go').textContent=n===30?'Mappa · 30/30':(C.run?'Riprendi · ':'Gioca · ')+(n+1)+'/30';
 $('go').className='primary'+(!n?' beacon':'');
 $('sub').textContent=stages[stage()]+' · ★ '+rep();$('name').textContent=state.labName||'Print Club';
 $('tip').textContent=n===30?'Dolomiti · '+medals()+'/90 ★':cast[i][1]+' · '+(n%5)+'/5';
 $('labActions').innerHTML='<div class="actions"><button onclick="customize()">Personalizza</button><button onclick="Route.guide()" aria-label="Guida">?</button></div><div class="actions"><button onclick="Route.more()">Altri giochi</button><button class="teal" onclick="Route.map()">Mappa</button></div>';
 say(canBuy()?aim()+' · Tocca la barra qui sotto.':n===30?'Sei collezioni consegnate · Rigioca per le stelle':n?'Ordine di '+cast[i][0]+' · consegna fra '+(5-n%5)+(n%5===4?' livello':' livelli'):'Il primo ordine di Ada · 5 livelli di fila')
}
function guide(){
 show('<small>Print Club 3.2</small><h2>Una valle, sei clienti</h2><p>Ogni ordine dura cinque livelli. Scegli la tua offerta, gioca e consegna. Per ogni nuovo livello incassi crediti da spendere nel laboratorio.</p><p>Ogni tre vittorie di fila la paga base raddoppia. Gli indizi extra interrompono la serie. Gli obiettivi a tre stelle sono facoltativi.</p><p>Tocca il nome della macchina sotto il gioco. Puoi comprarla appena hai i crediti. Precisione aiuta nei puzzle, Serie paga di più. Entrambe aggiungono prodotti a Creazioni.</p><button class="primary" onclick="pop.close();Route.next()">Gioca</button><button onclick="handbook()">Guida al banco</button><button onclick="pop.close()">Chiudi</button>')
}
function more(){
 show('<small>Print Club · Laboratorio</small><h2>Altri giochi</h2><p>Qui trovi i lavori al banco e le sfide di stampa. I guadagni valgono anche per il nuovo capitolo.</p><button class="primary" onclick="pop.close();go()">Banco libero · '+doneCount()+'/28</button>'+(doneCount()||total()?sprintButton()+'<button onclick="editor(0)">Crea una maglietta</button><button onclick="board()">Bacheca</button>':'')+'<button onclick="pop.close()">Chiudi</button>')
}
function map(){
 if(!showPanel())return;clearTimers();won=false;L=R=null;
 let n=total(),idx=Math.min(5,Math.floor(n/5));
 let tiles=chapters.map(([name],i)=>{
  let locked=i*5>n;
  return '<div class="pcStop '+(i===idx?'pcCurrent':'')+(locked?' pcLocked':'')+'"><div class="pcCustomer">'+(locked?'<i>?</i>':portrait(i))+'<div><small>'+id2(i+1)+' · '+(locked?'Dopo il livello '+(5*i):cast[i][0]+' / '+cast[i][1])+'</small><b>'+(locked?'Prossima tappa':name)+'</b></div></div><div class="pcNodes">'+[0,1,2,3,4].map(k=>{
   let z=i*5+k,s=C.scores[z];
   return btn((z+1)+'<span>'+(s?stars(s):z===n?'▶':k===4?'◆':'·')+'</span>','open:'+z,(s?'pDone':z===n?'pCurrent':''),'aria-label="Livello '+(z+1)+' · '+names[codes[z]]+(s?' · '+s+' stelle':'')+'" '+(n<z?'disabled':''))
  }).join('')+'</div></div>'
 }).join('');
 let incomplete=C.scores.findIndex(s=>s<3);
 mount(topBar(true)+'<div class="pcScroll" id="pcScroll"><div class="pcLandscape"><small>Capitolo 01 · Dolomiti</small><h1>La via delle cime</h1><b>'+n+' / 30 livelli　 ·　 ★ '+medals()+' / 90</b></div><div class="pcRoute">'+tiles+'</div></div><div class="pcDock">'+(n<30?btn('Gioca il livello '+(n+1)+' →','next','pcMain'):incomplete>=0?btn('Migliora il livello '+(incomplete+1)+' →','open:'+incomplete,'pcMain'):btn('Torna al laboratorio','exit','pcMain'))+'</div>','pcMap');
 let el=root.querySelector('.pcCurrent');if(n>=10&&el)$('pcScroll').scrollTop=el.offsetTop-46
}
function next(){if(total()>=30)return map();openLevel(total())}
function openLevel(i){
 if(!Number.isInteger(i)||i<0||i>total()||i>=30||!showPanel())return;
 clearTimers();won=false;L=levelInfo(i);R=null;
 if(C.picks[L.b]==null)return showBrief();
 sheet=L.t===2?makeSheet(sheetLayouts[L.b],L.b>=2):null;
 R=i===total()&&C.run?.index===i?C.run:createRun();
 if(L.t===3&&R.failed&&R.s.bar.length<slots())R.failed=false;
 rememberRun();render();root.querySelector('.pcWork')?.classList.add('pcUnfold')
}
function createRun(){
 let initial=[()=>'',()=>sortLayouts[L.b].slice(),()=>sheet.parts.map(()=>null),()=>({piles:patchLayouts[L.b].slice(),bar:''})][L.t]();
 return {index:L.index,s:initial,hist:[],undo:0,help:0,twists:sheet?sheet.parts.map(()=>0):[],par:L.t===1?sortPlan(initial).length:0,failed:false}
}
function rememberRun(){
 if(L.index===total()){C.run=R;save()}
}
function choose(k){
 if(!L||C.picks[L.b]!=null)return;
 if(k!==0&&k!==1)return;
 C.picks[L.b]=k;C.terms??=[];C.terms[L.b]=1;save();openLevel(L.index)
}
function allowance(){
 return [0,2,2,0][L.t]+Number(has(12))+freeMoves(L.t)+Number((L.b===1||L.b===5)&&helped(L.b-1))
}
function effort(){return R.undo+(L.t===1?Math.max(0,R.hist.length-R.par):0)}
function freeClues(){
 return Number(staff(0))+Number(has(10)&&L.t===0)+Number(precise([5,8,2,4][L.t]))+Number(L.b===2&&helped(1))
}
function hintPenalty(){return Math.max(0,R.help-freeClues())}
function score(){
 return Math.max(1,3-hintPenalty()-Math.ceil(Math.max(0,effort()-allowance())/2))
}
function commit(s,fx){
 if(won||R.failed)return;
 R.hist.push(R.s);R.s=s;sel3=-1;note='';highlight=[];sound.hit(fx);buzz(6);
 let ok=L.t===0?s.length===L.layers.length&&matches(s,L.layers):L.t===1?sorted(s):L.t===2?s.every(Boolean):s.piles.every(p=>!p)&&!s.bar;
 if(ok){note=['Stampa riuscita!','Colori pronti!','Foglio completo!','Terne completate!'][L.t];render();return finish()}
 if(L.t===0&&s.length===L.layers.length)note='Le stampe sono diverse. Annulla l’ultimo strato.';
 if(L.t===1&&!s.some((x,i)=>x&&s.some((y,j)=>i!==j&&(y||x!==x[0].repeat(x.length))&&pour(s,i,j))))note='Nessun travaso utile. Annulla la mossa.';
 if(L.t===3&&s.bar.length===slots()){R.failed=true;if(L.index===total())C.chain=0;buzz(28)}
 rememberRun();render()
}
function back(){
 if(!R.hist.length||won)return;
 R.s=R.hist.pop();R.undo++;R.failed=false;sel3=-1;highlight=[];note='';stamp=null;sound.hit('tap');rememberRun();render()
}
function restart(){
 if(won||!R)return;clearTimers();R=createRun();rememberRun();render()
}
function finish(){
 if(won)return;won=true;let n=L.index,fresh=n===total(),points=score(),reward=0,delivery=0,bonus=0,doubled=false;
 let previous=state.cash;
 let old=C.scores[n]||0;C.scores[n]=Math.max(old,points);
 if(fresh){
  C.run=null;C.chain=hintPenalty()===0?C.chain+1:0;doubled=C.chain>0&&C.chain%3===0;
  let referral=L.b===4&&helped(3)?10:0;
  bonus=(staff(1)?5:0)+gainFor(L.t)+referral;
  reward=(24+4*points+L.b*4)*(doubled?2:1)+bonus;
  if(L.k===4){
   delivery=committed(L.b)?orderFee(L.b,Number(L.bet)):(L.bet?(points===3?90:10):45)+(L.hard?55:L.large?80:0);
   if(L.b===2&&helped(2)){
    if(order.some(i=>i>0&&i<10&&!has(i)))C.voucher=65;
    else delivery+=65
   }
   if(L.b===5&&helped(5)&&!state.keeps.includes('flag'))state.keeps.push('flag')
  }
  reward+=delivery;state.cash+=reward
 }
 if(L.t===0){
  let a={title:L.title,layers:L.layers,tray:L.layers,fabric:'#fff6df',valley:true};
  archive(a,points)
 }
 let products=madeToOrder();
 save();sound.hit('win');buzz(15);
 let bank=root.querySelector('.pcCash');if(bank)bank.textContent=state.cash+' G';
 let memo={n,fresh,points,reward,delivery,doubled,previous,products,bonus};
 postTimer=setTimeout(()=>celebrate(memo),restful()?210:[850,740,750,850][L.t])
}
function restful(){return !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches}
function celebrate(m){
 if(!L||L.index!==m.n||!active||!won)return;
 let last=L.k===4,end=m.n===29,i=L.b;
 let sub=m.fresh?('+'+m.reward+' G'+(m.doubled?' · Paga base ×2':'')+(m.delivery?' · di cui '+m.delivery+' per la consegna':'') ):'Miglior risultato · '+stars(C.scores[m.n]);
 let label=L.t===0?'Stampa riuscita!':L.t===1?'Colori pronti!':L.t===2?'Taglio perfetto!':'Set completi!';
 let goods=m.products||[],piece=goods[0],earned=(last&&m.fresh&&committed(i))?briefs[i][2+Number(L.bet)][3]:chapters[i][4];
 if(last&&m.fresh&&i===2&&helped(2)&&!C.voucher)earned='Ho venduto i ritagli. Ho incluso i 65 G nella consegna.';
 let itemArt=!last&&piece&&L.t!==0?canvasTag('souvenir',420):'';
 let growth=m.fresh?ribbon(true,last,m.previous):'';
 let received=m.fresh&&m.n%10===9?'<small>Un regalo ti aspetta in laboratorio</small>':'';
 let result='<div class="pcWin" role="status"><div class="pcTicket">'+(last&&m.fresh?'<div class="pcDelivered">'+portrait(i)+canvasTag('done',420)+'</div><small>'+cast[i][0]+' · '+cast[i][1]+'</small>':L.t===0?canvasTag('done',420):itemArt)+'<div class="pcStars" aria-label="'+m.points+' stelle">'+[1,2,3].map(n=>'<i class="'+(n<=m.points?'goldStar':'')+'">'+(n<=m.points?'★':'☆')+'</i>').join('')+'</div><h2>'+(m.fresh&&last?(end?'La vetta è tua!':'Ordine consegnato!'):label)+'</h2>'+
 (last&&m.fresh?'<p>«'+earned+'»</p>':'')+
 '<b>'+sub+'</b>'+(piece?'<span class="pcGoods">'+goods.map(a=>types[a.productType]).join(' · ')+' in Creazioni</span>':'')+
 (end&&m.fresh?'<p>30 livelli completati · '+medals()+'/90 ★</p>':'')+received+growth+
 (last||!m.fresh?btn(!m.fresh||end?'Mappa dei livelli':'Continua con '+cast[i+1][0]+' →',!m.fresh||end?'map':'next','pcMain'):btn('Tocca per continuare','continue','pcForward'))+'</div></div>';
 root.insertAdjacentHTML('beforeend',result);if(L.t===0)plot('done',L.layers,true);else if(piece)workPreview('pcsouvenir',piece);
 if(!last&&m.fresh){
  let curtain=root.querySelector('.pcWin');
  if(curtain?.dataset)curtain.dataset.act='continue';
  postTimer=setTimeout(()=>{if(!L||!won||!active)return;
   if(!restful())curtain?.classList.add('pcFadeAway');
   turnTimer=setTimeout(next,restful()?0:320)
  },L.t===0?2590:2160)
 }
}

// Animate just the affected item. Input and the saved board are never held up by an effect.
function moveArt(el,frames,duration,delay=0){
 if(restful()||!el?.animate)return;
 return el.animate(frames,{duration,delay,easing:'cubic-bezier(.22,.69,.25,1)',fill:'backwards'})
}
function landPiece(i){
 let el=root.querySelector('[data-glue="'+i+'"]');
 moveArt(el,[{opacity:.55,transform:'translateY(-7px) scale(1.05) rotate(-2deg)',filter:'drop-shadow(0 6px 6px #633f215a)'},{opacity:1,transform:'scale(.985)',offset:.74},{transform:'scale(1)'}],460)
}
function inkFlow(from,to,n,c){
 if(restful())return;
 let jars=root.querySelectorAll('.pcGlass'),src=jars[from],dst=jars[to];
 if(!src?.animate||!dst)return;
 let a=src.getBoundingClientRect(),b=dst.getBoundingClientRect(),dx=a.x-b.x,dy=a.y-b.y;
 let srcSide=dx<0?1:-1,level=R.s[to].length;
 let originX=a.left+a.width*(srcSide===1?.7:.3),originY=a.top+2;
 let landingX=b.left+b.width*.5,landingY=b.top+b.height*(1-level*.25)+9;
 let lift=Math.min(46,Math.abs(dx)*.17+24),distX=originX-landingX,distY=originY-landingY;
 let color=jarColors[c];
 moveArt(src,[{transform:'translateY(-9px) rotate(0)'},{transform:'translateY(-13px) rotate('+srcSide*9+'deg)',offset:.34},{transform:'none'}],465);
 let drop=document.createElement('span');drop.className='pcDrip';drop.style.cssText='left:'+landingX+'px;top:'+landingY+'px;background:'+color;root.appendChild(drop);
 let frames=Array.from({length:13},(_,i)=>{
  let t=i/12,fall=1-t,sz=(i===0||i===12)?.32:1;
  return {transform:'translate('+distX*fall+'px,'+(distY*fall-4*lift*t*fall)+'px) scale('+sz+')',opacity:i===12?0:1}
 });
 let anim=moveArt(drop,frames,460);
 if(anim)anim.onfinish=()=>drop.remove();else drop.remove();
 for(let i=0;i<n;i++)moveArt(dst.children[level-n+i],[{transform:'scaleY(.04)',opacity:.15},{transform:'scaleY(1.04)',opacity:1,offset:.78},{transform:'scaleY(1)'}],360,175+i*48);
 moveArt(dst,[{transform:'scaleY(1)'},{transform:'scaleY(.974)',offset:.62},{transform:'scaleY(1)'}],450,160)
}
function stitchToTray(i,old,letter){
 let pile=root.querySelectorAll('.pcPile')[i],slots=root.querySelectorAll('.pcBox span');
 if(restful()||!pile?.animate||!slots.length)return;
 let match=R.s.bar.length<old.length,idx=match?old.indexOf(letter):R.s.bar.lastIndexOf(letter);
 let dest=slots[idx],a=pile.getBoundingClientRect(),b=dest.getBoundingClientRect();
 let dx=a.left+a.width/2-b.left-b.width/2,dy=a.top+a.height/2-b.top-b.height/2;
 let swatch=document.createElement('div');swatch.className='pcFlying';swatch.innerHTML=chip(letter);
 swatch.style.cssText='left:'+b.left+'px;top:'+b.top+'px;width:'+b.width+'px';root.appendChild(swatch);
 let anim=moveArt(swatch,[{transform:'translate('+dx+'px,'+dy+'px) scale('+a.width/b.width*.9+') rotate(-8deg)'},{transform:'translate('+(dx*.58)+'px,'+(dy*.69-16)+'px) scale(1.6) rotate(7deg)',offset:.35},{transform:'translate(0,0) scale(1)'}],445);
 if(anim)anim.onfinish=()=>swatch.remove();
 if(!match)moveArt(dest.querySelector('svg'),[{opacity:0},{opacity:1}],85,380);
 else{
  for(let x=0;x<3;x++){
   let f=document.createElement('div');f.className='pcFlying';f.innerHTML=chip(letter);
   f.style.cssText='left:'+(b.left+(x-1)*11)+'px;top:'+b.top+'px;width:'+b.width+'px';root.appendChild(f);
   let fade=moveArt(f,[{transform:'scale(.25)',opacity:0},{transform:'translateY(-10px) scale(1.15)',opacity:1,offset:.35},{transform:'translate('+(x-1)*23+'px,-48px) rotate('+(x-1)*18+'deg) scale(.8)',opacity:0}],440,320);
   if(fade)fade.onfinish=()=>f.remove()
  }
 }
 moveArt(pile.querySelector('.pcTop'),[{transform:'translateY(-13%) scale(.94)'},{transform:'translateY(8%) scale(1)'}],390)
}
const jarColors={a:'#e55435',b:'#1e708a',c:'#f9ba32',d:'#459b61',e:'#915c9c',f:'#2c3457'};
const jarGlyph={a:'●',b:'≈',c:'✦',d:'▲',e:'◆',f:'☾'};
const jarName={a:'Rosso',b:'Blu',c:'Giallo',d:'Verde',e:'Viola',f:'Notte'};
function status(txt,bad=false){
 note=txt;let el=$('pcTip');if(el){el.textContent=txt;el.classList.toggle('pcWarn',bad)}
}
function promptText(){
 if(L.t===0)return R.s.length===L.layers.length?'Annulla uno strato e confronta le immagini.':'Tocca i telai dal fondo ai dettagli. Copia il campione.';
 if(L.t===1)return sel3<0?'Un colore per barattolo. Tocca prima quello da versare.':'Scegli un barattolo vuoto o con lo stesso colore in cima.';
 if(L.t===2)return sel3<0?'Trascina tutti gli adesivi sul foglio.'+(sheet.rotation?' Due tocchi per ruotarli.':' Oppure tocca un pezzo e poi il foglio.'):'Tocca una casella per posarlo.'+(sheet.rotation?' Ritocca l’adesivo per ruotarlo.':'');
 return 'Forma terne di patch uguali.'+(slots()===8?' La ricamatrice ti dà un ottavo posto.':' Hai solo sette posti sul vassoio.')
}
function meterLine(){
 let t=L.t,s=R.s,bar='';
 if(!t)bar=s.length+' / '+L.layers.length+' telai';
 if(t===1)bar=R.hist.length+(R.hist.length===1?' travaso':' travasi')+' · minimo '+R.par;
 if(t===2)bar=s.filter(Boolean).length+' / '+s.length+' adesivi';
 if(t===3)bar=(patchLayouts[L.b].join('').length-s.piles.join('').length-s.bar.length)/3+' / '+(patchLayouts[L.b].join('').length/3)+' terne';
 return bar
}
function flagged(id){return highlight.includes(id)?' pcHinted':''}
function rackView(){
 let items=[...L.rack].map((id,i)=>{
  let at=R.s.indexOf(id);
  return btn(canvasTag('ink'+i,200)+'<span>'+inks[id].name+'</span>'+(at<0?'':'<b>'+(at+1)+'</b>'),'ink:'+id,'pcFrame'+('iurow'.includes(id)?' pcPale':'')+(at>=0?' printed':'')+flagged(id),at>=0||R.s.length===L.layers.length?'disabled':'')
 }).join('');
 let slots=Array.from(L.layers,(_,i)=>'<span class="'+(R.s[i]?('iurow'.includes(R.s[i])?'pcFull pcPale':'pcFull'):'')+'">'+(R.s[i]?canvasTag('slot'+i,100):i+1)+'</span>').join('');
 return '<div class="pcProof"><div><small>Campione</small><div class="pcSample">'+canvasTag('goal')+'</div></div><div class="pcActual"><small>La tua stampa</small><div class="pcPrintArea">'+canvasTag('proof')+(stamp?'<div class="pcReveal">'+canvasTag('newInk')+'</div><div class="pcPass" style="--pcInk:'+inks[stamp].v+'"></div>':'')+'</div></div></div><div class="pcSlots">'+slots+'</div><div class="pcFrames" style="--cols:'+Math.ceil(L.rack.length/2)+'">'+items+'</div>'
}
function jarView(){
 return '<div class="pcJars" style="--per:'+Math.ceil(R.s.length/2)+'">'+R.s.map((s,i)=>{
  let ok=s.length===4&&s===s[0].repeat(4);
  return btn('<div class="pcGlass">'+[...s].map(c=>'<div style="background:'+jarColors[c]+'">'+jarGlyph[c]+'</div>').join('')+'</div><b>'+(ok?'✓':i+1)+'</b>','jar:'+i,'pcJar'+(i===sel3?' pcPour':'')+(ok?' pcSealed':'')+flagged(i),'aria-label="Barattolo '+(i+1)+(s?' · dall’alto '+[...s].reverse().map(c=>jarName[c]).join(', '):' vuoto')+'"')
 }).join('')+'</div>'
}
function patchView(){
 let content=R.s.piles.map((p,i)=>{
  let top=p.slice(-1),more=p.slice(-2,-1);
  return btn((more?'<span class="pcUnder">'+chip(more)+'</span>':'')+(top?'<span class="pcTop">'+chip(top)+'</span><b>'+p.length+'</b>':''),
   'take:'+i,'pcPile'+flagged(i),top?'aria-label="Pila '+(i+1)+' · '+badgeName[top.charCodeAt(0)-97]+' · '+p.length+' rimaste"':'disabled')
 }).join('');
 return '<div class="pcPiles" style="--per:'+(R.s.piles.length>6?4:3)+'">'+content+'</div><div class="pcBox'+(slots()===8?' pcEight':'')+'">'+Array.from({length:slots()},(_,i)=>'<span>'+(R.s.bar[i]?chip(R.s.bar[i]):'')+'</span>').join('')+'</div>'
}
function sheetView(){
 let grid=Array.from({length:sheet.w*sheet.h},(_,i)=>btn(sheet.holes.includes(i)?'×':'','cell:'+i,(sheet.holes.includes(i)?'pcHole':'')+flagged('c'+i),'aria-label="Riga '+(1+Math.floor(i/sheet.w))+' colonna '+(i%sheet.w+1)+'"')).join('');
 let laid=R.s.map((q,i)=>{
  if(!q)return '';
  let p=shape(sheet.parts[i],q.r),w=Math.max(...p.map(c=>c[0]))+1,h=Math.max(...p.map(c=>c[1]))+1;
  return '<div class="pcGlued" data-glue="'+i+'" style="top:'+100*q.y/sheet.h+'%;left:'+100*q.x/sheet.w+'%;width:'+100*w/sheet.w+'%;height:'+100*h/sheet.h+'%">'+pieceIcon(i,q.r)+'</div>'
 }).join('');
 let bench=R.s.map((q,i)=>btn(q?'✓':pieceIcon(i,R.twists[i]),'piece:'+i,'pcPiece'+(sel3===i?' pcSelect':'')+flagged(i),'aria-label="Adesivo '+badgeName[i]+'" '+(q?'disabled':''))).join('');
 return '<div class="pcBoard" id="pcBoard" style="--w:'+sheet.w+';--h:'+sheet.h+'">'+grid+laid+'</div><div class="pcPieces '+(sheet.parts.length>5?'pcDouble':'')+'" style="--per:'+(sheet.parts.length>5?Math.ceil(sheet.parts.length/2):sheet.parts.length)+'">'+bench+'</div>'
}
function render(){
 let counter=score(),content=[rackView,jarView,sheetView,patchView][L.t](),n=L.index+1;
 let segs=Array.from({length:5},(_,k)=>'<i class="'+(k<L.k?'passed':k===L.k?'on':'')+'"></i>').join('');
 let trail='<div class="pcHead">'+portrait(L.b)+'<div><small>'+cast[L.b][0]+' · '+cast[L.b][1]+'</small><b>'+names[L.t]+'</b></div><div class="pcStage"><small>Livello '+id2(n)+' / 30</small><div>'+segs+'</div></div></div>';
 let title=L.k===4&&committed(L.b)?(L.large?'Maxi ordine':L.hard?'Difficile':'Consegna')+' · '+orderFee(L.b,Number(L.bet))+' G':L.hard?'Difficile · +55 G':L.large?'Maxi ordine · +80 G':L.k===4?'Consegna':L.t===0?L.title:'Prova '+(L.k+1)+'/5';
 let extra=gainFor(L.t)+(L.b===4&&helped(3)?10:0);
 if(extra&&L.index===total()&&L.k!==4)title=(gainFor(L.t)?types[toolsFor(L.t)[0]]:'Bottega')+' · +'+extra+' G';
 mount(topBar()+trail+'<div class="pcTable"><div class="pcLine"><span>'+title+'</span><b>'+meterLine()+'</b></div><div class="pcWork pcType'+L.t+'">'+content+'</div><div class="pcResult">'+btn(stars(counter),'rules','pcScore','aria-label="Punteggio e regole"')+ribbon()+'<span class="pcRun">'+(L.index<total()?'Riprova':(C.chain%3===2&&R.help===0?'Paga ×2':'Serie '+(C.chain%3)+'/3'))+'</span></div></div>'+
 '<div class="pcAdvice" aria-live="polite" id="pcTip">'+(note||promptText())+'</div>'+
 '<div class="pcActions">'+btn(icon('undo')+'Annulla','back','',''+(!R.hist.length?'disabled':''))+btn(icon('restart')+'Riprova','reset')+btn(icon('hint')+'Indizio'+(R.help<freeClues()?' gratis':score()>1?' −1★':''),'hint','pcYellow')+'</div>'+
 (R.failed?'<div class="pcWin"><div class="pcTicket"><h2>Vassoio pieno</h2><p>Hai occupato tutti i posti. Riprova o annulla l’ultima mossa.</p>'+btn('Riprova subito','reset','pcMain')+btn('Annulla la mossa','back','pcPlain')+btn('Mappa','map','pcPlain')+'</div></div>':''),'pcLevel');
 if(L.t===0){
  plot('goal',L.layers);plot('proof',stamp?R.s.slice(0,-1):R.s);if(stamp){plot('newInk',stamp);$('pcslot'+(R.s.length-1))?.classList.add('justSet')}
  [...L.rack].forEach((id,i)=>plot('ink'+i,id));[...R.s].forEach((id,i)=>plot('slot'+i,id));
  stamp=null
 }
}
function selectFrame(id){
 if(!L.rack.includes(id)||R.s.includes(id)||R.s.length>=L.layers.length)return;
 stamp=id;commit(R.s+id,'ink')
}
function jar(i){
 highlight=[];note='';
 if(sel3===i){sel3=-1;return render()}
 if(sel3<0){
  if(!R.s[i])return status('Prima scegli il barattolo da versare.');
  sel3=i;render();moveArt(root.querySelector('.pcPour'),[{transform:'translateY(0)'},{transform:'translateY(-9px)'}],285);return
 }
 let a=pour(R.s,sel3,i);
 if(!a){sel3=R.s[i]?i:-1;note='Puoi versare solo nel vuoto o sullo stesso colore.';return render()}
 let src=sel3,n=a[i].length-R.s[i].length;
 commit(a,'drop');inkFlow(src,i,n,a[i].slice(-1))
}
function take(i){
 let s=patchPick(R.s,i);if(!s)return;
 let old=R.s.bar,letter=R.s.piles[i].slice(-1);
 commit(s,s.bar.length<old.length?'gift':'sew');stitchToTray(i,old,letter)
}
function selectPiece(i){
 if(R.s[i])return;
 note='';highlight=[];
 if(sel3===i&&sheet.rotation)R.twists[i]=(R.twists[i]+1)%4;
 sel3=i;rememberRun();render()
}
function place(i,z){
 let s=R.s.slice();s[i]=z;commit(s,'cut');landPiece(i)
}
function cell(k){
 let old=R.s.findIndex(p=>p?.cells.includes(k));
 if(old>=0){
  let a=R.s.slice();a[old]=null;R.undo++;commit(a,'tap');sel3=old;render();return
 }
 let i=sel3;if(i<0)return status('Tocca prima uno degli adesivi qui sotto.');
 let choices=[],r=R.twists[i];
 for(let [dx,dy] of shape(sheet.parts[i],r)){
  let z=fitting(sheet,R.s,i,k%sheet.w-dx,Math.floor(k/sheet.w)-dy,r);
  if(z)choices.push(z)
 }
 if(!choices.length)return status('Qui non entra. '+(sheet.rotation?'Prova a ruotarlo.':'Prova un’altra posizione.'),true);
 let guide=choices.find(z=>z.cells.every(c=>highlight.includes('c'+c)));if(guide)return place(i,guide);
 if(choices.length>1){
  let distance=q=>q.cells.reduce((s,n)=>s+(n%sheet.w-k%sheet.w)**2+(Math.floor(n/sheet.w)-Math.floor(k/sheet.w))**2,0);
  choices.sort((a,b)=>distance(a)-distance(b))
 }
 place(i,choices[0])
}
function hint(){
 if(R.failed||won)return;
 let undoMsg='Da qui non si chiude. Annulla una mossa e riprova.';
 highlight=[];sel3=-1;R.help++;
 if(L.t===0){
  let i=0;while(i<R.s.length&&R.s[i]===L.layers[i])i++;
  if(i<R.s.length)note='Per la sequenza suggerita torna a '+i+' telai.';
  else{highlight=[L.layers[i]];note='Prossimo telaio · '+inks[L.layers[i]].name}
 }
 if(L.t===1){
  let a=sortPlan(R.s)?.[0];
  if(a){sel3=a[0];highlight=[a[1]];note='Versa dal '+(a[0]+1)+' al '+(a[1]+1)+'.'}
  else note=undoMsg
 }
 if(L.t===2){
  let p=fitPlan(sheet,R.s)[0]?.[0];
  if(p){sel3=p.i;R.twists[p.i]=p.r;highlight=[p.i,...p.cells.map(c=>'c'+c)];note='Sistema l’adesivo nelle caselle dorate.'}
  else note=undoMsg
 }
 if(L.t===3){
  let a=patchPlan(R.s);if(a){highlight=[a[0]];note='Prendi la patch evidenziata.'}
  else note='Prova ad annullare una mossa per aprire un’altra strada.'
 }
 rememberRun();render()
}
function rules(){
 let n=allowance(),msg=[
 'Tocca i telai nell’ordine che ricrea il campione. Una stampa copre quella precedente.',
 'Tocca il barattolo di partenza e poi quello di arrivo. Si sposta tutto il colore che ci sta. Ogni colore deve finire in un solo barattolo.',
 'Trascina un adesivo sul foglio o tocca un pezzo e poi una casella. Tocca un pezzo già posato per staccarlo.'+(sheet?.rotation?' Tocca due volte un pezzo libero per girarlo.':''),
 'Completa le terne prima di esaurire i posti. Sotto ogni patch puoi intravedere la successiva.'
 ][L.t];
 show('<small>Livello '+(L.index+1)+'</small><h2>'+names[L.t]+'</h2><p>'+msg+'</p><p>Per tre stelle hai '+n+' correzioni gratuite.'+(L.t===1?' Ogni travaso oltre il minimo di '+R.par+' conta come correzione.':'')+' Gli indizi extra costano una stella.</p><p>Ogni tre vittorie di fila la paga base raddoppia. Gli indizi gratuiti mantengono la serie.</p><button class="primary" onclick="pop.close()">Continua</button>')
}
function act(action){
 if(action==='continue'&&won&&L&&R&&L.index===total()-1&&L.k!==4){clearTimers();return next()}
 let [key,idx]=action.split(':'),i=Number(idx);
 if(key==='equipment')return seeTool(i);
 if(key==='exit')return exit();
 if(key==='map')return map();
 if(key==='audio')return sound.settings();
 if(key==='next')return next();
 if(key==='open')return openLevel(i);
 if(key==='pick')return choose(i);
 if(!L||!R||won||holding)return;
 if(key==='ink')selectFrame(idx);
 else if(key==='jar')jar(i);
 else if(key==='take')take(i);
 else if(key==='piece')selectPiece(i);
 else if(key==='cell')cell(i);
 else if(key==='back')back();
 else if(key==='reset')restart();
 else if(key==='hint')hint();
 else if(key==='rules')rules()
}
root.addEventListener('click',e=>{
 let button=e.target.closest('[data-act]');
 if(!button||button.disabled)return;
 act(button.dataset.act)
});

// Touch and mouse move the entire piece. Keep the end point visible above the fingertip.
root.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||won||L?.t!==2||!R)return;
 let piece=e.target.closest('button.pcPiece');if(!piece||piece.disabled)return;
 let i=Number(piece.dataset.act.split(':')[1]);
 holding={i,x:e.clientX,y:e.clientY,id:e.pointerId,el:piece,touch:e.pointerType==='touch'};
 piece.setPointerCapture?.(e.pointerId)
});
function dragPiece(e){
 let h=holding;if(!h||e.pointerId!==h.id)return;
 let dx=e.clientX-h.x,dy=e.clientY-h.y;
 if(!h.ghost&&Math.hypot(dx,dy)<7)return;
 const b=$('pcBoard'),rect=b.getBoundingClientRect(),unit=rect.width/sheet.w,r=R.twists[h.i];
 let p=shape(sheet.parts[h.i],r),w=(Math.max(...p.map(a=>a[0]))+1)*unit,height=(Math.max(...p.map(a=>a[1]))+1)*unit;
 if(!h.ghost){
  h.ghost=document.createElement('div');h.ghost.className='pcGhost';h.ghost.innerHTML=pieceIcon(h.i,r);root.appendChild(h.ghost);h.el.classList.add('pcSelect')
 }
 let X=e.clientX-w/2,Y=e.clientY-height/2-(h.touch?Math.min(50,height/2):0);
 Object.assign(h.ghost.style,{width:w+'px',height:height+'px',left:X+'px',top:Y+'px'});
 let x=(X-rect.left)/unit,y=(Y-rect.top)/unit,best=1.02;h.drop=null;
 for(let a=Math.floor(x)-1;a<=Math.ceil(x)+1;a++)for(let d=Math.floor(y)-1;d<=Math.ceil(y)+1;d++){
  let dist=Math.hypot(a-x,d-y);if(dist>=best)continue;
  let z=fitting(sheet,R.s,h.i,a,d,r);if(z){h.drop=z;best=dist}
 }
 for(let [i,el] of [...b.querySelectorAll('button')].entries())el.classList.toggle('pcLanding',!!h.drop?.cells.includes(i))
}
root.addEventListener('pointermove',dragPiece);
root.addEventListener('pointerup',e=>{
 let h=holding;if(!h||h.id!==e.pointerId)return;dragPiece(e);holding=null;
 if(!h.ghost)return;
 if(h.drop)place(h.i,h.drop);
 else{sel3=h.i;note='Sposta l’adesivo finché le caselle si illuminano.';render()}
});
root.addEventListener('pointercancel',e=>{if(holding?.id===e.pointerId){holding=null;render()}});
return {install,toolDescription,nextPerk,gift:i=>badge([6,3,0][i-8]).replace('<svg','<svg class="tile"'),next,map,more,guide,active:()=>active,setGarage,total,medals}
})();
