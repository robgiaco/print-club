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
   const player={alias:'Test 1',position:1,levels:1,stars:3,place:0,best:1};
   if(p){assert.equal(p.key.length,64);assert.ok(Array.isArray(p.tracks)&&p.tracks.length===10&&p.tracks[0]===1);updates++}
   return route.fulfill({headers:{'Access-Control-Allow-Origin':'*'},json:p?.action==='delete'?{removed:true}:{me:p?player:null,rows:p?[player]:[],total:p?1:0}})
  }
  if(u.hostname!=='localhost')return route.abort();
  let name=u.pathname.split('/').pop()||'index.html';if(!/^[\w.-]+$/.test(name)||!fs.existsSync(name))return route.abort();
  return route.fulfill({path:name})
 });
 const start='http://localhost/?lang=it',tap=async s=>page.locator(s).first().click({timeout:3800}),log=async label=>console.log('TEST',label,await page.evaluate(()=>[...document.querySelectorAll('dialog[open],#valley:not([hidden])')].at(-1)?.innerText.slice(0,260)||document.getElementById('mainGame').innerText.slice(0,220)));
 page.setDefaultTimeout(7500);
 try{
 await page.goto(start);
 await page.locator('#pop .cover button.primary').waitFor();
 await log('intro');await tap('#pop .cover button.primary');await tap('#pop .cover button.primary');
 await tap('#day45 button.primary');await tap('#day45 .dayInks45 button:enabled');await tap('#day45 .dayInks45 button:enabled');await tap('#day45 button.primary');
 await log('tour');
 for(let i=0;i<12;i++)await tap('dialog.tour50 button.primary');
 await log('order');await tap('.answer50');await tap('.explain50 .primary');await log('press');
 for(let id of 'srmif')await tap('[data-act="ink:'+id+'"]');
 await page.locator('.pcTicket').waitFor();await log('payment');
 await tap('.pcTicket .pcMain');await tap('[data-act="exit"]');
 await log('lab');
 await tap('#rank50');await tap('.shop50 .wide');await page.locator('.myRank50').waitFor();await log('rank');
 await tap('.shop50 .plain');await tap('.shop50 .primary');await page.locator('.shop50 .wide').waitFor();assert.equal(updates,2);
 await tap('#pop .shop50 button:last-child');await tap('.bay50');await log('bay');
 await page.evaluate(()=>{pop.close();state.cash=10000;state.labName='Cime e colori';state.picture='srmif';save();home()});
 await tap('.bay50');await tap('button.bnItem');await log('models');await tap('.pcModel');await log('machine');
 await page.evaluate(()=>{pop.close();home();for(let i=1;i<=9;i++)if(!has(i))purchaseTool(i,1);delete state.siteEntry;home()});
 for(let m=0;m<10;m++){
  await page.evaluate(m=>{Officina.play(m,0);if(pop.querySelector('.answer50')&&pop.open)pop.querySelector('.answer50').click();while(pop.open&&pop.querySelector('.explain50'))pop.querySelector('.primary').click()},m);
  await log('game '+m);await tap('[data-act="exit"]')
 }
 await page.evaluate(()=>{if(!Vault.unpack(Vault.pack(state)).shop50.books[0].stars.length||state.labName!=='Cime e colori'||state.picture!=='srmif')throw Error('migration')})
 assert.deepEqual(errors,[]);console.log('TEST OK')
 }catch(e){console.error(e.message.slice(0,450));await log('failure');process.exitCode=1}
 finally{await browser.close()}
})()
