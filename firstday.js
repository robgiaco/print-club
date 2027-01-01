// A practice print uses the real inks and workshop without posting a sale.
const FirstDay=(()=>{
 const pending=()=>Number.isInteger(state.lesson45)&&state.lesson45>=1&&state.lesson45<=4&&
   !Route.total()&&!doneCount()&&!isPreview&&!teamDemo&&!tour40&&!pressDemo;
 let printing=false,openingDoor=false;
 const emblem=()=>Imprint.icon(Imprint.index());
 function open(raise=false){
  if(!pending())return;
  const host=$('day45');
  if(host.open)return;
  host.innerHTML='<div class="dayInner45"><div class="dayHeader45">'+emblem()+'<span>PRINT <b>CLUB</b></span>'+
   '<button data-mute onclick="Desk.open()">'+bi('Opzioni','Options')+'</button></div>'+
   '<div class="dayStage45" id="dayScene45"></div><div class="daySheet45" id="daySheet45"></div></div>';
  host.oncancel=e=>{e.preventDefault();if(!openingDoor&&!printing&&state.lesson45>1)step(1)};
  openingDoor=raise&&!Vault.quiet();
  render();
  host.showModal();
  if(raise){
   const door=$('shutter'),sheet=host.querySelector('.dayInner45');
   if(openingDoor){
    sheet.inert=true;host.appendChild(door);
    let finish=()=>{
     if(!openingDoor)return;
     openingDoor=false;door.hidden=true;sheet.inert=false;
     $('mainGame').appendChild(door)
    };
    door.addEventListener('animationend',finish,{once:true});setTimeout(finish,1450)
   }else door.hidden=true
  }
 }
 function title(line,head,body){
  return '<small>'+line+'</small><h2 id="dayTitle45" tabindex="-1">'+head+'</h2><p>'+body+'</p>'
 }
 function action(label,fn,style='primary'){
  return '<button class="'+style+'" onclick="FirstDay.'+fn+'">'+label+'</button>'
 }
 function drawLab(){
  const view=$('dayScene45');
  view.innerHTML='<canvas id="dayLab45" width="900" height="800" aria-label="'+bi('Il garage con la pressa sul banco','The garage with your press on the bench')+'"></canvas>'+
   '<button class="pressSpot45" onclick="FirstDay.step(2)" aria-label="'+bi('Pressa usata · Prova a stampare','Used press · Try printing')+'">'+bi('Pressa usata','Used press')+'<i></i></button>';
  const lab=$('dayLab45'),spot=view.querySelector('button');
  let mark;
  diorama(lab.getContext('2d'),lab.width,lab.height,0,[0],false,{...state,guidePin:(x,y)=>mark=[x/900,y/800]});
  if(mark){spot.style.left=mark[0]*100+'%';spot.style.top=mark[1]*100+'%'}
 }
 function shirt(canvas,layers){
  const g=canvas.getContext('2d');g.save();g.scale(1.5,1.5);
  product(g,0,layers);
  if(layers==='sm'){
   g.save();g.translate(210,308);Imprint.wall(g,Imprint.index(),32);g.restore()
  }
  g.restore()
 }
 function drawSample(layer){
  $('dayScene45').innerHTML='<div class="dayProof45"><canvas id="dayTee45" width="630" height="630" aria-label="'+bi('Maglietta di prova','Practice T-shirt')+'"></canvas></div>';
  shirt($('dayTee45'),layer)
 }
 function render(){
  const n=state.lesson45,sheet=$('daySheet45'),view=$('dayScene45');
  const label=(n===4&&state.tried45?bi('La prima tiratura','The first run'):bi('Prima di aprire','Before opening'))+' · '+(n===1?'1':n===4?'3':'2')+' / 3';
  view.classList.toggle('dayLabMode45',n===1);
  if(n===1){
   drawLab();
   sheet.innerHTML=title(label,bi('Il tuo garage','Your garage'),
    bi('Un banco, una pressa usata e una pila di magliette. Ricordi la cima sullo scontrino? Prova a stamparla.','A workbench, a used press and a stack of T-shirts. Remember the peak on the receipt? Try printing it.'))+
    action(bi('Prova la pressa','Try a print'),'step(2)')+
    action(bi('Salta la prova','Skip practice'),'step(4)','daySkip45')
  }else if(n===2||n===3){
   drawSample(n===2?'':'s');
   sheet.innerHTML=title(label,bi('Un colore alla volta','One colour at a time'),n===2?
     bi('Ogni telaio aggiunge un colore. Parti dallo sfondo. Tocca il sole.','Each screen adds one colour. Start with the background. Tap the sun.'):
     bi('Ora tocca la roccia. Le montagne copriranno una parte del sole, come all’alba.','Now tap the rock. The mountains will cover part of the sun, just like at dawn.'))+
    '<div class="dayInks45">'+['s','m'].map((id,i)=>'<button '+(n===2+i?'class="dayPulse45"':'disabled')+' onclick="FirstDay.ink('+i+')"><canvas width="130" height="130" aria-hidden="true"></canvas><span>'+(n===3&&!i?'✓ ':i+1+' · ')+inks[id].name+'</span></button>').join('')+'</div>';
   sheet.querySelectorAll('canvas').forEach((a,i)=>a.getContext('2d').drawImage(inks[i?'m':'s'].a,0,0,130,130));
  }else{
   const cost=gear[4][1];
   if(state.tried45)drawSample('sm');else {drawLab();view.classList.add('dayLabMode45');view.querySelector('button').remove()}
   sheet.innerHTML=title(label,state.tried45?bi('La tua prima stampa','Your first print'):bi('Il primo traguardo','Your first goal'),
    bi('Qui si paga in lire. Ogni livello nuovo porta soldi in cassa. Completa cinque lavorazioni per incassare anche la consegna.','You get paid in lire. Each new level pays you. Finish five jobs to earn the delivery bonus too.'))+
    '<div class="dayGoal45"><b>'+bi('La pressa usata','Used press')+'</b><span>₤ 500.000</span><div>'+bi('Già pagata con i risparmi. Reinvesti gli incassi in macchine, arredi e persone.','Already paid for with your savings. Reinvest your earnings in machines, furnishings and people.')+'</div></div>'+
    action(bi('Scopri il laboratorio →','Tour the workshop →'),'customers()')+
    action(bi('Rivedi il garage','See the garage again'),'step(1)','daySkip45')
  }
  if($('day45').open)$('dayTitle45').focus({preventScroll:true});
  $('day45').scrollTop=0
 }
 function step(n){
  if(openingDoor||printing||!pending()||!$('day45').open)return;
  if(n===1||n===2)delete state.tried45;
  state.lesson45=n;save();render()
 }
 function ink(i){
  if(printing||openingDoor||!pending()||!$('day45').open||state.lesson45!==2+i)return;
  const pane=$('dayScene45').querySelector('.dayProof45'),top=document.createElement('canvas');
  printing=true;top.width=top.height=630;top.className='dayPass45';
  shirt(top,i?'sm':'s');pane.appendChild(top);pane.classList.add('rolling45');
  sound.hit('ink');buzz(7);
  const finish=()=>{
   if(!printing)return;
   printing=false;if(i===1){state.tried45=true;sound.hit('press');buzz([14,25,9])}
   step(3+i)
  };
  if(Vault.quiet())return finish();
  setTimeout(finish,650)
 }
 function customers(){
  if(!pending()||openingDoor||printing||state.lesson45!==4||!$('day45').open)return;
  delete state.tried45;delete state.lesson45;save();
  $('day45').close();$('day45').innerHTML='';Officina.tour(0,true)
 }
 return {open,pending,step,ink,customers}
})();
