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
 [tr('Alba al rifugio'),tr('Riapriamo il rifugio. Vorrei regalare qualcosa a chi ha liberato il sentiero dalla neve.'),tr('Una maglia per le guide'),tr('Una serie sulla neve'),tr('Le indossiamo domani, alle sei in punto.')],
 [tr('Il giro del lago'),tr('Al giro di domenica c’è chi pedala per la prima volta. Voglio farli sentire della squadra.'),tr('La divisa di tutti'),tr('Una maglia per il podio'),tr('Le consegno alla partenza. Qui si aspetta anche chi va piano.')],
 [tr('Notti in tenda'),tr('Al campeggio hanno spento le luci per vedere le stelle. Ci è piaciuto tanto che lo rifacciamo.'),tr('Una serie per gli ospiti'),tr('Una stampa al chiaro di luna'),tr('Il prossimo raduno lo facciamo sotto le stelle.')],
 [tr('La terrazza'),tr('Venerdì apro la terrazza dello chalet. Ho cinque tavoli e una vista da far girare la testa.'),tr('Una linea per lo staff'),tr('Una serie per la prima sera'),tr('Stasera le mettiamo tutte. Anche il cuoco ne vuole una.')],
 [tr('La grande commessa'),tr('Gli altri negozi hanno visto la mia vetrina. Ora vogliono una collezione per tutta la valle!'),tr('Vestiamo la valle'),tr('Una collezione numerata'),tr('Avevo tenuto una maglia per me. Venduta anche quella.')],
 [tr('L’ultima cima'),tr('Questa volta arriviamo in vetta insieme. A chi ha aperto il sentiero vorrei lasciare un ricordo.'),tr('Una stampa per la cordata'),tr('L’edizione della vetta'),tr('Guarda quanti siamo partiti da quel piccolo garage.')]
];
const sortLayouts=[["acbd","dbcb","aacd","adbc","",""],["bdca","dabd","acbc","dcab","",""],["adba","bceb","eccd","dcab","aeed","",""],["eeba","cbcd","dacd","bead","cbae","",""],["ecba","edab","deae","cabc","dcdb","",""],["edbf","cffc","ceda","afaa","ebcd","bedb","",""]];
const sheetLayouts=[["BCCC","BBAC","BBAA","DDDA"],["EEDDD","ECCAD","BBCAA","BBCAA"],["BAACC","BBACC","BEAAD","EEDDD"],["AACCB","FA#CB","FACCB","FEDDB","EEEDD"],["EEEBGG","FEBBBG","FF#BCC","DFDAAC","DDDAAC"],["DG#HHH","DGGCCC","DGA#CB","DFAACB","FFAEBB","FEEE#B"]];
const patchLayouts=[["dea","cac","adb","bde","bec"],["dcb","ebd","bad","efe","acf","acf"],["gce","ade","bga","abe","bcf","fdc","fdg"],["ccdfdg","bbaabe","efaeag","gdecea","dfbgdb","bfgcca","egfdcf"],["gedebh","bfdabh","aefchg","decgbg","baeagc","dhedfd","abhchc","ffgfac"],["edagdeba","hhcdbfgh","effcdcce","affgegac","dhbdaghb","gbbfaech"]];
const names=[tr('Stampa'),tr('Inchiostri'),tr('Adesivi'),'Patch'];
const batches=[
 [tr('Sole alto'),'srmif','dmfrlkusi',tr('Creste di luce'),'omif','bmif','msfoidb'],
 [tr('Lago vivo'),'bmlw','mbqwlso',tr('Sulle ruote'),'odlwc','smlwc','lcdwsobm'],
 [tr('Fuoco al campo'),'nupv','pvnudmb',tr('Cielo aperto'),'numifv','orumfv','nvofiurmp'],
 [tr('Riva sud'),'beqht','hbeotqkl',tr('Terrazza'),'srdlf','nudlp','sulndprfm'],
 [tr('Corsa a valle'),'omilc','cmlosdfi',tr('In funivia'),'brmfg','numfg','gmurfbndp'],
 [tr('Prima traccia'),'ormifa','mnafirosp',tr('La vetta'),'srmifga','numifga','giuframns']
];

const sequence=['01230','02130','03120','01320','02310','03210','41520','53410','24350','35140','42510','35420','54210','43510','32540','15420','53420','45130'];
const codes=sequence.join('').split('').map(Number);
const id2=(n)=>String(n).padStart(2,'0');
// The quoted consequence always uses the same numbers as settlement.
// Previously accepted offers keep their original art and payout.
const briefs=[
 [tr('Alba al rifugio'),tr('I ragazzi hanno riaperto il sentiero a mani nude. Gli facciamo delle magliette? O le vendiamo qui per rifare la terrazza?'),
 [tr('Vestiamo i volontari'),35,tr('Lia ti concede una correzione in più per livello.'),tr('Le guide sono già sul sentiero con le tue maglie. Ho parlato di te a Lia.')],
 [tr('Finanziamo il rifugio'),80,tr('Un telaio in più nella stampa finale.'),tr('Le prime vendite ci pagano le assi per la terrazza.')]],
 [tr('Il giro del lago'),tr('Per le nuove iscritte la divisa costa troppo. Posso usare il contributo dello sponsor per loro o per il premio della gara.'),
 [tr('Divise per tutte'),30,tr('Bruno ti dà un indizio gratis per livello.'),tr('Questa volta partiamo tutte con la stessa maglia. Anche la figlia di Bruno.')],
 [tr('Premio per il podio'),85,tr('Un telaio in più nella stampa finale.'),tr('La vincitrice ha appena regalato la maglia alla sua allenatrice.')]],
 [tr('Notti in tenda'),tr('Il corriere ha schiacciato le scatole. Le maglie sono perfette. Facciamo pacchi di recupero o stampiamo nuove confezioni per il negozio?'),
 [tr('Riutilizziamo le scatole'),30,tr('Recuperi 65 G di materiali per una macchina.'),tr('Ho salvato tutto il cartone. Il fornitore ti scala 65 G dalla prossima macchina.')],
 [tr('Confezioni da regalo'),80,tr('Un telaio in più nella stampa finale.'),tr('Gli ospiti hanno preso anche le ultime due confezioni.')]],
 [tr('La terrazza'),tr('Per riaprire lo chalet posso affidarti tutto il lavoro o dividere la tiratura con la bottega che ha perso il suo banco.'),
 [tr('Dividiamo il lavoro'),35,tr('La bottega ti manda 10 G per ciascuno dei prossimi 5 livelli.'),tr('Hanno rimesso in moto il banco. Ti girano parte dei prossimi incassi.')],
 [tr('Una serie tutta nostra'),90,tr('Un telaio in più nella stampa finale.'),tr('La terrazza è piena. Le tue maglie si riconoscono da fondo valle.')]],
 [tr('La grande commessa'),tr('La grafica è di una giovane illustratrice. Vuole scegliere fra una quota sulle vendite e un compenso fisso più alto.'),
 [tr('Una quota su ogni capo'),35,tr('Nina ti offre una correzione extra per livello.'),tr('Ora ogni maglia porta la sua firma. Nina vuole conoscervi entrambe.')],
 [tr('Compriamo la licenza'),90,tr('Un telaio in più nella stampa finale.'),tr('Con il primo compenso ha comprato una tavoletta da disegno.')]],
 [tr('L’ultima cima'),tr('Il club festeggia la centesima salita. Destiniamo la serie alla squadra di soccorso o la mettiamo in vendita per finanziare la prossima spedizione?'),
 [tr('Vestiamo il soccorso'),40,tr('La bandiera del club resta sul tuo laboratorio.'),tr('Al tuo laboratorio lasciamo la nostra bandiera. Da oggi sei dei nostri.')],
 [tr('Finanziamo la spedizione'),110,tr('Un telaio in più nella stampa finale.'),tr('Con questa tiratura abbiamo pagato il viaggio. Alla prossima cima!')]]
];
const debtNotes=[
 tr('«Ho visto le maglie delle guide. Avrai una correzione extra in ogni livello del mio ordine.»'),
 tr('«Grazie per la divisa di mia figlia. Ti do un indizio gratuito in ogni livello.»'),
 '',
 tr('«La bottega di Marta ti riconosce 10 G in più a livello per questo ordine.»'),
 tr('«L’illustratrice ci segue in vetta. Hai una correzione extra per ogni livello.»')
];
const committed=b=>C.terms?.[b]===1;
const helped=b=>committed(b)&&C.picks[b]===0;
const extraFrames=['a','a','a','a','i','p'];
function artworkFor(b,q){
 let seq=batches[b][4+q];if(b>=6||!q)return seq;
 return b===4?seq.replace('m','mi'):b===5?seq.replace('f','fp'):seq+extraFrames[b]
}
function orderFee(b,q){return briefs[b][2+q][1]+(b===2||b===5?55:b===4?80:0)}

// A returning customer brings back one detail from the last collection.
const regions=[tr('La via delle cime'),tr('Vento sul Garda'),tr('La prima neve')],areas=[tr('Dolomiti'),'Garda',tr('Inverno')];
const seasons=[
 [tr('Il primo traghetto'),tr('Al molo restano scampoli da tendalino. Li recuperiamo per la scuola di vela o stampiamo la nuova linea del battello?'),
 'vele',tr('I ragazzi hanno cucito le sacche. Lia ti manda un modello di prova.'),tr('A bordo sono finite prima di mollare gli ormeggi!'),
 tr('Scampoli per la scuola'),tr('Linea del traghetto'),'clue',tr('Le guide portano ancora le tue maglie.'),tr('La terrazza del rifugio è finita!'),'omlVy','bmlwVya'],
 [tr('Una riva per tutti'),tr('La ciclabile arriva al lago. Destiniamo i fondi alle bici adattate oppure alla maglia ufficiale della gara?'),
 'pedali',tr('Oggi ha pedalato anche mio fratello. Bruno vi aspetta in campeggio.'),tr('Il vincitore ha chiesto la firma di tutta la squadra.'),
 tr('Bici per tutti'),tr('Maglia da gara'),'undo',tr('Le nuove iscritte sono ancora in squadra.'),tr('La vincitrice ora allena le più piccole.'),'sqwcY','odlwcYa'],
 [tr('Le luci del porto'),tr('Una notte senza luci per le lucciole. Facciamo segnapassi con gli scarti o vendiamo spille per finanziare il parco?'),
 'lucciole',tr('La prima lucciola si è posata sul tuo segnapasso. Dividiamo il risparmio.'),tr('Abbiamo pagato un mese di lavoro al guardiaparco.'),
 tr('Riusiamo gli scarti'),tr('Spille per il parco'),'reuse',tr('Ho conservato le vecchie scatole.'),tr('Le confezioni di Natale sono andate a ruba.'),'nuqHF','bdqlHFa'],
 [tr('Il molo di legno'),tr('Il nostro pontile ha perso due assi. Stampiamo un piccolo lotto per chi lo ripara o apriamo una raccolta fondi con la linea estiva?'),
 'molo',tr('I falegnami sono già sul molo. Ti hanno lasciato un campione per Leo.'),tr('Con le vendite abbiamo rifatto tutto il parapetto.'),
 tr('Un grazie agli artigiani'),tr('Raccolta estiva'),'clue',tr('La bottega ha riaperto.'),tr('Mi chiedono ancora quella serie numerata.'),'belwVY','orqlwVYa'],
 [tr('L’ultima barca'),tr('Una piccola veleria vuole lavorare con noi. Affidiamo a loro metà serie o teniamo tutta la tiratura?'),
 'randa',tr('La veleria condivide gli incassi del prossimo ordine.'),tr('Abbiamo steso le maglie come vele da una sponda all’altra!'),
 tr('Dividiamo il lotto'),tr('Tutta la tiratura'),'share',tr('L’illustratrice ha ricevuto la sua prima quota.'),tr('L’illustratrice ha disegnato il nuovo logo.'),'ndlwVy','sumlwVya'],
 [tr('La traversata'),tr('Con il vento di oggi ci servono vedette a terra. Vestiamo i volontari o vendiamo la serie per comprare una radio?'),
 'traversata',tr('Ci hanno riconosciuti da lontano! Ada ha preparato qualche prova in più.'),tr('La prima chiamata è partita alle sei. Tutti al sicuro.'),
 tr('Maglie alle vedette'),tr('Radio di bordo'),'undo',tr('I soccorritori ti salutano.'),tr('Siamo tornati dalla spedizione.'),'nuldHF','bmdlwHFa'],
 [tr('Il primo gelo'),tr('Il rifugio ospita chi ha perso il treno. Facciamo toppe con i ritagli per le loro coperte o vendiamo felpe per pagare la legna?'),
 'gelo',tr('Coperte pronte. Il tessuto avanzato è tuo.'),tr('Il camino resterà acceso un’altra settimana.'),
 tr('Toppe per le coperte'),tr('Felpe per la legna'),'reuse',tr('La scuola di vela ci ha prestato le coperte.'),tr('Il capitano ti ha consigliato a tutti.'),'bmifBY','numifBYa'],
 [tr('Pista aperta'),tr('La prima gara sulla neve è anche per chi non ha la bici. Facciamo pettorali da prestare oppure una serie da vendere per pagare i noleggi?'),
 'pista',tr('La prima a tagliare il traguardo usava una bici prestata. Bruno ti darà una mano.'),tr('Questa volta i noleggi li abbiamo pagati noi.'),
 tr('Pettorali in prestito'),tr('Copriamo i noleggi'),'clue',tr('Le bici adattate sono tornate in pista.'),tr('Sono tornati i ragazzi della gara.'),'smifcY','ormifcYa'],
 [tr('La notte più lunga'),tr('Nevica sul campeggio. Stampiamo segnavia per chi torna a piedi o maglie da vendere per una navetta?'),
 'lanterne',tr('Sono tornati tutti. Marta ti tiene un posto al caldo e del tempo per le prove.'),tr('La navetta ha fatto il quarto giro. Non ci speravo.'),
 tr('Segnavia a piedi'),tr('Paghiamo la navetta'),'undo',tr('I segnapassi estivi sono sotto la neve.'),tr('Il guardiaparco è rimasto con noi.'),'numiBY','numifBYa'],
 [tr('Un tavolo in più'),tr('Il mercatino ci ha dato uno spazio doppio. Ne cediamo metà a una giovane sarta o teniamo il banco per la collezione dello chalet?'),
 'mercato',tr('La sarta ha fatto il tutto esaurito. Vi dividete i prossimi incassi.'),tr('Le nostre felpe hanno riempito la piazza.'),
 tr('Spazio alla sarta'),tr('Banco dello chalet'),'share',tr('I falegnami del molo hanno montato il banco.'),tr('Abbiamo usato il legno del vecchio pontile.'),'omifBF','srmifBFa'],
 [tr('Il disegno ritrovato'),tr('Ho ritrovato un disegno di mia nonna. Lo regaliamo alla scuola o facciamo una tiratura numerata per il museo?'),
 'archivio',tr('Gli alunni hanno ricalcato ogni tratto. Nina ti manda le loro prove.'),tr('Il museo lo ha appeso accanto alla prima stampa.'),
 tr('Una copia per scuola'),tr('Edizione del museo'),'clue',tr('La veleria ci ha portato i vecchi bozzetti.'),tr('Ho conservato una vela della tua serie.'),'numigF','bdmifgFa'],
 [tr('La fiaccolata'),tr('Per il gran finale abbiamo una sola tiratura. Regaliamo le maglie alle guide o le vendiamo per mantenere il sentiero?'),
 'fiaccole',tr('Le guide hanno inciso i vostri nomi sul distintivo. È oro di montagna.'),tr('Con la tua serie il sentiero resterà aperto. Questa stella è per te.'),
 tr('Un dono alle guide'),tr('Adotta il sentiero'),'medal',tr('Ho portato qui le vedette del lago.'),tr('Ho con me la radio del lago.'),'numifBY','numigBFa']
];
const perks={clue:tr('Un indizio gratis per livello nel prossimo ordine.'),undo:tr('Una correzione in più per livello nel prossimo ordine.'),reuse:tr('Recuperi 85 G di materiali alla consegna.'),share:tr('Nei prossimi 5 livelli incassi 15 G in più a prova.'),medal:tr('Ottieni il distintivo delle guide in oro.')};
const echo={clue:tr('Hai un indizio gratis in ogni prova.'),undo:tr('Hai una correzione in più in ogni prova.'),share:tr('La collaborazione vale 15 G in più per prova.')};
const favor=b=>b>=6&&helped(b)?seasons[b-6][7]:'';
const face=b=>b%6;
const client=b=>cast[face(b)];
const chapter=b=>Math.floor(b/6);
const size=codes.length;
const gilt=()=>C.gold?.length||0, editions=codes.filter(t=>t===0).length;
names.push(tr('Filo continuo'),tr('Smalto'));
for(let [n,[title,line,tag,reply,reply2,a,b,branch,recall,recall2,easy,hard]] of seasons.entries()){
 const pool=[...new Set(easy+hard+'qfYlods')].slice(0,9);
 let rack=pool.slice(1).reverse().join('')+pool[0];
 chapters.push([title,line,a,b,reply]);
 briefs.push([title,line,[a,45+5*n,perks[branch],reply],[b,115+5*n,'',reply2]]);
 batches.push([tag,'','',title,easy,hard,rack]);
}
const hoops=[[4,0,6,[4,8,10,12]],[4,0,12,[14,15]],[5,0,17,[4,9,14,18,19,23,24]],[5,11,2,[0,19,20,21,24]],[5,21,5,[0,1,2,6]],[5,11,10,[3,4,24]],[6,15,35,[12,17,18,19,23,24,25,26,29,30,31,32]],[6,14,33,[0,6,24,25,28,29,30,31,32,34,35]],[6,8,31,[0,4,5,6,12,30,32,33,34,35]],[6,20,0,[1,14,15,18,21,24,30,35]],[6,25,22,[0,6,12,28,29,34,35]],[6,31,35,[0,6,8,16,29]]],blanks=["bcaabcbbabbababc","ddbbccdcacddcbbb","bcccbddbbbbacadbbcdbbadba","ccbadcaccacacdcaadcbcdaac","ddacdcadabadcbdbdbcbdaada","aeabbbdecebaadbecedadcbed","cdecceabcbdacabadaebabdee","dcbcbcaaddcddccabdcbabacbbcbcdcbdcad","dbecaeadbdddedebacecddbabdcbcbebdaca","acdbcabcddeaecddbebecabeebdeecbcedce","dbabacacdcebedeabceaadcedabacdbbaabd","adadcecbebebecdbbbaeaceecabdbcdbbcde"],floodPar=[4,5,6,7,8,8,9,9,10,10,11,11];
const newSorts=[["bdae","adae","ccff","bbae","ecdf","cbfd","",""],["ebef","bdcf","cace","fbdd","aadb","ecaf","",""],["bead","bfdb","ddac","bcae","ecff","feac","",""],["ebab","dfba","fabc","dfdc","ccfe","aede","",""],["faed","eabb","fbdc","dbcc","cefa","faed","",""],["afeb","ecdb","bdad","dace","ebcf","fcaf","",""],["decb","caef","cbdf","bfdb","adea","acfe","",""],["dcfe","ebac","bcfe","efda","dfda","babc","",""]],newCuts=[["EEFFFG","EEFDGG","##CDDG","CCCDH#","BB#HHH","BBAAAA"],["DDCHHH","DDCH#G","AECCGG","AEEE#G","AAF#BB","FFF#BB"],["D#BBHH","DDDBBH","FFFG#H","FEGGAA","EECGAA","ECCC##"],["FFFGGG","FHHBGC","AHHBBC","AAHDBC","EAEDDC","EEED##"],["CC#HHH","CCCHEF","BBBEEF","BBDDEF","AADDGF","AA#GGG"],["DD#GGG","DDF#CG","EFFFCC","EEHHHC","EAAHBB","EAAHBB"],["GGGGAA","GEEEAA","DHHEC#","DHHBCC","DBBBCF","DDBFFF"],["GGGGG#","CCHHHH","CCDDFF","BDDDFF","BAAAEE","BBAAEE"]],newPiles=[["cedahd","eebaaf","cdfhe","cabdg","fcacb","deagg","effbc","dbhfb"],["bfdaeg","cgdahd","gaaeeb","bfbbad","edfchg","ffcce","caegh","dbgfc"],["fgdfce","hdhegd","bhbacc","gfeddb","aaffch","ecdbgf","bhcaee","gbahag"],["abcgde","ghgfeg","ghahbc","bdgcfb","cdfcfb","edhhee","ahbead","daffca"],["abecagh","hbafgce","cfaghdg","dbaegb","hfhdfd","fbdebf","ehcdgc","eacaaa"],["gdbdhca","hcbbgdc","acaheab","cheaabf","bdefefd","adcgfbe","gbghaf","baehgf"],["hachffdb","cgeeagf","caacbbc","bahbehb","cdbgfch","abedgba","gcafdhd","eacgfed"],["adghbhfg","baabbgab","bhcbcceh","cddcadgf","caeahge","gbhfffb","edecaea","ddfcdcd"]];
let variants=[0,0,0,0];
for(let b=6;b<18;b++){
 for(let t of [1,2,3])if(codes.slice(b*5,b*5+5).includes(t)){
  [null,sortLayouts,sheetLayouts,patchLayouts][t][b]=[null,newSorts,newCuts,newPiles][t][variants[t]++]
 }
}

