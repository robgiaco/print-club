// Profile storage. Keep the last readable checkpoint separate from the active game.
const Vault=(()=>{
 const live='printClubStories',prior='pcPrevious44',epoch='pcEpoch44';
 let status='',seen=null,blocked=false;
 const preview=()=>isPreview||teamDemo||tour40||pressDemo||openingDemo;
 const get=k=>{try{return localStorage[k]}catch{return null}};
 const put=(k,v)=>{try{localStorage[k]=v;return localStorage[k]===v}catch{return false}};
 const quiet=()=>get('pcMotion')==='less'||!!window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
 const int=(n,max=1e9)=>Number.isInteger(n)&&n>=0&&n<=max;
 const list=(a,max,fn)=>Array.isArray(a)&&a.length<=max&&a.every(fn);
 function base(s){
  const c=s?.valley;
  return !!s&&list(s.stars,jobs.length,n=>int(n,3))&&s.stars.length===jobs.length&&int(s.cash)&&
   list(s.owns,18,n=>int(n,17))&&s.owns.includes(0)&&(!c||list(c.scores,90,n=>int(n,3)&&n>0)&&list(c.picks||[],18,n=>n==null||int(n,1)))
 }
 function parse(raw){try{let s=JSON.parse(raw);return base(s)?s:null}catch{return null}}
 function read(){
  seen=get(epoch);let r=get(live),s=parse(r);
  if(s)return s;
  if(r){s=parse(get(prior));if(!s)blocked=true;status=s?'recovered':'broken'}
  if(!s&&!put('pcCheck44','1'))status='offline';
  return s
 }
 function write(s){
  if(blocked)return false;
  if(get(epoch)!==seen){status='stale';return false}
  let raw=JSON.stringify(s),a=get(live);
  if(a===raw)return true;
  if(a&&parse(a)&&!put(prior,a))status='offline';
  if(!put(live,raw)){
   if(status!=='offline'&&document.documentElement&&typeof Desk!=='undefined')setTimeout(()=>Desk.open(3),0);
   status='offline';return false
  }
  if(status==='offline')status='';
  return true
 }
 function check(b){if(!b)throw Error('Invalid save')}
 function portable(s){
  const p=JSON.parse(JSON.stringify(s));
  if(p.shop50)for(const b of p.shop50.books)delete b.run;
  if(p.valley){p.valley.run=null;p.valley.dayRun=null}
  return p
 }
 function validate(s){
  check(base(s));
  function safe(x,d){
   check(d<12);
   if(x==null||typeof x==='boolean')return;
   if(typeof x==='string')return check(x.length<=1000&&!/[<>"&\\\x00-\x1f]/.test(x));
   if(typeof x==='number')return check(Number.isFinite(x)&&Math.abs(x)<1e11);
   check(typeof x==='object');
   for(let k of Object.keys(x)){check(!(k in Object.prototype)&&k!=='prototype'&&k.length<160&&!/[<>&"\\]/.test(k));safe(x[k],d+1)}
  }
  safe(s,0);
  if(s.shop50){
   const d=s.shop50;
   check(int(d.last,9)&&s.owns.includes(d.last)&&list(d.books,10,(b)=>b&&list(b.stars,100,n=>int(n,3)&&n>0)&&list(b.choices,20,n=>int(n,1)))&&d.books.length===10);
   for(const a of ['gift','met','claimed','seen'])check(list(d[a],a==='seen'?12:6,n=>int(n,a==='seen'?11:5)));
   check(d.claimed.every(i=>d.gift.includes(i)));
   d.books.forEach((b,m)=>check((!b.stars.length||s.owns.includes(m))&&b.choices.length>=Math.ceil(b.stars.length/5)&&b.choices.length<=Math.floor(b.stars.length/5)+1))
  }
  check(int(s.last??0,jobs.length-1)&&int(s.siteFloor??0,4)&&int(s.emblem??0,4)&&int(s.poster??0,3));
  check(s.story==null||int(s.story,5)||int(s.story,15)&&s.story>=10);
  for(let k of ['team','badges','opened','readPlaces','readJobs','deck'])check(list(s[k]||[],150,n=>int(n,({team:1,badges:2,opened:18,deck:5})[k]??150)));
  check(new Set(s.owns).size===s.owns.length);
  for(let k of ['keeps','roomOwned'])check(list(s[k]||[],100,n=>typeof n==='string'&&/^[\w.:-]+$/.test(n)));
  const c=s.valley||{};
  check(list(c.terms||[],18,x=>x==null||int(x,1))&&list(c.gold||[],90,n=>int(n,89)));
  check(list(s.portfolio||[],4000,a=>a&&typeof a.title==='string'&&typeof a.layers==='string'&&a.layers.length>0&&[...a.layers].every(key=>!!inks[key]?.a)&&a.layers.length<=40&&int(a.productType??0,9)&&int(a.score,3)&&(!a.fabric||/^#[A-Fa-f0-9]{3,8}$/.test(a.fabric))));
  for(let k of ['models','friends','bonds','replies','partners','sound','openingShots','pressMarks','visualTips','roomWish'])check(s[k]==null||typeof s[k]==='object');
  for(let [i,h] of Object.entries(s.openingShots||{}))check(/^[1-4]$/.test(i)&&h&&list(h.plan,10,n=>int(n,9))&&Array.isArray(h.keeps));
  for(let k of ['tips','bonus','shield','fame','chain','floor','decor','due','eventWins','commissions','tourStep'])check(int(s[k]??0));
  // Validate postcard IDs against the backup format, never the active player's unlocks.
  if(s.picture)check(typeof s.picture==='string'&&s.picture.length<=40&&(/^(@(?:[0-9]|1[0-7])|#(?:[89]|1[0-6])|!eagle)$/.test(s.picture)||[...s.picture].every(key=>!!inks[key]?.a)));
  if(s.valley)check(Array.isArray(s.valley.picks)&&int(s.valley.chain??0)&&int(s.valley.voucher??0));
  for(let key of ['owns','team','opened','stars','deck','keeps'])check(Array.isArray(s[key]));
  check(list(s.lessons||[],60,x=>typeof x==='string'));
  if(s.siteEntry!=null)check(int(s.siteEntry.site,4)&&int(s.siteEntry.machine,17));
  for(let key of ['decor','floor','lights','sign','corner'])check(int(s[key]??0,10));
  for(let [key,value] of Object.entries(s.models||{}))check(int(+key,17)&&int(value,2));
  for(let [key,value] of Object.entries(s.friends||{}))check(int(+key,5)&&int(value?.choice,1)&&int(value?.original,jobs.length-1)&&int(value?.visits));
  if(s.sound)for(let k of ['fv','mv'])check(int(s.sound[k]??0,100));
  if(s.target!=null)check(int(s.target,17));
  if(s.pressMarks)for(let marks of Object.values(s.pressMarks))check(list(marks,3,z=>z===-1||int(z)));
  if(s.lesson45!=null)check(int(s.lesson45,4));
  if(s.story==null)s.story=null;
  if(s.models==null)s.models={};
  if(s.labName)check(s.labName===cleanName(s.labName));
  return portable(s)
 }
 function pack(s){return JSON.stringify({game:'Print Club',format:1,created:new Date().toISOString(),data:portable(s)})}
 function unpack(str){check(typeof str==='string'&&str.length<2000000);let r=JSON.parse(str);check(r?.game==='Print Club'&&r.format===1);return validate(r.data)}
 function previous(){return parse(get(prior))}
 function replace(s){
  if(preview()||get(epoch)!==seen)return false;
  let orig=get(live),prev=get(prior);
  if(s&&parse(orig)&&!put(prior,orig))return false;
  if(!put(epoch,Date.now()+'-'+Math.random()))return false;
  try{
   if(s){if(!put(live,JSON.stringify(s)))throw Error()}
   else {localStorage.removeItem(live);localStorage.removeItem(prior)}
   blocked=true;return true
  }catch{if(prev)put(prior,prev);seen=get(epoch);return false}
 }
 return {get,put,quiet,read,write,preview,pack,unpack,previous,replace,status:()=>status}
})();
