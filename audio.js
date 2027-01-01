const sound=(()=>{
const prefs=Object.assign({music:true,fx:true,mv:38,fv:62},state.sound||{});
let ac,noise,mix,score,foley,timer,at=0,tick=0,stitch=null,lastCut=-1,lastSwipe=-1;
const Context=typeof window!=='undefined'&&(window.AudioContext||window.webkitAudioContext);
function bus(dest){const n=ac.createGain();n.connect(dest);return n}
function apply(){
if(!ac)return;
score.gain.setTargetAtTime(prefs.music?prefs.mv/100*(studio?.58:.40):0,ac.currentTime,.028);
foley.gain.setTargetAtTime(prefs.fx?prefs.fv/100:0,ac.currentTime,.012)}
function startSound(){
if(!Context||document.hidden||(!prefs.music&&!prefs.fx))return;
try{
if(!ac){
ac=new Context();mix=ac.createDynamicsCompressor();mix.threshold.value=-14;mix.ratio.value=5;mix.connect(ac.destination);score=bus(mix);foley=bus(mix);score.gain.value=foley.gain.value=0;
noise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);let v=noise.getChannelData(0);for(let n=0;n<v.length;n++)v[n]=Math.random()*2-1;
at=ac.currentTime+.06;apply()}
if(ac.state!=='running')ac.resume().catch(()=>{});
if(!timer&&prefs.music){pump();timer=setInterval(pump,90)}
}catch{}}
function envelope(src,dest,t,l,v,attack=.005){
let g=bus(dest);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+attack);g.gain.exponentialRampToValueAtTime(.00003,t+l);src.connect(g);return g}
function tone(dest,t,f,l,v,wave='sine',end=0,attack=.006){
let o=ac.createOscillator();o.type=wave;o.frequency.setValueAtTime(f,t);if(end)o.frequency.exponentialRampToValueAtTime(end,t+l);
envelope(o,dest,t,l,v,attack);o.start(t);o.stop(t+l+.01)}
function hiss(dest,t,hz,l,v,q=.8,attack=.006,end=0){
let src=ac.createBufferSource(),filter=ac.createBiquadFilter();filter.type='bandpass';filter.frequency.setValueAtTime(hz,t);filter.Q.value=q;
if(end)filter.frequency.exponentialRampToValueAtTime(end,t+l);src.buffer=noise;src.connect(filter);envelope(filter,dest,t,l,v,attack);src.start(t,Math.random()*.6,l)}
const notes=[[50,57,61,64,66],[47,54,57,62,66],[43,50,59,62,66],[45,52,59,61,64],[42,49,57,61,64],[47,54,57,62,66],[40,47,55,59,62],[45,52,55,59,64]];
function pluck(t,n,v,l){let f=440*2**((n-69)/12);tone(score,t,f,l,v,'sine',0,.013);tone(score,t+.001,f*2.002,l*.46,v*.26,'sine',0,.007);tone(score,t,f*3,l*.22,v*.09)}
function beat(k,t){
let b=k%8,bar=Math.floor(k/8),ch=notes[bar%8],part=Math.floor(bar/8)%4;
if(!b||b===5)pluck(t,ch[b===5?1:0]-12,!b?.42:.21,1.52);
if(b===0||b===4&&bar%2===0){for(let i=1;i<=4;i++)pluck(t+(i-1)*.025,ch[i],b?.067:.112,b?1.18:2.55)}
let pick=[[3,1,6],[1,4,7],[2,5,7],[1,5,6]][(bar+part)%4],j=pick.indexOf(b);
if(j>=0&&(studio||j!==2)&&!(bar%4===3&&j===2)){let m=ch[2+(bar+j+part)%3];pluck(t+.018,m+(j===1||part===1?12:0),j===1?.135:.091,1.3)}
if(b===2||b===6)hiss(score,t,1750,.19,.075,1.1,.022,3600);
if(b===0||b===5)tone(score,t,125,.21,.17,'sine',55);
if(studio&&b%2===1&&part!==3)hiss(score,t,5500,.082,.043)}
function pump(){
if(!ac||document.hidden||!prefs.music)return;
if(at<ac.currentTime)at=ac.currentTime+.035;
while(at<ac.currentTime+.24){beat(tick++,at);at+=.375}}
// The cloth catches the blade. A stationary finger falls silent even before release.
let rub=null;
function liftBlade(){
 if(!rub)return;
 const t=ac.currentTime,{src,g}=rub;rub=null;
 g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(0,t,.013);src.stop(t+.07)
}
function friction(speed){
 if(!ac||!prefs.fx||document.hidden||speed<.025)return;
 const t=ac.currentTime,v=cl(speed/3);
 if(!rub){
  const src=ac.createBufferSource(),bp=ac.createBiquadFilter(),g=bus(foley);
  g.gain.value=0;src.buffer=noise;src.loop=true;bp.type='bandpass';bp.Q.value=1.03;
  src.connect(bp);bp.connect(g);src.start(t,Math.random());rub={src,bp,g}
 }
 const {src,bp,g}=rub;
 src.playbackRate.setTargetAtTime(.42+v*.93,t,.022);
 bp.frequency.setTargetAtTime(500+1550*v,t,.024);
 g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(.09+.26*v,t,.012);
 g.gain.setTargetAtTime(0,t+.042,.028)
}
function hit(name){
if(!prefs.fx||!ac||document.hidden)return;
const t=ac.currentTime;
let tap=(x,v=1)=>{hiss(foley,x,1200,.08,v*.39);tone(foley,x,231,.12,v*.23,'triangle',84)};
// Mechanical sounds use the existing effects bus and mute setting.
if(name==='liftScreen'||name==='hinge'){
 const x=t+(name==='liftScreen' ? .52 : 0);
 tap(x,.42);hiss(foley,x+.014,650,.28,.25,1.1,.02,1830);tone(foley,x+.016,114,.25,.055,'triangle',166);tap(x+.29,.38)
}
if(name==='peel'||name==='strip'||name==='tear'){
 const long=name!=='peel',base=t+(name==='strip' ? .17 : 0),qty=long?15:7;
 for(let j=0;j<qty;j++){
  const x=base+j*.022+Math.random()*.008;
  hiss(foley,x,(name==='tear'?580:1550)+j*110,.048,.12+Math.random()*.11,.85,.003,3350)
 }
 tap(base+qty*.022,.32)
}
if(name==='seal'){
  hiss(foley,t,750,.115,.37,.53,.003,170);tap(t+.023,.82);
  tone(foley,t,129,.133,.28,'sine',52,.003);hiss(foley,t+.09,2300,.08,.105)
}
if(name==='camera'){
  tap(t,.59);hiss(foley,t,3650,.057,.25,.83,.002,990);
  tap(t+.088,.28);hiss(foley,t+.09,1750,.125,.23,1,.003,530)
}
if(name==='snip'){
 const x=t+.23;
 hiss(foley,x,5100,.11,.34,1.15,.011,2020);tap(x+.06,.57);
 tone(foley,x+.055,2240,.095,.044,'sine',1800);hiss(foley,x+.17,3720,.05,.09)
}
if(name==='stick'||name==='pressSnap'){
 const x=name==='stick'?t:t+.34;
 hiss(foley,x+.01,1850,.12,.19,.68,.007,575);tap(x+.11,.68)
}
if(name==='cork'||name==='polish'){
 const x=t+(name==='cork' ? .44 : .12);
 if(name==='cork')tone(foley,x,184,.16,.12,'triangle',422);
 else hiss(foley,x,1350,.42,.18,1.2,.07,4800);tap(x+.14,.26)
}
if(name==='ring'){
 for(const [at,freq,v] of [[0,2840,.038],[.041,4210,.022],[.093,2080,.026]]){
  hiss(foley,t+at,5400,.036,.13,1.5);
  tone(foley,t+at,freq,.16,v,'sine',freq*.98,.002)
 }
}
if(name==='slide'){
 tap(t+.22,.4);hiss(foley,t+.55,1300,.91,.26,.66,.19,220);
 tone(foley,t+.56,112,.82,.055,'triangle',72);tap(t+1.32,.42)
}
if(name==='canvas'){
 hiss(foley,t+.52,550,.85,.36,.78,.14,1700);
 for(let i=0;i<6;i++)tap(t+.56+i*.13,.19);tap(t+1.35,.55)
}
if(name==='switch'){tap(t+.37,.9);tap(t+.68,.48);hiss(foley,t+.65,370,.62,.18,.52,.025,135)}
if(name==='lift'){
hiss(foley,t,380,.87,.54,.85,.23,1200);tone(foley,t,77,.76,.14,'triangle',148);
for(let n=0;n<16;n++){let x=t+.04+n*.044;hiss(foley,x,1300+n*120,.07,.29,1.2);tone(foley,x,450+(n%3)*120,.048,.084,'triangle',300)}
tap(t+.75,1.4);tap(t+.82,.6)}
if(name==='ink'&&t-lastSwipe>.28){lastSwipe=t;hiss(foley,t,740,.46,.74,.92,.11,3100);hiss(foley,t+.015,3100,.4,.205,1.2,.12,550);tone(foley,t+.01,176,.3,.06,'triangle',310);tap(t+.34,.4)}
if(name==='drop'){tone(foley,t,430,.12,.19,'sine',890);hiss(foley,t,800,.06,.12)}
if(name==='press'){hiss(foley,t,1100,.31,.43,1,.05,250);tap(t+.28,1.6);tone(foley,t+.28,130,.22,.46,'sine',48);hiss(foley,t+.38,650,.31,.24,.8,.06,1900)}
if(name==='cut'&&t-lastCut>.09){lastCut=t;hiss(foley,t,3800,.136,.3,1.45,.02,1400);tone(foley,t,633,.115,.049,'triangle',312)}
if(name==='sew'&&(!stitch||t>stitch+.115)){stitch=t;for(let i=0;i<3;i++){let x=t+i*.048;hiss(foley,x,2400,.037,.39,1.35);tone(foley,x,422,.029,.15,'triangle',178);tone(foley,x+.014,163,.037,.18,'sine',98)}tone(foley,t,112,.18,.1,'triangle',90)}
if(name==='contact'){tone(foley,t,166,.11,.14,'sine',69);hiss(foley,t,430,.094,.28,.8,.008,930)}
if(name==='register'){tap(t,.62);tone(foley,t+.015,850,.15,.046,'sine',765);tone(foley,t+.021,1230,.1,.029)}
if(name==='tap')tap(t,.52);
if(name==='gift'||name==='win'||name==='buy'){let tones=name==='gift'?[660,880,1100,1320]:name==='buy'?[330,494,660]:[440,554,660];tones.forEach((f,i)=>{tone(foley,t+i*.084,f,.49,.108);tone(foley,t+i*.084,f*2,.24,.027)})}
}
function togglePref(key){
prefs[key]=!prefs[key];state.sound=prefs;save();if(!prefs.music){clearInterval(timer);timer=null}
startSound();apply();if(key==='fx'&&prefs.fx)hit('tap');labels()}
function labels(){for(let key of ['fx','music']){let b=$('switch'+key);if(!b)continue;b.textContent=prefs[key]?tr('Attivi'):tr('Disattivati');if(key==='music')b.textContent=prefs.music?tr('Attiva'):tr('Disattivata');b.setAttribute?.('aria-pressed',String(prefs[key]))}
let b=$('audioBtn');b.innerHTML='<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9h4l5-4v14l-5-4H3Z"/>'+(prefs.music||prefs.fx?'<path d="M15 8q4 4 0 8M18 5q7 7 0 14"/>':'<path d="m15 9 6 6m0-6-6 6"/>')+'</svg>';const mirror=$('prSound');if(mirror?.isConnected)mirror.innerHTML=b.innerHTML;b.innerHTML='<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 5h4m4 0h10M3 12h10m4 0h4M3 19h2m4 0h12"/><circle cx="9" cy="5" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="7" cy="19" r="2"/></svg>'}
function volume(k,v){prefs[k]=+v;startSound();state.sound=prefs;save();apply()}
function settings(){let box=$('audioPanel');if(!box.open)box.showModal();$('mv').value=prefs.mv;$('fv').value=prefs.fv;labels()}
function pause(){liftBlade();if(ac&&ac.state==='running')ac.suspend().catch(()=>{})}
if(Context){
for(let ev of ['pointerdown','touchend','click','keydown'])document.addEventListener(ev,e=>{if(!e.target.closest?.('[data-mute]'))startSound()},{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else if(ac)startSound()});
window.addEventListener('pagehide',pause);window.addEventListener('pageshow',()=>{if(ac)startSound()})}
labels();return {hit,friction,liftBlade,apply,togglePref,volume,settings}
})();