// Shapes of the embroidery hoops and enamel blanks are fixed across saves.
function around(i,w){
 return [i>=w?i-w:-1,i%w<w-1?i+1:-1,i<w*(w-1)?i+w:-1,i%w?i-1:-1].filter(x=>x>=0)
}
function stitchPlan(t,trail){
 let [w,st,end,holes]=t,used=new Set([...holes,...trail]),n=w*w;
 function find(pos){
  if(pos===end)return used.size===n?[]:null;
  // A stranded interior peg or detached region cannot be sewn through.
  let seen=new Set([pos]),queue=[pos];
  for(let i=0;i<queue.length;i++){
   let c=queue[i],ways=around(c,w).filter(k=>k===pos||!used.has(k));
   if(c!==pos&&c!==end&&ways.length<2)return null;
   for(let p of ways)if(!seen.has(p)){seen.add(p);queue.push(p)}
  }
  if(seen.size!==n-used.size+1)return null;
  let opts=around(pos,w).filter(k=>!used.has(k)&&(k!==end||used.size===n-1));
  for(let k of opts){
   used.add(k);let sol=find(k);used.delete(k);
   if(sol)return [k,...sol]
  }
  return null
 }
 return find(trail[trail.length-1])
}
function pool(s){
 let group=[0],seen=new Set(group),edge=new Set(),w=Math.sqrt(s.length);
 for(let i=0;i<group.length;i++)for(let k of around(group[i],w)){
  if(s[k]!==s[0])edge.add(s[k]);
  else if(!seen.has(k)){seen.add(k);group.push(k)}
 }
 return {group,edge}
}
function dip(s,color,group=pool(s).group){
 let a=s.split('');for(let i of group)a[i]=color;return a.join('')
}
function enamelPlan(s){
 let queue=[[s,'']],seen=new Set([s]);
 for(let i=0;i<queue.length;i++){
  let [a,plan]=queue[i],{group,edge}=pool(a);
  if(!edge.size)return plan;
  for(let color of edge){
   let b=dip(a,color,group);
   if(!seen.has(b)){seen.add(b);queue.push([b,plan+color])}
  }
 }
}

ink('G',tr('Oro'),'#efad2e',(g,v)=>{
 for(let ang of [-1,1]){
  g.save();g.translate(150,147);g.scale(ang,1);
  stroke(g,'M12 129Q116 108 134 14','#9a661e',4);
  for(let n=0;n<10;n++){
   let a=(n+1)*.134;g.save();g.translate(134*Math.sin(a),130*Math.cos(a));g.rotate(-a);
   path(g,'M0 0Q-7 -16 -18 -14Q-14 1 0 0M0 0Q5 16 17 11Q12 0 0 0',v);g.restore()
  }g.restore()
 }
 dot(g,150,277,8,v)
});
ink('V',tr('Vela'),'#fff2c4',(g,v)=>{
 path(g,'M151 64L149 177L83 177ZM162 88L218 174L162 174Z',v);
 path(g,'M164 131L164 175H220L198 139Z','#da4e2e');
 path(g,'M76 183L233 183L204 203H96Z','#193940');
 stroke(g,'M156 58V187','#173538',5);
 path(g,'M159 60L190 68L159 76Z','#d54830')
});
ink('y',tr('Gabbiani'),'#172f40',(g,v)=>{
 for(let [x,y,z] of [[85,73,1],[212,48,.84],[148,42,.53]]){g.save();g.translate(x,y);g.scale(z,z);path(g,'M-27 -8Q-4 -9 0 2Q11 -12 30 -9Q8 -5 1 11H-3Q-11 -3 -27 -8',v);g.restore()}
});
ink('Y',tr('Stelle'),'#ffcf59',(g,v)=>{
 for(let [x,y,r] of [[47,89,13],[230,57,14],[137,38,10],[190,48,5],[87,62,7],[263,114,10]]){g.save();g.translate(x,y);g.scale(r/10,r/10);path(g,'M0 -14L3 -3L13 0L3 3L0 14L-3 3L-13 0L-3 -3Z',v);g.restore()}
});
ink('H',tr('Faro'),'#cc4733',(g,v)=>{
 path(g,'M57 217L131 198L194 197L255 219Z','#193941');
 path(g,'M126 202L137 96H168L181 202Z','#fff2ca');
 path(g,'M130 169H176L178 189H128ZM135 120H170L172 141H132ZM121 79L153 54L184 79Z',v);
 box(g,133,78,40,22,2,'#163746');box(g,140,80,25,18,1,'#ffcb48');box(g,124,99,56,7,3,v)
});
ink('F',tr('Fiocchi'),'#fff4d6',(g,v)=>{
 for(let [x,y,r] of [[54,116,15],[207,45,19],[235,137,10],[96,53,11],[156,68,6],[66,176,6],[259,95,5],[121,26,6]]){
 g.save();g.translate(x,y);g.scale(r/14,r/14);for(let n=0;n<6;n++){g.rotate(Math.PI/3);stroke(g,'M0 0V14M-4 8L0 11L4 8',v,2.9)}g.restore()}
});
ink('B',tr('Baita'),'#ad4828',(g,v)=>{
 path(g,'M80 224V167L135 129H171L220 171V224Z',v);
 path(g,'M141 225V171L182 136L220 171V225Z','#603528');
 path(g,'M62 179L117 124H184L141 179Z','#f4e3bf');
 stroke(g,'M134 177L182 125L231 177','#153334',12);
 stroke(g,'M132 167L182 118L234 167','#fff6db',9);
 for(let x of [91,115,175])box(g,x,189,13,16,2,'#ffcd57');
 path(g,'M51 218Q132 234 231 214L241 229Q162 250 51 228Z','#fff4d6')
});
function showBrief(){
 if(!isPreview&&!teamDemo)Officina.arrived(face(L.b));
 let b=L.b,i=L.index,[title,line]=briefs[b],thanks=helped(b-1)&&debtNotes[b-1];
 let memory='';
 if(b>=6){
  let last=b-6;
  if(committed(last))memory=seasons[b-6][8+Number(C.picks[last])]+' ';
  thanks=echo[favor(b-1)];
 }
 let offers=(b>=6&&b%3===1?[1,0]:[0,1]).map(q=>{
  let [answer,fee,impact]=briefs[b][q+2],final=artworkFor(b,q);
  if(b>=6&&!q&&seasons[b-6][7]==='reuse')impact=tr('Più 85 G di recupero inclusi nel saldo finale.');
  let cost=final.length+bi(' telai alla consegna',' screens on delivery');
  if(b===17&&q)cost=tr('8 telai e la stella del sentiero.');
  return btn(canvasTag('offer'+q,420)+'<b>'+answer+'</b><strong>+'+orderFee(b,q)+' G</strong><span>'+(q?cost:impact)+'</span>','pick:'+q)
 }).join('');
 mount(topBar()+'<div class="pcBrief"><div class="pcStory pcDecision"><small>'+areas[chapter(b)]+tr(' · Livelli ')+(i+1)+'–'+(i+5)+'</small><h1>'+title+'</h1>'+person(face(b),memory+line)+(thanks?'<div class="pcEcho">'+thanks+'</div>':'')+'<div class="pcOffers">'+offers+'</div><p>'+(b%2?tr('Grande commessa al livello ')+(i+5)+' · '+commissions[Math.floor(b/2)][0]:bi('Il cliente salda il conto alla consegna.','Your client will pay the balance on delivery.'))+'</p></div></div>','pcTalk pcLand'+chapter(b));
 for(let k=0;k<2;k++)plot('offer'+k,artworkFor(b,k),true)
}

