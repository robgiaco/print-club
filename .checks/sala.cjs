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
 if([2,4,5].includes(i)){await tap('#dir0');await tap('#dir3');await page.waitForTimeout(140);console.log('CHECK pad',i)}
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
 assert.equal(await page.evaluate(()=>mode),'done');assert.match(await page.locator('#overlay').innerText(),/Taglio completato/);await pic('victory');
 const gameTests=await page.evaluate(()=>{
 const run=t=>{for(let i=0;i<Math.round(t*100);i++)advance(.01)};
 const results=[];const collect=()=>{render();results.push([games[idx].slug,mode,$('overlay').textContent.slice(0,75)])};
 choose(7);start();G.down(180,324);for(let [x,jump] of [[111.2,0],[104.915,0],[102.261,0],[99.966,0],[98.129,0],[96.828,0],[96.122,0],[96.046,0],[96.608,0],[97.788,0],[250.269,0],[248.239,0],[246.743,0],[245.851,1],[206.657,0],[207.073,0],[208.139,0],[209.812,0],[212.022,0],[214.676,0],[217.657,0],[220.834,0],[224.066,0],[227.204,0],[230.106,0],[232.636,0],[115.754,0],[117.639,0],[120.061,0],[226.067,0],[225.869,0],[226.388,0],[227.605,0],[227.605,0],[227.605,0],[37.395,0],[37.052,0],[37.447,0],[38.567,0],[40.363,0],[42.75,0],[45.613,0],[48.815,0],[52.196,0],[52.196,0],[52.196,0],[162.284,0],[165.116,0],[168.321,0],[171.736,0],[175.186,0],[178.49,0],[181.477,0],[183.986,0],[185.881,0],[185.881,0],[79.195,0],[82.596,0],[85.707,0],[88.358,0],[90.402,0],[91.723,0],[92.244,0],[91.932,0],[90.796,0],[90.796,0],[90.796,0],[239.533,0],[240.213,0],[240.038,0],[239.013,0],[237.189,0],[234.667,0],[231.586,0],[228.121,0],[228.121,0],[228.121,0],[129.664,0],[127.25,1],[215.228,0],[211.775,0],[208.093,0],[204.4,0],[200.918,0],[197.86,0],[195.412,0],[193.728,0],[192.917,0],[193.032,0],[194.074,0],[195.983,0],[198.647,0],[201.903,0]]){G.move(x,324);if(jump)G.action();run(.14)}collect();
 choose(6);start();for(let x of [225,18,72,72,81,153,0,72,27,189,0,45]){G.down(x,271);G.up(x,271);run(1.6)};collect();
 choose(2);start();for(let k of [0,1,2,3,0,0,1,2,3,0,0,1,2,3,0,0,1,2,3,2,2,2,1,1,0,3,2,0,0,1,2,3,0,0,1,2,3]){if(mode!=='play')break;G.dir(k);run(.29)};collect();
 choose(9);start();G.action('go');for(let j=0;j<380&&mode==='play';j++){let [items,switches]=G.read();for(let o of items){if(o.y>125&&o.y<162&&o.lane!==2&&switches[0]!==(o.lane===0&&o.t!==0||o.lane===1&&o.t===0))G.action('a');if(o.y>230&&o.y<263&&o.lane!==0&&switches[1]!==(o.lane===1&&o.t===2||o.lane===2&&o.t===1))G.action('b')}run(.1)};collect();
 return results
 });for(let [slug,mode,detail] of gameTests){console.log('CHECK',slug,mode,detail);assert.equal(mode,'done');assert.match(detail,/regola/)}
 await page.evaluate(()=>{choose(4);start()});
 await page.keyboard.press('ArrowLeft');await page.keyboard.press('ArrowUp');await page.keyboard.press('ArrowDown');await tap('#dir0');await tap('#dir3');await tap('#dir1');
 assert.equal(await page.evaluate(()=>mode),'play');console.log('CHECK keyboard / tactile rotation');
 await page.goto('http://localhost/sala.html#fondo');await page.locator('#tiles button').first().waitFor();assert.equal(await page.locator('#tiles button').count(),10);assert.ok(!(await page.locator('#tiles').innerText()).includes('A fondo'));
 
 assert.equal(await page.evaluate(()=>Object.keys(localStorage).some(k=>!k.startsWith('pc.sala6.'))),false);
 assert.deepEqual(errors,[]);console.log('CHECK UI 10 / 10');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
