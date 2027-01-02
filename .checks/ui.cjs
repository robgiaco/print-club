// Isolated integration tests. No network writes. Leaderboard responses are fixtures.
const {chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 const page=await browser.newPage({viewport:{width:375,height:780},locale:'it-IT',reducedMotion:'reduce',serviceWorkers:'block'});
 let errors=[],updates=0;
 page.on('pageerror',err=>{errors.push(err.message);console.log('FAIL UI',err.stack?.slice(0,420))});
 await page.route('**/*',route=>{
  let r=route.request(),u=new URL(r.url());
  if(u.hostname==='print-club-classifica.golden-bc1.workers.dev'){
   const data=r.postDataJSON?.bind(r),p=r.postData()?JSON.parse(r.postData()):null;
   const board=Number(u.searchParams.get('board')),player={alias:'Test 1',position:1,levels:1,stars:3,place:0},visible=p&&p.scores?.[board]?.[0];
   if(p){assert.equal(p.key.length,64);assert.ok(Array.isArray(p.scores)&&p.scores.length===11&&p.scores[0][0]===1&&p.scores[1][0]===0);updates++}
   return route.fulfill({headers:{'Access-Control-Allow-Origin':'*'},json:p?.action==='delete'?{removed:true}:{board,me:visible?player:null,rows:visible?[player]:[],total:visible?1:0}})
  }
  if(u.hostname!=='localhost')return route.abort();
  let name=u.pathname.split('/').pop()||'index.html';if(!/^[\w.-]+$/.test(name)||!fs.existsSync(name))return route.abort();
  return route.fulfill({path:name})
 });
 const start='http://localhost/?lang=it',tap=async s=>page.locator(s).first().click({timeout:3800}),log=async label=>console.log('TEST',label,await page.evaluate(()=>[...document.querySelectorAll('dialog[open],#valley:not([hidden])')].at(-1)?.innerText.slice(0,260)||document.getElementById('mainGame').innerText.slice(0,220)));
 page.setDefaultTimeout(7500);
 const pic=async label=>{const b=(await page.screenshot({type:'jpeg',quality:60})).toString('base64');for(let i=0;i<b.length;i+=3400)console.log('FRAME'+label+' '+b.slice(i,i+3400))};
 const checkView=async name=>{console.log('GEOMETRY',name,await page.evaluate(()=>[...document.querySelectorAll('body,#mainGame,#valley,dialog[open],.pcTable,.pcWork,.pcActions,.pcAdvice,.line50,#cash,.pcBar,.pcHead,#pop .prologue')].filter(e=>e.clientHeight>0&&(e.scrollWidth-e.clientWidth>3||e.scrollHeight-e.clientHeight>4||e.getBoundingClientRect().bottom>innerHeight+1)).map(e=>[e.id||e.className,e.scrollWidth-e.clientWidth,e.scrollHeight-e.clientHeight,Math.round(e.getBoundingClientRect().bottom-innerHeight)])))};
 try{
 await page.goto(start);
 await page.locator('#pop .cover button.primary').waitFor();
 await checkView('intro');await pic('intro');await tap('#pop .cover button.primary');await tap('#keyOptions button[aria-label="Aquila"]');await pic('eagle');await tap('#keyOptions button[aria-label="Stella"]');await pic('star');await tap('#pop .cover button.primary');
 await tap('#day45 button.primary');await tap('#day45 .dayInks45 button:enabled');await tap('#day45 .dayInks45 button:enabled');await tap('#day45 button.primary');
 await checkView('tour');await pic('tour');
 await tap('dialog.tour50 button.primary');await tap('dialog.tour50 button.primary');await pic('ada');await tap('dialog.tour50 button.primary');
 await log('order');await pic('order');await tap('[data-act="pick:0"]');await page.locator('.sample51').waitFor();await pic('sample');await tap('.explain50 .primary');await checkView('press');await pic('press');
 for(let id of 'srmif')await tap('[data-act="ink:'+id+'"]');
 await page.locator('.pcTicket').waitFor();await checkView('payment');await pic('payment');
 await tap('.back51 button');assert.deepEqual(await page.evaluate(()=>[Route.total(),Officina.levels(),state.emblem]),[1,0,5]);
 await checkView('lab');await pic('lab');
 await tap('#rank50');await tap('.shop50 .wide');await page.locator('.myRank50').waitFor();await log('rank');await pic('rank');await page.selectOption('.switch51 select','5');await page.locator('#online50').waitFor({state:'detached'});await log('rank5');await tap('.storyTab51');await page.locator('.myRank50').waitFor();
 await tap('.shop50 .plain');await tap('.shop50 .primary');await page.locator('.shop50 .wide').waitFor();assert.equal(updates,4);
 await tap('.rankHead51 button');await tap('.bay50');await checkView('bay');await pic('bay');
 await page.evaluate(()=>{pop.close();home()});await tap('.unit50');await tap('.path50 button.primary:not(.levels50 button)');await page.locator('.pcTable').waitFor();
 for(let id of 'smifa')await tap('[data-act="ink:'+id+'"]');
 await page.locator('#made50').waitFor();await pic('machine1');await tap('.pcTicket .pcMain');await tap('[data-act="exit"]');assert.deepEqual(await page.evaluate(()=>[Route.total(),Officina.levels(),state.shop50.gift.length]),[1,1,0]);
  await page.evaluate(()=>{pop.close();state.cash=10000;state.labName='Cime e colori';state.picture='srmif';save();home()});
 await tap('.bay50');await tap('button.bnItem');await log('models');await tap('.pcModel');await log('machine');await tap('.frParcel');
 const btn=page.locator('.frUnwrapped [data-arcade]');await btn.waitFor();await pic('unlock');const machine=await btn.getAttribute('data-arcade');
 const scoresBefore=await page.evaluate(()=>[state.cash,Route.total(),Officina.levels()]);
 await btn.click();
 const inside=page.frameLocator('#arcadeRoom iframe');
 await inside.locator('#play').waitFor();
 await pic('linked');await inside.locator('#play').click();await inside.locator('#grid').click();
 await page.locator('#arcadeRoom').waitFor({state:'detached'});
 assert.deepEqual(await page.evaluate(()=>[state.cash,Route.total(),Officina.levels()]),scoresBefore);
 await tap('.frUnwrapped button.primary');assert.equal(await page.locator('.path50 [data-arcade]').getAttribute('data-arcade'),machine);
 console.log('CHECK unboxing to arcade to book',machine);await checkView('book');await pic('book');
 await page.evaluate(()=>{pop.close();home();for(let i=1;i<=9;i++)if(!has(i))purchaseTool(i,1);delete state.siteEntry;home()});
 for(let m=0;m<10;m++){
  await page.evaluate(m=>{Officina.play(m,0);if(pop.open&&pop.querySelector('.answer50'))throw Error('choice');while(pop.open&&pop.querySelector('.explain50'))pop.querySelector('.primary').click()},m);
  await checkView('game '+m);if(m===2||m===8)await pic('game'+m);await tap('[data-act="exit"]')
 }
 await page.evaluate(()=>{if(!Vault.unpack(Vault.pack(state)).shop50.books[0].stars.length||state.labName!=='Cime e colori'||state.picture!=='srmif')throw Error('migration')})
 
 await page.evaluate(()=>{let b=Officina.books[0];b.stars=[3,3,3,3];b.choices=[1];delete b.run;Officina.play(0,4);pop.querySelector('.explain50 button')?.click()});
 const pieces=await page.evaluate(()=>plates50[0][4][0]);await tap('[data-act="strip:1"]');
 for(let id of pieces.slice(2))await tap('[data-act="ink:'+id+'"]');
 await page.locator('#made50').waitFor();await log('fifth');await tap('.pcTicket .pcMain');await tap('.explain50 .primary');let order=await page.evaluate(()=>plates50[0][5][0]);for(let id of order.slice(0,2))await tap('[data-act="ink:'+id+'"]');await pic('cover');await tap('.peek51');await tap('[data-act="exit"]');
 assert.deepEqual(await page.evaluate(()=>[Route.total(),Officina.levels(),state.shop50.gift.length]),[1,5,0]);
 await page.evaluate(()=>{state.valley.scores=[3,3,3,3];state.valley.run=null;Route.next()});for(let id of 'omif')await tap('[data-act="ink:'+id+'"]');await page.locator('.pcTicket').waitFor();await pic('delivery');await tap('.back51 button');await tap('#joy');await log('gift');await tap('.art50 button');await tap('#pop>button:last-child');await tap('#studioStyle');await log('room');await pic('room');
 await page.evaluate(()=>{Room.close();pop.close();home();Officina.open(0);Officina.play(0,0);
 const d=state.shop50,orig=d.claimed;
 const perks=()=>[Officina.clues({m:0,n:0,t:0}),Officina.corrections({m:2,n:0,t:2})].join();
 const before=perks();d.claimed=[0,1,2,3,4,5];if(before!==perks())throw Error('story gifts change machine difficulty');d.claimed=orig;
 });
 await page.setViewportSize({width:320,height:568});await checkView('short');await pic('short');
 await page.setViewportSize({width:390,height:844});await page.evaluate(()=>{Route.leaveStation(); pop.close();home()});
 await page.evaluate(()=>{
  let bh=Officina.books,sh=state.shop50,prev=Route.station,l;Route.station=entry=>{l=entry;prev(entry)};
  if(!sh.gift.length||!sh.claimed.length)throw Error('missing gift');
  if(!Vault.unpack(Vault.pack(state)).shop50.books[0].stars.length)throw Error('backup');
  for(let m=0;m<10;m++){
   let b=bh[m];b.stars=[];b.choices=[];delete b.run;
   for(let n=0;n<100;n++){
    Officina.play(m,n);if(pop.open&&!pop.querySelector('.explain50'))throw Error('non machine choice '+m+' '+n);
    if(!l||l.m!==m||l.n!==n)throw Error('machine '+m+' '+n);
    while(pop.open&&pop.querySelector('.explain50 button'))pop.querySelector('.explain50 button').click();
    if(l.t>=0&&(!$('pcTip')||!$('pcTip').textContent))throw Error('tip '+n);
    if(l.t<0&&!$('trigger50'))throw Error('timing '+m+' '+n);
    if(n===99||n===4)Officina.finish(l,3);else b.stars.push(2);delete b.run;
   }
  }
  Route.leaveStation();if(Route.total()!==5||Officina.levels()!==1000)throw Error('levels');
  const copy=Vault.unpack(Vault.pack(state));if(copy.shop50.books.some(x=>x.stars.length!==100))throw Error('bad results');
  if(copy.labName!=='Cime e colori'||copy.picture!=='srmif')throw Error('move');
  console.log('TEST 1000')
 });console.log('TEST 1000 LOADS, SAVES AND TEN ENDINGS');
 await page.goto('http://localhost/?lang=en&debutto=1');await page.locator('#pop .cover button.primary').waitFor();await log('english');await checkView('english');
 assert.deepEqual(errors,[]);console.log('TEST OK')
 }catch(e){console.error(e.message.slice(0,450));await log('failure');await pic('error');process.exitCode=1}
 finally{await browser.close()}
})()
