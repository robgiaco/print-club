const $=id=>document.getElementById(id),P=$('scene'),c=P.getContext('2d'),pi=Math.PI,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),say=s=>$('msg').textContent=s;
async function full(){if(!document.documentElement.requestFullscreen){show(tr('<h2>Gioca dalla Home</h2><p>Su iPhone apri il gioco in Safari. Tocca Condividi, poi Aggiungi alla schermata Home e attiva Apri come app web.</p><button class="primary" onclick="pop.close()">Chiudi</button>'));return}try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{say(tr('Usa il browser a tutto schermo oppure aggiungi il gioco alla schermata Home.'))}}
function canvas(){let a=document.createElement('canvas');a.width=a.height=300;return a}
function path(c,d,v){c.fillStyle=v;c.fill(new Path2D(d))}
function dot(c,x,y,r,v){c.fillStyle=v;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function box(c,x,y,w,h,r,v){c.fillStyle=v;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function pine(c,x,y,z,v){c.save();c.translate(x,y);c.scale(z,z);path(c,'M0 -82L-21 -42 -12 -44 -28 -22 -17 -25 -34 -4 -4 -4 -4 3 4 3 4 -4 34 -4 17 -25 28 -22 12 -44 21 -42Z',v);c.restore()}
let inks={};
function ink(id,name,v,fn){let a=canvas();fn(a.getContext('2d'),v);inks[id]={a,name,v}}
for(let [id,n,v] of [['s',tr('Sole'),'#efaa36'],['o',tr('Tramonto'),'#e76b3e'],['b',tr('Cielo'),'#64b9c9'],['n',tr('Notte'),'#1d385c']])ink(id,n,v,(c,v)=>dot(c,150,131,112,v))
ink('m',tr('Roccia'),'#3c7774',(c,v)=>path(c,'M14 203L76 105 102 130 148 38 197 119 220 90 286 203Z',v))
ink('i',tr('Neve'),'#f1eee0',(c,v)=>path(c,'M112 110L148 38 184 98 162 85 150 102 137 84ZM47 151L76 105 103 132 80 124 72 137 63 132ZM198 118L220 90 248 138 223 120 217 128Z',v))
ink('f',tr('Bosco'),'#143f3c',(c,v)=>{path(c,'M18 193Q79 175 144 202Q198 169 282 190L262 224Q150 258 38 224Z',v);[.6,.93,.58,.7,.52,.86,1.08,.64].forEach((z,i)=>pine(c,40+i*31,213,z,v))})
ink('l',tr('Lago'),'#2e7ca2',(c,v)=>{path(c,'M20 183Q145 170 280 183L255 216Q150 254 45 216Z',v);box(c,63,230,173,9,4,v);box(c,100,245,100,7,3,v)})
ink('u',tr('Luna'),'#fbe5ab',(c,v)=>dot(c,181,96,55,v))
ink('w',tr('Onde'),'#f6db95',(c,v)=>{for(let i=0;i<4;i++){let y=186+i*12;c.beginPath();c.moveTo(50+i*12,y);c.bezierCurveTo(95,y-15,200,y+13,250-i*12,y);c.strokeStyle=v;c.lineWidth=5;c.stroke()}})
ink('d',tr('Cime'),'#944f40',(c,v)=>path(c,'M15 195L71 66 118 121 159 58 184 109 217 79 285 195Z',v))
ink('p',tr('Abeti'),'#153f39',(c,v)=>{pine(c,85,224,1.6,v);pine(c,151,234,2.25,v);pine(c,219,224,1.5,v)})
ink('a',tr('Anello'),'#183d38',(c,v)=>{c.beginPath();c.arc(150,133,117,0,7);c.strokeStyle=v;c.lineWidth=9;c.stroke()})
ink('r',tr('Raggi'),'#f6ce75',(c,v)=>{for(let i=0;i<16;i++){c.save();c.translate(150,128);c.rotate(i*Math.PI/8);box(c,49,-4,68,8,4,v);c.restore()}})
ink('e',tr('Corallo'),'#ed694a',(c,v)=>dot(c,172,119,72,v))
ink('q',tr('Mare'),'#198ca0',(c,v)=>path(c,'M28 144Q85 127 150 144T272 144L253 205Q150 272 47 205Z',v))
ink('h',tr('Sabbia'),'#f4bf72',(c,v)=>path(c,'M28 223Q127 159 270 213Q240 251 154 253Q75 250 28 223Z',v))
ink('k',tr('Onda'),'#14647b',(c,v)=>path(c,'M23 207Q91 209 120 131Q155 48 244 92Q179 74 178 140Q177 181 264 174Q249 244 139 248Q55 244 23 207Z',v))
ink('t',tr('Palma'),'#173f38',(c,v)=>{path(c,'M93 239Q89 135 126 80L134 85Q111 147 115 236Z',v);c.save();c.translate(129,84);for(let i=0;i<7;i++){c.rotate(.89);path(c,'M0 0Q35 -40 75 4Q38 -10 0 9Z',v)}c.restore();path(c,'M31 230Q75 208 145 225Q199 207 270 225L239 245Q149 261 54 246Z',v)})
ink('x',tr('Gatto'),'#33273d',(c,v)=>{path(c,'M60 72L113 110Q150 98 187 110L240 72L228 161C250 263 50 263 72 161Z',v);for(let y of [170,188,206]){box(c,23,y,80,5,2,v);box(c,197,y,80,5,2,v)}})
ink('z',tr('Occhi'),'#ffca52',(c,v)=>{path(c,'M88 150 Q120 130 140 166 Q100 178 88 150 M212 150 Q180 130 160 166 Q200 178 212 150 M140 185H160L150 197Z',v);for(let x of [115,185])box(c,x-3,146,6,22,3,'#33273d')})


function tex(w,h=w){let a=canvas();a.width=w;a.height=h;return a}
function grad(g,x,y,X,Y,...colors){let a=g.createLinearGradient(x,y,X,Y);colors.forEach((v,i)=>a.addColorStop(i/(colors.length-1),v));return a}
function stroke(g,d,v,w){g.strokeStyle=v;g.lineWidth=w;g.stroke(new Path2D(d))}
function txt(g,s,x,y,n,v,w=600){g.textAlign='center';g.fillStyle=v;g.font='900 '+n+'px system-ui';g.fillText(s,x,y,w)}
let seed=43;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
let grain=tex(140),gc=grain.getContext('2d');for(let i=0;i<13000;i++)box(gc,rnd()*140,rnd()*140,1,1,0,i%2?'#0000001c':'#ffffff41');
const jobs=[
['Alpine Sun','smf','fsm',0],['Lake Days','bmlw','lwbm',0],['Wild Peaks','omif','ifmo',0],['Moonlight','nump','mnpu',0],['Golden Hour','ordfa','darfo',0],['Summit','srmifa','iafrsm',0],['Summer State','beqt','tqbe',0],['Ride the Wave','sekwt','wtsek',0],['Paradise','orqht','htroq',0],['Endless Summer','serqhta','atqerhs',0],
['Night Cat','oxz','zox',1],['Palm Club','beht','theb',1],[tr('Gattino'),'bxz','zbx',2],['Surf','sekw','wkse',2],['Passo Alto','smf','fms',3],['Cima Est','omif','ifom',3],['Base Camp','nump','pnmu',4],[tr('Sole e neve'),'smif','ifs m'.replace(' ','') ,4],
[tr('Pin del lago'),'bml','lmb',5],[tr('Pin del passo'),'omf','fmo',5],[tr('Luna piena'),'nump','um pn'.replace(' ','') ,6],[tr('Costa Sud'),'beqt','qbet',6],[tr('Portachiavi'),'mf','fm',7],[tr('Segnalibro'),'xp','px',7],[tr('Borraccia'),'beqt','tqeb',8],[tr('Tazza'),'oxz','zox',8],[tr('Linea Aurora'),'smf','fsm',9],[tr('Linea Onda'),'sekw','wkse',9]];
const types=['T-shirt',tr('Shopper'),tr('Adesivo'),tr('Targhetta da bastone'),'Patch',tr('Spilla in metallo'),tr('Magnete in metallo'),tr('Pelle'),tr('Gadget'),tr('Linea dedicata')];
const gear=[['',0,''],[tr('Piano tessile'),240,tr('Allinea la tela e stampa le shopper.')],['Plotter',260,tr('Guida il taglio lungo il bordo degli adesivi.')],[tr('Pressa curva'),340,tr('Dosando la pressione, piega le targhette.')],[tr('Ricamatrice'),220,tr('Guida l’ago lungo il bordo delle patch.')],[tr('Banco smalti'),425,tr('Riempi a mano gli spazi delle spille.')],[tr('Stampo magneti'),490,tr('Sm alta e monta il retro magnetico.').replace(tr('Sm alta'),tr('Smalta'))],[tr('Punzone'),580,tr('Imprimi un marchio a caldo sulla pelle.')],[tr('Pressa cilindrica'),675,tr('Centra il transfer sulla superficie curva.')],[tr('Atelier'),790,tr('Componi due linee coordinate per un cliente.')],[tr('Luce di registro'),160,tr('Prova il telaio in trasparenza prima di stampare.')],[tr('Guida assistita'),220,tr('Allarga la zona precisa di taglio, cucitura e pressione.')],[tr('Racla di recupero'),240,tr('Annulla una mossa senza perdere una stella.')]];
// The save keeps the numeric variant. Commercial names are only presentation.
const machineModels=[
 null,
 ['TexAlign 40','TexAlign Duo'],
 ['Precision 5.0','Serie III Custom'],
 ['Forma 35 Pro','Forma 35 Twin'],
 ['Stitch 12 Pro',tr('Stitch 4 Teste')],
 ['MicroDose 2.0','MicroDose Trio'],
 ['MagPress 50','MagPress Duo'],
 ['HotMark 30','HotMark Auto'],
 ['RollPress 360','RollPress Twin'],
 ['Studio Pro 24','Studio Multi 48']
];
function machineModel(i,variant=state.models?.[i]){
 return machineModels[i]?.[variant-1]||''
}
const isHire=i=>i===13||i===14;
gear[15]=[tr('Ago laser'),1300,tr('Nel filo continuo il laser evita i punti che portano a un vicolo cieco.')];
gear[16]=[tr('Vasca a doppio bagno'),1800,tr('Due mosse in più per le tre stelle sullo smalto.')];
gear[17]=[tr('Pressa a foglia d’oro'),2750,tr('Ogni stampa a tre stelle crea un’edizione con alloro dorato. Vale anche nelle rigiocate.')];
const pressDemo=typeof location!=='undefined'&&new URLSearchParams(location.search).get('stampa')==='1';
const festa=typeof location!=='undefined'&&new URLSearchParams(location.search).get('festa')==='1';
const openingDemo=typeof location!=='undefined'&&new URLSearchParams(location.search).get('debutto')==='1';
const tour40=festa||typeof location!=='undefined'&&new URLSearchParams(location.search).get('studio')==='1';
const moveDemo=typeof location!=='undefined'&&new URLSearchParams(location.search).get('trasloco')==='1';
const keyDemo=!moveDemo&&typeof location!=='undefined'&&new URLSearchParams(location.search).get('chiavi')==='1';
const teamDemo=keyDemo||!moveDemo&&typeof location!=='undefined'&&new URLSearchParams(location.search).get('squadra')==='1';
const stickerDemo=typeof location!=='undefined'&&new URLSearchParams(location.search).get('adesivi')==='1';
const isPreview=stickerDemo||moveDemo||typeof location!=='undefined'&&new URLSearchParams(location.search).get('prova')==='1';
let state={cash:0,stars:jobs.map(()=>0),owns:[0],claimed:0,last:0,models:{},team:[],opened:[],due:3,keeps:[],poster:0,bonus:0,shield:0,story:null,deck:[],tips:0};if(!isPreview&&!teamDemo&&!tour40&&!pressDemo&&!openingDemo)try{let r=Vault.read();if(r?.stars?.length===jobs.length)state=r}catch{}
if(pressDemo){state.intro=true;try{state.sound=JSON.parse(localStorage.printClubStories||'{}').sound}catch{}}
if(moveDemo||teamDemo){
 state.owns=[0,4,1,2];state.models={4:1,1:2,2:1};state.intro=true;
 try{state.sound=JSON.parse(localStorage.printClubStories||'{}').sound}catch{}
}
if(teamDemo){state.cash=320;state.valley={scores:[],chain:0,run:null,picks:[0]}}
if(tour40&&!festa&&!teamDemo&&!isPreview){
 const n=Number(new URLSearchParams(location.search).get('ordine'));
 const done=(n>=10&&n<=90&&n%10===0?n:10)-1;
 Object.assign(state,{cash:540,owns:[0,4,1,2,3,5],models:{1:1,2:2,3:1,4:2,5:2},emblem:2,team:[0,1],intro:true,labName:tr('Due chiavi'),
 partners:[{jobs:9,saves:2,coins:0,perfect:0},{jobs:12,saves:0,coins:120,perfect:6}],
 valley:{scores:Array(done).fill(3),picks:Array.from({length:Math.ceil(done/5)},(_,i)=>i%2),terms:Array(18).fill(1),chain:0,run:null}})
}
if(festa&&!isPreview&&!teamDemo&&!pressDemo){
 Object.assign(state,{siteFloor:0,cash:230,owns:[0,4,1],models:{1:2,4:1},team:[],partners:[],emblem:2,labName:tr('Due chiavi'),intro:true,valley:{scores:[3,3,3,3],chain:1,picks:[0],terms:[1],run:null}});
 try{state.sound=JSON.parse(localStorage.printClubStories||'{}').sound}catch{}
}
const has=i=>state.owns.includes(i),hearts=()=>state.stars.reduce((s,n)=>s+n,0),save=()=>{if(isPreview||teamDemo||tour40||pressDemo||openingDemo)return;Vault.write(state)};
let lv=0,j=jobs[0],type=0,seq='',sel='',pct=0,lift=1,studio=true,zoomT=0,rot=-.29,drag=null,mode='print',busy=false,errors=0,aids=0,progress=0,choice=[],painted={},past=[],guide=false,stamp=0,phase=0,frameId=0;
const art=tex(300),ac=art.getContext('2d',{willReadFrequently:true});
for(let id in inks)inks[id].mask=inks[id].a.getContext('2d').getImageData(0,0,300,300).data;
function compose(s){ac.clearRect(0,0,300,300);for(let id of s)ac.drawImage(inks[id].a,0,0);return art}
function matches(s,t){let a=ac;compose(s);let p=a.getImageData(0,0,300,300).data;compose(t);let q=a.getImageData(0,0,300,300).data,n=0;for(let i=0;i<p.length;i+=4)if(Math.abs(p[i]-q[i])+Math.abs(p[i+1]-q[i+1])+Math.abs(p[i+2]-q[i+2])>65&&++n>30)return false;return true}
const steel=g=>grad(g,45,75,355,320,'#53636a','#fff8d7','#aa8551','#f9dda2','#775537','#ffecb9');
function product(g,t,s,name='',live=false,fabric=null){
g.save();g.shadowColor='#183c4960';g.shadowBlur=10;g.shadowOffsetY=7;
let shape,base=fabric||'#fff6df',metal=steel(g);
if(t===0||t===9){shape=new Path2D('M144 32Q210 68 276 32L344 58L407 147L334 191L303 151L309 389Q210 406 111 389L117 151L86 191L13 147L76 58Z')}
if(t===1){stroke(g,'M143 122V85C143 -4 277 -4 277 85V122','#d9af77',18);shape=new Path2D('M63 98H357V376Q210 399 63 376Z');base='#eed6ac'}
if(t===2||t===4||t===5||t===6){dot(g,210,210,154,t===4?'#153844':t===2?'#fff':metal);shape=new Path2D();shape.arc(210,210,139,0,pi*2);base=t===4?'#dfc99e':t===2?'#fff':'#fff3d4'}
if(t===3){shape=new Path2D('M34 99Q210 61 386 99V317Q210 357 34 317Z');base=metal}
if(t===7){shape=new Path2D('M88 115L163 41H257L332 115V364Q210 410 88 364Z');base=grad(g,88,0,334,360,'#eda766','#bf6937','#8d4224')}
if(t===8){if(name===tr('Tazza')||live&&lv===25){stroke(g,'M319 147Q446 129 385 246Q355 287 318 278','#f6ebd7',25);shape=new Path2D('M74 81H338V329Q210 370 74 329Z')}else{box(g,154,10,112,57,12,'#233c42');shape=new Path2D('M155 51H265Q318 73 318 119V365Q210 403 102 365V119Q102 73 155 51Z')}base=grad(g,96,0,328,0,'#a0b7ba','#feffff','#fff9de','#a8aba5')}
g.shadowOffsetX=4;g.shadowBlur=1;g.fillStyle=base;g.fill(shape);g.lineWidth=4;g.strokeStyle='#213341';g.stroke(shape);g.shadowColor='transparent';g.save();g.clip(shape);
if(t===0||t===1||t===9){g.globalAlpha=.13;g.fillStyle=grad(g,40,0,380,0,'#0001','#fff1','#54331829','#fff4','#0000','#fff2','#4120131a','#fff5','#0001');g.fillRect(0,0,420,420);
for(let k of [-1,1]){g.save();g.translate(210,0);g.scale(k,1);path(g,'M91 150Q76 123 70 84L83 174L93 340L89 203L108 155Z',grad(g,74,0,105,0,'#55351e00','#53351c20','#ffffff77','#fff0'));path(g,'M103 305L48 384L108 341Z','#633c170d');g.restore()}
if(t!==1){path(g,'M144 32Q210 65 276 32Q266 92 210 88Q154 92 144 32Z','#0002');path(g,'M154 38Q210 64 266 38Q256 75 210 75Q164 75 154 38Z','#b7aa96');box(g,192,51,36,14,1,'white');txt(g,'CLUB',210,62,9,'#173c3d')}
g.globalAlpha=1;g.setLineDash([3,3]);stroke(g,'M110 375Q210 387 310 375','#50362133',1);g.setLineDash([])}
if(t===7){dot(g,210,74,17,metal);dot(g,210,74,10,'#553321');g.setLineDash([5,4]);g.strokeStyle='#ffcf91';g.lineWidth=3;g.stroke(shape);g.setLineDash([]);g.setLineDash([])}
if(t===3)for(let x of [51,369]){dot(g,x,210,9,'#ffecb9');dot(g,x,210,6,'#543721')}
if(t===5||t===6){
let map=compose(s);g.save();g.translate(115,115);g.scale(190/300,190/300);
for(let id of s){if(live&&painted[id]&&painted[id]!==id){let tmp=tex(300),h=tmp.getContext("2d");h.drawImage(inks[id].a,0,0);h.globalCompositeOperation="source-in";h.fillStyle=inks[painted[id]].v;h.fillRect(0,0,300,300);g.drawImage(tmp,0,0)}else g.drawImage(inks[id].a,0,0);if(live&&!painted[id]){let tmp=tex(300),h=tmp.getContext('2d');h.drawImage(inks[id].a,0,0);h.globalCompositeOperation='source-in';h.fillStyle='#cec8b6';h.fillRect(0,0,300,300);g.drawImage(tmp,0,0)}}
g.restore();g.drawImage(outline,115,115,190,190)
}else{
compose(s);if(live&&sel&&mode==='print'){ac.save();ac.beginPath();ac.rect(0,0,300,pct*300);ac.clip();ac.drawImage(inks[sel].a,0,0);ac.restore()}
if(t===7){ac.globalCompositeOperation='source-in';ac.fillStyle='#5e2715';ac.fillRect(0,0,300,300);ac.globalCompositeOperation='source-over';g.shadowColor='#ffbf79';g.shadowOffsetY=2}
g.drawImage(art,115,115,190,190);g.shadowColor='transparent'}
if(t===0||t===1||t===4||t===7||t===9){g.globalAlpha=t===7?.28:.03;g.fillStyle=g.createPattern(grain,'repeat');g.fillRect(0,0,420,420);g.globalAlpha=1}
if(t===4&&(!live||mode==='done')){g.restore();g.save();for(let i=0;i<130;i++){g.save();g.translate(210,210);g.rotate(i*2*pi/130);box(g,138,0,14,3,1,'#fbab53');g.restore()}}
if(t===4){for(let i=0;i<420;i+=3)stroke(g,'M0 '+i+'l420 -25','#ffffff36',1)}
if(t===3||t===5||t===6||t===8){g.fillStyle=grad(g,80,0,338,85,'#fff0','#ffffff55','#fff0','#0001','#ffffff55');g.fillRect(0,0,420,420)}
if(name&&(!live||mode!=='pull'&&!['print','align','press','transfer','mount'].includes(mode)||seq.length===j[1].length))txt(g,name.toUpperCase(),210,300,14,t===7?'#552611':'#183839',170)
g.restore();g.restore()}
const outline=tex(300);
function edge(j=jobs[lv]){let g=outline.getContext('2d'),d=g.createImageData(300,300),a=ac;compose(j[1]);let src=a.getImageData(0,0,300,300).data;for(let i=4;i<src.length-1200;i+=4)if(Math.abs(src[i]-src[i+4])+Math.abs(src[i]-src[i+1200])+Math.abs(src[i+3]-src[i+7])+Math.abs(src[i+3]-src[i+1203])>16)for(let k of [0,4,1200,1204])d.data.set([99,65,28,255],i+k);g.putImageData(d,0,0)}


let W,H,S,C,B,U,V,ox,oy;const plane=tex(840),pv=plane.getContext('2d'),world=tex(1),film=tex(400);
function point(x,y,z){return [ox+S*(x*C-y*B),oy+S*((x*B+y*C)*U-z*V)]}
function invert(x,y,z=4){let a=(x-ox)/S,b=((y-oy)/S+z*V)/U;return [(a*C+b*B)/.8+210,(b*C-a*B)/.8+210]}
function poly(v,...p){c.beginPath();p.forEach((a,i)=>i?c.lineTo(...point(...a)):c.moveTo(...point(...a)));c.closePath();c.fillStyle=v;c.fill()}
function cube(x,y,z,w,d,h,top,front,side='#294149'){
let X=x+w,Y=y+d,Z=z+h,q=B>0?X:x;
poly(side,[q,y,z],[q,Y,z],[q,Y,Z],[q,y,Z]);poly(front,[x,Y,z],[X,Y,z],[X,Y,Z],[x,Y,Z]);poly(top,[x,y,Z],[X,y,Z],[X,Y,Z],[x,Y,Z])}
function flat(x,y,z,w,d,v){poly(v,[x,y,z],[x+w,y,z],[x+w,y+d,z],[x,y+d,z])}
function rod(x,y,z,X,Y,Z,r,v){let a=point(x,y,z),b=point(X,Y,Z);c.beginPath();c.moveTo(...a);c.lineTo(...b);c.strokeStyle=v;c.lineWidth=r*S;c.lineCap='round';c.stroke()}
function can(x,y,z,r,h,v){let a=point(x,y,z),b=point(x,y,z+h),R=r*S;c.save();c.translate(...a);c.fillStyle=grad(c,-R,0,R,0,'#0006',v,v,'#fff8',v,'#0003');c.beginPath();c.ellipse(0,0,R,R*U,0,0,pi);c.lineTo(-R,b[1]-a[1]);c.ellipse(0,b[1]-a[1],R,R*U,0,pi,2*pi);c.closePath();c.fill();c.restore();c.beginPath();c.ellipse(...b,R,R*U,0,0,pi*2);c.fillStyle=v;c.fill()}
function surface(x,y,z,s,back=false){c.save();c.transform(S*C*s,S*B*U*s,back?0:-S*B*s,back?S*V*s:S*C*U*s,...point(x,y,z))}
const stages=['Garage',tr('Capannone'),tr('Ufficio e produzione'),'Showroom',tr('Polo creativo')],steps=[0,3,5,7,9],order=[4,1,2,3,5,6,7,8,9,10,11,12,15,16,17],count=()=>state.owns.filter(i=>i>0&&i<10).length,stage=()=>Math.max(state.siteFloor,steps.filter(n=>count()>=n).length-1);
// Save the previous edition's entitlement once. New careers start at zero.
state.siteFloor??=count()===2?1:count()===4?2:0;
let fresh=-1,popScale=1,auto=false,hits=[],preview=-1;
// The first vacancy appears as soon as the garage is left behind. A manually selected tool still wins.
function optionsForLab(){
 let machines=order.slice(0,9).filter(i=>!has(i)),candidates=[13,14].filter(i=>Crew.canJoin(i-13));
 return [...candidates,...machines,...order.slice(9).filter(i=>!has(i))]
}
function goal(){let list=optionsForLab();return list.includes(state.target)?state.target:list[0]}
function item(i){
 if(isHire(i))return [people[i-13][0],people[i-13][2]];
 let [title,price,desc]=gear[i],credit=i>0&&i<10?(state.valley?.voucher||0):0;
 return [title,Math.max(0,price-credit),desc]
}
function purchaseTool(i,model){
 if(!Number.isInteger(i)||i<1||isHire(i)||!gear[i]||has(i)||![1,2].includes(model))return false;
 let cost=item(i)[1];if(state.cash<cost)return false;
 if(i<10){state.models[i]=model;if(state.valley)state.valley.voucher=0}
 const previous=stage();
 state.owns.push(i);state.cash-=cost;
 if(stage()>previous)state.siteEntry={site:stage(),machine:i};
 return true
}
function aim(){let i=goal();if(!i)return tr('Laboratorio completo');let [name,cost]=item(i);if(isHire(i))return Crew.goalLabel(i,cost);return cost<=state.cash?tr('Sblocca ')+name:name+tr(' · mancano ')+(cost-state.cash)+' G'}
function track(i){if(!optionsForLab().includes(i))return;state.target=i;save();refresh();shop()}
function focusGoal(){let i=goal();if(busy)return;if(isHire(i))return team();if(!i||state.cash<item(i)[1])return shop();if(i>9)return show(tr('<small>Potenziamento permanente</small><h2>')+gear[i][0]+'</h2><p>'+gear[i][2]+'</p><button class="primary" onclick="buy('+i+tr(')">Acquista · ')+gear[i][1]+tr(' G</button><button onclick="shop()">Indietro</button>'));compare(i)}
function progressCard(){if(goal()<10)return '';let i=goal();if(!i)return '';let price=item(i)[1];return tr('<button class="track" onclick="focusGoal()"><small>Obiettivo · ')+state.cash+' / '+price+' G</small>'+aim()+'<div class="rail"><div style="width:'+Math.min(100,state.cash/price*100)+'%"></div></div></button>'}
function targetList(){show(tr('<small>Risparmia per il prossimo acquisto</small><h2>Scegli il tuo obiettivo</h2>')+optionsForLab().map(i=>'<button class="store" onclick="track('+i+')"><span>'+item(i)[1]+' G</span>'+(goal()===i?'★ ':'')+(isHire(i)?tr('Assumi '):'')+item(i)[0]+'</button>').join('')+tr('<button onclick="shop()">Annulla</button>'))}
