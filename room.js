// Contextual cues mark the control itself. No timers, overlays or blocking steps.
const Cue=(()=>{
 const roller='<svg viewBox="0 0 28 28" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round"><path d="M20 7h3q2 0 2 2v3q0 2-2 2l-10 2v3"/><rect x="3" y="3" width="17" height="8" rx="2.5" fill="#ffcd5f"/><path d="M6 4v6M9 4v2"/><rect x="11" y="18" width="4" height="8" rx="1.5" fill="#ebb469"/></svg>';
 let target='',node=null;
 const done=k=>!!state.visualTips?.[k];
 function learn(k){
  if(isPreview||!k||done(k))return;
  state.visualTips??={};state.visualTips[k]=true;
  if(target===k)clear()
 }
 function mark(k){learn(k);save()}
 function clear(){
  node?.classList.remove('pcCue');node=null;target='';
  $('studioTip')?.remove?.()
 }
 function again(){
  state.visualTips={replay:true};save();home()
 }
 const needsStyle=()=>!done('style')&&!state.roomWish&&(state.visualTips?.replay||(!state.labName&&!state.decor&&!state.floor&&!state.picture&&!state.roomOwned?.length));
 function garage(n){
  clear();if(!studio||isPreview||Route.active())return;
  const priority=[
   ['style',needsStyle()&&(n>0||doneCount()||state.visualTips?.replay),$('studioStyle')],
   ['play',!n,$('go')],
   ['machine',canBuy()&&goal()<10,$('tray').querySelector('.goal'),tr('Tocca la macchina qui sotto.')],
   ['gift',available().length&&!state.opened.length,$('joy'),tr('Apri il regalo in alto.')],
   ['works',!state.picture&&(state.portfolio?.length||doneCount()),$('undo'),tr('Appendi una stampa da Creazioni.')],
   ['crew'+state.team.length,Crew.vacancy()&&canBuy()&&isHire(goal()),$('help'),tr('Assumi da Squadra.')]
  ];
  const spot=priority.find(([k,when,el])=>when&&el&&!done(k));
  if(!spot)return;
  let [key,,el,line]=spot;
  target=key;node=el;
  if(key==='style'){
   el.insertAdjacentHTML('beforeend',tr('<span id="studioTip">Nome, simbolo<br>e colori <b>gratis</b></span>'))
  }
  if(line)Bench.tip(line)
  el.classList.add('pcCue')
 }
 function leave(){
  if(!target)return;
  if(target==='style'&&!done('sawStyle'))mark('sawStyle');
  else mark(target);
  clear()
 }
 function suggest(t,units,hist,selected,flagged){
  if(isPreview||done('game'+t)||hist.length||flagged.length||t===1&&selected>=0)return;
  const query=['.pcFrames','.pcJars',selected<0?'.pcPieces':'.pcBoard','.pcPiles','.pcPin.head i','.pcSwatches'][t];
  const area=units.querySelector(query);if(area)area.classList.add('pcCue')
 }
 return {roller,done,mark,learn,clear,again,garage,leave,suggest}
})();
// The same paint routines drive both the catalog samples and the live diorama.
const Room=(()=>{
 const host=$('roomEditor'),place=t=>['INK','DOCK','ALPINE',tr('CASA'),'NEON'][t];
 const printable=s=>s==='!eagle'||Post.valid(s)||Post.medal(s)||typeof s==='string'&&s.length>0&&[...s].every(id=>!!inks[id]?.a);
 decor.push([tr('Baita'),'#774331','#d8a268'],['Riviera','#216462','#95ccba'],['Aurora','#303052','#965774']);
 floors.push([tr('Larice'),'#ca814a','#e8ac69'],[tr('Scacchi'),'#275956','#fae6b6'],[tr('Maiolica'),'#307a92','#fff2da']);
 const catalog={
  sign:[tr('Insegna'),[tr('Base'),tr('Legno'),tr('Smalto'),'Neon'],[0,60,160,360],'M3 5H21V18H3ZM7 5V2M17 5V2M7 10H17M9 14H15'],
  lights:[tr('Luci'),[tr('Base'),tr('Lucciole'),tr('Lanterne'),tr('Rame')],[0,90,190,420],'M2 4Q12 11 22 4M5 6V10M12 8V13M19 6V10M3 13a2 2 0 1 0 4 0a2 2 0 1 0-4 0M10 16a2 2 0 1 0 4 0a2 2 0 1 0-4 0M17 13a2 2 0 1 0 4 0a2 2 0 1 0-4 0'],
  corner:[tr('Arredi'),[tr('Base'),tr('Serra'),tr('Relax'),tr('Vetrina')],[0,110,240,480],'M5 11V7Q5 4 8 4H16Q19 4 19 7V11M6 15H18V12a2 2 0 1 1 4 0V17Q22 19 20 19H4Q2 19 2 17V12a2 2 0 1 1 4 0ZM5 19V21M19 19V21'],
  decor:[tr('Pareti'),decor.map(v=>v[0]),[0,0,0,0,140,220,340],'M3 3H18V10H3ZM18 6H21V13H11V16M9 16H13V22H9Z'],
  floor:[tr('Suolo'),floors.map(v=>v[0]),[0,0,0,0,130,210,310],'M2 11L12 4L22 11L12 18ZM7 8L17 14M7 14L17 8M2 15L12 22L22 15'],
  picture:[tr('Stampe'),[],[],'M2 4H22V20H2ZM2 17L10 9L17 17M15 15L18 12L22 16M16 8H16.1']
 };
 const keys=Object.keys(catalog),owned=k=>state.roomOwned?.includes(k);
 function plaque(g,n,s,w,h){
  g.save();g.translate(-w/2,-h/2);
  const gold='#ffd981',navy='#163739',ink='#143634',milk='#fff2d6';
  if(n){
   box(g,1,4,w,h,4,'#1c130e60');
   box(g,0,0,w,h,5,[null,'#f1bb71',milk,'#2d2137'][n]);
   if(n===1){
    for(let i=1;i<5;i++)box(g,0,h*i/5,w,1.4,0,'#8e4a3440');
    for(let x of [5,w-5])for(let y of [5,h-5])dot(g,x,y,1.45,'#704233')
   }else{
    if(n===3){g.shadowColor='#ff6cb5';g.shadowBlur=6}
    box(g,2,2,w-4,h-4,4,n===2?navy:'#ff89a9');
    box(g,4,4,w-8,h-8,3,n===2?'#b9482b':'#312341')
   }
   txt(g,s.toUpperCase(),w/2,h*.704,h*.56,[null,'#63311e',milk,'#fff5cd'][n],w-16)
  }else{
   txt(g,s,w/2,h*.6,h*.6,ink,w*.9);box(g,w*.21,h*.8,w*.58,4,2,'#eea319')
  }
  g.restore()
 }
 function lamp(g,n,i,x,y){
  let col=n===2?['#ff7b51','#ffd56b','#81dfc8','#f8908e'][i%4]:'#ffd179';
  g.save();g.translate(x,y);
  g.fillStyle='#2c3530';g.fillRect(-1,0,2,n===3?10:5);g.translate(0,n===3?11:6);
  let r=[0,17,23,29][n],v=g.createRadialGradient(0,0,1,0,0,r);
  v.addColorStop(0,col+'cf');v.addColorStop(1,col+'00');dot(g,0,0,r,v);
  if(n===1){dot(g,0,1,4,col);dot(g,0,1,2.7,'#fff9ce')}
  if(n===2){
   dot(g,0,3,7.6,col);dot(g,-2,1,4.4,'#fff8dc62');
   for(let j of [-3,0,3])box(g,-6,j+3,12,.8,0,'#a2372938');
   box(g,-3,10,6,2,1,'#482b32')
  }
  if(n===3){
   dot(g,0,4,5,'#fffab7');box(g,-4,-7,8,7,2,'#513a30');
   path(g,'M-12 3Q0-13 12 3Z','#b74e2a');box(g,-12,2,24,2,1,'#ffb76a')
  }
  g.restore()
 }
 function wall(g,n,w,h,side){
  let v=decor[n];g.fillStyle=v[1+side];g.fillRect(0,0,w,h);
  if(n===4){
   for(let y=0;y<h;y+=12){g.fillStyle=y%24?'#36140417':'#fff6b711';g.fillRect(0,y,w,Math.min(11,h-y));g.fillStyle='#30170f70';g.fillRect(0,y,w,1)}
  }else if(n===5){
   g.fillStyle='#fae0aa';g.fillRect(0,h*.53,w,4);
   for(let x=0;x<w-3;x+=12){g.fillStyle='#fcf1d75e';g.fillRect(x,h*.53,2,h*.47)}
  }else if(n===6){
   g.fillStyle=grad(g,0,0,0,h,side?'#51436e':'#262340','#dc8068');g.fillRect(0,0,w,h);
   for(let i=0;i<w/6;i++)dot(g,(i*47)%w,(i*13)%(.53*h),i%4?.9:1.55,'#ffe9b7')
  }
 }
 function tiles(g,n,w,h,z){
  g.save();g.beginPath();g.rect(0,0,w,h);g.clip();
  let a=floors[n][1],b=floors[n][2],d=(n===4?15:n===5?29:26)*z;
  g.fillStyle=n===4?'#a56537':b;g.fillRect(0,0,w,h);
  for(let j=0;j*d<h;j++){
   let step=d*(n===4?4:1);
   for(let i=n===4?-1:0;i*step<w;i++){
    let x=i*step+(n===4?j%3*d:0),y=j*d;
    if(n===4){
     g.fillStyle=[a,b,'#d7985a','#e3a469'][(i+4+j*3)%4];g.fillRect(x,y,step-1,d-1);
     g.fillStyle='#fff7bd45';g.fillRect(x+step*.14,y+3,step*.62,.8)
    }else if(n===5){if((i+j)%2===0){g.fillStyle=a;g.fillRect(x,y,d,d)}}
    else{
     g.fillStyle='#a1b7a5';g.fillRect(x,y,d,1);g.fillRect(x,y,1,d);
     for(let q=0;q<4;q++)dot(g,x+d*(q%2?.66:.34),y+d*(q>1?.66:.34),d*.152,a);
     dot(g,x+d/2,y+d/2,d*.15,'#eba146')
    }
   }
  }
  g.restore()
 }
 function furniture(n,{cube,tree,pot,shadow,tile,bar}){
  let oak='#c88954',dark='#20413c';
  shadow(1,1,52,39);
  if(n===1){
   tree(11,11,1.6);tree(18,33,.98);tree(36,24,.75);
   for(let [x,y] of [[11,11],[18,33],[36,24]])pot(x,y,3,8,3,'#ffcb71')
  }
  if(n===2){
   tile(1,0,.4,58,43,'#e6b468');
   for(let x=3;x<59;x+=7)tile(x,0,.5,2,43,'#ffebc1');
   for(let x of [5,23])for(let y of [3,34])cube(x,y,1,3,3,8,oak);
   cube(3,1,8,25,38,10,'#ec814b');cube(1,1,12,7,38,23,'#d8613c');
   for(let y of [1,34])cube(3,y,13,26,6,12,'#ea7440');
   cube(8,9,18,6,14,13,'#ffe5ab');pot(45,26,1,5,11,dark);pot(45,26,12,12,3,oak);
   pot(45,26,15,4,6,'#fff4c9');pot(45,26,21,3,1,'#724223')
  }
  if(n===3){
   for(let y of [0,38])for(let x of [2,24])cube(x,y,0,3,3,55,dark);
   for(let j=0;j<3;j++){
    let z=5+j*22;cube(0,0,z,29,42,3,oak);
    if(j<2)for(let k=0;k<2;k++)for(let i=0;i<4;i++)cube(6,3+k*19,z+3+i*3,19,15,2.8,['#fcdd9f','#e96e46','#fff3dc','#4a9885'][(k+j+i)%4])
   }
   for(let i=0;i<2;i++){pot(15,10+i*20,52,8,9,i?'#ec7439':'#f6ba32');cube(14,4+i*20,52,14,12,2,i?'#e26f43':'#f6b426')}
  }
 }
 function sampleItem(g,key,i){
  g.save();g.scale(2,2);
  if(key==='sign'){
   g.translate(45,28);plaque(g,i,'INK',72,34)
  }else if(key==='lights'){
   if(!i){box(g,21,12,48,13,3,'#23423c');box(g,23,20,44,7,3,'#fff5cd');box(g,42,3,6,12,1,'#23423c')}
   else{
    stroke(g,'M1 8Q45 21 89 8','#26433c',2);
    for(let k=0;k<3;k++)lamp(g,i,k,18+27*k,k===1?15:11)
   }
  }else if(key==='corner'){
   if(!i){
    box(g,18,14,32,28,2,'#b07540');box(g,22,14,28,25,2,'#dfad71');box(g,31,14,8,11,0,'#ffecbc');
    box(g,44,26,26,19,1,'#92613b');box(g,48,26,22,17,1,'#de9359');box(g,54,26,7,9,0,'#ffe9b7')
   }else if(i===1){
    for(let k=0;k<7;k++){
     g.save();g.translate(44,34);g.rotate(k*.47-1.42);box(g,-5,-(k%2?32:25),10,k%2?33:26,6,['#367864','#204636','#83a364'][k%3]);g.restore()
    }
    path(g,'M30 30H58L54 50H34Z','#ad4b2c');box(g,28,28,32,7,2,'#ed9060')
   }else if(i===2){
    box(g,22,7,40,33,8,'#be4d2b');box(g,27,17,18,16,5,'#ffde87');
    for(let x of [22,58])box(g,x,40,5,9,2,'#70422c');
    box(g,16,31,53,13,5,'#f0894c');
    for(let x of [15,59])box(g,x,22,11,19,5,'#dd6235')
   }else{
    for(let x of [21,65])box(g,x,10,4,40,1,'#193d37');
    for(let y of [26,44]){
     box(g,18,y,54,4,1,'#96603f');
     for(let q=0;q<2;q++)for(let m=0;m<3;m++)box(g,26+q*21,y-m*4-4,17,4,1,['#ea824e','#fcb948','#338777'][(m+q)%3])
    }
   }
  }else if(key==='decor'){
   if(i>=4)wall(g,i,90,54,0);
   else{g.fillStyle=decor[i][1]||'#b19b7c';g.fillRect(0,0,90,54);path(g,'M0 54L90 0V54Z',decor[i][2]||'#f5e1bf')}
  }else if(key==='floor'){
   if(i>=4)tiles(g,i,90,54,.58);
   else for(let j=0;j<3;j++)for(let k=0;k<5;k++)box(g,k*18,j*18,17,17,0,floors[i][1+(j+k)%2]||['#c8af8f','#eadbc7'][(j+k)%2])
  }else if(!i){box(g,19,7,52,40,2,'#efa41f');txt(g,'0'+(stage()+1),45,35,23,'#19352f')}
  else{box(g,21,3,48,48,2,'#613a25');box(g,24,6,42,42,1,'#fff4d8');g.drawImage(Post.art(pictures[i].layers),26,8,38,38)}
  g.restore()
 }
 // Purchases and the saved project are separate. A preview never changes the save.
 let fromWin=false,draft,tab=0,compare=false,pictures=[],cursor=0,receipt='',framed=false,held=null;
 const normalize=look=>{
  const out={labName:cleanName(look.labName),emblem:Imprint.clean(look.emblem??state.emblem),picture:printable(look.picture)?look.picture:''};
  for(let key of keys.slice(0,-1)){
   let n=look[key];out[key]=Number.isInteger(n)&&catalog[key][1][n]?n:0
  }
  return out
 };
 const price=(k,i)=>catalog[k][2][i]||0;
 const bill=look=>keys.filter(k=>price(k,look[k])>0&&!owned(k+look[k]));
 const total=look=>bill(look).reduce((s,k)=>s+price(k,look[k]),0);
 const changed=()=>JSON.stringify(draft)!==JSON.stringify(normalize(state));
 const wish=()=>state.roomWish&&normalize(state.roomWish);
 function goalNote(){
  let plan=wish();
  if(!plan)return '';
  let items=bill(plan),gap=total(plan)-state.cash,k=items[0];
  let title=items.length===1?catalog[k][1][plan[k]]:tr('Progetto');
  return '<span class="roomNote">'+(gap>0?title+tr(' · mancano ')+gap+' G':tr('Progetto pronto · vai in Personalizza'))+'</span>'
 }
 function tag(){
  if(!wish())return '';
  let gap=total(wish())-state.cash;
  return '<span class="roomGoal">'+(gap>0?tr('Mancano ')+gap+' G':tr('Progetto pronto ✓'))+'</span>'
 }
 function paint(){
  if(!host.open||!draft)return;
  let c=$('roomView');if(!c)return;
  let r=c.getBoundingClientRect(),q=Math.min(2.5,Math.max(1.75,devicePixelRatio||1));
  c.width=Math.max(2,Math.round(r.width*q));c.height=Math.max(2,Math.round(r.height*q));
  diorama(c.getContext('2d'),c.width,c.height,stage(),state.owns.filter(i=>i<10),false,compare?state:draft)
 }
 function open(print=''){
  held=null;framed=printable(print);fromWin=!framed&&!!Route.active();
  if(!framed){if(pop.open)pop.close();Cue.mark('style')}
  else Cue.mark('hang');
  pictures=[{layers:'',title:tr('Base')},{layers:'!eagle',title:tr('Aquila alpina')}];
  const add=(layers,title)=>{if(printable(layers)&&!pictures.some(a=>a.layers===layers))pictures.push({layers,title})};
  Officina.prints(add);for(let i of state.team)add(Stories.print(i),tr('Progetto di ')+people[i][0]);
  for(let i of state.opened)if(Post.medal('#'+i))add('#'+i,tr('Commessa ')+(i-7)*10);
  for(let b of Post.all())add(Post.key(b),Post.name(b)+' · '+Post.where(b));
  Crew.prints.forEach((s,i)=>{if(state.opened.includes(17+i))add(s,giftName(17+i))});
  for(let a of state.portfolio||[])add(a.layers,a.title);
  jobs.forEach(([s,l],i)=>{if(state.stars[i])add(l,s)});
  add(state.picture,tr('In mostra'));
  draft=framed?{...normalize(state),picture:print}:wish()||normalize(state);
  if(!pictures.some(p=>p.layers===draft.picture))draft.picture='';
  compare=false;receipt=wish()?tr('Progetto salvato'):'';
  tab=framed?5:wish()?Math.max(0,keys.findIndex(k=>draft[k]!==normalize(state)[k])):-1;
  host.innerHTML=tr('<div class="roomTop"><button onclick="Room.close()" aria-label="Chiudi senza applicare">×</button><strong>')+(framed?tr('La tua stampa'):tr('Il mio laboratorio'))+'</strong><b>'+state.cash+' G</b></div>'+
   tr('<div class="roomScene"><canvas id="roomView" aria-label="Anteprima del laboratorio"></canvas><div class="roomFloat"><span>')+stages[stage()]+'</span><button id="roomCompare" onclick="Room.toggle()"></button></div></div>'+
   '<div class="roomPanel"><div id="studioPages"></div><div id="roomTabs"></div><div id="roomShelf"></div><div id="roomHint" role="status"></div><div id="roomPay"></div></div>';
  if(!host.open)host.showModal();host.scrollTop=0;select(tab)
 }
 function frame(i,mine){
  let print=mine?state.portfolio[i]?.layers:state.stars[i]?jobs[i]?.[1]:'';
  if(printable(print))open(print)
 }
 function stylePage(){
  const rows=[['decor',tr('Pareti')],['floor',tr('Pavimento')]];
  $('roomShelf').innerHTML=tr('<div class="roomName"><label for="roomName">Nome</label><input id="roomName" maxlength="14" placeholder="Dai un nome al laboratorio" autocomplete="off" oninput="Room.rename(this.value)"></div>')+
   rows.map(([k,label],row)=>'<div class="studioRow"><b>'+label+'</b><div class="studioColors'+(!row&&!changed()&&!Cue.done('paint')?' pcCue':'')+'">'+
   catalog[k][1].slice(0,4).map((name,i)=>'<button aria-label="'+label+' · '+name+'" aria-pressed="'+(draft[k]===i)+'" onclick="Room.color('+row+','+i+')"><canvas width="180" height="108" id="sample'+k+i+'"></canvas><span>'+name+'</span></button>').join('')+'</div></div>').join('');
  $('roomShelf').insertAdjacentHTML('beforeend',tr('<div class="studioRow emblemLine"><b>Simbolo</b>')+Imprint.choices(draft.emblem,'Room.emblem')+'</div>');
  $('roomName').value=draft.labName;
  for(let [k] of rows)for(let i=0;i<4;i++)sampleItem($('sample'+k+i).getContext('2d'),k,i);
  update()
 }
 function emblem(i){
  if(tab!==-1||i!==Imprint.clean(i)||draft.emblem===i)return;
  draft.emblem=i;receipt='';sound.hit('ring');Cue.learn('paint');select(-1)
 }
 function color(row,i){
  if(tab!==-1||!Number.isInteger(i)||i<0||i>3)return;
  draft[row?'floor':'decor']=i;receipt='';Cue.learn('paint');select(-1)
 }
 function drawStudioPages(){
  const tabs=[[-1,tr('Gratis'),Cue.roller],[tab>=0&&tab<5?tab:0,tr('Catalogo'),2],[5,tr('Stampe'),5]];
  $('studioPages').innerHTML=tabs.map(([id,text,art])=>{
   const icon=typeof art==='string'?art:'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+catalog[keys[art]][3]+'"/></svg>';
   return '<button aria-pressed="'+(tab===id)+'" onclick="Room.select('+id+')">'+icon+text+'</button>'
  }).join('')
 }
 // The free page cannot spend credits, even if a saved project is ready.
 function select(n,start){
  if(n===-1&&tab!==-1&&total(draft)){
   let free={...draft},current=normalize(state);
   for(let key of bill(draft))free[key]=current[key];
   held={draft,base:{...free}};draft=free;receipt=''
  }else if(n!==-1&&held){
   for(let key of ['labName','decor','floor','emblem'])if(draft[key]!==held.base[key])held.draft[key]=draft[key];
   draft=held.draft;held=null
  }
  tab=n;compare=false;
  $('roomTabs').hidden=n<0||n===5;
  if(framed){
   $('studioPages').innerHTML='';
   $('roomShelf').innerHTML='<div class="frameSummary"><canvas id="framedPrint" width="180" height="180"></canvas><div><b>'+(Post.valid(draft.picture)?tr('Cartolina in cornice'):Post.medal(draft.picture)?tr('Commessa in cornice'):tr('La tua stampa in cornice'))+tr('</b><span>Puoi cambiarla gratis quando vuoi.</span></div></div>');
   $('framedPrint').getContext('2d').drawImage(Post.art(draft.picture),0,0,180,180);
   return update()
  }
  drawStudioPages();
  if(tab<0)return stylePage();
  const k=keys[n],list=k==='picture'?pictures.map(p=>p.title):catalog[k][1],chosen=k==='picture'?pictures.findIndex(p=>p.layers===draft.picture):draft[k];
  cursor=start??(k==='picture'?Math.floor(chosen/4)*4:0);
  $('roomTabs').innerHTML=keys.slice(0,5).map((key,i)=>{
   let [name,,,path]=catalog[key];
   return '<button aria-pressed="'+(i===n)+'" onclick="Room.select('+i+')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>'+name+(draft[key]!==normalize(state)[key]?'<i></i>':'')+'</button>'
  }).join('');
  let pages=k==='picture'&&list.length>4,last=k==='picture'?cursor+4:list.length;
  const choices=(k==='decor'||k==='floor')?[chosen<4?chosen:0,4,5,6]:list.map((_,i)=>i).slice(cursor,last);
  let intro=k==='sign'?tr('<div class="roomName"><label for="roomName">Nome</label><input id="roomName" maxlength="14" placeholder="')+place(stage())+'" oninput="Room.rename(this.value)" autocomplete="off"></div>':
    k==='picture'?'<div class="roomPages">'+(pages?'<button onclick="Room.select(5,'+Math.max(0,cursor-4)+tr(')" aria-label="Stampe precedenti" ')+(!cursor?'disabled':'')+'>‹</button>':'')+
    '<span>'+(list.length===1?tr('Completa un livello per esporre la tua prima stampa.'):tr('Le tue Creazioni · ')+(list.length-1)+(pages?tr(' · Pag. ')+(1+cursor/4)+'/'+Math.ceil(list.length/4):''))+'</span>'+
    (pages?'<button onclick="Room.select(5,'+(cursor+4)+tr(')" aria-label="Stampe successive" ')+(cursor+4>=list.length?'disabled':'')+'>›</button>':'')+'</div>':'';
  $('roomShelf').innerHTML=intro+'<div class="roomGrid">'+choices.map(i=>{
   let v=price(k,i),cost=!v?tr('Gratis'):owned(k+i)?tr('Tuo'):v+' G';
   return '<button aria-pressed="'+(i===chosen)+'" onclick="Room.pick('+i+')"><canvas id="roomTile'+i+'" width="180" height="108"></canvas><span id="roomTitle'+i+'"></span><b>'+cost+'</b></button>'
  }).join('')+'</div>';
  if(k==='sign')$('roomName').value=draft.labName;
  for(let i of choices){
   $('roomTitle'+i).textContent=list[i];sampleItem($('roomTile'+i).getContext('2d'),k,i)
  }
  update()
 }
 function update(){
  let cost=total(draft),gap=cost-state.cash,dirty=changed(),qty=bill(draft).length;
  $('roomCompare').textContent=compare?tr('Anteprima'):tr('Vedi prima');
  $('roomCompare').disabled=!dirty;
  if(framed){
   $('roomHint').textContent=compare?tr('Stai guardando il laboratorio attuale.'):dirty?'':tr('Questa stampa è già appesa.');
   $('roomPay').innerHTML=compare?tr('<button class="roomBuy" onclick="Room.toggle()">Rivedi la stampa</button>'):tr('<button onclick="Room.close()">Indietro</button>')+(dirty?tr('<button class="roomBuy" onclick="Room.apply()">Appendi gratis</button>'):'');
   return paint()
  }
  $('roomHint').textContent=compare?tr('Stai guardando il laboratorio attuale.'):(receipt?receipt+' · ':'')+
   (gap>0?tr('Servono ')+cost+tr(' G. Salva il progetto senza spendere.'):
    cost?qty+(qty===1?tr(' acquisto'):tr(' acquisti'))+tr(' · Ti resteranno ')+(state.cash-cost)+' G':
    keys[tab]==='picture'&&draft.picture?tr('In cornice · ')+pictures.find(p=>p.layers===draft.picture).title:
    tab===-1?(dirty?tr('Ti piace? Applica le modifiche quando vuoi.'):tr('Tocca un colore e guarda il laboratorio cambiare.')):tr('Gli arredi acquistati ti seguono in ogni sede.'));
  $('roomPay').innerHTML=compare?tr('<button class="roomBuy" onclick="Room.toggle()">Rivedi il progetto</button>'):
   (cost&&gap<=0&&!wish()?tr('<button onclick="Room.later()">Salva per dopo</button>'):
    dirty||wish()&&!held?'<button onclick="Room.'+(dirty?'reset':'later')+'()">'+(dirty?tr('Annulla'):tr('Elimina progetto'))+'</button>':'')+
   (gap>0?tr('<button class="roomBuy" onclick="Room.later()">Salva progetto · mancano ')+gap+' G</button>':
    dirty?'<button class="roomBuy" onclick="Room.apply()">'+(cost?tr('Acquista e applica · ')+cost+' G':tr('Applica gratis'))+'</button>':
    '<button class="roomBuy" onclick="Room.close()">'+(fromWin?tr('Torna al risultato'):tr('Torna al laboratorio'))+'</button>');
  if(dirty&&!compare&&!cost&&!Cue.done('applied'))$('roomPay').querySelector('.roomBuy')?.classList.add('pcCue');
  paint()
 }
 function pick(i){
  let k=keys[tab];draft[k]=k==='picture'?pictures[i].layers:i;
  receipt='';select(tab,cursor)
 }
 function rename(s){
  draft.labName=cleanName(s);receipt='';compare=false;
  if(tab===-1)$('roomShelf').querySelector('.pcCue')?.classList.remove('pcCue');
  update()
 }
 function reset(){draft=normalize(state);held=null;receipt=wish()?tr('Il progetto resta salvato'):'';select(tab)}
 function toggle(){compare=!compare;update()}
 function close(){
  if(!host.open)return;
  host.close();host.innerHTML='';draft=null;
  if(framed){framed=false;return}
  if(fromWin){fromWin=false;let offer=$('firstStyle44');if(offer&&Cue.done('applied')){offer.textContent=bi('✓ Il garage è tuo','✓ Your garage is ready');offer.classList.remove('pcCue')}return}
  if(typeof location!=='undefined'&&new URLSearchParams(location.search).has('laboratorio'))window.history?.replaceState(null,'',location.pathname);
  home()
 }
 function later(){
  if(!host.open||compare||framed||held)return;
  if(changed())state.roomWish={...draft};else delete state.roomWish;
  save();close();flash(state.roomWish?tr('Progetto salvato · Nessuna spesa'):tr('Progetto eliminato'))
 }
 function apply(){
  if(!host.open||compare||!changed())return;
  if(tab===-1&&total(draft))return;
  if(framed){
   const old=state.picture||'';
   state.picture=draft.picture;
   if(state.roomWish&&(state.roomWish.picture||'')===old)state.roomWish.picture=state.picture;
   sceneDirty=true;save();close();sound.hit('buy');buzz(14);
   if(Route.active()){
    let btn=$('hangOrder');if(btn&&!Post.valid(state.picture)){btn.textContent=tr('✓ Stampa appesa in laboratorio');btn.disabled=true;btn.classList.remove('pcCue')}
   }else{home();flash(tr('Stampa appesa in laboratorio'))}
   return
  }
  let cost=total(draft);
  if(cost>state.cash)return update();
  let paid=bill(draft).map(k=>k+draft[k]);
  state.cash-=cost;state.roomOwned=[...new Set([...(state.roomOwned||[]),...paid])];
  if(!cost&&wish()){
   const before=normalize(state);
   for(let k of Object.keys(before))if(state.roomWish[k]===before[k])state.roomWish[k]=draft[k]
  }else delete state.roomWish;
  Cue.learn('applied');Object.assign(state,draft);Imprint.applyLogo();save();close();sound.hit('buy');buzz(14);
  flash(cost?tr('Laboratorio rinnovato · −')+cost+' G':tr('Laboratorio aggiornato'))
 }
 host.addEventListener('cancel',e=>{e.preventDefault();close()});
 return {open,frame,color,emblem,close,select,toggle,paint,pick,rename,reset,later,apply,tag,goalNote,place,printable,wall,tiles,lamp,plaque,furniture}
})();
window.addEventListener('resize',Room.paint);
