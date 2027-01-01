// A week runs Thursday through Wednesday, according to the wall clock in Italy.
// Only the civil date is turned into an integer. DST has no effect on a run.
const DayClub=(()=>{
 // Keep archive art available. Seasonal programming is off until release.
 const seasonal=false;
 const ms=86400000,epoch=Date.UTC(2026,11,31)/ms;
 const rome=new Intl.DateTimeFormat(tr('it-IT'),{timeZone:'Europe/Rome',year:'numeric',month:'2-digit',day:'2-digit'});
 const dateLabel=new Intl.DateTimeFormat(tr('it-IT'),{day:'numeric',month:'short',timeZone:'UTC'});
 const mod=(a,n)=>(a%n+n)%n;
 function today(now=new Date()){
  const p={};for(const part of rome.formatToParts(now))p[part.type]=Number(part.value);
  return Date.UTC(p.year,p.month-1,p.day)/ms
 }
 const short=d=>dateLabel.format(new Date(d*ms)).replace('.','');
 const weekDays=[tr('Gio'),tr('Ven'),tr('Sab'),tr('Dom'),tr('Lun'),tr('Mar'),tr('Mer')];
 const levels=[tr('Stampa'),tr('Inchiostri'),tr('Adesivi'),'Patch',tr('Filo continuo'),tr('Smalto')];
 const products=['Patch',tr('Shopper'),tr('Maglietta')],thresholds=[1,3,5],types=[4,1,0];
 const homes=[
  [[tr('Baita nel bosco'),'mifB'],[tr('La funivia'),'mig'],[tr('Notte al campo'),'mfv'],[tr('Prime tracce'),'miB']],
  [[tr('Prati in fiore'),'mf'],[tr('Sentiero in bici'),'mc'],[tr('Riva in fiore'),'dl'],[tr('Il disgelo'),'mil']],
  [[tr('Vento in poppa'),'lwV'],[tr('Il faro'),'qlH'],[tr('Onda lunga'),'qkh'],[tr('Notte in tenda'),'mv']],
  [[tr('Faggi di rame'),'df'],[tr('Castagne al fuoco'),'mfB'],[tr('Strada del vino'),'dc'],[tr('L’ultimo rifugio'),'mB']]
 ];
 const seasons=[tr('Inverno'),tr('Primavera'),tr('Estate'),tr('Autunno')];
 const inksBySeason=['F','D','y','A'];
 const lights=[tr('Alba'),tr('Mezzogiorno'),tr('Tramonto'),tr('Sera')];
 const messages=[tr('Mettiamo in vetrina una piccola serie con i colori del rifugio?'),tr('Vorrei portare questi colori alla prima uscita del club.'),tr('Gli ospiti mi chiedono un ricordo del campeggio. Ho pensato a te.'),tr('Mi piacerebbe esporre la tua serie sulla terrazza.'),tr('Ti tengo la vetrina per tutta la settimana. Come la riempiamo?'),tr('Portiamo le tue creazioni alla prossima salita?')];
 function event(first){
  const n=Math.floor((first-epoch)/7),mid=new Date((first+3)*ms),month=mid.getUTCMonth()+1,day=mid.getUTCDate();
  const season=Math.floor((month%12)/3),idx=mod(n,4),tone=mod(Math.floor(n/4),4);
  let [title,base]=homes[season][idx],sky=['s','b','o','nu'][tone],mark=inksBySeason[season];
  let who=mod(n+season,6),tag=seasons[season]+' · '+lights[tone],line=messages[who],festival=false;
  // Special issues override the normal seasonal rotation for one week.
  if((month===1&&day<=4)||(month===12&&day>=29)){
   title=tr('Luci di mezzanotte');sky='n';base='miB';mark='J';tag=tr('Capodanno');festival=true;who=0;
   line=tr('A mezzanotte il cielo sopra il rifugio si è acceso. Me lo metti su una maglietta?')
  }else if(month===12&&day>=22&&day<=28){
   title=tr('Natale in baita');sky='n';base='mfB';mark='Y';tag=tr('Natale');festival=true;who=3;line=tr('Accendiamo la vetrina dello chalet. Ho conservato per te la stoffa più bella.')
  }else if(month===8&&day>=12&&day<=18){
   title=tr('Regata delle lanterne');sky='n';base='lwV';mark='J';tag=tr('Ferragosto');festival=true;who=2;line=tr('Al campeggio le lanterne sono già sul molo. Vorrei ricordare questa notte.')
  }else if((month===10&&day>=28)||(month===11&&day<=3)){
   title=tr('Il gatto del bosco');sky='n';base='xz';mark='Y';tag='Halloween';festival=true;who=4;line=tr('Il gatto nero dorme in vetrina. Stavolta è lui il protagonista!')
  }
  let layers=sky+base+mark;
  return {first,n,season,who,title,line,tag,festival,layers,designs:[layers+'a',layers,layers+'G'],range:short(first)+' – '+short(first+6)}
 }
 function kind(d){
  let day=mod(d-epoch,7),n=Math.floor((d-epoch)/7),order=[4,2,5,1,3];
  return day===0||day===5?0:order[mod((day<5?day-1:4)+n,5)]
 }
 function schedule(d=today()){
  let day=mod(d-epoch,7),first=d-day,t=kind(d);
  const issue=seasonal?event(first):{first,n:Math.floor((first-epoch)/7),season:1,title:tr('Sfida di oggi'),who:mod(d,6),
   layers:['omlf','numif','srdlc','bmlwV','nuqHF','omifB','ndlwV','smig'][mod(d,8)]};
  return {...issue,d,day,t,fee:issue.festival?70:50,mode:levels[t],tomorrow:levels[kind(d+1)]}
 }
 function productAt(info,i){
  let pattern=info.designs[i],edition=short(info.first)+' '+new Date(info.first*ms).getUTCFullYear();
  return {title:info.title+' · '+products[i],layers:pattern,tray:pattern,productType:types[i],fabric:i===2?'#fff6df':null,valley:true,issue:info.first,wonDay:info.d,edition}
 }
 // Permute equivalent boards rather than inventing unsolvable combinations.
 function build(info,boards){
  const {t,d,day,n}=info;
  let seed=(d*3911+3421)>>>0;
  function roll(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed*k/4294967296)}
  function mix(a){let b=[...a];for(let i=b.length-1;i>0;i--){let j=roll(i+1);[b[i],b[j]]=[b[j],b[i]]}return b}
  function dye(colors){let map=mix(colors);return s=>[...s].map(c=>map[colors.indexOf(c)]).join('')}
  const b=6+mod(n,6);
  let spec={daily:info,t,index:-1,b,k:0,title:info.title,rack:'',layers:''};
  if(t===0){
   let layers=info.layers+(day===5?'a':''),rack=[...layers];
   for(let id of mix('mfscpdVblqFBio'))if(rack.length<Math.min(9,layers.length+3)&&!rack.includes(id))rack.push(id);
   spec.layers=layers;spec.rack=mix(rack).join('')
  }
  if(t>=1&&t<=3){
   let src=boards[t].filter(Boolean),k=mod(n*3+day,src.length-1)+1,layout=src[k];
   if(t===1){const tint=dye('abcdef');spec.jars=mix(layout.map(tint))}
   if(t===2){
    let shift=dye('ABCDEFGH'.slice(0,new Set(layout.join('').replaceAll('#','')).size));
    let grid=layout.map(row=>[...row].map(x=>x==='#'?x:shift(x)).join(''));
    if(roll(2))grid.reverse();
    if(roll(2))grid=grid.map(row=>[...row].reverse().join(''));
    if(roll(2))grid=[...grid[0]].map((_,k)=>grid.map(row=>row[k]).join(''));
    spec.cut=grid
   }
   if(t===3){let tint=dye('abcdefgh');spec.piles=mix(layout.map(tint))}
  }
  if(t===4){
   let [w,a,z,holes]=boards[4][mod(n*5+day+1,boards[4].length)];
   let code=roll(8);
   function turn(p){
    let x=p%w,y=Math.floor(p/w);if(code&1)x=w-1-x;if(code&2)y=w-1-y;
    return code&4?x*w+y:y*w+x
   }
   if(roll(2))[a,z]=[z,a];
   spec.hoop=[w,turn(a),turn(z),holes.map(turn)]
  }
  if(t===5){
   let k=mod(n*7+day,boards[5].length),a=dye('abcde')(boards[5][k]),w=Math.sqrt(a.length);
   if(roll(2))a=[...a].map((c,i)=>a[i%w*w+Math.floor(i/w)]).join('');
   spec.enamel=a;spec.par=boards[6][k]
  }
  return spec
 }
 return {seasonal,today,short,weekDays,thresholds,products,schedule,productAt,build}
})();

