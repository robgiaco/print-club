// A posted print is reconstructed from the signed order, even for an older save.
const Post=(()=>{
 const notes=[
 ['Le tue maglie sono arrivate in vetta prima di me. Quelli in foto hanno riaperto il sentiero!','La terrazza è finita. Ho tenuto l’ultima maglia per il primo ospite.'],
 ['Le nuove iscritte si sono presentate al via tutte insieme. Le riconosci?','Sul podio ha alzato la maglia al posto della coppa. Poi l’ha regalata alla sua allenatrice.'],
 ['Il tuo cartone è diventato un cartello. Ora nessuno sbaglia più tenda.','Sono partite anche le ultime confezioni. Una è finita in un campeggio in Norvegia!'],
 ['Il laboratorio vicino ha riaperto. Ci siamo fatti la prima foto tutti assieme.','Ogni ospite ha trovato la tua serie numerata in camera. La 001 l’ho tenuta io.'],
 ['Con la prima quota l’illustratrice ha stampato una piccola serie tutta sua.','La tavoletta nuova è arrivata. Guarda come sta il suo disegno in vetrina!'],
 ['Hanno portato la tua maglia nella prima uscita del soccorso. Rientrati tutti al sicuro.','La spedizione è partita. Questa è la nostra ultima mattina al campo base.'],
 ['Il primo giorno di vela, ognuno con la sua sacca di scampoli.','Tutto esaurito sul battello. Il capitano ha ordinato la sua per primo.'],
 ['Mio fratello ha finito il giro sulla bici adattata. Guardalo in testa al gruppo!','La maglia della gara è già piena di firme. La prima era la mia.'],
 ['Guarda i segnapassi. Le lucine in mezzo sono lucciole vere.','Con le spille abbiamo pagato un mese di sorveglianza. Le lucciole sono tornate.'],
 ['Gli artigiani hanno posato l’ultima asse. Tutti in divisa, persino per la foto.','Il parapetto è nuovo. Questa sera ci sediamo tutti qui a guardare il lago.'],
 ['I ragazzi della veleria hanno portato la loro metà a bordo. Ci siamo incontrati al largo.','Abbiamo steso le tue maglie ad asciugare. Da lontano sembravano vele.'],
 ['Le vedette si vedevano fin dall’altra riva. Grazie per aver pensato a loro.','La nuova radio ci ha sentiti dalla boa più lontana. Oggi nessuno ha perso la rotta.'],
 ['Stanotte nessuno ha avuto freddo. I tuoi ritagli sono ancora cuciti sulle coperte.','Ci siamo svegliati con il fuoco ancora acceso. La legna ci basta per una settimana.'],
 ['Il pettorale numero uno è già passato per tre mani. Tutti hanno potuto gareggiare.','I noleggi sono pagati. Domattina si torna in pista!'],
 ['Le ultime guide hanno seguito i tuoi segnavia fino alle tende.','La navetta ha fatto quattro viaggi. Abbiamo brindato con l’ultimo autista.'],
 ['La sarta ha venduto tutto. Le abbiamo lasciato il posto anche per domani.','Un banco lungo tutta la piazza. L’ultima felpa l’ha comprata il sindaco.'],
 ['La classe ha rifatto il disegno di mia nonna. Le sarebbe piaciuto.','Il museo lo ha messo in vetrina, accanto all’originale di mia nonna.'],
 ['Le guide hanno portato in cima la tua ultima stampa. Il prossimo tratto lo apriamo insieme.','Guarda quante luci sul sentiero che avete salvato. Da qui si vede perfino il garage.']
 ];
 const arrived=b=>Number.isInteger(b)&&b>=0&&b<18&&state.valley.picks[b]!=null&&Route.total()>=Math.min(90,b*5+10);
 const all=()=>notes.map((_,b)=>b).filter(arrived).reverse();
 const key=b=>'@'+b,valid=k=>typeof k==='string'&&/^@\d{1,2}$/.test(k)&&arrived(+k.slice(1));
 const q=b=>Number(state.valley.picks[b]===1);
 const where=b=>['Dolomiti','Garda','Inverno'][Math.floor(b/6)],name=b=>cast[b%6][0];
 const cache=new Map();
 function draw(b){
  const layers=Route.postal(b),sale=q(b),id=b+'-'+layers+'-'+sale;
  if(cache.has(id))return cache.get(id);
  const c=tex(480),g=c.getContext('2d'),lake=b>=6&&b<12,winter=b>=12,night=b%6===2||b===17||b===12&&sale;
  const dark='#19383c',red='#bc5035',gold='#ffb643',white='#ffefd2',light=winter?'#f0ede0':'#b9bc79';
  const p=(d,v)=>path(g,d,v),r=(x,y,w,h,v)=>{g.fillStyle=v;g.fillRect(x,y,w,h)},line=(d,v,w=4)=>stroke(g,d,v,w);
  const at=(x,y,z,paint)=>{g.save();g.translate(x,y);g.scale(z,z);paint();g.restore()};
  g.lineJoin=g.lineCap='round';
  r(0,0,480,480,grad(g,0,0,0,300,...(night?['#172646','#365974','#e4aa80']:lake?['#2a8c9d','#f3d9aa','#ffad64']:winter?['#668eae','#eab5aa','#ffd881']:['#489598','#f9ce87','#f38751'])));
  dot(g,326-(b%3)*78,113,62,night?white:'#ffdf84');
  if(night)for(let k=0;k<57;k++)dot(g,(k*77)%480,(k*37)%147,1+k%2,white);
  else for(let j=0;j<4;j++)box(g,((b+j)*163)%570-60,61+j*20,111-j*7,4+j%3,6,'#ffeaca92');
  p('M0 198L47 142 86 178 140 86 162 122 174 114 230 179 289 128 330 173 391 93 421 152 441 140 480 185V300H0Z',night?'#354764':'#897471');
  p('M73 198L140 86 126 154 141 148 127 182 159 154 174 114 196 146 176 139 172 179 151 207ZM329 186L391 93 378 146 391 138 354 201Z',night?'#688096':'#efb282');
  p('M109 138L140 86 162 122 174 114 201 147 176 130 163 151 141 111 126 139 126 124ZM359 134L391 93 421 152 395 128 390 143 380 123Z',white);
  p('M0 161Q93 191 206 244Q335 212 480 160V431H0Z',night?'#203948':'#3e6e65');
  if(lake){
   r(0,233,480,202,grad(g,0,233,0,404,night?'#567987':'#80c9b8',night?'#13374c':'#16748a'));
   for(let i=0;i<38;i++)r(i*153%465,238+i*39%120,7+i%6*5,2,'#fff5b478');
   for(let k=0;k<(b===10?3:2);k++)at(130+k*127,258+15*k,.65+k*.3,()=>{p('M-28 0H35L21 10H-20Z',dark);p('M0 -70V-4H-34Z',white);p('M5 -57L31 -5H5Z',sale?red:gold)})
  }else{
   p('M0 271Q190 228 480 276V430H0Z',light);
   p('M0 281Q129 245 280 269Q382 292 230 315L35 454H335L319 348Q490 278 305 255Q106 224 0 266Z',winter?'#bed5d6':'#edc382')
  }
  for(const [x,y,z] of [[6,307,2.1],[68,286,1.3],[422,285,1.6],[474,385,2.8],[105,282,.86],[380,286,1]])at(x,y,z,()=>{
   p('M0 -95L-22 -51H-14L-32 -22H-20L-37 0H37L20 -22H32L14 -51H22Z',dark);
   if(winter)p('M0 -95L-22 -51L-3 -65 15 -65Z',white)
  });
  if(!lake&&b%6!==2){
   at(sale?144:300,265,sale?1.13:.76,()=>{
    r(-72,-80,144,82,'#a74b32');p('M-80 -77L0 -139 80 -77Z','#a74b32');line('M-88 -77L0 -143 88 -77',dark,14);
    if(winter)line('M-88 -84L0 -150 88 -84',white,9);
    for(let i of [-52,37])for(let y of [-65,-34])r(i,y,17,23,gold);
    r(-16,-42,32,44,dark);r(-12,-37,23,15,gold);dot(g,0,-94,11,white);
    if(sale){r(-97,-3,199,9,'#793e29');for(let i=-89;i<=96;i+=17)r(i,-32,7,32,dark);r(-96,-32,196,6,'#e69652')}
   })
  }else if(!lake){p('M30 303L133 182 242 304Z','#db643f');p('M71 303L133 182 171 303Z',gold);p('M102 302L133 227 144 302Z',dark)}
  if(b%6===1)for(let x of [88,184]){dot(g,x,319,37,dark);dot(g,x,319,30,light);line('M88 319L126 262L184 319H88L134 319L123 252M182 319L163 245H188',red,8)}
  if(b%6===3||sale&&lake){r(0,368,480,58,'#b67e50');for(let i=0;i<8;i++)r(0,369+9*i,480,2,'#825438');for(let i=0;i<=480;i+=70)r(i,300,10,75,dark);r(0,294,480,11,'#784637')}
  if(night)for(let k=0;k<22;k++){let x=k*177%475,y=235+k*37%160;dot(g,x,y,7,'#ffb43230');dot(g,x,y,2.5,'#ffdd78')}
  function shirt(){
   p('M-25 1L-56 13 -98 46 -74 82 -54 71 -50 148H50L54 71 74 82 98 46 56 13 25 1Q0 24-25 1',white);
   line('M-93 54L-73 78M93 54L73 78M-49 140L49 140','#e2c29b',3);
   g.drawImage(compose(layers),-51,25,102,102)
  }
  if(!sale){
   for(let [x,y,z] of [[188,277,.68],[312,251,1.17]])at(x,y,z,()=>{
    r(-53,67,108,97,dark);line('M-66 59L-95 110M68 57L91 105','#bd7548',24);
    r(-17,-31,34,55,'#ac6542');dot(g,0,-29,36,'#3e2925');dot(g,0,-47,34,red);box(g,-39,-44,78,17,7,gold);
    shirt()
   })
  }else{
   line('M0 208Q254 295 480 185',dark,4);
   at(323,235,1.12,()=>{g.rotate(-.091);shirt();for(let x of [-35,35])box(g,x,-8,8,31,2,'#754833')});
   if(b%6===2){r(28,337,136,68,'#cf904c');r(25,329,142,12,gold);r(81,329,16,76,red)}
  }
  if(winter)for(let i=0;i<120;i++)dot(g,(i*71)%480,(i*141)%408,1+i%3,'#fff6df99');
  r(0,413,480,67,white);txt(g,where(b).toUpperCase()+'   /   '+cast[b%6][1].toUpperCase(),240,454,21,dark,425);
  g.lineWidth=15;g.strokeStyle=white;g.strokeRect(0,0,480,480);
  if(cache.size>5)cache.delete(cache.keys().next().value);cache.set(id,c);return c
 }
 // Each claimed commission has a numbered print showing that very delivery.
 const medal=k=>typeof k==='string'&&/^#(?:[89]|1[0-6])$/.test(k)&&state.opened.includes(+k.slice(1))&&Route.total()>=(+k.slice(1)-7)*10;
 function award(i){
  const n=(i-7)*10,b=n/5-1,seq=Route.postal(b),id='award'+i+seq;
  if(cache.has(id))return cache.get(id);
  const c=tex(480),g=c.getContext('2d'),gold='#eab049',cream='#fff0cc',base=['#1b4e47','#904129','#203451'][(i-8)%3];
  box(g,0,0,480,480,0,base);g.strokeStyle=gold;g.lineWidth=5;g.strokeRect(16,16,448,448);
  txt(g,'PRINT CLUB   /   N° '+n,240,64,25,cream,374);
  for(let k=0;k<36;k++){let a=k*Math.PI/18;dot(g,240+159*Math.sin(a),242+159*Math.cos(a),3,gold)}
  dot(g,240,242,150,gold);dot(g,240,242,143,cream);g.drawImage(compose(seq),95,96,290,290);
  for(let j=0;j<3;j++)txt(g,'★',201+39*j,410,27,gold);
  txt(g,Route.contractTitle(i-8),240,445,24,cream,404);
  if(cache.size>7)cache.delete(cache.keys().next().value);cache.set(id,c);return c
 }
 const art=k=>valid(k)?draw(+k.slice(1)):medal(k)?award(+k.slice(1)):compose(k);
 function link(b,style=''){
  return '<button class="postLetter '+style+'" onclick="Post.open('+b+')"><canvas width="112" height="112" data-post="'+b+'"></canvas><span>Cartolina di '+name(b)+'<small>'+where(b)+' · Leggi e appendi</small></span><i>›</i></button>'
 }
 const fill=root=>root.querySelectorAll('canvas[data-post]').forEach(c=>c.getContext('2d').drawImage(draw(+c.dataset.post),0,0,c.width,c.height));
 function gallery(){
  const xs=all();return xs.length?'<h3>Cartoline · '+xs.length+'</h3><div class="postGallery">'+xs.map(b=>link(b)).join('')+'</div>':''
 }
 function open(b){
  if(!arrived(b))return;
  show('<section class="postSolo"><small>Posta da '+cast[b%6][1]+'</small><canvas id="postArt" width="480" height="480" aria-label="Cartolina di '+name(b)+'"></canvas><p>«'+notes[b][q(b)]+'»</p><h2>'+name(b)+'</h2><button class="primary" onclick="Post.hang('+b+')" '+(state.picture===key(b)?'disabled':'')+'>'+(state.picture===key(b)?'✓ Già appesa':'Appendi in laboratorio · Gratis')+'</button><button onclick="'+(Route.active()?'pop.close()':'prize()')+'">'+(Route.active()?'Torna alla consegna':'Tutti i regali')+'</button></section>');
  $('postArt').getContext('2d').drawImage(draw(b),0,0)
 }
 function hang(b){
  if(!arrived(b))return;
  pop.close();Room.open(key(b))
 }
 return {medal,gallery,link,arrived,all,valid,art,open,hang,fill,key,name,where}
})();
const WorkshopLife=(()=>{
 let targets=[];
 function weather(g,w,h,t){
  if(t===4||!tour40&&Route.total()%8!==3&&Route.total()%8!==4)return;
  g.save();g.fillStyle='#284e681a';g.fillRect(0,0,w,h);
  g.lineWidth=Math.max(.9,w/540);g.strokeStyle='#e7ffff9c';g.beginPath();
  for(let i=0;i<78;i++){
   let x=w*((i*119%173)/173),y=h*((i/78+clock*(.89+i%3*.31))%1);
   g.moveTo(x,y);g.lineTo(x-w*.012,y+h*.029)
  }
  g.stroke();g.restore()
 }
 function artist(g,i,k){
  const skin=i?'#e7a26e':'#f1bc8a',ink='#292524',hair=i?'#4a2d21':'#35201d',gold='#ecaa36',coat=i?'#ba5631':'#236b66',paper='#fff2ce';
  const p=(d,v)=>path(g,d,v),line=(d,v,w=2)=>stroke(g,d,v,w),circle=(x,y,n,v)=>dot(g,x,y,n,v);
  g.lineJoin=g.lineCap='round';
  line('M-7 -26L-8 -4M6 -26L8 -4',ink,9);
  line('M-8 -3H-13M7 -3H12','#34231d',6);line('M-15 -1H-5M4 -1H14','#cc8b4b',2);
  g.translate(0,Math.sin(k*2)*.84);
  if(!i)for(let n of [-17,-10,11,17])circle(n,-49,10,hair);
  p('M-9 -44Q-20 -43-18 -26L-14 -20H13L18 -29Q16 -44 6 -44Z',coat);
  line('M-9 -44L-2 -34L6 -44',paper,3);
  if(!i){line('M-12 -42L-9 -27M10 -42L9 -28',gold,3);line('M-17 -38L-15 -29M16 -37L16 -29',paper,6);line('M-20 -36L-14 -37M14 -35L19 -34',ink)}
  g.save();g.translate(0,-57);g.rotate(.052*Math.sin(k*2.7));
  for(let x of [-15,15])circle(x,2,4,skin);
  circle(0,0,17,hair);box(g,-14,-13,28,29,12,skin);
  if(i){
   p('M-14 -1Q-11 10 0 7Q10 10 14 -2L13 9Q9 18 0 18Q-13 18-14 3',hair);
   p('M-19 -5L-18 -12Q-10 -25 6 -20Q17 -17 18 -6L5 -12Z',gold);
   p('M-19 -7Q-4 -14 14 -10Q23 -9 24 -4Q8 -6-17 -3Z','#fbd05d');line('M-3 -19L-5 -11','#ac6029',1.5)
  }else{
   p('M-19 1Q-24-21-4-21Q16-22 19-4Q8-8 7-14Q-1-6-14-6L-16 4Z',hair);
   for(let x of [-15,-9,0,7])circle(x,-14,6,hair);
   line('M-16 -9L-10 -13',gold,2.4);line('M-4 0H4',ink);
   for(let x of [-7,7]){circle(x,0,7,ink);circle(x,0,5.6,'#ffd3a0');circle(x-2,-2,1.3,paper)}
  }
  for(let x of [-7,7])if(k%5.1<.15)line('M'+(x-1)+' 1h3',ink);else circle(x,1,1.75,ink);
  line('M-3 9Q1 12 5 8',i?paper:'#92382a',1.5);g.restore();
  if(i){
   box(g,-16,-37,32,17,1,'#dd9b57');line('M-1 -36V-22','#ffe098',5);box(g,6,-34,7,5,.5,paper);
   line('M-17 -33L-14 -26M17 -33L14 -26',skin,6)
  }else{
   p('M-14 -31L7 -37 15 -23-7 -18Z',paper);line('M-7 -26L-2 -30L6 -27',coat,1.7);
   line('M-17 -32L-10 -24M16 -32L'+(5+3*Math.sin(k*7))+' -28',skin,6);
   line('M'+(3+3*Math.sin(k*7))+' -26l6 -11',gold,2)
  }
 }
 function actors({g,nx,ny,t,live,pt,scale,shadow,cube,bar,pot,carton,look}){
  if(live)targets=[];
  const now=live?clock:0,dim=t>=2?1.32:t?1.08:.84;
  const x=nx*.59,y=ny-3;
  if(state.team.length){
   // A narrow bench with a mug for everyone, steam and the first sketch.
   shadow(x-23,y-21,46,22);cube(x-20,y-19,1,39,16,19,'#905631');
   cube(x-23,y-21,20,45,21,4,'#e1ac6d');
   if(staff(0)){cube(x-21,y-20,24,15,13,1,'#fffae5');bar(x-17,y-15,25,x-12,y-17,25,2,'#d77937')}
   for(let j=0;j<=state.team.length;j++){
    const u=x-10+j*12,v=y-5;
    pot(u,v,24,4,7,['#fff4d8','#ce5d36','#529b89'][j]);pot(u,v,31,3,.6,'#643627');
    bar(u,v,28,u+6,v,28,2,'#fff5ce');
    const [a,b]=pt(u,v,33);stroke(g,'M'+a+' '+b+'q'+(Math.sin(now*6+j)*5)+' -6 0 -12','#ffffff99',1.6)
   }
  }
  for(let i of state.team){
   const u=nx*(i ? .76 : .39),v=ny-4;
   shadow(u-12,v-8,20,8);g.save();g.translate(...pt(u,v,0));g.scale(dim,dim);
   artist(g,i,now*1.5+i*4);
   const name=people[i][0],ready=Stories.ready(i);
   box(g,-21,3,42,15,6,ready?'#ffcd68':'#142f2df0');txt(g,name+(ready?' !':''),0,14,11,ready?'#522b14':'#fff6d8',35);
   if(live){let m=g.getTransform();targets.push([i,m.e,m.f-30*m.d,23*m.a,43*m.d])}
   g.restore()
  }
  // The ginger cat alternates between its box and a walk along the edge.
  const sleep=state.team.length||Math.floor(now/11)%2===0;
  if(sleep){
   const u=nx-37,v=t?ny*.55:ny*.615;
   carton(u,v);carton(u-3,v-2,15);
   g.save();g.translate(...pt(u+7,v+5,31));g.scale(1.05,1.05);
   const coat='#d17b3d',dark='#4c2b21';
   box(g,-14,-11+Math.sin(now*3),26,14,8,coat);
   dot(g,7,-6,8,'#f4a552');path(g,'M0 -9L0 -17L6 -12L12 -17L15 -7Z','#f5a053');
   stroke(g,'M4 -6h2M10 -6h2',dark,1.6);dot(g,8,-3,2,'#ffe3bd');
   stroke(g,'M-12 -6Q-20 1-10 3L'+(-3+4*Math.sin(now*2.4))+' 4',coat,5);
   stroke(g,'M-7 -10l1 4M-2 -10l1 3','#ac5224',2);g.restore()
  }
  return !sleep
 }
 function touch(x,y){
  const h=targets.find(([,a,b,w,h])=>Math.abs(x-a)<w&&Math.abs(y-b)<h);
  if(!h)return false;Stories.talk(h[0]);return true
 }
 return {weather,actors,touch}
})();
const Stories=(()=>{
 const script=[
  ['La firma di Mia','Il negozio compra i miei bozzetti se togliamo la firma. Oppure possiamo stamparli qui, con il mio nome.','Lasciamo la tua firma','Un indizio gratis in più per 5 nuovi livelli.','Una tiratura senza firma','Dopo 3 nuovi lavori il negozio paga 90 G.','Una ragazza mi ha chiesto una dedica sulla prima maglia. Non mi era mai successo.','Tutto venduto. La prossima volta provo a chiedere che lascino il mio nome.','srmiFa','odlwc'],
  ['Una promessa di Teo','Un marchio vuole tutta la produzione. Ho già promesso un piccolo lotto al club del paese. Possiamo dividere il lavoro o chiedere al club di aspettare.','Manteniamo la promessa','Il club versa 25 G su ciascuno dei prossimi 5 lavori.','Accettiamo l’esclusiva','180 G con 3 lavori perfetti nei prossimi 5.','Il club ci ha invitati alla prima partita. Hanno tenuto due posti in tribuna.','Abbiamo consegnato in tempo. Ho già richiamato il club per il prossimo lotto.','bmifBY','numfg']
 ];
 const story=i=>Crew.stats(i).project;
 const ready=i=>staff(i)&&!teamDemo&&Crew.stats(i).jobs>=(i?12:8)&&!story(i);
 const quota=(i,a)=>!i&&a===1?3:5;
 const clue=()=>staff(0)&&story(0)?.pick===0&&!story(0).done?1:0;
 const name=i=>people[i][0];
 function talk(i){
  if(!staff(i)||busy||teamDemo)return;
  const [title,line,...opts]=script[i],a=story(i);
  const close=Route.active()?'Torna alla consegna':'Torna al laboratorio';
  const face='<div class="crewStory">'+Crew.face(i)+'<small>'+name(i)+' · '+people[i][1]+'</small><h2>'+title+'</h2>';
  let body;
  if(ready(i)){
   body='<p>«'+line+'»</p>'+[0,1].map(n=>'<button class="storyOption" onclick="Stories.accept('+i+','+n+')"><strong>'+opts[n*2]+'</strong><span>'+opts[n*2+1]+'</span></button>').join('')
  }else if(!a){
   body='<p>«'+(i?'Sto aspettando una chiamata per un lavoro importante.':'Sto disegnando qualcosa di mio. Ti farò vedere il primo bozzetto.')+'»</p><b>'+Crew.stats(i).jobs+' / '+(i?12:8)+' lavori insieme</b>'
  }else{
   const p=a.pick;
   body='<small>'+opts[p*2]+'</small><p>'+(a.done?'«'+(a.failed?'Il marchio non ha confermato il premio. Pazienza, ho tenuto una stampa per noi.':opts[4+p])+'»':opts[p*2+1])+'</p>'+
   '<div class="crewPromise">'+a.n+' / '+quota(i,p)+(i&&p?' lavori · '+a.stars+' perfetti':' lavori')+(a.coins?' · +'+a.coins+' G':'')+'</div>'+
   (a.done?'<button class="primary" onclick="pop.close();Room.open(\''+opts[6+p]+'\')">Appendi la stampa di '+name(i)+'</button>':'')
  }
  show(face+body+'<button class="storyClose" onclick="pop.close()">'+close+'</button></div>')
 }
 function accept(i,p){
  if(!ready(i)||![0,1].includes(p))return;
  Crew.stats(i).project={pick:p,n:0,coins:0,stars:0};save();sound.hit('ring');refreshLinks();talk(i)
 }
 function advance(i,points,level,report){
  const a=story(i);if(!a||a.done||i===0&&!a.pick&&!level)return;
  a.n++;if(points===3)a.stars++;a.done=a.n>=quota(i,a.pick);
  const extra=i===0?(a.pick&&a.done?90:0):a.pick?(a.done&&a.stars>=3?180:0):25;
  a.coins+=extra;report.project=(report.project||0)+extra;
  if(a.done){
   a.failed=!!(i&&a.pick&&a.stars<3);
   report.finished??=[];report.finished.push(name(i));sceneDirty=true
  }
 }
 function print(i){const a=story(i);return a?.done?script[i][8+a.pick]:''}
 function link(i){
  const a=story(i);
  return '<button class="storyLink '+(ready(i)?'waiting':'')+'" onclick="Stories.talk('+i+')">'+Crew.face(i)+'<span>'+(ready(i)?'Parla con '+name(i):script[i][0])+'<small>'+(a?(a.done?'Stampa da appendere':a.n+'/'+quota(i,a.pick)+' · '+script[i][2+a.pick*2]):ready(i)?'Decidete insieme':'Dopo '+(i?12:8)+' lavori insieme')+'</small></span><i>›</i></button>'
 }
 const prompt=()=>state.team.filter(ready).slice(0,1).map(link).join('');
 function refreshLinks(){
  const target=$('storyPrompt');if(target)target.innerHTML=prompt();
  if(studio&&!Route.active())refresh()
 }
 return {ready,talk,accept,advance,clue,link,prompt,print}
})();
const Parcel=(()=>{
 // The machine has already been paid for. The paper is purely tactile and opens itself as well.
 function wrap(panel,i){
  if(i<1||i>9||!panel?.isConnected||!panel.insertAdjacentHTML||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
  panel.insertAdjacentHTML('beforeend','<button class="newParcel" aria-label="Scarta '+gear[i][0]+'"><span class="parcelSide leftWing"><i>'+Imprint.icon(Imprint.index())+'</i></span><span class="parcelSide rightWing"><b>PRINT<br>CLUB</b><em>↑ ↑</em></span><span class="parcelStrip"></span><strong>Apri il pacco →</strong></button>');
  const p=panel.querySelector('.newParcel');
  let done=false,hold=null;
  function open(){
   if(done||!p.isConnected||!p.closest('dialog[open]'))return;
   done=true;p.classList.add('torn');p.tabIndex=-1;
   sound.hit('tear');buzz([9,40,9,38,12]);setTimeout(()=>p.remove(),870)
  }
  p.onpointerdown=e=>{hold=e.clientX;p.setPointerCapture?.(e.pointerId)};
  p.onpointermove=e=>{if(hold===null||done)return;
   let dx=Math.abs(e.clientX-hold);p.style.setProperty('--tear',cl(dx/55));
   if(dx>=44)open()
  };
  p.onpointercancel=()=>{hold=null;p.style.removeProperty('--tear')};
  p.onclick=open;setTimeout(open,950)
 }
 return {wrap}
})();