function spool(){return L.hoop||hoops[L.b-6]}
function canStitch(k){
 let [w,st,end,holes]=spool();
 return !holes.includes(k)&&!R.s.includes(k)&&around(R.s.at(-1),w).includes(k)&&(k!==end||R.s.length===w*w-holes.length-1)
}
function sew(k){
 if(won||R.failed)return;
 if(k===R.s.at(-1))return;
 if(k===R.s.at(-2))return back();
 if(!canStitch(k))return status(k===spool()[2]?tr('Chiudi sulla stella dopo tutti gli altri punti.'):tr('Scegli un foro vicino, in orizzontale o verticale.'));
 let extended=[...R.s,k];
 if(has(15)&&!stitchPlan(spool(),extended))return status(tr('Il laser ha visto un vicolo cieco. Prova un altro foro.'));
 commit(extended,'sew');
 if(!restful())root.querySelectorAll('.pcCloth polyline').forEach((el,i)=>{
  if(i<2&&el.getTotalLength){
   const n=el.getTotalLength();moveArt(el,[{strokeDasharray:(n-50)+' '+n},{strokeDasharray:n+' '+n}],170)
  }
 })
}
function tint(color){
 let {group,edge}=pool(R.s);
 if(!edge.has(color))return status(tr('Scegli un colore a contatto con la zona in alto a sinistra.'));
 const before=R.s;
 commit(dip(before,color,group),'drop');
 if(!restful())root.querySelectorAll('.pcEnamel i').forEach((el,k)=>{
  if(before[k]!==R.s[k])moveArt(el,[{backgroundColor:jarColors[before[k]],transform:'scale(.94)'},{backgroundColor:jarColors[color],transform:'scale(1.09)',offset:.56},{transform:'scale(1)'}],240,14*((k%Math.sqrt(R.s.length))+Math.floor(k/Math.sqrt(R.s.length))))
 })
}
function stitchView(){
 let [w,st,end,holes]=spool(),path=R.s,tail=path.at(-1);
 let pts=path.map(k=>(k%w*50+25)+','+(Math.floor(k/w)*50+25)).join(' ');
 let pegs=Array.from({length:w*w},(_,i)=>{
  let label=tr('Punto ')+(i+1),isEnd=i===end,now=i===tail,done=path.includes(i);
  if(holes.includes(i))return '<i class="pcBlank"></i>';
  return btn('<i>'+(isEnd?'★':now?'•':'')+'</i>','sew:'+i,'pcPin'+(now?' head':done?' used':isEnd?' knot':'')+(canStitch(i)?' near':'')+flagged(i),
   'aria-label="'+label+(now?tr(' · ago'):isEnd?tr(' · fine'):done?tr(' · cucito'):'')+'"')
 }).join('');
 let line='<polyline points="'+pts+'" fill="none" stroke-linecap="round" stroke-linejoin="round" ';
 return '<div class="pcHoop"><div class="pcCloth" style="--n:'+w+'"><svg viewBox="0 0 '+(50*w)+' '+(50*w)+'">'+line+'stroke="#38190069" stroke-width="8" transform="translate(0 2)"/>'+line+'stroke="#ad4021" stroke-width="6"/>'+line+'stroke="#ffd481" stroke-dasharray="3 3" stroke-width="2"/></svg>'+pegs+'</div></div>'
}
function enamelView(){
 let {group,edge}=pool(R.s),colors=[...new Set(L.enamel||blanks[L.b-6])].sort(),w=Math.sqrt(R.s.length);
 let board=[...R.s].map((c,i)=>'<i '+(edge.has(c)?'data-act="dip:'+c+'" ':'')+'class="'+(group.includes(i)?'fused':'')+'" style="--ink:'+jarColors[c]+'">'+(i===0?'★':jarGlyph[c])+'</i>').join('');
 let choices=colors.map(c=>btn('<i style="--ink:'+jarColors[c]+'">'+jarGlyph[c]+'</i>','dip:'+c,'pcPigment'+flagged(c),tr('aria-label="Smalto ')+jarName[c]+'" '+(!edge.has(c)?'disabled':''))).join('');
 return tr('<div class="pcEnamel" role="img" aria-label="Spilla, ')+group.length+tr(' caselle unite su ')+R.s.length+'" style="--n:'+w+'">'+board+'</div><div class="pcSwatches">'+choices+'</div>'
}
// Swipes and single taps share the same stitch rules and undo history.
const root=$('valley');
let sewing=null;
root.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0||!active||L?.t!==4||!R||won||!e.target.closest('.pcCloth'))return;
 let el=e.target.closest('[data-act^="sew:"]');
 sewing={id:e.pointerId,x:e.clientX,y:e.clientY,last:el?+el.dataset.act.slice(4):-1,drag:false};
 root.setPointerCapture?.(e.pointerId)
});
root.addEventListener('pointermove',e=>{
 if(!sewing||e.pointerId!==sewing.id||won||!R||L?.t!==4)return;
 if(!sewing.drag&&Math.hypot(e.clientX-sewing.x,e.clientY-sewing.y)<10)return;
 if(!sewing.drag&&canStitch(sewing.last))sew(sewing.last);
 if(!sewing||won)return;
 sewing.drag=true;
 let el=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-act^="sew:"]');
 if(!el)return;
 let k=+el.dataset.act.slice(4);
 if(k===sewing.last)return;
 sewing.last=k;
 Bench.thread(R.s.at(-1),k,spool()[0],p=>{
  if(won||!canStitch(p))return false;
  sew(p);return !won&&R.s.at(-1)===p
 })
});
root.addEventListener('pointerup',e=>{
 if(!sewing||e.pointerId!==sewing.id)return;
 let a=sewing;sewing=null;
 if(!a.drag&&a.last>=0&&L?.t===4&&R)sew(a.last)
});
function dropNeedle(e){if(!e.pointerId||e.pointerId===sewing?.id)sewing=null}
root.addEventListener('pointercancel',dropNeedle);root.addEventListener('lostpointercapture',dropNeedle);window.addEventListener('blur',dropNeedle);
// A purchased tool turns a puzzle into a finished product for the customer's collection.
const benchType=[-1,1,2,0,3,0,3,2,1,0];
const aidByTool=['',tr('Due travasi extra per le tre stelle.'),tr('Un indizio di posa gratuito e una correzione in più.'),tr('Un telaio da togliere senza perdere stelle.'),tr('Ottavo posto nel vassoio. Un indizio gratis per patch e filo.'),tr('Un indizio gratis per stampe e smalto. Una mossa extra nello smalto.'),tr('Una correzione in più nelle patch.'),tr('Due correzioni in più negli incastri.'),tr('Un indizio gratuito nei travasi.'),tr('Due correzioni in più sulle stampe.')];
function precise(i){return has(i)&&state.models[i]===1}
function slots(){if(L?.m===6)return Officina.slots(L);return precise(4)?8:7}
function toolsFor(t){return state.owns.filter(i=>i>0&&i<10&&(benchType[i]===t||t===4&&i===4||t===5&&i===5))}
function gainFor(t){return toolsFor(t).reduce((sum,i)=>sum+(state.models[i]===2?15:5),0)}
function freeMoves(t){
 return [Number(precise(3))+2*Number(precise(9)),2*Number(precise(1)),Number(precise(2))+2*Number(precise(7)),Number(precise(6)),0,Number(precise(5))+2*Number(has(16))][t]
}
function machineActivity(i){
 return i===4?tr('patch o filo continuo'):i===5?tr('stampa o smalto'):names[benchType[i]].toLowerCase()
}
function toolDescription(i){
 let t=benchType[i];
 if(i===4)return tr('Con le patch e il filo continuo ricami una toppa per Creazioni.');
 if(i===5)return tr('Con la stampa e lo smalto produci una spilla per Creazioni.');
 if(t==null||t<0)return '';
 return tr('Quando completi un livello di ')+names[t].toLowerCase()+tr(', aggiungi ')+['',tr('una shopper'),tr('un adesivo'),tr('una targhetta da bastone'),tr('una patch'),tr('una spilla'),tr('un magnete'),tr('un souvenir in pelle'),tr('un gadget'),tr('una linea dedicata')][i]+tr(' a Creazioni.')
}
function presentLevel(i,from){
 let t=benchType[i],k=codes.findIndex((kind,index)=>index>=from&&(kind===t||kind===4&&i===4||kind===5&&i===5));
 return k<0?tr('Al banco e nelle rigiocate'):tr('Dal livello ')+(k+1)
}
function ribbon(){return '<span class="pcFullShop">'+tr('Livello ')+(L.index+1)+'</span>'}










function nextPerk(i){
 if(i>=15)return gear[i][2];
 if(isHire(i))return people[i-13][3];
 if(i>9)return [null,tr('Un indizio gratuito nelle stampe.'),tr('Bersagli più ampi nelle prove al banco.'),tr('Una correzione in più in ogni livello.')][i-9];
 return aidByTool[i]
}
function seeTool(i){
 if(!active||!L||!R||i!==goal()||holding||R.failed||won&&L.k!==4)return;
 if(isHire(i))return Crew.panel('level');
 if(i<10&&canBuy())Cue.mark('machine');
 let [name,cost]=item(i),ready=state.cash>=cost,one=i>=10,title=one?nextPerk(i):toolDescription(i);
 let header=Bench.equipment(i)+tr('<small>Laboratorio · ')+state.cash+' G</small><h2>'+name+'</h2><p>'+title+'</p>';
 let msg=i<10?'<div class="pcToolNote">'+presentLevel(i,total())+' · '+(state.valley.voucher?tr('sconto di ')+state.valley.voucher+tr(' G incluso'):tr('due nuovi lavori al banco'))+'</div>':'';
 const missing=ready?'':tr('<p>Ti mancano ancora <b>')+(cost-state.cash)+' G</b>.</p>';
 const offers=!one?machineOffers(i,false,ready):!ready?'':'<button class="store pcBuy" onclick="Route.install('+i+',1)"><span>'+cost+tr(' G</span>Attiva<div>')+name+'</div></button>';
 show('<div class="toolTicket">'+header+msg+missing+offers+
  '<button class="'+(ready?'plain':'primary')+'" onclick="pop.close()">'+(ready?tr('Conserva i crediti'):tr('Continua'))+'</button></div>')
}
function install(i,model){if(i>0&&i<10)return;
 if(!active||!L||!R||!pop.open||!Number.isInteger(i)||![1,2].includes(model)||won&&L.k!==4||L.daily||teamDemo||isPreview||R.failed||holding)return;
 if(isHire(i)?!isHire(goal()):i!==goal())return;
 let [title,cost]=item(i),before=stage();
 if(state.cash<cost)return;
 if(isHire(i)){if(!Crew.hire(i-13))return}
 else{
  if(!purchaseTool(i,model))return;
  sound.hit('buy');buzz(14);save();sceneDirty=true
 }
 if(!won){render();rememberRun()}
 else{
  let note=root.querySelector('.pcTicket .roomNote');
  if(note&&state.roomWish)note.outerHTML=Room.goalNote();
  let el=root.querySelector('.pcTicket .pcGrowth');
  if(el)el.outerHTML='<div class="pcEquipped">✓ '+title+(machineModel(i)?' '+machineModel(i):'')+tr(' · Saldo ')+state.cash+' G</div>';
  let cash=root.querySelector('.pcCash');if(cash)cash.textContent=state.cash+' G'
 }
 if(isHire(i))return Crew.welcome(i-13);
 if(stage()>before){Moving.start();return}
 if(i<10)return Parcel.deliver(i,'level');
 show('<div class="toolTicket">'+Bench.equipment(i)+'<h2>'+title+tr(' attivo!</h2><p>')+nextPerk(i)+tr('</p><button class="primary" onclick="pop.close()">Continua</button></div>'))
}
function madeToOrder(){
 let results=[];
 for(let i of toolsFor(L.t)){
  let art=L.t===0?L.layers:artworkFor(L.b,C.picks[L.b]);
  if(!committed(L.b)&&L.t!==0)art=batches[L.b][L.bet?5:4];
  let title=types[i]+' · '+(L.t?(L.b>=6?names[L.t]+' · '+briefs[L.b][0]:client(L.b)[1]):L.title);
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
 let title=k===4?d[3]:t===0?d[0]:names[t]+' · '+client(b)[1];
 let layers=k===4?d[bet?5:4]:d[1],rack=k===4?d[6]:d[2];
 if(b>=6){let pool=[...new Set(layers)];for(let ch of d[6]+"lodqfY")if(!pool.includes(ch)&&pool.length<9)pool.push(ch);rack=pool.map((_,i)=>pool[(i*5+b)%pool.length]).join("")}
 else if(k===4&&bet&&committed(b)){
  layers=artworkFor(b,1);
  let required=new Set(layers),extras=[...rack].filter(c=>!required.has(c));
  while(extras.length+required.size>9)extras.pop();
  let use=new Set([...required,...extras]);rack=[...new Set(rack+layers)].filter(c=>use.has(c)).join('');
  if(!d[6].includes(extraFrames[b]))rack=rack.slice(-1)+rack.slice(0,-1)
 }
 return {index,b,k,t,title,layers,rack,bet,hard:index===14||index===29||b>=6&&k===4&&bet,large:index===24}
}

// Additional screen-print separations for the valley, the bike club and the campsite.
ink('v',tr('Tenda'),'#f5a928',(g,v)=>{
 path(g,'M87 238L146 140H186L252 238Z',v);
 path(g,'M125 238L148 190L175 238Z','#802f31');
 stroke(g,'M143 142L203 238M145 141L183 141L252 238H87L146 140','#ffedb5',5)
});
ink('c',tr('Bici'),'#142d42',(g,v)=>{
 g.lineCap='round';
 for(let x of [98,203]){
  dot(g,x,199,41,'#fff6df');
  dot(g,x,199,35,v);dot(g,x,199,27,'#f8cb6a')
 }
 stroke(g,'M98 199L125 153H181L144 199H98M144 199L117 137M105 137H128M203 199L171 123H191','#fff6df',16);
 stroke(g,'M98 199L125 153H181L144 199H98M144 199L117 137M105 137H128M203 199L171 123H191',v,9)
});
ink('g',tr('Cabina'),'#e9462c',(g,v)=>{
 stroke(g,'M10 123L288 41M175 74V107','#193743',7);
 box(g,120,99,112,96,23,'#fdf6e3');box(g,125,104,102,86,19,v);
 box(g,133,116,85,42,10,'#143747');box(g,171,116,8,42,1,v);
 box(g,145,171,60,5,2,'#ffecba')
});
for(let key of 'vcgGVyYHFBJDA')inks[key].mask=inks[key].a.getContext('2d').getImageData(0,0,300,300).data;
const stampColors=['#ed6846','#f9b23c','#4faf90','#397eae','#9a7ebc','#ad484a','#28615b','#6abacd'];
const badgeName=[tr('Vetta'),tr('Abete'),tr('Sole'),tr('Luna'),tr('Tenda'),tr('Gatto'),tr('Bici'),tr('Cabina')];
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
 if(isPreview||teamDemo)return '<div class="pcBar">'+svgBtn(tr('Torna al gioco'),'home','exit')+tr('<div class="pcBrand">PRINT <span>CLUB</span><em>5.1</em></div><b class="pcCash">Prova</b>')+svgBtn(tr('Musica ed effetti'),'audio')+'</div>';
 return '<div class="pcBar">'+svgBtn(tr('Laboratorio'),'home','exit')+
 '<div class="pcBrand">PRINT <span>CLUB</span><em>5.1</em></div><b class="pcCash">'+state.cash+' G</b>'+
 svgBtn(tr('Musica ed effetti'),'audio')+(map?'':svgBtn(tr('Mappa dei livelli'),'map'))+'</div>'
}
function showPanel(){
 if(busy||state.story!==null)return false;
 if(!active&&!isPreview)Cue.leave();
 pop.close();active=true;root.hidden=false;$('mainGame').inert=true;
 document.body.classList.add('inValley');return true
}
function clearTimers(){Officina.cancel();
 releaseHand();
 calendarDay=null;
 clearTimeout(postTimer);clearTimeout(turnTimer);holding=null;sewing=null;stamp=null;note='';highlight=[];sel3=-1
}
function exit(){
 if(isPreview||teamDemo||festa){location.replace('./');return}
 if((calendarDay!==null||L?.daily)&&typeof location!=='undefined'&&new URLSearchParams(location.search).has('oggi'))window.history?.replaceState(null,'',location.pathname);
 clearTimers();active=false;root.hidden=true;root.innerHTML='';$('mainGame').inert=false;document.body.classList.remove('inValley');home()
}
function mount(html,kind){
 releaseHand();holding=null;root.className='pc '+kind;root.innerHTML=html;root.scrollTop=0
}