// Limited-edition screens are also used by archived items and sharing cards.
ink('J',tr('Fuochi'),'#ffe299',(g,v)=>{
 for(let [x,y,r,k] of [[85,68,35,v],[217,74,40,'#ff8154'],[157,32,18,'#fff7dd']]){
  g.save();g.translate(x,y);
  for(let i=0;i<12;i++){
   g.rotate(Math.PI/6);box(g,-1.7,r*.22,3.4,r*(i%2?.54:.38),1.6,k);
   dot(g,0,r*(i%2?.97:.82),2.6,k)
  }
  g.restore()
 }
});
ink('D',tr('Fiori'),'#fff0bc',(g,v)=>{
 for(let [x,y,r] of [[76,199,20],[231,177,17],[118,220,15],[195,221,10],[57,156,9]]){
  g.save();g.translate(x,y);
  for(let i=0;i<7;i++){g.rotate(Math.PI*2/7);dot(g,0,r*.66,r*.35,v)}
  dot(g,0,0,r*.43,'#ce652e');g.restore()
 }
});
ink('A',tr('Foglie'),'#e07e28',(g,v)=>{
 for(let [x,y,r,a] of [[80,83,1.3,-.6],[218,67,.94,.65],[130,43,.75,-.4],[249,138,.7,1.2]]){
  g.save();g.translate(x,y);g.rotate(a);g.scale(r,r);
  path(g,'M0 -24L7 -7L18 -13L13 1L23 3L6 15L1 13L0 22L-2 22L-2 13L-7 15L-22 3L-13 0L-18 -14L-7 -7Z',v);
  stroke(g,'M0 -11V18M-10 0L0 8L10 0','#8c4324',2);g.restore()
 }
});
