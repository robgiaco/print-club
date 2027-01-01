const places=[tr('Borgo · Prima mattina'),tr('Porto industriale · Tramonto'),tr('Dolomiti · Lago alpino'),tr('Centro storico · Piazza'),tr('Metropoli · Notte')];
function horizon(g,w,h,t){
g.save();g.scale(w/1000,h/1000);
let pal=[['#80bcc1','#ffe4b2','#9caf74','#3c6b56'],['#ba6863','#ffbd6a','#9b6660','#563f48'],['#5698c3','#f9f2d8','#55babc','#176471'],['#e99993','#ffdfab','#e6b29a','#b9786d'],['#111638','#694687','#28305b','#0d1631']][t];
function box(x,y,l,b,col){g.fillStyle=col;g.fillRect(x,y,l,b)}
function poly(col,...p){g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fillStyle=col;g.fill()}
function rope(x,y,X,Y,r,col){g.strokeStyle=col;g.lineWidth=r;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}
function rand(i){let a=Math.sin(i*31.78+1)*1792;return a-Math.floor(a)}
box(0,0,1000,1000,grad(g,0,0,0,460,pal[0],pal[1]));box(0,410,1000,590,grad(g,0,410,0,1000,pal[2],pal[3]));
g.save();g.scale(1,w/h);dot(g,t===1?242:821,129*h/w,54,t===4?'#fff5cd':'#fff3c8');g.restore();
if(t<4)for(let k=0;k<12;k++)box(rand(k)*1040-120,35+rand(k+5)*164,40+rand(k+8)*172,3+k%4,'#fff9e854')
if(t===0||t===2){
if(t===0){
 // A warm valley at sunrise with overlapping screen-printed ridges.
 let light=g.createRadialGradient(821,129,20,821,129,310);
 light.addColorStop(0,'#fff6b8bf');light.addColorStop(.57,'#ffd89562');light.addColorStop(1,'#ffb56a00');
 box(0,0,1000,510,light);
 poly('#b28e80',-10,352,-10,197,47,162,100,184,158,142,194,163,208,156,264,228,314,175,350,189,414,124,437,148,479,119,580,207,611,175,642,191,701,141,774,213,841,178,875,192,936,121,968,166,1003,152,1000,360);
 poly('#f5c69c',-10,200,47,162,100,184,158,142,152,185,104,235);
 poly('#efbb93',314,175,350,189,414,124,397,168,383,184,369,246,312,236);
 poly('#dbac8b',437,148,479,119,467,146,449,161,415,214);
 poly('#f2c99f',642,191,701,141,676,203,657,226,597,213);
 poly('#fbd59e',875,192,936,121,913,172,883,224,821,250);
 poly('#fff1d2',136,158,158,142,175,154,158,151,154,158,149,154);
 poly('#fff2d6',384,155,414,124,437,148,479,119,511,148,482,137,475,147,467,141,435,159,416,140,408,149,404,143);
 poly('#ffedd4',675,163,701,141,719,159,708,153,703,159,696,151);
 poly('#ffedd4',911,150,936,121,957,152,941,142,935,150,932,139);
 poly('#6d9184',-8,342,-8,257,75,215,143,239,214,177,290,245,422,193,499,221,601,192,686,220,786,199,850,231,928,189,1010,232,1010,405);
 for(let i=0;i<80;i++){
   let x=i*13,y=311+Math.sin(i*.18)*20,h0=18+rand(i+9)*57;
   poly(i%2?'#638170':'#547567',x-11,y,x,y-h0,x+11,y)
 }
}
if(t===2)for(let i=-1;i<10;i++){let x=i*122,y=(t?75:230)+rand(i)*130;poly(t?'#7696ae':'#92ab85',x-190,430,x,y,x+170,430);poly(t?'#4c708c':'#719578',x,y,x+170,430,x+35,430);if(t)poly('#fff8e9',x-75,y+(430-y)*.39,x,y,x+50,y+(430-y)*.295,x+6,y+44,x-13,y+78,x-21,y+55)}
if(t===2){for(let i=0;i<120;i++)box(rand(i)*1000,435+rand(i+9)*562,15+rand(i+2)*86,3,'#dafff544');for(let x of [65,883]){let y=x===65?756:488;poly('#fff8df',x,y,x+35,y-82,x+35,y);poly('#e89245',x+40,y,x+40,y-55,x+64,y);poly('#23455b',x-6,y+5,x+77,y+5,x+62,y+16,x+6,y+16)}}
else{for(let x of [12,688,847]){box(x,286,154,154,'#f8deb4');poly('#af6146',x-15,288,x+76,213,x+167,288);for(let n=0;n<3;n++)box(x+14+n*48,311,28,44,'#506469')}
poly('#d9c9ad',0,820,1000,560,1000,770,0,1040);for(let i=0;i<75;i++)dot(g,rand(i)*1000,865+rand(i+2)*135,3,i%2?'#f7d365':'#fff5c3')}
for(let i=0;i<45;i++){let x=rand(i)*1090-40,y=410+rand(i+8)*37,l=40+rand(i+3)*119;poly(i%2?'#305b53':'#41685c',x-l*.23,y,x,y-l,x+l*.23,y)}
}
if(t===1){
for(let i=0;i<30;i++)box(i*36,350-95*rand(i),38,165,'#935354');
for(let x of [77,781,937]){let y=x===781?116:189;box(x,y-38,13,310,'#443846');box(x-75,y,245,11,'#443846');rope(x,y-38,x+162,y,5,'#443846');rope(x-66,y,x,y-38,5,'#443846');box(x+128,y,3,111,'#443846');box(x+110,y+105,40,26,'#513747')}
for(let i=0;i<5;i++){box(i*220,420,206,113,['#88473a','#42646e'][i%2]);for(let k=0;k<14;k++)box(i*220+10+14*k,427,5,96,'#231d3138')}
box(0,537,1000,463,'#534f51');for(let i=0;i<12;i++)poly('#ecac53',i*104-200,990,i*104-152,990,i*104-90,932,i*104-138,932)}
if(t===3){
for(let i=0;i<7;i++){let x=i*160-44,y=145+rand(i)*119;box(x,y,160,590,['#c87554','#ecba78','#be6a64','#e29876'][i%4]);box(x-4,y-8,168,17,'#99503f');for(let q=0;q<2;q++){for(let k=0;k<3;k++){let u=x+24+q*72,v=y+38+k*86;box(u-10,v,53,54,'#487778');box(u,v,31,54,'#243444');box(u-5,v+54,43,6,'#f4cb99')}}for(let k=0;k<8;k++)box(x+20*k,525,20,45,k%2?'#fff3de':'#c54336')}
box(0,740,1000,260,'#d7aa83');for(let i=0;i<6;i++)for(let k=0;k<12;k++)box(k*100-i%2*50,741+48*i,96,44,'#e5be98');
for(let i=0;i<25;i++){let x=i*42,y=29+68*Math.sin(i/24*Math.PI);rope(x,y,x+42,29+68*Math.sin((i+1)/24*Math.PI),2,'#633b36');poly(i%2?'#fbeac4':'#c14939',x,y,x+30,y+1,x+15,y+35)}}
if(t===4){for(let i=0;i<85;i++)dot(g,rand(i)*1000,rand(i+2)*307,i%3+1,'#fffae5');
for(let k=0;k<3;k++)for(let i=0;i<14;i++){let x=i*80-k*25,y=145+k*208+rand(i+8*k)*224,l=70+rand(i)*39;box(x,y,l,860,['#454075','#222a51','#0f1835'][k]);box(x,y,l,4,'#729dea');for(let a=9;a<l-9;a+=17)for(let b=18;b<540;b+=32)if(rand(a+b+i)>.46)box(x+a,y+b,8,14,b%3?'#57a5db':'#ffce87')}
box(0,935,1000,65,'#111a35');box(0,935,1000,4,'#f49e55')}
g.restore()}
function diorama(g,w,h,t,plan,live=false,look=state){
let dark='#1d1d1b',gold='#f8ac0b',paper='#f4f3ee',gray='#9d9e99',steel='#454849',ice='#9db9b7',wood='#c78f59',cream='#f2cb96',a=.866,b=.49;
const nx=[224,284,339,428,486][t],ny=[178,268,354,400,433][t],high=[113,135,140,151,154][t],area=(nx+ny)*a,ht=(nx+ny)*b+high+16,scale=Math.min(w/(area*1.08+15),h/(ht*1.16+20));
g.save();g.resetTransform();
const pt=(x,y,z=0)=>[(x-y)*a,(x+y)*b-z];
// Show the very same machine at parcel scale before placing it in the room.
if(look.closeup){
 const zoom=Math.min(w/122,h/128);
 g.clearRect(0,0,w,h);g.translate(w*.5,h*.75);g.scale(zoom,zoom);g.lineJoin='round';
 unit([look.closeup,0,0]);g.restore();return
}
horizon(g,w,h,t);if(live)WorkshopLife.weather(g,w,h,t);
g.translate(w/2+(ny-nx)*a*scale/2,h*.548+scale*(high-ht/2));g.scale(scale,scale);g.lineJoin='round';
function face(v,...q){g.beginPath();q.forEach((p,i)=>i?g.lineTo(...pt(...p)):g.moveTo(...pt(...p)));g.closePath();g.fillStyle=v;g.fill();if(v.length===7){g.strokeStyle=v;g.lineWidth=.36;g.stroke()}}
function color(v,m){if(v.length!==7)return v;let n=parseInt(v.slice(1),16);return '#'+[n>>16,n>>8&255,n&255].map(i=>Math.round(Math.min(i*m,255)).toString(16).padStart(2,'0')).join('')}
function tile(x,y,z,l,d,v){face(v,[x,y,z],[x+l,y,z],[x+l,y+d,z],[x,y+d,z])}
function cube(x,y,z,l,d,h,v,fr=color(v,.87),si=color(v,.68)){let X=x+l,Y=y+d,Z=z+h;face(fr,[x,Y,z],[X,Y,z],[X,Y,Z],[x,Y,Z]);face(si,[X,y,z],[X,Y,z],[X,Y,Z],[X,y,Z]);tile(x,y,Z,l,d,v)}
function bar(x,y,z,X,Y,Z,r,v){g.beginPath();g.moveTo(...pt(x,y,z));g.lineTo(...pt(X,Y,Z));g.lineWidth=r;g.strokeStyle=v;g.lineCap='round';g.stroke()}
function shadow(x,y,l,d,z=1){for(let i=1;i<=5;i++)tile(x-i*.65+4,y-i*.65+5,z,l+i*1.6,d+i*1.5,'#211b1410')}
function art(x,y,z,axis,fn){g.save();g.transform(axis===1?a:axis===2?-a:a,b,axis===0?-a:0,axis===0?b:1,...pt(x,y,z));fn();g.restore()}
function label(x,y,z,word,n,col,axis=1){art(x,y,z,axis,()=>{g.textAlign='center';g.fillStyle=col;g.font='bold '+Math.round(n)+'px Arial';g.fillText(word,0,0)})}
function pot(x,y,z,r,h,v){let [u,k]=pt(x,y,z);g.fillStyle=color(v,.76);g.beginPath();g.ellipse(u,k,r,r*.49,0,0,7);g.fill();g.fillRect(u-r,k-h,r*2,h);g.fillStyle=v;g.beginPath();g.ellipse(u,k-h,r,r*.49,0,0,7);g.fill()}
function tree(x,y,s){shadow(x-7*s,y-7*s,14*s,14*s);pot(x,y,0,10*s,15*s,'#ad7050');for(let i=0;i<11;i++){let k=i*2.39;let [u,v]=pt(x,y,13*s);g.save();g.translate(u,v);g.rotate(Math.sin(k)*1.12);g.fillStyle=['#244e40','#316451','#73916b','#436e52'][i%4];g.beginPath();g.ellipse(0,(-12-i%4*2)*s,(3+i%3)*s,(12+i%4*2)*s,0,0,7);g.fill();g.restore()}}
function carton(x,y,z=0){shadow(x,y,22,17,z);cube(x,y,z,22,17,15,'#d7ad79');cube(x+9,y,z+15,4,17,.4,'#ecd19e');cube(x+3,y+17,z+5,7,.35,5,paper)}
function pane(x,length,z,height){
art(x,4,z+height,1,()=>{let u=length,H=height;
g.fillStyle=grad(g,0,0,0,H,'#a8c6ca','#fae8c7');g.fillRect(0,0,u,H);
dot(g,u*.7,H*.27,H*.145,'#ffecb3');
for(let j=0;j<3;j++){g.beginPath();g.moveTo(0,H);for(let n=0;n<=22;n++){let y=.50+.15*j+.08*Math.sin(n*2+j)+.11*Math.cos(n*.64-j);g.lineTo(u*n/22,H*y)}g.lineTo(u,H);g.fillStyle=['#a2afaa','#778e87','#46665f'][j];g.fill()}
if(t!==2){g.save();g.beginPath();g.rect(0,0,u,H);g.clip();g.scale(u/w,H/h);horizon(g,w,h,t);g.restore()}
for(let k=0;k<u;k+=35){g.fillStyle=steel;g.fillRect(k,0,2,H)}g.strokeStyle=dark;g.lineWidth=3;g.strokeRect(0,0,u,H);g.fillRect(0,H*.36,u,2)})
cube(x-2,3,z-3,length+4,6,3,dark)}
g.save();g.shadowColor='#20211948';g.shadowBlur=15*scale;g.shadowOffsetY=9*scale;tile(0,0,-12,nx,ny,dark);g.restore()
cube(0,0,-13,nx,ny,13,'#d6d4cb','#acaea7','#848885')
if(look.floor>=4)art(0,0,.2,0,()=>Room.tiles(g,look.floor,nx,ny,t?1.2:1));
else for(let x=0;x<nx;x+=32)for(let y=0;y<ny;y+=32)tile(x,y,.2,Math.min(31.3,nx-x),Math.min(31.3,ny-y),floorColor(x,y,look.floor)||[['#eadbc7','#ecdcc3','#e5d4bd'],['#bcb5a5','#c6bdad','#aea99e'],['#deb580','#efce9f','#e9c490'],['#f7e5cd','#ffead5','#d88d77'],['#454d66','#59627a','#4d5570']][t][(x/32+y/32*5)%3])
cube(-5,-5,0,6,ny+5,high,steel,steel,wallColor(0,look.decor)||['#b19b7c','#824336','#895c45','#e99a7c','#1d2742'][t])
cube(0,-5,0,nx,7,high,steel,wallColor(1,look.decor)||['#f5e1bf','#cb7350','#ecce9e','#ffebcb','#242b46'][t],steel)
for(let y=5;y<ny-2;y+=16)bar(2,y,4,2,y,high-1,1,'#18191724')
if(look.decor>=4){
 art(2,0,high,2,()=>Room.wall(g,look.decor,ny,high,0));
 art(0,3,high,1,()=>Room.wall(g,look.decor,nx,high,1))
}
cube(1,1,0,3,ny-1,6,dark);cube(1,2,0,nx-2,3,6,dark)
let mark=nx*.32;
cube(nx-mark,2,0,mark,2,high-1,t>0?dark:gold,t>0?dark:gold)
if(Room.printable(look.picture)){
 const size=Math.min(mark*.9,high*.67);
 art(nx-mark/2,6,high*.93,1,()=>{
  g.fillStyle='#160f0966';g.fillRect(-size*.47,4,size,size);
  g.fillStyle='#b9814e';g.fillRect(-size*.5,0,size,size);
  g.fillStyle='#503024';g.fillRect(-size*.5,1,size,size-1);
  g.fillStyle='#fff5da';g.fillRect(-size*.46,size*.04,size*.92,size*.92);
  g.drawImage(Post.art(look.picture),-size*.41,size*.09,size*.82,size*.82)
 })
}else{
label(nx-mark/2,5,high*.54,'0'+(t+1),Math.min(high*.55,mark*.63),t?gold:dark);label(nx-mark/2,5,high*.41,'PRINT CLUB',Math.min(high*.087,mark*.099),t?paper:dark)
}
const framed=Room.printable(look.picture);
art(nx-mark/2,7,high*(framed ? .135 : .218),1,()=>Imprint.wall(g,look.emblem,high*(framed ? .215 : .31)));
if(!t){
cube(11,2,0,99,4,92,dark);for(let z=6;z<91;z+=8)cube(14,6,z,93,2,7,'#bbbcb4','#d4d4cc')
cube(52,8,14,18,3,3,dark);for(let x=19;x<107;x+=22)cube(x,9,63,17,1,10,'#8aa9ac')
for(let i=0;i<4;i++){
 let x=19+i*22;
 face('#ffecaa46',[x,10,1],[x+17,10,1],[x+42,92,1],[x+16,92,1])
}
tree(132,17,.88);carton(177,19);carton(193,41);carton(177,19,15)
}else{
if(t===1){
for(let i=0;i<3;i++){let x=i*nx/3;face('#763b30',[x,1,high],[x+nx/3,1,high],[x+nx/3,1,high+42]);bar(x,2,high,x+nx/3,2,high+42,5,steel)}
for(let z=9;z<high;z+=10){bar(3,3,z,3,ny,z,.9,'#b97557');for(let y=z%20>10?15:3;y<ny;y+=31)bar(3,y,z,3,y,z-10,.8,'#b97557')}
}
if(t===2){for(let y=0;y<ny;y+=25)cube(1,y,1,7,9,high,'#b67b50');bar(0,0,high,0,ny,high,11,wood)}
if(t===3){for(let y=46;y<ny;y+=94)art(4,y,high-10,2,()=>{g.fillStyle='#884939';g.beginPath();g.arc(0,44,38,Math.PI,2*Math.PI);g.lineTo(38,140);g.lineTo(-38,140);g.fill();g.fillStyle='#c37d62';g.fillRect(-31,45,62,95)})}
if(t===4){for(let z of [6,high-6])bar(3,0,z,3,ny,z,5,'#79efff');bar(0,2,high,nx,2,high,6,'#eb85bb')}
pane(10,nx-mark-18,t===4?15:high*.46,t===4?high-20:high*.47)
for(let y=18;y<ny-5;y+=85){cube(1,y,1,7,6,high-2,steel);cube(1,y-2,high-12,11,10,8,dark)}
for(let i=0;i<3;i++){let x=nx*.08+i*nx*.14;face('#fff7da60',[x,6,1],[x+nx*.115,6,1],[x+nx*.115+55,ny*.56,1],[x+55,ny*.56,1])}
}
let sign=look.labName||Room.place(t);
if(look.sign)art(7,ny*.665,high*.708,2,()=>{
 g.scale(-1,1);Room.plaque(g,look.sign,sign,ny*.56,high*.366)
});else{
art(3,ny*.64,high*.64,2,()=>{g.scale(-1,1);txt(g,sign,0,0,t?28:17,t||look.decor?paper:dark,ny*.45)})
cube(2,ny*.48,high*.53,2,ny*.34,5,gold)
}
for(let y of [ny*.32,ny*.85]){cube(2,y,high-5,16,5,4,dark);cube(14,y-11,high-11,5,27,6,paper)}
if((look.poster??state.poster)){art(12,ny*.28,high*.9,2,()=>{let m=high*.44;g.scale(-m/55,m/55);g.fillStyle=paper;g.fillRect(-26,-3,52,68);let im=$('atlas');if(im.naturalWidth)g.drawImage(im,((look.poster??state.poster)-1)*320+44,4,232,312,-23,0,46,62)})}
// The last three prints sit on a drying line above the shutter.
if(t===0){
 const prints=state.portfolio?.filter(a=>a.valley).slice(0,3)||[];
 let prevY=high-2;
 for(let k=1;k<=12;k++){
  let h0=high-2-9*Math.sin(k*Math.PI/12);
  bar(8+10*(k-1),10,prevY,8+10*k,10,h0,1.15,'#654028');prevY=h0;
  let [u,v]=pt(8+10*k,10,h0-2);
  if(k%3===0&&k!==12&&prints[k/3-1]){
   let a=prints[k/3-1];
   art(8+10*k,11,h0,1,()=>{
    g.rotate((k-6)*.025);
    g.fillStyle='#653a2445';g.fillRect(-10,3,24,28);g.fillStyle='#fff4d9';g.fillRect(-12,0,24,28);
    g.drawImage(compose(a.layers),-11,1,22,22);
    g.fillStyle='#b98143';g.fillRect(-2,-3,4,8);g.fillStyle='#e7ae60';g.fillRect(-1,-3,3,7)
   })
  }else if(k%3!==0){
   let halo=g.createRadialGradient(u,v,1,u,v,12);halo.addColorStop(0,'#ffba31c9');halo.addColorStop(1,'#ffed8600');
   dot(g,u,v,12,halo);dot(g,u,v,2.4,'#fffcbd')
  }
 }
}
if(look.lights){
 for(let side of [0,1]){
  const length=(side?nx:ny)-6,n=Math.ceil(length/(look.lights===1?25:44)),
  at=i=>pt(side?6+length*i/n:7,side?8:6+length*i/n,high+7-10*Math.abs(Math.sin(i*Math.PI*2/n)));
  for(let i=1;i<=n;i++){
   let [u,v]=at(i),[x,y]=at(i-1);
   g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.strokeStyle='#342627';g.lineWidth=1.6;g.stroke()
  }
  for(let i=0;i<n;i++)Room.lamp(g,look.lights,i,...at(i))
 }
}
function rack(y){shadow(6,y,27,61);for(let q of [y,y+58])for(let x of [6,30])cube(x,q,1,2,2,68,dark)
for(let z of [5,28,51]){cube(5,y,z,28,60,2,steel);if(z===51){for(let u=0;u<4;u++){pot(20,y+8+u*14,z+2,6,9,[gold,paper,'#b55236',dark][u]);pot(20,y+8+u*14,z+11,6.6,1.8,paper)}}else for(let u=0;u<2;u++)cube(9,y+3+u*27,z+2,19,24,16,u?wood:'#b89160')}}
rack(10)
if(t>=2){
let end=nx*.6;tile(40,5,1,end-40,89,'#b78e65');for(let i=45;i<end;i+=10)tile(i,5,1.2,1,88,'#9b7955')
for(let x of [62,end-39])cube(x,35,1,4,27,26,dark)
cube(55,30,27,end-82,34,4,'#e1b580');
for(let x of [81,end-55]){cube(x,42,31,10,8,9,dark);cube(x-10,41,38,30,3,21,dark);cube(x-8,44,40,26,1,17,'#91a7a5');cube(x-7,54,31,23,7,1,paper);pot(x+4,73,3,9,14,steel);cube(x-6,77,13,20,5,18,steel)}
tree(end-14,17,1.06);
for(let x of [41,end-2])cube(x,4,0,3,90,72,'#a1cece3d')
cube(41,90,0,end-41,2,72,'#77c0c32e')
for(let x of [41,end*.48,end*.74,end])cube(x,90,0,2,3,73,dark)
cube(40,90,72,end-37,3,2,dark);cube(end,3,72,2,89,2,dark);
label(end*.59,95,58,'OFFICE',11,dark);tree(end+20,50,1.26)
}
if(t>=3){
let x=nx-108;cube(x,16,0,103,54,4,'#bda17c');for(let i=0;i<2;i++)cube(x+8+i*87,35,4,3,3,71,dark);
cube(x+8,35,74,90,3,3,dark)
for(let n=0;n<6;n++){let xx=x+15+n*13;bar(xx,37,74,xx,37,65,1,dark);art(xx,37,67,2,()=>{path(g,'M-5 0L-18 7 -14 18 -10 15 -10 41 10 41 10 15 14 18 18 7 5 0Z',[dark,'#ab5735',gold,'#e9d8b8','#435a55',paper][n]);dot(g,0,13,3,n===0?paper:dark)})}
label(x+55,72,7,'COLLECTION',8,dark)
}
if(t===4){rack(100);for(let i=0;i<3;i++){cube(9,ny-83+i*20,0,55,18,9+i*10,'#c2bbb1');pot(30,ny-74+i*20,9+i*10,8,22,i===1?gold:dark)}tree(63,ny-23,1.3)}
if(t===1){carton(nx-47,10);carton(nx-40,32);tree(75,21,1)}
// Keep the first two workshops usable for one more machine.
let tight=t===0&&plan.length>=2,spread=t===1&&plan.length>=4;
let loc=t===0?(tight?[[78,80],[153,64],[144,134]]:[[104,111],[181,100]]):
 t===1?(spread?[[85,89],[176,76],[88,171],[211,151],[163,225]]:[[96,105],[190,89],[92,204],[202,195]]):[];
if(t>=2){let cols=t===2?3: t===3?3:4;for(let row=0;row<3;row++)for(let col=0;col<cols;col++)loc.push([71+col*(nx-130)/(cols-1),153+row*(ny-196)/2])}
if(t===4){
loc.splice(8,1);
cube(315,338,0,163,89,2,'#b99f7c')
for(let x of [342,446])cube(x,366,2,8,35,30,dark)
cube(329,358,32,140,48,5,paper)
for(let i=0;i<5;i++)cube(340+i*16,370,37,14,24,2,[dark,gold,'#a94b26','#547369','#e5d7c0'][i])
cube(436,369,37,21,19,3,dark)
for(let x of [361,425]){cube(x,413,3,6,6,17,dark);cube(x-9,405,20,23,20,6,gold)}
}
let layout=plan.map((id,k)=>[id,...loc[k]]);if(live){
 hits=[];
 const slot=loc[plan.length];
 if(slot&&plan.length<10){
  const [x,y]=slot,[u,v]=pt(x,y,7),pos=g.getTransform();
  g.save();
  const corners=[[-33,-23],[33,-23],[33,23],[-33,23]];
  g.beginPath();corners.forEach(([i,j],k)=>g[k?'lineTo':'moveTo'](...pt(x+i,y+j,2)));g.closePath();
  g.fillStyle='rgba(20,54,46,.60)';g.fill();g.setLineDash([6,4]);g.strokeStyle='#ffedbe';g.lineWidth=2.3;g.stroke();g.setLineDash([]);
  dot(g,u,v,15,'#17392f');dot(g,u,v,12,'#ffcb64');
  g.strokeStyle='#17392f';g.lineWidth=3.1;g.lineCap='round';g.beginPath();g.moveTo(u-5,v);g.lineTo(u+5,v);g.moveTo(u,v-5);g.lineTo(u,v+5);g.stroke();g.restore();
  hits.push([-1,u*pos.a+pos.e,v*pos.d+pos.f,Math.max(scale*35,w*.067)])
 }
}
function unit([id,x,y]){
let s=look.closeup?1:tight?.84:spread?.94:t===0&&id===0?1.19:t===2?.90:1;
let [u,v]=pt(x,y,19),pos=g.getTransform();if(id===0&&typeof look.guidePin==='function')look.guidePin(u*pos.a+pos.e,(v-20)*pos.d+pos.f);if(live)hits.push([id,u*pos.a+pos.e,v*pos.d+pos.f,scale*s*49]);
g.save();g.translate(u,v);if(fresh===id&&live)s*=popScale;g.scale(s,s);g.translate(-u,-v)
function q(dx,dy,z,l,d,h,col){cube(x+dx,y+dy,z,l,d,h,col)}
let accent=(look.models||state.models)[id]===1?"#45c7c0":(look.models||state.models)[id]===2?"#ff962e":[gold,'#96a89b','#ce7250','#415450',gold,'#49746c','#72878a','#b46138','#719486',gold][id]
shadow(x-35,y-19,70,43);q(-31,-17,2,62,34,5,dark);q(-30,-16,7,60,32,21,'#636961');q(-32,-18,27,64,36,3,paper);q(-31,16,8,60,1,6,accent);
for(let i of [-26,23])q(i,16,16,3,1,8,dark)
if(id===0){q(-15,17,15,30,1,11,'#ebbb64');label(x,y+18.5,17,'N° 001',8,dark)}
if(id===0||id===1){q(-25,-15,30,51,29,3,dark);
art(x,y,34,0,()=>{path(g,id?'M-14 -12H14V14H-14Z':'M-6 -13L-23 -7 -19 1 -13 -1 -13 14 13 14 13 -1 19 1 23 -7 6 -13Q0 -7 -6 -13Z',paper);dot(g,0,0,6,gold);path(g,'M-8 5L-2 -2 0 1 3 -3 8 5Z',dark)})
for(let dx of [-27,24]){q(dx,-16,33,3,4,23,dark);q(dx,-16,53,3,9,3,accent)}
q(-27,-16,55,54,4,4,accent);q(-19,-11,48,38,3,5,steel);q(-9,-12,53,18,4,5,gold)
}else if(id===4){
q(-24,-9,30,49,21,4,steel);q(12,-10,34,12,17,25,paper);q(-23,-10,52,48,20,14,paper);q(-19,10,55,21,1,8,dark);q(11,10,54,10,2,10,gold);q(-22,-7,44,26,15,9,dark)
for(let k=0;k<5;k++){let a=x-17+k*8;pot(a,y-1,66,3,7,[gold,steel,'#ae5337',paper,'#4c7a6d'][k]);bar(x-20+k*5,y+5,44,x-20+k*5,y+5,36,1.3,steel)}
pot(x-10,y+5,34,9,1,gold)
}else if(id===2){q(-27,-14,31,54,21,18,paper);q(-22,7,34,44,1,5,dark);q(-12,8,34,24,12,1,paper);q(-24,-10,49,45,10,1,accent)}
else if(id===5){for(let i=0;i<4;i++){pot(x-21+i*14,y,30,6,12,[gold,'#bf5b36',steel,paper][i]);pot(x-21+i*14,y,42,4,5,dark)}}
else if(id===8){
 for(let dx of [-24,19])q(dx,-10,30,5,21,17,steel);
 for(let k=0;k<14;k++){const a=k*pi/7;bar(x-19,y+10*Math.cos(a),45+10*Math.sin(a),x+19,y+10*Math.cos(a),45+10*Math.sin(a),5,k>7?gray:k===3?accent:paper)}
 q(-24,-15,56,48,5,7,accent);q(12,-15,63,8,4,3,gold);q(-19,4,30,38,10,1,wood)
}
else if(id===7){
 q(-18,-16,30,13,14,34,steel);q(-18,-16,60,29,25,7,wood);
 pot(x+1,y+1,46,5,15,cream);pot(x+1,y+1,43,10,5,gold);
 q(-15,-9,30,38,20,3,'#b85c32');label(x+7,y+11,31,'✦',6,paper);
 bar(x+1,y,65,x+19,y,78,3,dark);pot(x+19,y,76,5,5,accent)
}
else if(id===6){
 q(-22,-14,30,13,16,30,steel);q(-22,-14,57,38,22,6,accent);
 for(let dx of [-10,9]){pot(x+dx,y+4,30,9,6,dark);pot(x+dx,y+4,36,8,1,paper);pot(x+dx,y+4,48,8,12,gray)}
 bar(x+2,y,63,x+25,y,75,3,dark);pot(x+25,y,73,4,5,gold)
}
else if(id===9){q(-5,-10,30,10,5,16,steel);q(-23,-10,41,46,3,27,dark);q(-21,-7,43,42,1,23,paper);label(x,y-5,48,'Aa',16,dark);q(-13,6,30,26,8,1,gray)}
else{q(-23,-10,30,11,19,29,steel);q(-24,-11,54,39,22,10,accent);q(-10,-5,44,20,10,10,dark);q(-13,-12,30,28,23,5,accent);bar(x+4,y,65,x+24,y,78,3,dark);pot(x+24,y,77,4,5,gold)}
g.restore()}
layout.sort((a,b)=>a[1]+a[2]-b[1]-b[2]).forEach(unit);
if(!t){if(!look.corner){carton(13,ny-38);carton(40,ny-29)}tree(nx-24,ny-29,.9)}
if(look.corner){
 // Keep the new seating or display in the foreground, clear of the machines.
 g.save();g.translate(...pt(7,ny-50,0));g.scale(t?1.25:1,t?1.25:1);
 Room.furniture(look.corner,{cube,tree,pot,shadow,tile,bar});g.restore()
}
if(t>0){for(let i=0;i<8;i++)tile(nx-16,ny-94+i*11,1,10,6,gold)}
let walks=WorkshopLife.actors({g,nx,ny,t,live,pt,scale,shadow,cube,bar,pot,carton,look});
if((look.keeps||state.keeps).includes('pine')){for(let k=0;k<3;k++)pot(nx-19,ny*.48,8+k*11,16-4*k,14,'#28705c');pot(nx-19,ny*.48,44,5,6,gold)}
if((look.keeps||state.keeps).includes('flag')){bar(nx-8,0,high,nx-8,0,high+49,3,dark);face(gold,[nx-8,0,high+49],[nx-56,0,high+13],[nx-8,0,high+20])}
if((look.goldCount??state.valley?.gold?.length)){cube(8,5,12,70,3,21,gold,gold);label(43,9,17,tr('ORO ')+(look.goldCount??state.valley.gold.length),13,dark)}
if((look.keeps||state.keeps).includes('plaque')){cube(nx-mark+7,5,12,mark-14,3,21,gold,gold);label(nx-mark/2,9,17,'28 / 28',14,dark)}
if(live)animateShop({walks,g,nx,ny,cube,pot,bar,shadow,pt,gold,dark,paper});if(live&&hits.length){let active=hits.find(q=>q[0]===(fresh>=0?fresh:type))||hits.find(q=>q[0]===0)||hits[0];g.save();g.resetTransform();let r=w*(.022+.003*Math.sin(clock*4));let x=active[1],y=active[2]-active[3]*1.3;dot(g,x,y,r*1.15,dark);dot(g,x,y,r*.79,gold);g.restore()}
g.restore()}
function garage(){diorama(c,W,H,stage(),state.owns.filter(i=>i<10),true)}
function hit(x,y){if(WorkshopLife.touch(x,y))return;let a=hits.map(([id,u,v,r])=>[id,Math.hypot(x-u,y-v)/r]).sort((a,b)=>a[1]-b[1])[0];if(a&&a[1]<1.16){if(a[0]===-1)return Officina.stock();Officina.open(a[0])}}
function mesh(){
let a=lift*1.03,d=Math.cos(a),e=Math.sin(a),z=9,hinge=-92;
let pt=(x,y,h=0)=>[x,hinge+y*d+h*e,z+y*e+h*d];
function rail(x,y,w,b,h,v,face){let at=(i,k,l)=>pt(x+i*w,y+k*b,l*h);
poly(face,at(0,1,0),at(1,1,0),at(1,1,1),at(0,1,1));let side=B>0?1:0;poly('#76502d',at(side,0,0),at(side,1,0),at(side,1,1),at(side,0,1));poly(v,at(0,0,1),at(1,0,1),at(1,1,1),at(0,1,1))}
let sh=10+lift*22;flat(-98+sh,-86,5,196,10,'#301a1222');flat(96,-85,5,sh,178,'#301a122b');flat(-91,92,5,195,sh,'#301a121e');flat(-80,16+pct*152-92,5,167,10,'#351b113d');
let O=point(...pt(-92,0)),X=point(...pt(92,0)),Y=point(...pt(-92,184));
c.save();c.transform((X[0]-O[0])/400,(X[1]-O[1])/400,(Y[0]-O[0])/400,(Y[1]-O[1])/400,...O);
c.fillStyle='#c9e6da3a';c.fillRect(0,0,400,400);for(let i=0;i<400;i+=4){c.fillStyle='#a1aba833';c.fillRect(i,0,.7,400);c.fillRect(0,i,400,.7)}
c.globalAlpha=.22;c.drawImage(inks[sel].a,35,35,330,330);c.restore()
for(let x of [-99,87])rail(x,0,12,184,9,'#efbd76','#9e6038')
for(let y of [-7,179])rail(-99,y,198,12,9,'#ffd895','#9e6038')
let y=16+pct*152;
for(let i=-78;i<80;i+=4)rod(...pt(i,y+2,1),...pt(i+4,y+2,1),5+Math.sin(i*.22+pct*7)*2,inks[sel].v)
rod(...pt(-76,y+2,3),...pt(76,y+2,3),1.2,'#ffffff90')
rail(-82,y-7,164,7,9,'#31585b','#183138');rail(-86,y-16,172,13,16,'#f89551','#c14920');rail(-53,y-15,106,11,31,'#255958','#153e45')}
function draw(){
if(!W)return;if(studio){garage();return}
let u=1,ang=0,pitch=1.42;U=Math.sin(pitch);V=Math.cos(pitch);B=Math.sin(ang);C=Math.cos(ang);
S=Math.min(W/(730-310*u),H/(665-270*u));ox=W*.5;oy=H*.53;
c.setTransform(1,0,0,1,0,0);
if(sceneDirty){roomDraw();world.width=W;world.height=H;world.getContext('2d').drawImage(P,0,0);sceneDirty=false}else c.drawImage(world,0,0)
if(mode==='stack')return stackPreview();
pv.setTransform(2,0,0,2,0,0);pv.clearRect(0,0,420,420);product(pv,type,seq,j[0],true,project?.fabric)
if(guide&&sel){pv.globalAlpha=.64;pv.drawImage(inks[sel].a,115,115,190,190);pv.globalAlpha=1}
if(mode==='done'&&type===2){pv.beginPath();pv.arc(210,210,149,0,2*pi);pv.strokeStyle='#b2b4a2';pv.lineWidth=2;pv.stroke()}
if(mode==='pull')guidePath();if(mode==='trace')drawTrace();drawFixture()
if(mode==='done'&&type===3){
for(let i=0;i<100;i++){let a=(i/100-.5)*2.12,b=a+.0212,x=134*Math.sin(a),z=5+134*(Math.cos(a)-Math.cos(1.06)),dx=134*(Math.sin(b)-Math.sin(a));surface(x,-168,z,.4);c.drawImage(plane,i*8.4,0,8.5,840,0,0,dx/.4+1,840);c.restore()}}
else{surface(-168,-168,4,.4);c.drawImage(plane,0,0);c.restore()}
if(sel&&mode==='print')mesh();drawStop()
if(mode==='press'){let h=88-80*stamp,y=-165+90*stamp;cube(-83,y,h,166,88+57*stamp,20,'#284854','#14313a');cube(-55,y+20,h+20,110,55,19,'#ff9b4a','#d35829')}

}
function resize(){let r=P.getBoundingClientRect(),q=Math.min(2,devicePixelRatio||1);W=P.width=Math.max(2,Math.round(r.width*q));H=P.height=Math.max(2,Math.round(r.height*q));sceneDirty=true;draw()}


const pop=$('pop'),pic=id=>'<canvas width="420" height="420" id="'+id+'"></canvas>';
function show(s){pop.innerHTML=s;if(!pop.open)pop.showModal();pop.scrollTop=0}
function sample(id,t=j){let g=$(id).getContext('2d');g.clearRect(0,0,420,420);product(g,t[3],t[1],t[0],false,t[4])}
function zoom(){show('<small>'+types[type]+'</small><h2>'+j[0]+'</h2>'+pic('big')+tr('<button class="primary" onclick="pop.close()">Chiudi</button>'));$('big').style.width='95%';sample('big')}
function anim(ms,fn,end){let t=performance.now(),k=++frameId;busy=true;function tick(now){if(k!==frameId)return;let p=cl((now-t)/ms);fn(p*p*(3-2*p));draw();if(p<1)requestAnimationFrame(tick);else{busy=false;end()}}requestAnimationFrame(tick)}
function toggle(){if(busy)return;studio=!studio;drag=null;zoomT=studio?0:1;sceneDirty=true;refresh();if(!studio)present()}
