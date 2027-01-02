const origin='https://robgiaco.github.io';
const names=['Vetta','Camoscio','Marmotta','Aquila','Bosco','Stella','Abete','Volpe','Roccia','Nuvola','Sole','Falco','Genziana','Pino','Larice','Cervo'];
const ranking='SELECT alias, levels, stars, place, best, RANK() OVER (ORDER BY levels DESC,stars DESC) AS position FROM printers';
const headers={'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'GET, POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type','X-Content-Type-Options':'nosniff'};
const reply=(obj,status=200)=>new Response(JSON.stringify(obj),{status,headers});
const valid=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
const previous={async fetch(req,env){
 const url=new URL(req.url);
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
 let me=null;
 if(req.method==='POST'){
  if(req.headers.get('Origin')!==origin||Number(req.headers.get('content-length'))>1100)return reply({},403);
  let body;try{body=await req.json()}catch{return reply({},400)}
  if(!/^[a-f0-9]{64}$/.test(body?.key||'')||typeof body.key!=='string')return reply({},400);
  const id=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(body.key))),b=>b.toString(16).padStart(2,'0')).join('');
  if(body.action==='delete'){await env.DB.prepare('DELETE FROM printers WHERE id=?').bind(id).run();return reply({removed:true})}
  const {tracks,stars,place}=body;
  if(!Array.isArray(tracks)||tracks.length!==10||tracks.some(n=>!valid(n,0,100))||!valid(place,0,4))return reply({},400);
  let levels=tracks.reduce((a,b)=>a+b,0),best=Math.max(...tracks);
  if(!levels||!valid(stars,levels,levels*3))return reply({},400);
  let name=names[parseInt(id[0],16)]+' '+id.slice(1,8).toUpperCase();
  await env.DB.prepare('INSERT INTO printers(id,alias,levels,stars,place,best) VALUES(?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET levels=excluded.levels,stars=excluded.stars,place=excluded.place,best=excluded.best WHERE excluded.levels>printers.levels OR (excluded.levels=printers.levels AND excluded.stars>=printers.stars)').bind(id,name,levels,stars,place,best).run();
  me=await env.DB.prepare('SELECT * FROM ('+ranking+') WHERE alias=?').bind(name).first()
 }else if(req.method!=='GET')return reply({},405);
 let index=Number(url.searchParams.get('page'));if(!valid(index,0,500000))index=0;
 const {results}=await env.DB.prepare(ranking+' ORDER BY position,alias LIMIT 25 OFFSET ?').bind(index*25).all();
 const total=await env.DB.prepare('SELECT count(*) AS n FROM printers').first();
 return reply({me,rows:results,total:total.n})
}};
const titles=['Storia','Pressa usata','Piano tessile','Plotter','Pressa curva','Ricamatrice','Banco smalti','Stampo magneti','Punzone','Pressa cilindrica','Atelier'];
const create='CREATE TABLE IF NOT EXISTS ladder(board INTEGER NOT NULL, id TEXT NOT NULL, alias TEXT NOT NULL, levels INTEGER NOT NULL, stars INTEGER NOT NULL, place INTEGER NOT NULL, PRIMARY KEY(board,id))';
const upsert='INSERT INTO ladder(board,id,alias,levels,stars,place) VALUES (?,?,?,?,?,?) ON CONFLICT(board,id) DO UPDATE SET levels=excluded.levels,stars=excluded.stars,place=excluded.place WHERE excluded.levels>ladder.levels OR (excluded.levels=ladder.levels AND excluded.stars>=ladder.stars AND (excluded.stars>ladder.stars OR excluded.place>ladder.place))';
const ranked='SELECT id,alias,levels,stars,place,RANK() OVER (ORDER BY levels DESC,stars DESC) AS position FROM ladder WHERE board=?';
const publicCols='SELECT alias, levels, stars, place, position FROM ('+ranked+')';
let init;
export default {async fetch(req,env){
 const url=new URL(req.url),api=url.pathname==='/api',query=url.searchParams;
 if(req.method==='OPTIONS')return reply(null);
 if(!api&&url.pathname!=='/')return reply({},404);
 if(req.method!=='GET'&&(!api||req.method!=='POST'))return reply({},405);
 const board=Number(query.get('board')||0),page=Number(query.get('page')||0),cap=board?100:90;
 if(!valid(board,0,10)||!valid(page,0,500000))return reply({},400);
 let id,changes=[];
 if(req.method==='POST'){
  if(req.headers.get('Origin')!==origin||Number(req.headers.get('content-length'))>1100)return reply({},403);
  let b;try{b=await req.clone().json()}catch{return reply({},400)}
  if(typeof b?.key!=='string'||!/^[a-f0-9]{64}$/.test(b.key))return reply({},400);
  if(!query.has('board')&&b.action!=='delete')return previous.fetch(req,env);
  id=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(b.key))),x=>x.toString(16).padStart(2,'0')).join('');
  if(b.action==='delete'){
   await env.DB.prepare(create).run();
   await env.DB.batch(['ladder','printers'].map(t=>env.DB.prepare('DELETE FROM '+t+' WHERE id=?').bind(id)));
   return reply({removed:true})
  }
  if(b.action!=='update'||!valid(b.place,0,4)||!Array.isArray(b.scores)||b.scores.length!==11)return reply({},400);
  const alias=names[parseInt(id[0],16)]+' '+id.slice(1,8).toUpperCase();
  for(let i=0;i<11;i++){
   let pair=b.scores[i];
   if(!Array.isArray(pair)||pair.length!==2||!valid(pair[0],0,i?100:90)||!valid(pair[1],pair[0],pair[0]*3))return reply({},400);
   if(pair[0])changes.push(env.DB.prepare(upsert).bind(i,id,alias,...pair,b.place))
  }
 }else if(api&&!query.has('board'))return previous.fetch(req,env);
 if(!init){await env.DB.prepare(create).run();init=true}
 if(changes.length)await env.DB.batch(changes);
 const requests=[env.DB.prepare(publicCols+' ORDER BY position,alias,id LIMIT 25 OFFSET ?').bind(board,page*25),env.DB.prepare('SELECT COUNT(*) AS n FROM ladder WHERE board=?').bind(board)];
 if(id)requests.push(env.DB.prepare(publicCols+' WHERE id=?').bind(board,id));
 const [list,count,own]=await env.DB.batch(requests),rows=list.results,total=count.results[0].n,me=own?.results[0]||null;
 if(api)return reply({board,cap,rows,total,me});
 return new Response('<!doctype html><html lang="it"><meta name="viewport" content="width=device-width,initial-scale=1"><meta charset="utf-8"><title>Print Club · '+titles[board]+'</title><style>body{background:#123a32;color:#fff4db;max-width:560px;padding:24px 18px;margin:auto;font:16px/1.5 system-ui}a,b{color:#ffd172}h1{font:700 2.4rem Georgia;margin:.4em 0}article{display:flex;padding:16px 0;gap:12px;border-top:1px solid #fff3}strong{margin-right:auto}small{display:block;color:#f1ddba}nav{display:flex;flex-wrap:wrap;gap:6px}nav a{font-size:14px;padding:6px 10px;text-decoration:none;border:1px solid #fff4;border-radius:10px}[aria-current]{background:#ffd172;color:#123a32}</style><b>PRINT CLUB · CLASSIFICHE</b><h1>'+titles[board]+'</h1><nav>'+titles.map((t,i)=>'<a href="?board='+i+'"'+(i===board?' aria-current="page"':'')+'>'+t+'</a>').join('')+'</nav><p>Livelli superati su '+cap+'. A pari livello contano le stelle.</p>'+(rows.map(p=>'<article><b>'+p.position+'°</b><strong>'+p.alias.replace(/[^A-Za-z0-9 ]/g,'')+'<small>'+p.stars+' ★</small></strong>'+p.levels+' / '+cap+'</article>').join('')||'<p>La prima posizione è ancora libera.</p>')+(page?'<a href="?board='+board+'&page='+(page-1)+'">Indietro</a> ':'')+((page+1)*25<total?'<a href="?board='+board+'&page='+(page+1)+'">Avanti</a>':'')+'<p><a href="'+origin+'/print-club/">Apri il laboratorio</a> · <a href="'+origin+'/print-club/privacy.html">Privacy</a></p></html>',{headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':'no-store'}})
}};
