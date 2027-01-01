const sourceArt='prints.jpg';if(document.documentElement){document.documentElement.style.setProperty('--art','url('+sourceArt+')');$('atlas').onload=()=>{sceneDirty=true;draw();Room.paint()};$('atlas').src=sourceArt}
new ResizeObserver(resize).observe(P);start(state.last||0);resize();if(isPreview)Route.preview();else if(state.story!==null)branch();else if(typeof location!=='undefined'&&new URLSearchParams(location.search).get('oggi')==='1')Route.daily();else if(typeof location!=='undefined'&&new URLSearchParams(location.search).get('laboratorio')==='1')customize();else if(!state.intro&&!doneCount())opening();idleLab()
const revision='20270101.43';
async function checkBuild(){if(document.hidden)return;try{const r=await fetch('./version.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;const v=await r.json();window.updatePending=!!v.version&&v.version!==revision;$('newBuild').hidden=!studio||!window.updatePending}catch{}}
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>{});
window.addEventListener('pageshow',checkBuild);document.addEventListener('visibilitychange',checkBuild);setInterval(checkBuild,180000);
