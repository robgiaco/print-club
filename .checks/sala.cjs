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
 await page.addInitScript(()=>{window.pulses=[];Object.defineProperty(navigator,'vibrate',{value:p=>{window.pulses.push(p);return true}})});await page.goto('http://localhost/sala.html#orbita');assert.equal(await page.title(),'Print Club · Sala prove');
 assert.equal(await page.evaluate(()=>games[idx].slug),'magneti');await pic('orbit');await page.goto('http://localhost/sala.html#tutti');await page.locator('#tiles button').first().waitFor();await pic('all');assert.equal(await page.locator('#tiles button').count(),11);
 await tap('#tiles button');await pic('ferri');await tap('.fav');await tap('#play');
 let heatTest=await page.evaluate(()=>{held=true;for(let i=0;i<190;i++)advance(.01);let msg=document.getElementById('tip').textContent;held=false;for(let i=0;i<145;i++)advance(.01);return msg});assert.match(heatTest,/calda/i);console.log("CHECK heat and deep links");await tap('#keys button:last-child');
 await page.mouse.move(120,390);await page.mouse.down();await page.mouse.move(280,380,{steps:10});await page.mouse.up();await pic('ferriPlay');
 await tap('#keys button');await tap('#overlay button');await tap('#next');
 for(let i=0;i<11;i++){
 await page.evaluate(i=>choose(i),i);
 let data=await page.evaluate(()=>[idx,mode,document.title,document.body.scrollWidth-innerWidth]);assert.equal(data[0],i);assert.equal(data[3],0);
 await tap('#play');await page.touchscreen.tap(155,350);await page.touchscreen.tap(208,310);
 if(await page.locator('#key0').count())await tap('#key0');
 if(await page.locator('#key1').count())await tap('#key1');
 await tap('#keys button:last-child');await tap('#keys button:first-child');await tap('#overlay button');
 if([2,4,5].includes(i)){await tap('#dir0');await tap('#dir3');await page.waitForTimeout(140);console.log('CHECK pad',i)}
 if(i===10)await tap('#key1');
 if([2,3,4,5,6,7,8,10].includes(i))await pic('arc'+i);
 }
 for(let [width,height] of [[320,568],[390,844],[844,390],[412,915]]){
 await page.setViewportSize({width,height});await page.evaluate(()=>{choose(0);fit()});
 let out=await page.evaluate(()=>{let errors=[];for(let i=0;i<11;i++){choose(i);start();fit();for(let selector of ['#screen','#shell','#keys','#tip','#title','#keys button:last-child']){let el=document.querySelector(selector);const r=el.getBoundingClientRect();if(r.bottom>innerHeight+1||r.right>innerWidth+1||r.left< -1||el.scrollWidth>el.clientWidth+2)errors.push([i,selector,Math.round(r.bottom),Math.round(r.right)])}}return errors});console.log('CHECK size',width,height,JSON.stringify(out).slice(0,220));assert.deepEqual(out,[]);
 if(width===320)await pic('mini');if(width===844)await pic('wide');
 }
 await page.setViewportSize({width:375,height:780});
 await page.evaluate(()=>{choose(3);start()});
 await page.evaluate(()=>{let run=d=>{for(let i=0;i<Math.round(d*100);i++)advance(.01)};G.dir(0);run(4.2);G.dir(2);run(1.25);G.dir(1);run(1.6);});
 assert.equal(await page.evaluate(()=>mode),'celebrate');await page.waitForTimeout(875);await pic('stars');
 await page.locator('#overlay').waitFor({state:'visible'});assert.match(await page.locator('#overlay').innerText(),/★★★/);console.log('CHECK area closure 3 stars');await pic('victory');
 await tap('#play');
 let joystick=await page.locator('#stick').boundingBox();
 let a=joystick.x+joystick.width/2,b=joystick.y+joystick.height/2;
 await page.mouse.move(a,b);await page.mouse.down();await page.mouse.move(a+joystick.width*.36,b);await page.waitForTimeout(300);await page.mouse.up();
 await page.evaluate(()=>{for(let k=0;k<730;k++)advance(.01)});
 assert.equal(await page.evaluate(()=>life),2);
 await page.evaluate(()=>{choose(3);start();Object.defineProperty(navigator,'getGamepads',{configurable:true,value:()=>[{connected:true,axes:[.88,0],buttons:[]}]});pollLever();for(let i=0;i<42;i++)advance(.01);delete navigator.getGamepads;G.stick(0,0);for(let i=0;i<700;i++)advance(.01)});
 assert.equal(await page.evaluate(()=>life),2);console.log('CHECK joystick, simulated controller and open-trail hit');
 await page.evaluate(()=>{choose(3);start();let run=d=>{for(let i=0;i<Math.round(d*100);i++)advance(.01)};G.dir(0);run(2.7);G.dir(1);run(.8);G.dir(2);run(2.7)});
 assert.equal(await page.evaluate(()=>awards.taglio),3);console.log('CHECK replay retained 3 stars');
 const gameTests=await page.evaluate(()=>{
 const run=t=>{for(let i=0;i<Math.round(t*100);i++)advance(.01)};
 const results=[];const collect=()=>{render();results.push([games[idx].slug,mode,party?.stars]);for(let i=0;i<45&&mode==='celebrate';i++)advanceParty(.05)};
 choose(7);start();G.down(180,324);for(let [x,jump] of [[111.2,0],[104.915,0],[102.261,0],[99.966,0],[98.129,0],[96.828,0],[96.122,0],[96.046,0],[96.608,0],[97.788,0],[245.81,0],[246.65,0],[248.1,0],[250.101,1],[217.874,0],[220.71,0],[223.79,0],[226.98,0],[230.138,0],[233.125,0],[235.805,0],[120.467,0],[119.035,0],[118.247,0],[240.478,0],[237.517,0],[234.908,0],[232.774,0],[231.218,0],[230.317,0],[230.119,0],[230.638,0],[231.855,0],[231.855,0],[231.855,0],[41.645,0],[41.302,0],[41.697,0],[42.818,0],[44.613,0],[47,0],[49.864,0],[53.065,0],[56.446,0],[56.446,0],[56.446,0],[166.534,0],[169.366,0],[172.571,0],[175.986,0],[179.436,0],[182.74,0],[185.727,0],[188.236,0],[190.131,0],[190.131,0],[83.445,0],[86.846,0],[89.957,0],[92.608,0],[94.652,0],[95.973,0],[96.495,0],[96.182,0],[95.047,0]]){G.move(x,324);if(jump)G.action();run(.14)}collect();
 choose(6);start();for(let x of [225,18,72,72,81,153,0,72,27,189,0,45]){G.down(x,271);G.up(x,271);run(1.6)};collect();
 choose(2);start();for(let k of [0,0,0,1,2,2,2,1,0,0,0,3,3,2,1,1,2,3,3,2,1,1]){if(mode!=='play')break;G.dir(k);run(.29)};collect();
 choose(8);start();for(let row of [[3,1,7],[0,5,4,8],[6,2,3,7,1]]){run(.52+row.length*.64);for(let n of row){G.down(78+n%3*102,124+Math.floor(n/3)*98);run(.27)}};collect();
 choose(10);start();G.action('go');for(let j=0;j<320&&mode==='play';j++){for(let [n,k] of [[15,"a"],[38,"b"],[106,"b"],[107,"a"],[126,"b"],[166,"b"],[168,"a"],[185,"b"]])if(n===j)G.action(k);run(.1)};collect();
 return results
 });for(let [slug,mode,stars] of gameTests){console.log('CHECK',slug,mode,stars);assert.equal(mode,'celebrate');assert.equal(stars,3)}
 await page.evaluate(()=>{choose(4);start()});
 await page.keyboard.press('ArrowLeft');await page.keyboard.press('ArrowUp');await page.keyboard.press('ArrowDown');await tap('#dir0');await tap('#dir3');await tap('#dir1');
 assert.equal(await page.evaluate(()=>mode),'play');console.log('CHECK keyboard / tactile rotation');
 await page.goto('http://localhost/sala.html#tutti');await page.locator('#tiles button').first().waitFor();assert.equal(await page.locator('#tiles button').count(),11);assert.ok(!(await page.locator('#tiles').innerText()).includes('A fondo'));
 
 assert.equal(await page.evaluate(()=>Object.keys(localStorage).some(k=>!k.startsWith('pc.sala6.'))),false);
 assert.ok(await page.evaluate(()=>pulses.some(a=>Array.isArray(a))));await tap('#close');await tap('#vib');let pulseCount=await page.evaluate(()=>pulses.length);await tap('#next');assert.equal(await page.evaluate(()=>pulses.length),pulseCount);console.log('CHECK vibration opt-out');assert.deepEqual(errors,[]);console.log('CHECK UI 11 / 11');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