// The date and the chapter are independent. A saved Friday puzzle never
// replaces the player's half-finished customer order.
let calendarDay=null;
const dayLayouts=[null,sortLayouts,sheetLayouts,patchLayouts,hoops,blanks,floodPar];
// Ignore a partially printed seasonal design if today's screens changed on upgrade.
const compatibleDay=(d,t)=>C.dayRun?.d===d&&C.dayRun.mode===t&&(t!==0||C.dayRun.layers===DayClub.schedule(d).layers);
const dayScore=d=>C.days?.[d]||0;
const stamps=issue=>DayClub.weekDays.reduce((sum,_,i)=>sum+Number(!!dayScore(issue.first+i)),0);
const stageFor=issue=>[2,0,1,0][issue.season];
const nextPrize=count=>DayClub.thresholds.findIndex(n=>n>count);
function dayBadge(info=DayClub.schedule()){
 let done=dayScore(info.d);
 return '<button class="dayBadge'+(done?' finished':'')+tr('" id="dayBadge" aria-label="Sfida di oggi" onclick="Route.daily()"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10H21M8 3V7M16 3V7M8 15L11 18L16 13"/></svg>')+(done?(DayClub.seasonal?tr('Oggi ✓ · ')+stamps(info)+'/7':tr('Oggi ✓')):bi('Sfida','Daily'))+'</button>'
}
function drawPrize(id,info,i){
 let el=$('pc'+id);if(!el)return;
 let a=DayClub.productAt(info,i),g=el.getContext('2d');
 g.clearRect(0,0,420,420);product(g,a.productType,a.layers,'',false,a.fabric)
}
function dayRibbon(info){
 if(!DayClub.seasonal)return dayScore(info.d)?tr('Premio ricevuto'):tr('Premio · ')+info.fee+' G';
 let count=stamps(info),slot=nextPrize(count),gap=slot<0?0:DayClub.thresholds[slot]-count;
 if(slot<0)return tr('Collezione completa');
 if(gap>7-info.day-Number(!!dayScore(info.d)))return tr('Vittorie di questa settimana · ')+count;
 return DayClub.products[slot]+' · '+(gap===1?tr('manca 1 vittoria'):tr('mancano ')+gap+tr(' vittorie'))
}
function weekRow(info){
 if(!DayClub.seasonal)return '';
 return '<div class="dayWeek">'+DayClub.weekDays.map((name,i)=>{
  let now=info.day===i,done=dayScore(info.first+i);
  return '<span class="'+(now?'today ':'')+(done?'stamped':'')+'" aria-label="'+name+(now?tr(', oggi'):'')+(done?tr(', completata'):'')+'">'+name+'<i>'+(done?'✓':now?'★':i<info.day?'–':'·')+'</i></span>'
 }).join('')+'</div>'
}
function daily(message=''){
 if(isPreview||!showPanel())return;
 clearTimers();L=null;R=null;sheet=null;won=false;
 let info=DayClub.schedule(),best=dayScore(info.d),count=stamps(info),resume=compatibleDay(info.d,info.t);
 calendarDay=info.d;
 if(!DayClub.seasonal){
  let action=resume?tr('Riprendi'):best?tr('Rigioca'):tr('Gioca');
  let pay=!best?tr('50 G alla prima vittoria · 10 G extra con tre stelle'):best<3?tr('Raggiungi tre stelle per altri 10 G'):tr('Hai già ricevuto tutti i crediti di oggi.');
  const tips=[tr('Sovrapponi i telai per riprodurre la stampa.'),tr('Dividi gli inchiostri per colore.'),tr('Incastra gli adesivi sul foglio.'),tr('Forma terne di patch senza riempire il vassoio.'),tr('Unisci tutti i punti e chiudi sulla stella.'),tr('Colora la spilla partendo dalla stella.')];
  mount(topBar(true)+tr('<div class="pcBrief dayBack"><div class="dayCard simpleDay"><small>Sfida di oggi · ')+DayClub.short(info.d)+'</small><div class="dayIcon">'+badge([0,2,6,1,7,3][info.t])+'</div><h1>'+info.mode+'</h1><p>'+tips[info.t]+'</p><div class="dayPlay"><b>'+(best?stars(best):tr('Crediti per il laboratorio'))+'</b><span>'+pay+'</span></div>'+(message?'<p role="status">'+message+'</p>':'')+btn(action,'today:'+info.d,'pcMain')+tr('<p class="dayNext">Domani · ')+info.tomorrow+'</p></div></div>','pcTalk');
  return
 }
 let shelf=DayClub.thresholds.map((n,i)=>{
  let earned=count>=n;
  return '<div class="dayPrize'+(earned?' earned':'')+'">'+canvasTag('day'+i,420)+'<b>'+DayClub.products[i]+'</b><span>'+(earned?tr('✓ In Creazioni'):n+(n===1?tr(' vittoria'):tr(' vittorie')))+'</span></div>'
 }).join('');
 let label=resume?tr('Riprendi'):best?tr('Rigioca'):tr('Gioca');
 let pay=!best?'+'+info.fee+tr(' G · Altri 10 G con tre stelle'):best<3?tr('Migliora a tre stelle per altri 10 G'):tr('Premio già ricevuto');
 let next=DayClub.schedule(info.d+1),tomorrow=info.day===6?tr('Domani inizia «')+next.title+'»':tr('Domani · ')+info.tomorrow;
 let action=btn(label+' · '+info.mode,'today:'+info.d,'pcMain');
 let lead=best?tr('Oggi · ')+stars(best):tr('Sfida di oggi · ')+DayClub.short(info.d);
 mount(topBar(true)+'<div class="pcBrief dayBack"><div class="dayCard">'+
  '<small>'+info.tag+'　/　'+info.range+'</small><h1>'+info.title+'</h1>'+
  '<div class="dayWords">'+portrait(info.who)+'<div><b>'+cast[info.who][0]+'</b> «'+info.line+'»</div></div>'+
  '<div class="dayShelf">'+shelf+'</div>'+
  tr('<div class="dayNote">Un timbro al giorno. Valgono anche i giorni non consecutivi.</div>')+
  weekRow(info)+'<div class="dayPlay"><b>'+lead+'</b><span>'+pay+'</span></div>'+
  (message?'<p role="status">'+message+'</p>':'')+action+
  '<p class="dayNext">'+tomorrow+tr(' · Cambio alle 00:00 in Italia</p></div></div>'),'pcTalk pcLand'+stageFor(info));
 for(let i=0;i<3;i++)drawPrize('day'+i,info,i)
}
function playDay(d){
 if(isPreview||calendarDay!==d||!showPanel())return;
 if(d!==DayClub.today())return daily(tr('È iniziata una nuova giornata.'));
 clearTimers();won=false;calendarDay=null;
 let info=DayClub.schedule(d);L=DayClub.build(info,dayLayouts);
 sheet=L.t===2?makeSheet(L.cut,true):null;
 R=compatibleDay(d,L.t)?C.dayRun.run:createRun();
 if(L.t===3&&R.failed&&R.s.bar.length<slots())R.failed=false;
 rememberRun();render();root.querySelector('.pcWork')?.classList.add('pcUnfold');if(!Vault.preview()||openingDemo)Officina.teach(L,sheet?.rotation)
}
function dayFinish(){
 let info=L.daily,d=info.d;
 if(d!==DayClub.today())return daily(tr('È passata mezzanotte. La nuova sfida è pronta.'));
 let best=dayScore(d),points=score(),high=Math.max(points,best);
 let crewReport=best?null:Crew.work(points,true,miaSaved());
 let bonus=high===3&&best<3?10:0,reward=(best?0:info.fee)+bonus+(crewReport?.bonus||0)+(crewReport?.project||0);
 C.days??={};C.days[d]=high;C.dayRun=null;state.cash+=reward;
 let count=stamps(info),prize=best||!DayClub.seasonal?-1:DayClub.thresholds.indexOf(count);
 if(prize!==-1)archive(DayClub.productAt(info,prize),points);
 else if(DayClub.seasonal&&best&&high>best){
  const piece=state.portfolio.find(a=>a.wonDay===d);
  if(piece)piece.score=high
 }
 save();sound.hit('win');buzz(14);
 let cash=root.querySelector('.pcCash');if(cash)cash.textContent=state.cash+' G';
 let sub=reward?'+'+reward+tr(' G · Saldo ')+state.cash+' G':tr('Premio già ricevuto');
 postTimer=setTimeout(()=>{
  if(!active||!won||L?.daily!==info)return;
  let header=prize>=0?DayClub.products[prize]+tr(' in Creazioni!'):best?tr('Sfida rigiocata!'):tr('Sfida completata!');
  let next=!DayClub.seasonal||info.day<6?tr('Domani · ')+info.tomorrow:tr('Domani inizia «')+DayClub.schedule(d+1).title+'»';
  root.insertAdjacentHTML('beforeend','<div class="pcWin" role="status"><div class="pcTicket dayTicket"><small>'+info.title+'</small>'+
   (prize>=0?canvasTag('prize',420):'')+'<div class="pcStars">'+stars(points)+'</div><h2>'+header+'</h2><b>'+sub+'</b>'+
   Crew.receipt(crewReport)+Room.goalNote()+weekRow(info)+(DayClub.seasonal?'<p>'+dayRibbon(info)+'</p>':'')+'<p class="dayNext">'+next+'</p>'+btn(tr('Torna al laboratorio'),'exit','pcMain')+'</div></div>');
  if(prize>=0)drawPrize('prize',info,prize);
  if(points===3)Finish.perfect(root.querySelector('.pcTicket'))
 },restful()?160:720)
}
let lastDay=DayClub.today();
function syncDay(){
 if(isPreview||document.hidden)return;
 let now=DayClub.today();
 if(now===lastDay)return;
 lastDay=now;
 if(active&&(calendarDay!==null||L?.daily&&!won))return daily(tr('La sfida di oggi è pronta.'));
 let tab=$('dayBadge');if(tab&&studio)tab.outerHTML=dayBadge()
}
document.addEventListener('visibilitychange',syncDay);window.addEventListener('pageshow',syncDay);setInterval(syncDay,30000);

function setGarage(){if(studio)Officina.lab()}














function guide(){show(Bench.guide())}
function more(){
 show(Bench.extra(total()))
}

