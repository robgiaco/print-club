// A single drawing is used on the enamel fob, the wall and the delivery seal.
const Imprint=(()=>{
 const ivory='#fff0c8',bronze='#e8a43d',ink='#153637';
 const badges=[
  [tr('Vetta'),'#1c5456',[
   [bronze,'M3 -12 A9 9 0 1 1 21 -12 A9 9 0 1 1 3 -12'],
   [ivory,'M-27 9L-8-16 1-3 6-9 24 11 15 9 7 0 0 9-5 5-9 11-16 4Z'],
   ['#91c3aa','M-25 13L-16 7-11 13-7 9 0 15 8 6 22 15 5 19Z'],
   [bronze,'M-14 19Q0 24 14 19Q3 27-14 19Z']]],
  [tr('Onda'),'#165071',[
   ['#fa8860','M-20-10A10 10 0 1 1 0-10A10 10 0 1 1-20-10'],
   ['#5fc2bd','M-25 6Q-10 10-1-3Q9-19 24-9Q13-10 17 1Q20 9 26 6Q21 19 0 21Q-17 20-25 6Z'],
   [ivory,'M-26 4Q-9 7-1-5Q11-21 25-8Q8-13 12 0Q15 12 27 5Q15 17 7 6Q2-1 7-7Q-4 12-26 4Z'],
   [ivory,'M-17 13Q-8 9 2 14T20 13Q13 21 1 17T-17 13Z']]],
  [tr('Volpe'),'#8d392f',[
   ['#f7aa48','M-23-21L-6-13 6-13 23-21 20-1 25 6 0 23-25 6-20-1Z'],
   [ink,'M-19-15L-11-10-17-7ZM19-15L11-10 17-7Z'],
   [ivory,'M-25 6Q-8-1 0 17Q7-1 25 6L0 23Z'],
   [ink,'M-14 0L-6 2-7 6ZM14 0L6 2 7 6ZM-5 14Q0 12 5 14L0 19Z']]],
  [tr('Abete'),'#24543e',[
   [bronze,'M12-20L14-15 19-13 14-11 12-6 10-11 5-13 10-15Z'],
   [ivory,'M-6-23L-18-5-12-6-22 6-15 4-25 15-8 12-8 19-3 19-3 12 13 15 3 4 10 6 0-6 6-5Z'],
   ['#9fc89b','M-6-17L-6 9-17 12-9 2-15 3-7-6-12-5Z'],
   [bronze,'M-16 21Q0 14 20 17Q-1 19-16 24Z']]]
 ];
 badges.push([tr('Aquila'),'#113c31',[[bronze,'M-8 -21 Q11 -22 14 -11 Q15 -8 19 -7 Q24 -5 21 0 L19 -3 L9 0 Q7 1 11 15 L7 11 6 18 2 15 1 23 -6 15 -7 18 -14 10 -13 1 -16 2 -12 -6 -15 -5 -11 -12 -15 -11 -7 -19 Z']]]);
 const clean=i=>Number.isInteger(i)&&badges[i]?i:0;
 const index=()=>clean(state.emblem);
 function enamel(i){
  const [,bg,paths]=badges[clean(i)];
  return '<circle r="31" fill="#6c4325"/><circle cy="-1" r="30" fill="#f3c574"/><circle cy="-1" r="27.8" fill="'+bg+'"/><circle cy="-1" r="25.6" fill="none" stroke="#fff1b7" opacity=".56" stroke-width=".7"/>'+paths.map(([color,d])=>'<path fill="'+color+'" d="'+d+'"/>').join('')+'<path d="M-23-18Q-6-36 17-24" stroke="white" fill="none" stroke-linecap="round" opacity=".85" stroke-width="2"/>'
 }
 const icon=i=>'<svg aria-hidden="true" viewBox="-32 -32 64 64" xmlns="http://www.w3.org/2000/svg">'+enamel(i)+'</svg>';
 function applyLogo(i=index()){
  const url='url("data:image/svg+xml,'+encodeURIComponent(icon(i))+'")';
  document.documentElement?.style.setProperty('--pcLogo',url)
 }
 const canvases=[];
 function wall(g,i,size){
  i=clean(i);
  if(!canvases[i]){
   const c=tex(160),ctx=c.getContext('2d');ctx.translate(80,80);ctx.scale(2.5,2.5);
   dot(ctx,0,0,31,'#643c24');dot(ctx,0,-1,30,'#f3c574');dot(ctx,0,-1,27.8,badges[i][1]);
   for(const [color,d] of badges[i][2])path(ctx,d,color);
   canvases[i]=c
  }
  g.drawImage(canvases[i],-size/2,-size/2,size,size)
 }
 function keys(i){
  const metal='<path d="M-6 9H6V65H-5L-9 60-4 55-9 51-5 46-10 42-6 38Z" fill="#82512b" stroke="#53351d" stroke-width="2"/><path d="M-6 9H5V63H-5L-8 60-3 55-8 51-4 46-9 42-6 38Z" fill="#e1a245"/><path d="M3 16V62" stroke="#ffe293" stroke-width="3"/><path d="M-3 19V41" stroke="#b37a33" stroke-width="2"/><rect x="-9" y="12" width="18" height="6" rx="2" fill="#fbcc72" stroke="#845722"/><circle r="16" stroke="#63391d" stroke-width="2" fill="#d29543"/><circle r="14" stroke="#ffe098" stroke-width="2" fill="#f5bc59"/><circle cy="-7" r="4.3" fill="#4a331e"/><circle r="9" stroke="#ab702b" stroke-width="1" fill="none"/>';
  return '<svg class="brassKeys" viewBox="0 0 144 166" aria-hidden="true">'+
   '<path d="M54 31a25 25 0 1 1 42 17" stroke="#573e2e" fill="none" stroke-width="7"/><path d="M54 30a25 25 0 1 1 42 17" stroke="#f8d68d" fill="none" stroke-width="4"/>'+
   '<g transform="translate(63 59) rotate(23) scale(1.33)">'+metal+'</g>'+
   '<path d="M49 24Q47 42 67 51" stroke="#8a5628" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M49 23Q47 42 67 50" stroke="#ffe397" stroke-width="4" stroke-linecap="round" fill="none"/>'+
   '<g class="enamelDrop"><path d="M91 39Q106 35 108 58L105 78H85L82 57Q81 42 91 39Z" fill="#a5532a" stroke="#603419" stroke-width="2"/><path d="M88 61V53Q88 39 99 45" stroke="#ebaa66" stroke-width="2" stroke-dasharray="4 2" fill="none"/><circle cx="95" cy="50" r="4" fill="#552f20"/><path d="M102 32Q102 43 95 50" stroke="#ffdc8a" stroke-width="5" stroke-linecap="round" fill="none"/><g transform="translate(95 98) scale(1.23)">'+enamel(i)+'</g></g></svg>'
 }
 function choices(i,action){
  return tr('<div class="myMarks" role="group" aria-label="Simbolo del laboratorio">')+badges.map(([name],n)=>'<button aria-pressed="'+(i===n)+'" aria-label="'+name+'" onclick="'+action+'('+n+')">'+icon(n)+'<span>'+name+'</span></button>').join('')+'</div>'
 }
 let draft=null;
 function choose(i){
  if(draft==null||i!==clean(i)||draft===i)return;
  draft=i;applyLogo(i);sound.hit('ring');buzz(5);
  $('keyPendant').innerHTML=keys(i);
  if($('markMeaning45'))$('markMeaning45').textContent=meaning(i);
  $('keyOptions').querySelectorAll('button').forEach((el,k)=>el.setAttribute('aria-pressed',String(i===k)))
 }
 function meaning(i){
  return [
   bi('Vetta · Per chi sogna la prossima cima.','Peak · For those who dream of the next summit.'),
   bi('Onda · Per chi ama cambiare rotta.','Wave · For those who like to change course.'),
   bi('Volpe · Per chi trova sempre un’altra strada.','Fox · For those who find another way.'),
   bi('Abete · Per chi cresce senza dimenticare le radici.','Fir · For those who remember their roots.'),
   bi('Aquila · Per chi guarda oltre le cime.','Eagle · For those who look beyond the peaks.')
  ][clean(i)]
 }
 function cover(){draft=index();chapter(!!keyDemo)}
 function chapter(mark){
  const back=state.intro&&!keyDemo;
  let story='<small>'+bi('Milano · 1973','Milan · 1973')+'</small><h1>'+bi('La strada di casa','The road home')+'</h1>'+
   '<p>'+bi('Sei un ragazzo delle Dolomiti. A Milano gestisci una latteria con i tuoi fratelli. Ogni mattina, prima che arrivi il latte, disegni sul retro degli scontrini le montagne che ti mancano.','You’re a young man from the Dolomites. In Milan you run a dairy shop with your brothers. Before the milk arrives each morning, you sketch the peaks you miss on the backs of receipts.')+'</p>'+
   '<blockquote>'+bi('«Me la fai su una maglietta? È la prima cima che ho salito con mio padre.»','“Could you put that on a shirt? It’s the first peak I climbed with Dad.”')+'</blockquote>'+
   '<p>'+bi('La cliente esce. Tu giri lo scontrino e fai due conti. Magliette per i rifugi, poi magari toppe per le guide. E se ti inventassi così un lavoro per tornare a casa e restare fra le tue montagne?','The customer leaves. You turn the receipt over and do the sums. Shirts for mountain huts, then maybe patches for guides. Could this be a way to make a living back home in the mountains?')+'</p>'+
   '<button class="primary" onclick="Imprint.chapter(true)">'+bi('Scegli il tuo simbolo →','Choose your emblem →')+'</button>';
  if(mark)story='<small>'+(keyDemo?tr('Anteprima · '):'')+bi('Dolomiti · 05:48','Dolomites · 05:48')+'</small><h1>'+ (keyDemo?bi('La prima alba','First light'):bi('La tua firma','Your signature'))+'</h1>'+
   '<p>'+bi('Con i risparmi della latteria hai comprato una pressa usata. Nel garage di casa manca solo la tua firma. La ritroverai sulle chiavi, in ogni laboratorio e sul sigillo degli ordini.','Your savings from the dairy paid for a used press. Your garage back home just needs your signature. Your emblem will follow you on the keys, in each workshop and on your order seals.')+'</p>'+
   '<div id="keyOptions">'+choices(draft,'Imprint.choose')+'</div>'+
   '<div id="markMeaning45" aria-live="polite">'+meaning(draft)+'</div><div class="markChange45">'+bi('Puoi cambiarlo gratis in Personalizza.','Change it for free in Customise.')+'</div>'+
   '<button class="primary" onclick="liftDoor()">'+(keyDemo?tr('Prova il primo giorno in squadra →'):back?tr('Rientra in laboratorio ↑'):tr('Apri il garage ↑'))+'</button>';
  show('<div class="cover"><div class="brand">PRINT <em>CLUB</em><button data-mute onclick="Desk.open()">'+bi('Opzioni','Options')+'</button></div>'+
   (mark?'<div class="keyScene" aria-hidden="true"><div id="keyPendant">'+keys(draft)+'</div></div>':'')+
   '<div class="prologue" tabindex="-1">'+story+'</div></div>');
  if(document.documentElement)pop.querySelector('.prologue')?.focus({preventScroll:true})
 }
 function commit(){
  if(draft!==null){
   const old=index();state.emblem=draft;draft=null;
   if(state.roomWish&&clean(state.roomWish.emblem)===old)state.roomWish.emblem=index();
   sceneDirty=true;applyLogo()
  }
  const door=$('shutter');
  door.innerHTML='<div class="doorBadge">'+icon(index())+'<i></i></div>';
  door.className='';door.hidden=false;void door.offsetWidth;
  door.className='rise'
 }
 function delivery(){
  return tr('<div class="paperSeal" aria-label="Sigillo · ')+badges[index()][0]+'">'+icon(index())+'</div>'
 }
 return {index,clean,icon,keys,choices,applyLogo,wall,choose,cover,chapter,commit,delivery}
})();
