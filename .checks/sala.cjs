const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 const page=await browser.newPage({viewport:{width:375,height:780},locale:'it-IT',hasTouch:true,isMobile:true,reducedMotion:'no-preference',serviceWorkers:'block'});
 let errors=[];page.on('pageerror',err=>{errors.push(err.message);console.log('FAIL UI',err.stack?.slice(0,420))});
 await page.route('**/*',route=>route.request().url().startsWith('http://localhost/sala.html')?route.fulfill({path:'sala.html'}):route.abort());
 page.setDefaultTimeout(4500);
 const pic=async label=>{const b=(await page.screenshot({type:'jpeg',quality:68})).toString('base64');for(let i=0;i<b.length;i+=3400)console.log('FRAME'+label+' '+b.slice(i,i+3400))};
 const tap=async sel=>page.locator(sel).first().tap();
 try{
 await page.goto('http://localhost/sala.html#orbita');assert.equal(await page.title(),'Print Club · Sala prove');
 assert.equal(await page.evaluate(()=>games[idx].slug),'magneti');await pic('orbit');await page.goto('http://localhost/sala.html#tutti');await page.locator('#tiles button').first().waitFor();await pic('all');assert.equal(await page.locator('#tiles button').count(),10);
 await tap('#tiles button');await pic('ferri');await tap('.fav');await tap('#play');
 let heatTest=await page.evaluate(()=>{held=true;for(let i=0;i<190;i++)advance(.01);let msg=document.getElementById('tip').textContent;held=false;for(let i=0;i<145;i++)advance(.01);return msg});assert.match(heatTest,/calda/i);console.log("CHECK heat and deep links");await tap('#keys button:last-child');
 await page.mouse.move(120,390);await page.mouse.down();await page.mouse.move(280,380,{steps:10});await page.mouse.up();await pic('ferriPlay');
 await tap('#keys button');await tap('#overlay button');await tap('#next');
 for(let i=0;i<10;i++){
 await page.evaluate(i=>choose(i),i);
 let data=await page.evaluate(()=>[idx,mode,document.title,document.body.scrollWidth-innerWidth]);assert.equal(data[0],i);assert.equal(data[3],0);
 await tap('#play');await page.touchscreen.tap(155,350);await page.touchscreen.tap(208,310);
 if(await page.locator('#key0').count())await tap('#key0');
 if(await page.locator('#key1').count())await tap('#key1');
 await tap('#keys button:last-child');await tap('#keys button:first-child');await tap('#overlay button');
 if([2,4,5].includes(i)){await tap('#dir0');if(i===4)await tap('#dir3');else await tap('#dir3');await page.waitForTimeout(140);console.log('CHECK pad',i)}
 if(i===9)await tap('#key1');
 if([2,3,4,5,6,7,9].includes(i))await pic('arc'+i);
 }
 for(let [width,height] of [[320,568],[390,844],[844,390],[412,915]]){
 await page.setViewportSize({width,height});await page.evaluate(()=>{choose(0);fit()});
 let out=await page.evaluate(()=>{let errors=[];for(let i=0;i<10;i++){choose(i);start();fit();for(let selector of ['#screen','#shell','#keys','#tip','#title','#keys button:last-child']){let el=document.querySelector(selector);const r=el.getBoundingClientRect();if(r.bottom>innerHeight+1||r.right>innerWidth+1||r.left< -1||el.scrollWidth>el.clientWidth+2)errors.push([i,selector,Math.round(r.bottom),Math.round(r.right)])}}return errors});console.log('CHECK size',width,height,JSON.stringify(out).slice(0,220));assert.deepEqual(out,[]);
 if(width===320)await pic('mini');if(width===844)await pic('wide');
 }
 await page.setViewportSize({width:375,height:780});
 await page.evaluate(()=>{choose(3);start()});
 const rect=await page.locator('#screen').boundingBox();
 const drag=async pts=>{for(let [i,[x,y]] of pts.entries()){await page.mouse.move(rect.x+x*rect.width/360,rect.y+y*rect.height/424,{steps:i?3:1});if(!i)await page.mouse.down()}await page.mouse.up()};
 await drag([[54,137],[60,111],[92,93],[249,76],[282,91],[292,127],[274,158],[216,170],[181,237],[174,306],[147,335],[115,329],[94,261],[53,158],[54,137]]);
 await page.locator('#overlay').waitFor({state:'visible'});assert.match(await page.locator('#overlay').innerText(),/★★★/);console.log('CHECK freehand path 3 stars');
 assert.equal(await page.evaluate(()=>mode),'done');assert.match(await page.locator('#overlay').innerText(),/regola/);await pic('victory');
 assert.equal(await page.evaluate(()=>Object.keys(localStorage).some(k=>!k.startsWith('pc.sala6.'))),false);
 assert.deepEqual(errors,[]);console.log('CHECK UI 10 / 10');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