function map(c=Math.min(2,Math.floor(total()/30))){if(L?.m!=null)L=null;
 if(!showPanel())return;clearTimers();won=false;L=R=null;
 let n=total(),idx=Math.min(17,Math.floor(n/5)),low=c*30,unlocked=n>=low,group=C.scores.slice(low,low+30);
 let tabs=areas.map((a,v)=>btn(a,'region:'+v,'pcTab'+(v===c?' chosen':''),'aria-pressed="'+(v===c)+'"')).join('');
 let tiles=chapters.slice(c*6,c*6+6).map(([name],j)=>{
  let i=c*6+j,locked=i*5>n;
  return '<div class="pcStop '+(i===idx?'pcCurrent':'')+(locked?' pcLocked':'')+'"><div class="pcCustomer">'+(locked?'<i>?</i>':portrait(j))+'<div><small>'+id2(i+1)+' · '+(locked?tr('Dopo il livello ')+(5*i):client(i)[0]+' / '+client(i)[1])+'</small><b>'+(locked?tr('Prossima tappa'):name)+'</b></div></div><div class="pcNodes">'+[0,1,2,3,4].map(k=>{
   let z=i*5+k,s=C.scores[z];
   return btn((locked?'':Bench.icon(z%10===9?'contract':codes[z]))+(z+1)+'<span>'+(s?stars(s):z===n?'▶':k===4?'◆':'·')+'</span>','open:'+z,(z%10===9?'contractNode ':'')+(s?(C.gold?.includes(z)?'pDone pGold':'pDone'):z===n?'pCurrent':''),tr('aria-label="Livello ')+(z+1)+' · '+(z%10===9?commissions[Math.floor(z/10)][0]:names[codes[z]])+(C.gold?.includes(z)?tr(' oro'):'')+(s?' · '+s+tr(' stelle'):'')+'" '+(n<z?'disabled':''))
  }).join('')+'</div></div>'
 }).join('');
 let incomplete=group.findIndex(s=>s<3);
 let foil=has(17)?codes.findIndex((t,k)=>k>=low&&k<low+30&&!t&&!C.gold?.includes(k)):-1;
 let cta=n<size?btn((C.run?.index===n?tr('Riprendi'):tr('Gioca'))+' · '+(n+1)+' · '+(n%10===9?tr('Grande commessa'):names[codes[n]])+' →','next','pcMain'):foil>=0?btn(tr('Stampa in oro · Livello ')+(foil+1)+' →','open:'+foil,'pcMain'):incomplete>=0?btn(tr('Migliora il livello ')+(low+incomplete+1)+' →','open:'+(low+incomplete),'pcMain'):btn(tr('Torna al laboratorio'),'exit','pcMain');
 let details=unlocked?group.length+tr(' / 30 livelli · ★ ')+group.reduce((a,b)=>a+b,0)+' / 90':tr('Si apre dopo il livello ')+low;
 mount(topBar(true)+'<div class="pcTabs">'+tabs+tr('</div><div class="pcScroll" id="pcScroll"><div class="pcLandscape"><small>Capitolo ')+id2(c+1)+tr(' · Livelli ')+(low+1)+'–'+(low+30)+'</small><h1>'+regions[c]+'</h1><b>'+details+'</b>'+(has(17)?tr('<span class="pcGoldLabel">Edizioni in oro · ')+gilt()+' / '+editions+'</span>':'')+'</div><div class="pcRoute">'+tiles+'</div></div><div class="pcDock">'+cta+'</div>','pcMap pcLand'+c);
 let el=root.querySelector('.pcCurrent');if(n>=low+5&&el){const box=$('pcScroll');box.scrollTop=Math.max(0,el.offsetTop-box.offsetTop-(box.clientHeight-el.offsetHeight)*.42)}
}
function preview(step=0){
 if(!isPreview||!showPanel())return;
 clearTimers();won=false;sheet=null;
 if(stickerDemo){
  L=levelInfo(2);setSheet();R=createRun();R.s[0]=fitting(sheet,R.s,0,1,1,0);render();return
 }
 L=levelInfo(step?32:30);R=createRun();render()
}
function previewEnd(){
 let first=L.t===4;
 sound.hit('win');buzz(14);
 postTimer=setTimeout(()=>{
 if(stickerDemo){
  root.insertAdjacentHTML('beforeend',tr('<div class="pcWin"><div class="pcTicket"><h2>Foglio completo!</h2><p>La tua partita è rimasta invariata.</p>')+btn(tr('Torna al gioco'),'exit','pcMain')+'</div></div>');return
 }
 let name=first?tr('Ricamo riuscito!'):tr('Spilla smaltata!');
 let explanation=first?tr('Ora unisci i colori della spilla.'):tr('Trovi queste due lavorazioni sul Garda, dal livello 31. La tua partita è rimasta al suo posto.');
 root.insertAdjacentHTML('beforeend',tr('<div class="pcWin" role="status"><div class="pcTicket"><small>Prova ')+(first?'1':'2')+tr(' di 2</small><div class="pcStars">')+stars(score())+'</div><h2>'+name+'</h2><p>'+explanation+'</p>'+btn(first?tr('Prova lo smalto →'):tr('Torna a Print Club'),first?'preview2':'exit','pcMain')+'</div></div>')
 },restful()?150:650)
}
// Only a contract's last phase pays. Save progress during every phase.
function reverseHoop(n){
 const [w,a,b,holes]=hoops[n],flip=x=>w*w-1-x;
 return {t:4,hoop:[w,flip(b),flip(a),holes.map(flip)]}
}
const commissions=[
 [tr('La maglia sbagliata'),[]],
 [tr('Il grande festival'),[{t:0,layers:'omil',title:tr('Maglia dello staff')}]],
 [tr('L’ultimo rotolo'),[{t:2,cut:['AABBC','ADBBC','ADDEC','FFDEE','FGGGE']}]],
 [tr('Il giro del lago'),[reverseHoop(2),{t:5,enamel:'bcaabcbbabbababc',par:4}]],
 [tr('I colori del molo'),[{t:1,jars:['bbae','ecdf','cbfd','bdae','adae','ccff','','']}]],
 [tr('Vedette al vento'),[{t:3,piles:['dea','cac','adb','bde','bec']},reverseHoop(4)]],
 [tr('L’ultima pista'),[{t:2,cut:['AAABBC','ADDBBC','EEDBBC','FEDHHG','FFFGHG','FGGGHH']},{t:0,layers:'bmifBY',rack:'FmbYiBfds',title:tr('Divisa di prova')}]],
 [tr('Le luci del mercato'),[{t:5,enamel:'cdecceabcbdacabadaebabdee',par:9},{t:1,jars:['dfdc','aede','ebab','dfba','fabc','ccfe','','']}]],
 [tr('La notte delle guide'),[reverseHoop(11),{t:2,cut:['AAABCC','ADBBCC','DDDBEE','DFFGEH','FFGGHH','FGGHHH']},{t:5,enamel:'adadcecbebebecdbbbaeaceecabdbcdbbcde',par:11}]]
];
function legFor(i,leg){
 const base=levelInfo(i);if(i%10!==9)return base;
 const id=Math.floor(i/10),[contract,steps]=commissions[id];
 if(leg<0||leg>steps.length||!Number.isInteger(leg))leg=0;
 const sub=steps[leg],out={...base,...sub,contract,leg,parts:steps.length+1,repair:id===0};
 if(id===1){
  const first=steps[0].layers;
  out.rack=[...new Set(base.rack.concat(first))].filter(ch=>first.includes(ch)||base.layers.includes(ch)).join('');
  if(!sub)out.title=tr('Maglia degli ospiti')
 }
 return out
}
function setSheet(){sheet=L.t===2?makeSheet(L.cut||sheetLayouts[L.b],!!L.cut||L.b>=2):null}
function anotherLeg(){
 const leg=L.leg+1,fees=3-score(),usedHint=!!(R.usedHint||hintPenalty()),assist=!!(R.assist||miaSaved());
 const following=legFor(L.index,leg);
 const currentL=L,currentR=R,currentSheet=sheet;
 L=following;setSheet();
 const newR={...createRun(),fees,usedHint,assist},newSheet=sheet;
 L=currentL;R=currentR;sheet=currentSheet;won=true;
 if(L.index===total()){C.run=newR;save()}
 const tip=$('pcTip');tip.textContent='✓ '+leg+'/'+L.parts+tr(' · Ora ')+names[following.t].toLowerCase();
 tip.classList.add('phaseDone');sound.hit('ring');
 postTimer=setTimeout(()=>{
  if(!active||L!==currentL||!won)return;
  clearTimers();L=following;sheet=newSheet;R=newR;won=false;
  render();root.querySelector('.pcWork')?.classList.add('pcUnfold');if(!Vault.preview()||openingDemo)Officina.teach(L,sheet?.rotation)
 },restful()?180:1100)
}
function next(){if(total()>=size)return map();openLevel(total())}
function station(l){
 if(!showPanel())return;clearTimers();won=false;R=null;L=l;sheet=null;
 if(L.t<0)return Officina.special(L,topBar(true));
 setSheet();let book=Officina.books[L.m];R=book.run?.index===L.index&&book.run.v===51?book.run:createRun();
 rememberRun();render();Officina.teach(L,sheet?.rotation)
}
function openLevel(i){
 if(!Number.isInteger(i)||i<0||i>total()||i>=size||!showPanel())return;
 clearTimers();won=false;L=levelInfo(i);R=null;
 if(C.picks[L.b]==null)return showBrief();
 const saved=i===total()&&C.run?.index===i&&(i!==0||C.run.v===51)?C.run:null;
 if(!saved||saved.leg!=null)L=legFor(i,saved?.leg||0);
 setSheet();R=saved||createRun();
 if(festa&&i===4&&!saved&&!isPreview&&!teamDemo&&total()===4){
  R.s=L.layers.slice(0,-1);R.hist=[...R.s].map((_,k)=>R.s.slice(0,k));
  note=tr('Prova libera · Completa la stampa con il telaio ')+inks[L.layers.at(-1)].name+'.'
 }
 if(L.t===3&&R.failed&&R.s.bar.length<slots())R.failed=false;
 rememberRun();render();root.querySelector('.pcWork')?.classList.add('pcUnfold');if(!Vault.preview()||openingDemo)Officina.teach(L,sheet?.rotation)
}
function createRun(){
 let initial=[()=>'',()=>(L.jars||sortLayouts[L.b]).slice(),()=>sheet.parts.map(()=>null),()=>({piles:(L.piles||patchLayouts[L.b]).slice(),bar:''}),()=>[spool()[1]],()=>L.enamel||blanks[L.b-6]][L.t]();
 const bad=L.repair?L.rack.split('').find(id=>!L.layers.includes(id)):null;
 return {index:L.index,leg:L.leg,s:bad?L.layers[0]+bad+L.layers[1]:initial,hist:[],fixed:!!bad,undo:0,help:0,twists:sheet?sheet.parts.map(()=>0):[],par:L.t===1?sortPlan(initial).length:L.t===5?(L.par||floodPar[L.b-6]):0,failed:false}
}
function rememberRun(){
 if(L.m!=null){let book=Officina.books[L.m];if(!won&&L.n===book.stars.length){R.v=51;book.run=R;save()}return}
 if(L.daily){if(!won){C.dayRun={d:L.daily.d,mode:L.t,layers:L.daily.layers,run:R};save()}return}
 if(L.index===total()){R.v=51;C.run=R;save()}
}
function choose(k){
 if(!L||C.picks[L.b]!=null)return;
 if(k!==0&&k!==1)return;
 C.picks[L.b]=k;C.terms??=[];C.terms[L.b]=1;save();openLevel(L.index)
}
function regularAllowance(){if(L.m!=null)return Math.max(0,Officina.corrections(L)-2*Number(staff(0))-1);
 return [0,2,2,0,1,0][L.t]+Number(!L.daily&&L.t===2&&!!state.shop50?.claimed.includes(3))+Number(!L.daily&&favor(L.b-1)==="undo")+Number(has(12))+freeMoves(L.t)+Number(!L.daily&&(L.b===1||L.b===5)&&helped(L.b-1))
}
// The score charges one star per two excess corrections. Mia covers only the first such star.
function allowance(){return regularAllowance()+(staff(0)?2:0)}
function miaSaved(){return staff(0)&&effort()>regularAllowance()&&score()>1}
function effort(undo=false){return R.undo+Number(undo)+(L.t===1||L.t===5?Math.max(0,R.hist.length-Number(undo)-R.par):0)}
function freeClues(){if(L.m!=null)return Officina.clues(L);
 if(isPreview)return 1;
 return Stories.clue()+Number(!L.daily&&L.t===0&&!!state.shop50?.claimed.includes(1))+Number(!L.daily&&favor(L.b-1)==="clue")+Number(staff(0))+Number(has(10)&&L.t===0)+Number(precise([5,8,2,4,4,5][L.t]))+Number(L.b===2&&helped(1))
}
function hintPenalty(){return Math.max(0,R.help-freeClues())}
function score(undo=false){
 return Math.max(1,3-(R.fees||0)-hintPenalty()-Math.ceil(Math.max(0,effort(undo)-allowance())/2))
}
function storyLimit(){return Math.max(1,3-Math.floor(L.index/30)-Number(L.bet))+allowance()}
function check50(){
 if(won)return false;
 if(L.m==null){
  if(isPreview||teamDemo||L.daily)return false;
  const tight=L.t===5||L.t===1,margin=storyLimit();
  if(R.undo>margin||tight&&R.hist.length+R.undo>=R.par+margin){
   won=true;C.run=null;C.chain=0;save();
   root.insertAdjacentHTML('beforeend','<div class="pcWin"><div class="pcTicket"><h2>'+bi('Facciamo un’altra prova?','Give it another go?')+'</h2><p>'+bi('Hai finito le mosse. Le lire restano in cassa.','Out of moves. You keep your lire.')+'</p>'+btn(tr('Riprova'),'open:'+L.index,'pcMain')+btn(tr('Laboratorio'),'exit','pcPlain')+'</div></div>');return true
  }
  return false
 }
 const tight=L.t===5||L.t===1;
 if(R.undo>Officina.corrections(L)||tight&&R.hist.length+R.undo>=Officina.limit(L,R)){
  won=true;Officina.fail(L);return true
 }
 return false
}
function commit(s,fx){
 if(won||R.failed)return;
 Cue.learn('game'+L.t);
 delete R.hintShown;R.hist.push(R.s);R.s=s;sel3=-1;note='';highlight=[];sound.hit(fx);buzz(6);
 let ok=L.t===0?s.length===L.layers.length&&matches(s,L.layers):L.t===1?sorted(s):L.t===2?s.every(Boolean):L.t===4?s.at(-1)===spool()[2]:L.t===5?new Set(s).size===1:s.piles.every(p=>!p)&&!s.bar;
 if(ok){note=[tr('Stampa riuscita!'),tr('Colori pronti!'),tr('Foglio completo!'),tr('Terne completate!'),tr('Ricamo riuscito!'),tr('Smalto uniforme!')][L.t];render();handFinish();return finish()}
 if(check50())return;
 if(L.t===0&&s.length===L.layers.length&&L.m!=null&&R.undo===Officina.corrections(L)){won=true;return Officina.fail(L)}
  if(L.t===0&&s.length===L.layers.length)note=tr('Le stampe sono diverse. Annulla l’ultimo strato.');
 if(L.t===1&&!s.some((x,i)=>x&&s.some((y,j)=>i!==j&&(y||x!==x[0].repeat(x.length))&&pour(s,i,j))))note=tr('Nessun travaso utile. Annulla la mossa.');
 if(L.t===4&&!around(s.at(-1),spool()[0]).some(canStitch))note=tr("Filo bloccato. Torna indietro di un punto.");
 if(L.t===3&&s.bar.length===slots()){R.failed=true;if(L.m==null&&L.index===total())C.chain=0;buzz(28)}
 rememberRun();render()
}
function back(){
 if(!R.hist.length||won)return;
 let peel=L.t===2?R.s.findIndex((p,i)=>p&&!R.hist.at(-1)[i]):-1,removed=peel>=0?liftSticker(peel):null;
 let protectedBefore=miaSaved();
 delete R.hintShown;R.s=R.hist.pop();R.undo++;R.failed=false;sel3=-1;highlight=[];note=!protectedBefore&&miaSaved()?tr('Mia · Ho salvato una stella!'):'';stamp=null;if(check50())return;sound.hit(peel>=0?'peel':'tap');rememberRun();render();showSticker(removed)
}
function restart(){
 if(won||!R)return;clearTimers();if(L.contract){L=legFor(L.index,0);setSheet()}R=createRun();rememberRun();render()
}
function finish(){
 if(!won&&L.m!=null){
  won=true;const completed=L;
  postTimer=setTimeout(()=>{if(active&&won&&completed===L)Officina.finish(L,score(),miaSaved())},restful()?100:L.t===0?1050:650);return
 }
 if(won)return;if(L.leg+1<L.parts)return anotherLeg();won=true;if(isPreview)return previewEnd();if(L.daily)return dayFinish();let n=L.index,fresh=n===total(),points=score(),reward=0,delivery=0,bonus=0,doubled=false;
 let previous=state.cash,crewReport=null;
 let old=C.scores[n]||0;C.scores[n]=Math.max(old,points);
 if(fresh){
  C.run=null;C.chain=!R.usedHint&&hintPenalty()===0?C.chain+1:0;doubled=C.chain>0&&C.chain%3===0;
  let referral=L.b===4&&helped(3)?10:favor(L.b-1)==="share"?15:0;
  crewReport=Crew.work(points,true,R.assist||miaSaved());
  bonus=crewReport.bonus+(crewReport.project||0)+gainFor(L.t)+referral;
  reward=(24+4*points+L.b*4)*(doubled?2:1)+bonus;
  if(L.k===4){
   delivery=committed(L.b)?orderFee(L.b,Number(L.bet)):(L.bet?(points===3?90:10):45)+(L.hard?55:L.large?80:0);
   if(favor(L.b)==='reuse')delivery+=85;
   if(L.b===2&&helped(2)){
    if(order.some(i=>i>0&&i<10&&!has(i)))C.voucher=65;
    else delivery+=65
   }
   if(L.b===5&&helped(5)&&!state.keeps.includes('flag'))state.keeps.push('flag')
  }
  if(L.k===4)delivery+=Officina.delivery(face(L.b),points);
  reward+=delivery+(points===3&&state.shop50.claimed.includes(5)?5:0);state.cash+=reward
 }
 if(L.t===0){
  let gold=has(17)&&points===3,print=L.layers+(gold?'G':'');let a={title:(gold?tr('Oro · '):'')+L.title,layers:print,tray:print,fabric:'#fff6df',valley:true};
  archive(a,points);
  if(gold){C.gold??=[];if(!C.gold.includes(n))C.gold.push(n);sceneDirty=true}
 }
 // The same purchase applies to every completed phase, but pays once per level.
 if(L.contract&&L.leg>0)for(let k=0;k<L.leg;k++){
  const part=legFor(n,k);
  if(!part.t)archive({title:part.title,layers:part.layers,tray:part.layers,fabric:'#fff6df',valley:true},points);
  else for(const i of toolsFor(part.t))archive({title:types[i]+' · '+L.contract,layers:L.layers,tray:L.layers,productType:i,fabric:null,valley:true},points)
 }
 let products=madeToOrder();
 save();if(fresh||points>old)Officina.sync(0);sound.hit('win');buzz(15);
 let bank=root.querySelector('.pcCash');if(bank)bank.textContent=state.cash+' G';
 let memo={n,fresh,points,reward,delivery,doubled,previous,products,bonus,crewReport};
 postTimer=setTimeout(()=>celebrate(memo),restful()?210:[1080,795,980,840,885,815][L.t])
}
function restful(){return !!Vault.quiet()}
function celebrate(m){
 if(!L||L.index!==m.n||!active||!won)return;
 if(teamDemo){
  const help=staff(0)?(m.crewReport?.saved?tr('La correzione non ti è costata punti.'):tr('Con Mia potevi annullare una mossa senza perdere una stella.')):(m.crewReport?.win?tr('Teo ha chiuso l’accordo.'):tr('Teo ha tenuto i due timbri. Il prossimo lavoro da tre stelle chiuderà l’accordo.'));
  root.insertAdjacentHTML('beforeend',tr('<div class="pcWin"><div class="pcTicket"><small>Fine della prova</small><h2>')+stars(m.points)+' · +'+m.reward+' G</h2><p>'+help+'</p>'+Crew.receipt(m.crewReport)+tr('<p>La tua partita è rimasta invariata.</p><button class="pcMain" onclick="location.reload()">')+(keyDemo?tr('Riprova dall’inizio'):tr('Prova con ')+(staff(0)?'Teo':'Mia'))+'</button>'+btn(tr('Torna al gioco'),'exit','pcPlain')+'</div></div>');return
 }
 let last=L.k===4,end=m.n===size-1,i=L.b,chapterDone=m.fresh&&(m.n+1)%30===0;
 let sub=m.fresh?('+'+m.reward+' G'+(m.doubled?tr(' · Paga base ×2'):'')+(m.delivery?tr(' · di cui ')+m.delivery+tr(' per la consegna'):'') ):tr('Miglior risultato · ')+stars(C.scores[m.n]);
 let label=m.points===3?Finish.praise[L.t]:L.t===0?tr('Stampa riuscita!'):L.t===1?tr('Colori pronti!'):L.t===2?tr('Taglio riuscito!'):L.t===3?tr('Set completi!'):L.t===4?tr('Ricamo riuscito!'):tr('Smalto uniforme!');
 let goods=m.products||[],piece=goods[0],earned=(last&&m.fresh&&committed(i))?briefs[i][2+Number(L.bet)][3]:chapters[i][4];
 if(last&&m.fresh&&i===2&&helped(2)&&!C.voucher)earned=tr('Ho venduto i ritagli. Ho incluso i 65 G nella consegna.');
 let itemArt=!last&&piece&&L.t!==0?canvasTag('souvenir',420):'',detail='';
 if(!last&&m.points===3){
  if(L.t&&!piece)itemArt=Finish.feature(Finish.proof(L.t,R.s,L.piles||patchLayouts[L.b],jarColors,chip,L.t===2?sheetView(true):'',L.t===4?spool()[0]:L.t===2?sheet.w+'/'+sheet.h:1));
  const tally=L.t===3?(L.piles||patchLayouts[L.b]).join('').length/3:R.s.length;
  detail='<span class="frStat">'+Finish.caption(L.t,R.hist.length,R.par,tally)+'</span>'
 }
 let growth='';
 let received=m.fresh&&last&&(m.n%10===9||i<6&&!state.shop50.claimed.includes(i))?'<small class="awardLine">'+bi('Ti aspetta un regalo in laboratorio','You have a gift at the workshop')+'</small>':'';
 const party=false;
 if(party)growth='';
 const frameIt=!party&&i===0&&last&&m.fresh&&!state.picture&&!state.roomWish&&!Cue.done('hang')&&L.t===0&&Room.printable(L.layers);
 const doneArt=L.t===0&&(last||!m.fresh)?btn(canvasTag('done',420)+tr('<span>↻ Ristampa</span>'),'reprint','reprintTicket'):canvasTag('done',420);
 let result='<div class="pcWin" role="status"><div class="pcTicket'+(m.points===3?' frTop':'')+'">'+(last&&m.fresh?'<div class="pcDelivered">'+portrait(face(i))+doneArt+Imprint.delivery()+'</div><small>'+client(i)[0]+' · '+client(i)[1]+'</small>':L.t===0?doneArt:itemArt)+'<div class="pcStars" aria-label="'+m.points+bi(m.points===1?' stella':' stelle',m.points===1?' star':' stars')+'">'+[1,2,3].map(n=>'<i class="'+(n<=m.points?'goldStar':'')+'">'+(n<=m.points?'★':'☆')+'</i>').join('')+'</div><h2>'+(m.fresh&&last?(end?tr('La vetta è tua!'):chapterDone?tr('Capitolo completato!'):m.points===3?tr('Ordine perfetto!'):tr('Ordine consegnato!')):label)+'</h2>'+detail+
 (last&&m.fresh?'<p>«'+earned+'»</p>':'')+
 '<b>'+sub+'</b>'+(L.t===0&&has(17)&&m.points===3?'<div class="pcGoldNote">'+(gilt()===editions?tr('Collezione d’oro completa!'):tr('Edizione in oro · ')+gilt()+'/'+editions)+'</div>':'')+(piece?'<span class="pcGoods">'+goods.map(a=>types[a.productType]).join(' · ')+tr(' in Creazioni</span>'):'')+
 (end&&m.fresh?tr('<p>90 livelli completati · ')+medals()+'/270 ★</p>':'')+Crew.receipt(m.crewReport)+received+(last&&m.fresh&&i>0?'<div class="mailRow">'+Post.link(i-1,'inTicket')+(end?Post.link(i,'inTicket'):'<div id="storyPrompt">'+Stories.prompt()+'</div>')+'</div>':'')+growth+
 (m.n===0&&m.fresh&&!state.labName&&!Cue.done('style')?btn(Cue.roller+bi('Personalizza il laboratorio · Gratis','Customise your workshop · Free'),'firstStyle','pcHang pcCue','id="firstStyle44"'):'')+
 (frameIt?btn(Cue.roller+tr('Prova questa stampa sulla parete · Gratis'),'hang','pcHang pcCue','id="hangOrder"'):last&&m.fresh?Room.goalNote():'')+
 (party?btn(tr('Scegli il plotter · ')+item(2)[1]+' G →','equipment:2','pcMain'):last||!m.fresh?btn(!m.fresh||end?tr('Mappa dei livelli'):chapterDone?tr('Parti per ')+(i===5?tr('il Garda'):tr('la neve'))+' →':tr('Continua con ')+client(i+1)[0]+' →',!m.fresh||end?'map':'next','pcMain'):btn(tr('Avanti · ')+((m.n+1)%10===9?tr('Grande commessa'):names[codes[m.n+1]])+' →','continue','pcForward'))+'</div></div>';
 root.insertAdjacentHTML('beforeend',result);Post.fill(root);
 const win=root.querySelector('.pcWin');
 if(win&&!teamDemo&&!isPreview)win.insertAdjacentHTML('afterbegin','<div class="back51">'+svgBtn(tr('Laboratorio'),'home','exit')+'</div>');
 if(m.points===3)Finish.perfect(root.querySelector('.pcTicket'));
 if(last&&m.fresh&&!frameIt&&canBuy()&&goal()<10&&!Cue.done('machine'))root.querySelector('.pcTicket .pcGrowth')?.classList.add('pcCue');
 if(L.t===0)plot('done',L.layers+(has(17)&&m.points===3?'G':''),true);else if(piece)workPreview('pcsouvenir',piece);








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
const jarName={a:tr('Rosso'),b:tr('Blu'),c:tr('Giallo'),d:tr('Verde'),e:tr('Viola'),f:tr('Notte')};
function status(txt,bad=false){
 note=txt;let el=$('pcTip');if(el){el.textContent=txt;el.classList.toggle('pcWarn',bad)}
}
function promptText(){
 if(memoryPress())return R.s.length<2?bi('Ricorda il disegno. Dopo due colori lo copriamo.','Memorise the design. It hides after two colours.'):R.peek?bi('Completa il disegno a memoria.','Finish from memory.'):bi('Puoi dare un’ultima occhiata al campione.','You can take one last look at the sample.');
 if(L.repair&&R.fixed)return tr('Uno dei tre strati è di un altro ordine. Toccalo nella fila numerata per toglierlo.');
 if(L.t===2&&sel3<0&&R.s.some(Boolean))return tr('Trascina un adesivo per spostarlo. Toccalo per staccarlo.');
 if(L.contract&&L.t===2&&sel3<0)return tr('Usa tutto il foglio, senza scarti. Due tocchi per ruotare il pezzo.');
 if(L.index===19&&L.contract&&!R.hist.length)return L.leg?tr('Stessi telai, nuova grafica. Ora stampa per gli ospiti.'):tr('Prima la maglia dello staff, poi quella degli ospiti con gli stessi telai.');
 if(L.t===4)return tr('Dal rosso alla stella. Tocca o trascina su ogni foro una volta, senza diagonali.');
 if(L.t===5)return tr('Tocca un colore vicino alla stella o alla zona unita. Colora tutta la spilla.');
 if(L.t===0&&L.m==null&&!L.daily&&has(17)&&L.index<total()&&R.s.length!==L.layers.length)return tr('Ricrea il campione con tre stelle per la versione in oro.');
 if(L.t===0)return R.s.length===L.layers.length?tr('Annulla uno strato e confronta le immagini.'):L.index<3?tr('Tocca un telaio o scorri in basso sul colore. Parti dallo sfondo.'):tr('Tocca un telaio o trascinalo in giù. Parti dallo sfondo.');
 if(L.t===1)return sel3<0?tr('Un colore per barattolo. Trascina da uno all’altro o toccali in ordine.'):tr('Scegli un barattolo vuoto o con lo stesso colore in cima.');
 if(L.t===2)return sel3<0?tr('Trascina tutti gli adesivi sul foglio.')+(sheet.rotation?tr(' Due tocchi per ruotarli.'):tr(' Oppure tocca un pezzo e poi il foglio.')):tr('Tocca una casella per posarlo.')+(sheet.rotation?tr(' Ritocca l’adesivo per ruotarlo.'):'');
if(L.m===6)return bi('Tocca la cima delle pile. Tre magneti uguali liberano spazio.','Tap the tops of piles. Three matching magnets clear space.'); if(L.t===3&&slots()-R.s.bar.length===1)return tr('Un solo posto libero. Cerca una patch che completi una terna.');
 return tr('Forma terne di patch uguali.')+(slots()===8?tr(' La ricamatrice ti dà un ottavo posto.'):tr(' Hai solo sette posti sul vassoio.'))
}
function meterLine(){
 let t=L.t,s=R.s,bar='';
 if(!t)bar=s.length+' / '+L.layers.length+tr(' telai');
 if(t===1)bar=R.hist.length+(R.hist.length===1?tr(' travaso'):tr(' travasi'))+tr(' · minimo ')+R.par;
 if(t===2)bar=s.filter(Boolean).length+' / '+s.length+tr(' adesivi');
 if(t===3)bar=((L.piles||patchLayouts[L.b]).join('').length-s.piles.join('').length-s.bar.length)/3+' / '+((L.piles||patchLayouts[L.b]).join('').length/3)+tr(' terne');
 if(t===4)bar=s.length+' / '+(spool()[0]**2-spool()[3].length)+tr(' punti');
 if(t===5)bar=R.hist.length+(R.hist.length===1?tr(' mossa'):tr(' mosse'))+tr(' · ★★★ entro ')+(R.par+allowance());
 return bar
}
function flagged(id){return highlight.includes(id)?' pcHinted':''}
function memoryPress(){return L.m===0&&L.n>=5&&!R.fixed}
function rackView(){
 let items=[...L.rack].map((id,i)=>{
  let at=R.s.indexOf(id);
  return btn(canvasTag('ink'+i,200)+'<span>'+inks[id].name+'</span>'+(at<0?'':'<b>'+(at+1)+'</b>'),'ink:'+id,'pcFrame'+('iurowFYJD'.includes(id)?' pcPale':'')+(at>=0?' printed':'')+flagged(id),R.fixed||at>=0||R.s.length===L.layers.length?'disabled':'')
 }).join('');
 let slots=Array.from(L.layers,(_,i)=>R.fixed&&R.s[i]?btn(canvasTag('slot'+i,100)+'<b>'+(i+1)+'</b>','strip:'+i,'stripPick'+flagged('strip'+i),tr('aria-label="Togli strato ')+(i+1)+' · '+inks[R.s[i]].name+'"'):'<span class="'+(R.s[i]?('iurowFYJD'.includes(R.s[i])?'pcFull pcPale':'pcFull'):'')+'">'+(R.s[i]?canvasTag('slot'+i,100):i+1)+'</span>').join('');
 return tr('<div class="pcProof"><div><small>Campione</small><div class="pcSample">')+canvasTag('goal')+(memoryPress()&&R.s.length>=2?btn(R.peek?bi('A memoria','From memory'):bi('Rivedi una volta','Peek once'),'peek','peek51',R.peek?'disabled':''):'')+tr('</div></div><div class="pcActual"><small>La tua stampa</small><div class="pcPrintArea">')+canvasTag('proof')+(stamp?Press.sheet:'')+'</div></div></div><div class="pcSlots">'+slots+'</div><div class="pcFrames" style="--cols:'+Math.ceil(L.rack.length/2)+'">'+items+'</div>'
}
function jarView(){
 return '<div class="pcJars" style="--per:'+Math.ceil(R.s.length/2)+'">'+R.s.map((s,i)=>{
  let ok=s.length===4&&s===s[0].repeat(4);
  let to=sel3>=0&&pour(R.s,sel3,i),teach=!isPreview&&!Cue.done('game1')&&!R.hist.length&&!highlight.length;
  return btn('<div class="pcGlass'+(to&&teach?' pcCue':'')+'">'+[...s].map(c=>'<div style="background:'+jarColors[c]+'">'+jarGlyph[c]+'</div>').join('')+'</div><b>'+(ok?'✓':i+1)+'</b>','jar:'+i,'pcJar'+(to?' pcDropTarget':'')+(i===sel3?' pcPour':'')+(ok?' pcSealed':'')+flagged(i),'aria-pressed="'+(i===sel3)+tr('" aria-label="Barattolo ')+(i+1)+(s?tr(' · dall’alto ')+[...s].reverse().map(c=>jarName[c]).join(', '):tr(' vuoto'))+(to?tr(' · puoi versare qui'):'')+'"')
 }).join('')+'</div>'
}
function patchView(){
 let content=R.s.piles.map((p,i)=>{
  let top=p.slice(-1),more=p.slice(-2,-1);
  return btn((more?'<span class="pcUnder">'+chip(more)+'</span>':'')+(top?'<span class="pcTop">'+chip(top)+'</span><b>'+p.length+'</b>':''),
   'take:'+i,'pcPile'+flagged(i),top?tr('aria-label="Pila ')+(i+1)+' · '+badgeName[top.charCodeAt(0)-97]+' · '+p.length+tr(' rimaste"'):'disabled')
 }).join('');
 return '<div class="pcPiles" style="--per:'+(R.s.piles.length>6?4:3)+'">'+content+'</div><div class="pcBox'+(slots()-R.s.bar.length===1?' bnLastSlot':'')+(slots()===8?' pcEight':'')+'">'+Array.from({length:slots()},(_,i)=>'<span class="'+(R.s.bar[i]&&R.s.bar.includes(R.s.bar[i].repeat(2))?'bnPair':'')+'">'+(R.s.bar[i]?chip(R.s.bar[i]):'')+'</span>').join('')+'</div>'
}
function sheetView(artOnly=false){
 let grid=Array.from({length:sheet.w*sheet.h},(_,i)=>btn(sheet.holes.includes(i)?'×':'','cell:'+i,(sheet.holes.includes(i)?'pcHole':'')+flagged('c'+i),tr('aria-label="Riga ')+(1+Math.floor(i/sheet.w))+tr(' colonna ')+(i%sheet.w+1)+'"')).join('');
 let laid=R.s.map((q,i)=>{
  if(!q)return '';
  let p=shape(sheet.parts[i],q.r),w=Math.max(...p.map(c=>c[0]))+1,h=Math.max(...p.map(c=>c[1]))+1;
  return '<div class="pcGlued" data-glue="'+i+'" style="top:'+100*q.y/sheet.h+'%;left:'+100*q.x/sheet.w+'%;width:'+100*w/sheet.w+'%;height:'+100*h/sheet.h+'%">'+pieceIcon(i,q.r)+'</div>'
 }).join('');
 if(artOnly)return laid;
 let bench=R.s.map((q,i)=>btn(q?'✓':pieceIcon(i,R.twists[i]),'piece:'+i,'pcPiece'+(sel3===i?' pcSelect':'')+flagged(i),tr('aria-label="Adesivo ')+badgeName[i]+'" '+(q?'disabled':''))).join('');
 return '<div class="pcBoard" id="pcBoard" style="--w:'+sheet.w+';--h:'+sheet.h+'">'+grid+laid+'</div><div class="pcPieces '+(sheet.parts.length>5?'pcDouble':'')+'" style="--per:'+(sheet.parts.length>5?Math.ceil(sheet.parts.length/2):sheet.parts.length)+'">'+bench+'</div>'
}
function render(){
 let counter=score(),content=[rackView,jarView,sheetView,patchView,stitchView,enamelView][L.t](),n=L.index+1;
 let segs=Array.from({length:5},(_,k)=>'<i class="'+(k<L.k?'passed':k===L.k?'on':'')+'"></i>').join('');
 let trail='<div class="pcHead">'+portrait(face(L.b))+'<div><small>'+client(L.b)[0]+' · '+client(L.b)[1]+'</small><b>'+names[L.t]+tr('</b></div><div class="pcStage"><small>Livello ')+id2(n)+' / 90</small><div>'+segs+'</div></div></div>';
 let title=L.k===4&&committed(L.b)?(L.large?tr('Maxi ordine'):L.hard?tr('Difficile'):tr('Consegna'))+' · '+orderFee(L.b,Number(L.bet))+' G':L.hard?tr('Difficile · +55 G'):L.large?tr('Maxi ordine · +80 G'):L.k===4?tr('Consegna'):L.t===0?L.title:bi('Prova ','Puzzle ')+(L.k+1)+'/5';
 let extra=gainFor(L.t)+(L.b===4&&helped(3)?10:favor(L.b-1)==='share'?15:0);
 if(extra&&L.index===total()&&L.k!==4)title=(gainFor(L.t)?types[toolsFor(L.t)[0]]:tr('Bottega'))+' · +'+extra+' G';
 if(L.contract){
  trail='<div class="pcHead specialJob">'+portrait(face(L.b))+tr('<div><small>Grande commessa · ')+client(L.b)[0]+'</small><b>'+L.contract+tr('</b></div><div class="pcStage"><small>Liv. ')+n+'</small><b>'+ (L.leg+1)+' / '+L.parts+'</b></div></div>';
  title=(L.t?names[L.t]:L.index===19?L.title:tr('Stampa'))+(L.leg===L.parts-1&&committed(L.b)?' · '+orderFee(L.b,Number(L.bet))+' G':'')
 }
 if(teamDemo){
  title=staff(0)?tr('Mia · Stella protetta'):tr('Teo · 2/3 perfetti');
  trail='<div class="pcHead">'+Crew.face(staff(0)?0:1)+tr('<div><small>Prova di squadra</small><b>Stampa con ')+people[state.team[0]][0]+'</b></div></div>'
 }
 if(stickerDemo){
  title=tr('Sposta gli adesivi');
  trail='<div class="pcHead">'+portrait(0)+tr('<div><small>Prova libera · Dolomiti</small><b>')+names[L.t]+'</b></div></div>'
 }else if(isPreview){
  title=L.t===4?tr('Ricamo'):tr('Spilla');
  trail='<div class="pcHead">'+portrait(0)+tr('<div><small>Prova libera · Garda</small><b>')+names[L.t]+'</b></div><div class="pcStage"><small>'+(L.t===4?'1':'2')+tr(' di 2</small></div></div>')
 }
 if(L.daily){
  let info=L.daily;title=dayScore(info.d)?tr('Rigioca'):tr('Sfida di oggi');
  trail='<div class="pcHead">'+portrait(info.who)+'<div><small>'+info.title+'</small><b>'+names[L.t]+'</b></div><div class="pcStage"><small>'+DayClub.short(info.d)+'</small></div></div>'
 }
 if(L.m==null&&!isPreview&&!teamDemo&&!L.daily){
   const tight=L.t===1||L.t===5;
   title=tight?bi('Mosse rimaste ','Moves left ')+Math.max(0,R.par+storyLimit()-R.hist.length-R.undo):L.t===3?bi('Posti liberi ','Free slots ')+(slots()-R.s.bar.length):bi('Correzioni ','Corrections ')+Math.max(0,storyLimit()-R.undo)
 }
 if(L.m!=null){
  trail='<div class="pcHead">'+'<div class="mark51">'+Imprint.icon(Imprint.index())+'</div><div><small>'+gear[L.m][0]+'</small><b>'+(L.t===3?tr('Magneti'):names[L.t])+'</b></div><div class="pcStage"><small>'+tr('Livello ')+n+'/100</small><progress class="bar51" max="100" value="'+n+'"></progress></div></div>';
  title=Officina.meter(L,R)
 }
 mount((L.daily?topBar(true):topBar())+trail+'<div class="pcTable"><div class="pcLine"><span>'+title+'</span><b>'+meterLine()+'</b></div><div class="pcWork pcType'+L.t+'">'+content+'</div><div class="pcResult">'+btn(stars(counter),'rules','pcScore',tr('aria-label="Punteggio e regole"'))+(L.m!=null?'<button class="pcFullShop" data-act="rules">'+bi('Come si gioca','How to play')+'</button>':L.daily?btn(dayRibbon(L.daily),'daily','pcCalendarLink'):teamDemo?'<span class="pcDemo">'+(staff(0)?tr('Prova ad annullare'):tr('3 stelle per +60 G'))+'</span>':isPreview?tr('<span class="pcDemo">La partita resta invariata</span>'):ribbon())+'<span class="pcRun">'+(L.m!=null?(L.k+1)+'/5':isPreview||teamDemo?'':L.daily?(DayClub.seasonal?stamps(L.daily)+'/7':DayClub.short(L.daily.d)):(L.index<total()?tr('Riprova'):(C.chain%3===2&&!R.usedHint&&hintPenalty()===0?tr('Paga ×2'):tr('Serie ')+(C.chain%3)+'/3')))+'</span></div></div>'+
 '<div class="pcAdvice" aria-live="polite" id="pcTip">'+(note||promptText())+'</div>'+
 '<div class="pcActions">'+Bench.commands(btn,icon,staff(0)&&!R.help,R.hist.length,L.leg,R.hist.length&&score(true)<counter,R.help<freeClues()?0:counter>1?1:2,R.hintShown)+'</div>'+
 (R.failed?tr('<div class="pcWin"><div class="pcTicket"><h2>Vassoio pieno</h2><p>Hai occupato tutti i posti. Riprova o annulla l’ultima mossa.</p>')+btn(L.leg?tr('Rifai la commessa'):tr('Riprova subito'),'reset','pcMain')+btn(tr('Annulla la mossa')+(score(true)<counter?' · −1★':''),'back','pcPlain')+btn(L.daily?tr('Sfida di oggi'):L.m!=null?bi('Livelli','Levels'):tr('Mappa'),'map','pcPlain')+'</div></div>':''),'pcLevel pcLand'+(L.daily?stageFor(L.daily):chapter(L.b)));
 if(noMoreHints()){let a=root.querySelector('[data-act="hint"]');if(a){a.disabled=true;a.textContent=bi('Aiuti finiti','No hints left')}}
 if(R.fixed)root.querySelector('.pcSlots')?.classList.add('findSpoil');
 if(!R.failed&&!L.repair)Cue.suggest(L.t,root,R.hist,sel3,highlight);
 if(L.t===0){
  plot('goal',L.layers);plot('proof',stamp?R.s.slice(0,-1):R.s);if(stamp){Press.auto(root.querySelector('.wetPass'),stamp,manualStroke);$('pcslot'+(R.s.length-1))?.classList.add('justSet')}
  [...L.rack].forEach((id,i)=>plot('ink'+i,id));[...R.s].forEach((id,i)=>plot('slot'+i,id));
  stamp=null
 }
}
function removeSpoil(i){
 if(!R.fixed||!R.s[i]||!L.repair)return;
 if(L.layers.includes(R.s[i])){
  R.undo++;if(check50())return;note=tr('Questo strato serve. Cerca la forma che manca nel campione.');highlight=[];buzz(15);sound.hit('tap')
 }else{
  delete R.hintShown;R.fixed=false;R.s=R.s.slice(0,i)+R.s.slice(i+1);R.hist=['',R.s[0]];highlight=[];
  sound.hit('peel');buzz([7,24,9]);note=tr('Recuperata! Ora completa la stampa.')
 }
 rememberRun();render()
}
function selectFrame(id){
 if(R.fixed)return;
 if(!L.rack.includes(id)||R.s.includes(id)||R.s.length>=L.layers.length)return;
 stamp=id;commit(R.s+id,manualStroke?'tap':'ink')
}
Bench.jars(root,()=>active&&L?.t===1&&R&&!won&&!pop.open?R.s:null,pour,(from,to,ok)=>{
 if(ok){sel3=from;jar(to)}
 else{render();if(to>=0&&to!==from)status(tr('Versa nel vuoto o sullo stesso colore.'),true)}
});
function jar(i){
 highlight=[];note='';
 if(sel3===i){sel3=-1;return render()}
 if(sel3<0){
  if(!R.s[i])return status(tr('Prima scegli il barattolo da versare.'));
  sel3=i;render();moveArt(root.querySelector('.pcPour'),[{transform:'translateY(0)'},{transform:'translateY(-9px)'}],285);return
 }
 let a=pour(R.s,sel3,i);
 if(!a){sel3=i;note=R.s[i].length===4?tr('È pieno. Hai selezionato il ')+(i+1)+bi('. Toccalo per deselezionarlo.','. Tap it again to deselect.'):tr('Hai selezionato il ')+(i+1)+bi('. Versa nel vuoto o sullo stesso colore.','. Pour into an empty jar or onto a matching colour.');return render()}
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
 let s=R.s.slice();s[i]=z;commit(s,'stick');landPiece(i)
}
function cell(k){
 let old=R.s.findIndex(p=>p?.cells.includes(k));
 if(old>=0){
  let lifted=liftSticker(old),a=R.s.slice();a[old]=null;R.undo++;commit(a,'peel');sel3=old;render();showSticker(lifted);return
 }
 let i=sel3;if(i<0)return status(tr('Tocca prima uno degli adesivi qui sotto.'));
 let choices=[],r=R.twists[i];
 for(let [dx,dy] of shape(sheet.parts[i],r)){
  let z=fitting(sheet,R.s,i,k%sheet.w-dx,Math.floor(k/sheet.w)-dy,r);
  if(z)choices.push(z)
 }
 if(!choices.length)return status(tr('Qui non entra. ')+(sheet.rotation?tr('Prova a ruotarlo.'):tr('Prova un’altra posizione.')),true);
 let guide=choices.find(z=>z.cells.every(c=>highlight.includes('c'+c)));if(guide)return place(i,guide);
 if(choices.length>1){
  let distance=q=>q.cells.reduce((s,n)=>s+(n%sheet.w-k%sheet.w)**2+(Math.floor(n/sheet.w)-Math.floor(k/sheet.w))**2,0);
  choices.sort((a,b)=>distance(a)-distance(b))
 }
 place(i,choices[0])
}
function noMoreHints(){return !isPreview&&!teamDemo&&!L.daily&&!R.hintShown&&R.help>=freeClues()+1}
function hint(){
 if(R.failed||won||noMoreHints())return;
 let undoMsg=tr('Da qui non si chiude. Annulla una mossa e riprova.');
 highlight=[];sel3=-1;
 if(R.fixed){
  let x=[...R.s].findIndex(id=>!L.layers.includes(id));
  note=tr('Togli lo strato ')+(x+1)+' · '+inks[R.s[x]].name;highlight=['strip'+x]
 }else if(L.t===0){
  let i=0;while(i<R.s.length&&R.s[i]===L.layers[i])i++;
  if(i<R.s.length)note=tr('Per la sequenza suggerita torna a ')+i+tr(' telai.');
  else{highlight=[L.layers[i]];note=tr('Prossimo telaio · ')+inks[L.layers[i]].name}
 }
 if(L.t===1){
  let a=sortPlan(R.s)?.[0];
  if(a){sel3=a[0];highlight=[a[1]];note=tr('Versa dal ')+(a[0]+1)+tr(' al ')+(a[1]+1)+'.'}
  else note=undoMsg
 }
 if(L.t===2){
  let p=fitPlan(sheet,R.s)[0]?.[0];
  if(p){sel3=p.i;R.twists[p.i]=p.r;highlight=[p.i,...p.cells.map(c=>'c'+c)];note=tr('Sistema l’adesivo nelle caselle dorate.')}
  else note=undoMsg
 }
 if(L.t===4){let a=stitchPlan(spool(),R.s);if(a){highlight=[a[0]];note=tr('Cuci il punto evidenziato.')}else note=undoMsg}
 if(L.t===5){let c=enamelPlan(R.s)[0];highlight=[c];note=tr('Ora scegli ')+jarName[c].toLowerCase()+'.'}
 if(L.t===3){
  let a=patchPlan(R.s);if(a){highlight=[a[0]];note=tr('Prendi la patch evidenziata.')}
  else note=tr('Prova ad annullare una mossa per aprire un’altra strada.')
 }
 if(highlight.length){
  if(!R.hintShown)R.help++;
  R.hintShown=true;
  if(staff(0)&&R.help===1)note='Mia · '+note
 }else note+=tr(' Indizio gratis.');
 rememberRun();render()
}
function rules(){
 let n=allowance(),msg=[
 tr('Trascina un telaio verso il basso per stendere il colore, oppure toccalo. Ogni strato copre il precedente.'),
 tr('Trascina un barattolo su un altro o tocca prima quello di partenza e poi quello di arrivo. Si sposta tutto il colore che ci sta. Ogni colore deve finire in un solo barattolo.'),
 tr('Trascina un adesivo sul foglio o tocca un pezzo e poi una casella. Sul foglio, trascinalo per spostarlo gratis o toccalo per staccarlo.')+(sheet?.rotation?tr(' Tocca due volte un pezzo libero per girarlo.'):''),
 tr('Completa le terne prima di esaurire i posti. Sotto ogni patch puoi intravedere la successiva.'),
 tr('Parti dal filo rosso. Trascina o tocca un foro alla volta, solo in orizzontale o verticale. Devi passarli tutti prima di chiudere sulla stella. Tocca il foro precedente per tornare indietro.'),
 tr('Tocca lo smalto sulla spilla o nella fila sotto. La zona della stella cambia colore e assorbe le caselle dello stesso colore che toccano un suo lato. Unisci tutta la spilla. Il minimo è di ')+R.par+tr(' mosse.')
 ][L.t];
 show('<small>'+(L.daily?tr('Sfida di oggi'):isPreview?tr('Prova libera'):tr('Livello ')+(L.index+1))+'</small><h2>'+names[L.t]+'</h2><p>'+msg+'</p>'+(L.contract?'<p>'+L.contract+' · '+L.parts+' '+(L.parts>1?tr('prove con stelle condivise. Da capo ricomincia tutta la commessa.'):tr('prova. Tocca lo strato estraneo per toglierlo gratis.'))+'</p>':'')+(staff(0)?tr('<p>Mia · Un indizio gratis e una stella protetta sulle correzioni.</p>'):'')+(staff(1)&&!teamDemo?tr('<p>Teo · +5 G per livello nuovo. Tre stelle in ')+(Crew.stats(1).perfect%3)+tr('/3 nuovi livelli per altri 60 G.</p>'):'')+tr('<p>Correzioni gratuite rimaste · ')+Math.max(0,n-effort())+tr(' su ')+n+'.'+([1,5].includes(L.t)?tr(' Ogni mossa oltre il minimo di ')+R.par+tr(' conta come correzione.'):'')+tr(' Gli indizi extra costano una stella. Rivedere lo stesso indizio è gratis.</p><p>')+(L.daily?tr('La sfida non cambia la serie dei 90 livelli. Puoi riscuotere il premio una volta al giorno.'):tr('Ogni tre vittorie di fila la paga base raddoppia. Gli indizi gratuiti mantengono la serie.'))+tr('</p><button class="primary" onclick="pop.close()">Continua</button>'))
}
function act(action){
 if(hand)return;
 if(action==='continue'&&won&&L&&R&&L.index===total()-1&&L.k!==4){clearTimers();return next()}
 let [key,idx]=action.split(':'),i=Number(idx);
 if(key==='today')return playDay(i);
 if(key==='daily')return daily();
 if(key==='equipment'&&!(won&&L?.leg+1<L?.parts)){
  // Advance under the dialog so its purchase (or dismissal) returns to the next puzzle.
  if(won&&active&&L&&L.index===total()-1&&L.k!==4&&i===goal()&&canBuy()&&root.querySelector('.pcTicket button.pcGrowth')){
   next()
  }
  return seeTool(i)
 }
if(key==='exit')return exit();
 if(key==='peek'&&L&&R&&memoryPress()&&!R.peek&&!won){
  const button=root.querySelector('.peek51');if(!button)return;
  R.peek=true;rememberRun();button.disabled=true;button.textContent=bi('A memoria','From memory');button.classList.add('look51');
  setTimeout(()=>button.classList.remove('look51'),1900);return
 }
 if(L?.m!=null&&key==='map')return Officina.open(L.m);
 if(L?.m!=null&&key==='rules'&&!won)return Officina.teach(L,sheet?.rotation,null,true);
 if(key==='preview2'&&won&&isPreview)return preview(1);
 if(key==='region'&&[0,1,2].includes(i))return map(i);
 if(key==='map'&&L?.daily)return daily();
 if(key==='map')return map(L&&!(won&&L.index===total()-1)?chapter(L.b):undefined);
 if(key==='audio')return sound.settings();
 if(key==='reprint'&&won&&L?.t===0&&!L.daily)return Press.open({title:L.title,layers:L.layers+(has(17)&&score()===3?'G':'')});
 if(key==='firstStyle'&&won&&L?.index===0)return Room.open();
 if(key==='hang'&&won&&L?.k===4&&L.t===0&&!isPreview)return Room.open(L.layers+(has(17)&&score()===3?'G':''));
 if(key==='next'){if(won&&L?.k===4&&$('hangOrder'))Cue.mark('hang');return next()}
 if(key==='open')return openLevel(i);
 if(key==='pick')return choose(i);
 if(!L||!R||won||holding)return;
 if(key==='sew'&&L.t===4)sew(i);
 else if(key==='dip'&&L.t===5)tint(idx);
 else if(key==='strip')removeSpoil(i);
 else if(key==='ink')selectFrame(idx);
 else if(key==='jar')jar(i);
 else if(key==='take')take(i);
 else if(key==='piece')selectPiece(i);
 else if(key==='cell')cell(i);
 else if(key==='back')back();
 else if(key==='reset'){
  if(!R.failed&&(R.hist.length>=4||L.leg))Bench.confirmReset(restart,!!L.leg);
  else restart()
 }
 else if(key==='hint')hint();
 else if(key==='rules')rules()
}
root.addEventListener('click',e=>{
 let button=e.target.closest('[data-act]');
 if(!button||button.disabled||button.isConnected===false)return;
 if(button.dataset.act.startsWith('sew:')&&e.detail>0&&window.PointerEvent)return;
 act(button.dataset.act)
});

// Touch, pointer and button input commit the same moves. Visual layers never enter the save.
let hand=null,manualStroke=false;
function releaseHand(){
 if(hand){sound.liftBlade();hand.target.style.removeProperty('transform');hand.target.style.removeProperty('filter');hand.skin?.remove();hand=null}
}
root.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0||!active||!R||won||hand||pop.open||R.failed)return;
 const el=e.target.closest('button[data-act]');if(!el||el.disabled)return;
 let [type,id]=el.dataset.act.split(':'),target;
 if(type==='ink'&&L.t===0&&!R.fixed)target=root.querySelector('.pcPrintArea');
 else return;
 if(!target)return;
 hand={id,type,target,el,y:e.clientY,x:e.clientX,pid:e.pointerId,height:Math.max(58,Math.min(116,target.clientHeight*.65)),p:0};
 el.setPointerCapture?.(e.pointerId)
});
root.addEventListener('pointermove',e=>{
 const h=hand;if(!h||h.pid!==e.pointerId||won)return;
 const dy=e.clientY-h.y,dx=e.clientX-h.x;
 if(!h.dragging&&Math.hypot(dx,dy)<8)return;
 h.p=Math.max(h.p,cl(dy/h.height));
 if(!h.dragging){
  h.dragging=true;
  h.target.querySelectorAll('.wetPass,.pressLid').forEach(el=>el.remove());
  plot('proof',R.s);h.target.insertAdjacentHTML('beforeend',Press.sheet);
  h.skin=h.target.querySelector('.wetPass');h.rub=Press.hand(h.skin,h.id);
  buzz(5);sound.hit('contact')
 }
 h.rub(h.p,dx);
 if(!h.notch&&h.p>=.45){h.notch=true;buzz(8)}
});
root.addEventListener('pointerup',e=>{
 let h=hand;if(!h||h.pid!==e.pointerId)return;releaseHand();
 if(!h.dragging||won)return;
 e.preventDefault();
 if(!h.p){render();return}
 manualStroke=h.p;try{selectFrame(h.id)}finally{manualStroke=false}
});
function dropHand(e){if(hand&&(!e?.pointerId||hand.pid===e.pointerId)){releaseHand();if(active&&!won)render()}}
root.addEventListener('pointercancel',dropHand);root.addEventListener('lostpointercapture',dropHand);window.addEventListener('blur',dropHand);
function handFinish(){
 const b=root.querySelector(['.pcPrintArea','.pcJars','.pcBoard','.pcBox','.pcCloth','.pcEnamel'][L.t]);
 if(!b||!b.insertAdjacentHTML)return;
 if(L.t===0){
  if(restful())return;
  b.insertAdjacentHTML('beforeend','<div aria-hidden="true" class="pressLid '+(manualStroke?'byHand':'')+'"><i></i></div>');
  Press.lift(b,manualStroke,inks[R.s.at(-1)].a);sound.hit(manualStroke?'hinge':'liftScreen');buzz(manualStroke?[9,90,12]:[5,410,12])
 }
 if(L.t===1){sound.hit('cork');if(!restful())root.querySelectorAll('.pcSealed .pcGlass').forEach((el,i)=>moveArt(el,[{transform:'translateY(0)'},{transform:'translateY(-5px)'},{transform:'translateY(0)'}],300,280+i*43))}
 if(L.t===2){
  sound.hit('strip');buzz([6,48,8,56,11]);if(restful())return;
  b.classList.add('vinylDone');
  b.insertAdjacentHTML('beforeend','<div aria-hidden="true" class="peelSheet"></div>');
  moveArt(b,[{transform:'none'},{transform:'perspective(600px) rotateX(7deg) rotateZ(-2deg) scale(1.02)'},{transform:'none'}],770,130)
 }
 if(L.t===3){sound.hit('pressSnap');if(!restful())moveArt(b,[{transform:'scale(1)'},{transform:'scale(.94)'},{transform:'scale(1)'}],320,390)}
 if(L.t===4){
  sound.hit('snip');buzz([6,185,18]);if(restful())return;
  const last=b.querySelector('.pcPin.head');if(!last)return;
  last.insertAdjacentHTML('beforeend','<span class="snip" aria-hidden="true"><svg viewBox="0 0 100 80"><path d="M37 39Q13 1 4 25T7 77" stroke="#ad4021" stroke-width="3" fill="none"/><g class="snipA"><path d="M64 45L3 38Q11 46 63 51" fill="#435457" stroke="#ffd889" stroke-width="2"/><circle cx="76" cy="50" r="13" stroke="#d88a25" stroke-width="7" fill="none"/></g><g class="snipB"><path d="M63 37L3 43Q19 31 64 31Z" fill="#ecf1de" stroke="#4f5b52" stroke-width="2"/><circle cx="76" cy="29" r="13" fill="none" stroke="#eeb43b" stroke-width="7"/></g><circle cx="43" cy="40" r="4" fill="#392f26"/></svg></span>')
 }
 if(L.t===5){sound.hit('polish');buzz([8,74,7]);if(!restful())b.classList.add('polished')}
}
function liftSticker(index){
 const el=root.querySelector('[data-glue="'+index+'"]');if(restful()||!el?.cloneNode)return;
 const layer=el.cloneNode(true);layer.removeAttribute('data-glue');layer.classList.add('liftSticker');return layer
}
function showSticker(layer){
 if(!layer)return;const board=$('pcBoard');board?.appendChild(layer);
 const a=moveArt(layer,[{transform:'none'},{transform:'perspective(450px) rotateX(33deg) translateY(-14%) rotateZ(-9deg)',opacity:1,filter:'drop-shadow(0 10px 6px #4e391e88)',offset:.52},{transform:'perspective(450px) rotateX(68deg) translateY(-92%) rotate(-12deg)',opacity:0}],440);
 if(a)a.onfinish=()=>layer.remove();else layer.remove()
}
// A piece on the sheet stays in the saved board until one legal drop is committed.
// Follow the original grip on the sheet, but lift new pieces above a fingertip.
root.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0||!active||won||L?.t!==2||!R||holding||pop.open)return;
 const el=e.target.closest('button[data-act]');if(!el||el.disabled)return;
 const [kind,k]=el.dataset.act.split(':');
 const i=kind==='cell'?R.s.findIndex(p=>p?.cells.includes(+k)):kind==='piece'?+k:-1;
 if(i<0||kind==='piece'&&R.s[i])return;
 holding={i,x:e.clientX,y:e.clientY,id:e.pointerId,el,touch:e.pointerType==='touch',from:R.s[i]};
 el.setPointerCapture?.(e.pointerId)
});
function dragPiece(e){
 const h=holding;if(!h||e.pointerId!==h.id)return;
 const dx=e.clientX-h.x,dy=e.clientY-h.y;
 if(!h.ghost&&Math.hypot(dx,dy)<7)return;
 const b=$('pcBoard'),rect=b.getBoundingClientRect(),unit=rect.width/sheet.w,r=h.from?.r??R.twists[h.i];
 if(!h.ghost){
  const p=shape(sheet.parts[h.i],r);
  h.w=Math.max(...p.map(a=>a[0]))+1;h.h=Math.max(...p.map(a=>a[1]))+1;
  h.ghost=document.createElement('div');h.ghost.className='pcGhost';h.ghost.innerHTML=pieceIcon(h.i,r);root.appendChild(h.ghost);
  if(h.from){
   root.querySelector('[data-glue="'+h.i+'"]')?.classList.add('pcSliding');
   b.classList.add('pcShifting');sound.hit('peel');buzz(5)
  }else h.el.classList.add('pcSelect')
 }
 const w=h.w*unit,height=h.h*unit;
 const X=h.from?rect.left+h.from.x*unit+dx:e.clientX-w/2;
 const Y=h.from?rect.top+h.from.y*unit+dy:e.clientY-height/2-(h.touch?Math.min(50,height/2):0);
 const x=(X-rect.left)/unit,y=(Y-rect.top)/unit;
 if(h.from){
  h.drop=fitting(sheet,R.s,h.i,Math.round(x),Math.round(y),r);
  h.ghost.classList.toggle('pcBlocked',!h.drop)
 }else{
  let best=1.02;h.drop=null;
  for(let a=Math.floor(x)-1;a<=Math.ceil(x)+1;a++)for(let d=Math.floor(y)-1;d<=Math.ceil(y)+1;d++){
   let dist=Math.hypot(a-x,d-y);if(dist>=best)continue;
   let z=fitting(sheet,R.s,h.i,a,d,r);if(z){h.drop=z;best=dist}
  }
 }
 Object.assign(h.ghost.style,{width:w+'px',height:height+'px',left:X+'px',top:Y+'px'});
 for(let [i,el] of [...b.querySelectorAll('button')].entries())el.classList.toggle('pcLanding',!!h.drop?.cells.includes(i))
}
root.addEventListener('pointermove',dragPiece);
root.addEventListener('pointerup',e=>{
 const h=holding;if(!h||h.id!==e.pointerId)return;
 dragPiece(e);holding=null;
 if(!h.ghost)return; // Keep native clicks for tap-to-remove and tap-to-turn.
 e.preventDefault();
 if(h.from&&(!h.drop||h.from.x===h.drop.x&&h.from.y===h.drop.y)){
  render();
  if(!h.drop)status(tr('Qui non entra. L’adesivo resta al suo posto.'),true);
  return
 }
 if(h.drop)place(h.i,h.drop);
 else{sel3=h.i;note=tr('Sposta l’adesivo finché le caselle si illuminano.');render()}
});
function cancelPiece(e){
 if(!holding||e.pointerId!=null&&holding.id!==e.pointerId)return;
 holding=null;if(active&&!won)render()
}
root.addEventListener('pointercancel',cancelPiece);
root.addEventListener('lostpointercapture',cancelPiece);
window.addEventListener('blur',cancelPiece);
function finalMedal(){
 let guides=helped(17);
 return '<svg class="tile" viewBox="0 0 100 100"><circle cx="50" cy="50" r="47" fill="#192d31" stroke="#e8aa37" stroke-width="5"/><circle cx="50" cy="50" r="40" fill="'+(guides?'#ffcd61':'#a4d6da')+'" stroke="#fff1ba" stroke-width="3"/><path fill="#16403d" d="'+(guides?'M14 66L40 31L48 43L60 23L88 66ZM40 70H60V78H40Z':'M50 12L60 39L88 39L66 56L74 82L50 65L26 82L34 56L12 39L40 39Z')+'"/></svg>'
}
return {story:b=>briefs[b],station,leaveStation:exit,daily,preview,install,toolDescription,nextPerk,gift:i=>i===16?finalMedal():badge([6,3,0,1,2,4,5,7][i-8]).replace('<svg','<svg class="tile"'),next,map,more,guide,active:()=>active,setGarage,total,medals,machineActivity,contractTitle:i=>commissions[i][0],postal:b=>levelInfo(5*b+4).layers}
})();
