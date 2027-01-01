const Eagle=(()=>{
 const art=()=>{
  const a=canvas(),g=a.getContext('2d'),img=$('eaglePrint');
  g.fillStyle='#ffefc6';g.fillRect(0,0,300,300);
  if(img?.naturalWidth)g.drawImage(img,35,6,230,288);
  else {g.fillStyle='#15382b';g.fillRect(35,6,230,288);g.save();g.translate(150,140);g.scale(3.9,3.9);g.fillStyle='#f6bd4b';g.textAlign='center';g.font='bold 8px serif';g.fillText('PRINT CLUB',0,0);g.restore()}
  return a
 };
 function welcome(){
  const el=$('welcome44'),done=Route.total(),stageId=stage();
  el.setAttribute('aria-label','Print Club');
  el.innerHTML='<div class="top44"><span>PRINT <i>CLUB</i></span><button data-mute onclick="Desk.open()">'+bi('Opzioni','Options')+'</button></div>'+
   '<div class="photo44"><canvas width="840" height="680" aria-label="'+stages[stageId]+'"></canvas>'+Imprint.icon(Imprint.index())+'</div>'+
   '<small>'+stages[stageId]+' · '+state.cash+' G</small><h1>'+(cleanName(state.labName)||bi('Il tuo laboratorio','Your workshop'))+'</h1>'+
   '<button class="primary" onclick="Eagle.enter(true)">'+(done>=90?bi('Rigioca i livelli','Replay levels'):bi('Continua · Livello ','Continue · Level ')+(done+1))+' →</button>'+
   '<button class="lab44" onclick="Eagle.enter(false)">'+bi('Entra in laboratorio','Visit workshop')+'</button>'+
   '<div class="links44"><button onclick="Desk.open(1)">'+bi('Aiuto','Help')+'</button><button onclick="Desk.open(2)">'+bi('Riconoscimenti','Credits')+'</button></div>';
  function drawCover(){
   const g=el.querySelector('canvas').getContext('2d');
   g.save();diorama(g,840,680,stageId,state.owns.filter(i=>i<10),false,state);g.restore()
  }
  drawCover();
  for(let img of [$('atlas'),$('eaglePrint')])if(!img.complete)img.addEventListener('load',drawCover,{once:true});
  el.oncancel=e=>{e.preventDefault();enter(false)};
  if(!el.open)el.showModal();
  el.querySelector('.primary').focus({preventScroll:true})
 }
 function enter(next){
  $('welcome44').close();home();
  if(next)Route.next()
 }
 function ready(start){
  if(window.pcMissing)return;
  if(English){
   let map={Impostazioni:'Settings','Schermo intero':'Full screen',Regali:'Gifts',Clienti:'Customers','Personalizza il laboratorio':'Customise your workshop','Foto dell’inaugurazione':'Opening day photos'};
   for(let a of document.querySelectorAll('[aria-label]'))if(map[a.ariaLabel||a.getAttribute('aria-label')])a.setAttribute('aria-label',map[a.getAttribute('aria-label')]);
   $('newBuild').textContent='Update Print Club';
   $('sample').firstChild.nodeValue='SAMPLE';$('sample').lastChild.nodeValue='Zoom in';
   document.querySelector('[for="mv"]').textContent='Music';
   document.querySelector('[for="fv"]').textContent='Sound effects';
   $('audioPanel').querySelector('.primary').textContent='Done'
  }
  document.documentElement.classList.toggle('still',Vault.quiet());
  const cover=$('firstInk'),delay=Vault.preview()&&!openingDemo?0:Math.max(0,4000-(performance.now()-window.PC44Start));
  setTimeout(()=>{
   if(window.pcMissing)return;
   try{
    $('mainGame').inert=false;
    start();
    clearTimeout(window.pcLoadTimer);cover.remove();
    if(Vault.status())Desk.open(3);
   }catch(e){window.pcError();console.error(e)}
  },delay);
 }
 return {welcome,enter,ready,art}
})();
const Desk=(()=>{
 let pending=null,screen=0;
 const line=(id,label,tail='›')=>'<button class="line44" data-id="'+id+'"><span>'+label+'</span><b>'+tail+'</b></button>';
 const page=(name,title)=>'<a class="line44" href="./'+name+'.html?lang='+(English?'en':'it')+'" target="_blank" rel="noopener">'+title+' <b>↗</b></a>';
 const vibration=()=>Vault.get('pcVibration')!=='off';
 const yesno=b=>b?bi('Sì','On'):bi('No','Off');
 const close=()=>{pending=null;$('desk44').close()};
 function notice(text){$('notice44').textContent=text}
 function open(n=0){
  screen=n;
  const d=$('desk44'),titles=[bi('Impostazioni','Settings'),bi('Guida rapida','Quick guide'),bi('Riconoscimenti','Credits'),bi('La tua partita','Your game'),bi('Ripristina partita','Restore game'),bi('Azzera partita','Reset game'),bi('Cambia lingua','Change language')];
  let p='';
  if(!n)p=line('audio',bi('Musica ed effetti','Music and sound'))+
   line('lang','Lingua / Language',English?'English':'Italiano')+
   ('vibrate' in navigator?line('vib',bi('Vibrazione','Vibration'),yesno(vibration())):'')+
   line('motion',bi('Riduci movimento','Reduce motion'),yesno(Vault.quiet()))+
   line(3,bi('Partita e backup','Game and backups'))+line(1,bi('Guida e assistenza','Help and support'))+
   page('privacy','Privacy')+line(2,bi('Riconoscimenti','Credits'));
  if(n===1)p='<p>'+bi('Nel garage puoi provare i telai. Quando apri ai clienti, rispondi ad Ada e stampa la sua prima maglietta. Tocca le stelle per vedere le regole del livello.','Practise with the screens in your garage. Once you open for business, reply to Ada and print her first T-shirt. Tap the stars for the rules.')+'</p><p>'+
   bi('I livelli ti fanno guadagnare crediti. Con la ricamatrice puoi realizzare patch. Dal capannone puoi assumere la tua squadra.','Levels earn you credits. Get the embroidery machine to make patches. Hire your team once you reach the warehouse.')+'</p><p>'+
   bi('In Personalizza puoi cambiare gratis nome, simbolo, pareti e pavimento. Cerca l’aquila tra le stampe.','In Customise, change your name, emblem, walls and floor for free. Look for the eagle among the prints.')+'</p>'+
   '<a class="line44" href="mailto:golden@gldn.it">golden@gldn.it <b>↗</b></a>'+page('support',bi('Assistenza','Support'))+line('report',bi('Copia dati tecnici','Copy diagnostics'),'⧉');
  if(n===2)p='<div class="makers45"><img src="./eagle.webp" alt=""><div><small>'+bi('Le origini','Our roots')+'</small><h3>Luigino Giacomolli</h3></div></div>'+
   '<p>'+bi('Nel 1973 Luigino Giacomolli ha dato vita a Golden Screen. In quel laboratorio è cominciata anche la storia che oggi giochi in Print Club.','In 1973, Luigino Giacomolli started Golden Screen. The story you play in Print Club began in that workshop.')+'</p>'+
   '<dl class="names45"><dt>'+bi('Idea','Concept')+'</dt><dd>Roberto Giacomolli</dd><dt>'+bi('Direzione creativa','Creative direction')+'</dt><dd>Roberto Giacomolli<br>Martina Mittempergher</dd></dl>'+
   '<p class="thanks45">'+bi('Sviluppo e illustrazioni con il supporto di strumenti di IA.','Development and illustrations assisted by AI tools.')+'</p>'+
   '<p class="sign45" lang="it">Ideato da Roberto Giacomolli, Born in the Dolomites.</p>'+page('support',bi('Contatti e assistenza','Contact and support'));
  if(n===3){
   let note={offline:bi('Il browser non riesce a salvare. Esporta la partita prima di uscire.','Your browser cannot save. Export your game before leaving.'),stale:bi('La partita è cambiata in un’altra finestra. Riapri il gioco.','Your game changed in another tab. Reopen the game.'),broken:bi('Il salvataggio non è leggibile. Importa una copia oppure azzera la partita.','Cannot read the save. Import a backup or reset your game.'),recovered:bi('Abbiamo recuperato la copia precedente.','Your previous save has been recovered.')}[Vault.status()];
   if(Vault.preview())p='<p>'+bi('Prova separata. I progressi qui sono temporanei. La tua partita è al sicuro.','Separate preview. Progress here is temporary. Your saved game is safe.')+'</p>';
   else p=(note?'<p role="alert">'+note+'</p>':'')+'<p>'+bi('Il gioco salva in questo browser. Il file trasferisce livelli conclusi, crediti, squadra e laboratorio. Il livello in corso riparte da capo.','Progress is saved in this browser. The backup includes completed levels, credits, team and workshop. An unfinished level restarts.')+'</p>'+
    line('export',bi('Esporta partita','Export game'),'↓')+line('file',bi('Importa partita','Import game'),'↑')+
    '<input type="file" id="read44" accept=".json,application/json" hidden>'+
    (Vault.previous()?line('prev',bi('Recupera copia precedente','Restore previous save')):'')+line(5,bi('Azzera partita','Reset game'))
  }
  if(n===4&&pending)p='<p>'+bi('Sostituire la partita attuale con questa copia?','Replace your current game with this backup?')+'</p><h3>'+(cleanName(pending.labName)||'Print Club')+'</h3><p>'+(pending.valley?.scores?.length||0)+bi(' livelli completati',' levels completed')+' · '+pending.cash+' G</p>'+line('restore',bi('Conferma ripristino','Confirm restore'))+line(3,bi('Annulla','Cancel'));
  if(n===5)p='<p>'+bi('Verranno eliminati tutti i progressi e la copia precedente da questo browser. Scrivi RESET per confermare.','This removes all progress and the previous save from this browser. Type RESET to confirm.')+'</p><input type="text" maxlength="5" autocomplete="off" placeholder="RESET" aria-label="RESET" id="erase44">'+line('erase',bi('Elimina partita','Delete game'))+line(3,bi('Annulla','Cancel'));
  if(n===6)p='<p>'+bi('Il gioco si riaprirà nella lingua scelta. I progressi salvati restano.','The game will restart in your chosen language. Saved progress is kept.')+'</p>'+line('it','Italiano',English?'':'✓')+line('en','English',English?'✓':'');
  d.innerHTML='<div class="top44"><small>PRINT CLUB · 4.5</small><button data-id="'+(n?n===4||n===5?3:0:'close')+'">'+(n?bi('Indietro','Back'):bi('Chiudi','Close'))+'</button></div><h2 id="title44">'+titles[n]+'</h2>'+p+'<div role="status" id="notice44"></div>';
  d.setAttribute('aria-labelledby','title44');d.setAttribute('data-mute','');
  d.oncancel=e=>{e.preventDefault();if(!screen)close();else open(screen===4||screen===5?3:0)};
  d.onclick=async e=>{
   const id=e.target.closest('button')?.dataset.id;
   if(!id)return;
   if(/^\d$/.test(id))return open(+id);
   if(id==='close')return close();
   if(id==='audio')return sound.settings();
   if(id==='lang')return open(6);
   if(id==='it'||id==='en'){
    if((id==='en')===English)return open();
    if(!Vault.preview())Vault.put('pcLanguage',id);
    const u=new URL(location.href);if(Vault.preview()||Vault.get('pcLanguage')!==id)u.searchParams.set('lang',id);else u.searchParams.delete('lang');location.replace(u.href);return
   }
   if(id==='vib'||id==='motion'){
    if(id==='vib')Vault.put('pcVibration',vibration()?'off':'on');
    if(id==='motion'){
     if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return notice(bi('Il dispositivo ha attivato la riduzione del movimento.','Your device has reduced motion enabled.'));
     Vault.put('pcMotion',Vault.quiet()?'full':'less');document.documentElement.classList.toggle('still',Vault.quiet())
    }
    open();d.querySelector('[data-id="'+id+'"]').focus();return
   }
   if(id==='report'){
    const report=['Print Club 4.5',document.documentElement.lang,innerWidth+' × '+innerHeight,'Level '+Math.min(Route.total()+1,90),'Site '+stage()].join(' · ');
    try{await navigator.clipboard.writeText(report);notice(bi('Dati copiati. Nessun invio automatico.','Copied. Nothing was sent.'))}catch{notice(report)}return
   }
   if(Vault.preview())return;
   if(id==='export'){
    try{
     const url=URL.createObjectURL(new Blob([Vault.pack(state)],{type:'application/json'})),a=document.createElement('a');
     a.href=url;a.download='Print-Club-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
     notice(bi('Conserva il file JSON. Su iPhone puoi salvarlo in File.','Keep the JSON file. On iPhone, save it to Files.'))
    }catch{notice(bi('Esportazione non riuscita.','Export failed.'))}return
   }
   if(id==='file'){
    const input=$('read44');input.onchange=async()=>{
     try{let file=input.files[0];if(!file)return;if(file.size>2000000)throw Error();const copy=Vault.unpack(await file.text());if(input.isConnected&&d.open){pending=copy;open(4)}}
     catch{input.value='';notice(bi('File non valido o incompatibile. Nessuna modifica.','Invalid or incompatible file. No changes made.'))}
    };input.click();return
   }
   if(id==='prev'){pending=Vault.previous();if(pending)open(4);return}
   if(id==='erase'&&$('erase44')?.value!=='RESET')return notice(bi('Scrivi RESET in maiuscolo.','Type RESET in capital letters.'));
   if(id==='erase'||id==='restore'&&pending){
    if(Vault.replace(id==='erase'?null:pending))location.replace('./?lang='+(English?'en':'it'));
    else notice(bi('Operazione non riuscita. Verifica lo spazio libero e riapri il gioco.','Could not save. Check free space and reopen the game.'))
   }
  };
  if(!d.open)d.showModal();else d.querySelector('button').focus({preventScroll:true});d.scrollTop=0
 }
 return {open}
})();
