const cv=document.getElementById("cv"),cx=cv.getContext("2d");
const scEl=document.getElementById("sc"),cbEl=document.getElementById("cb"),wvEl=document.getElementById("wv"),lvEl=document.getElementById("lv");
let muted=false,ac=null;
document.getElementById("mute").onclick=e=>{muted=!muted;e.target.textContent=muted?"SFX OFF":"SFX ON";};
function sfx(f,d,t="sawtooth",v=0.06){if(muted)return;if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain();o.type=t;o.frequency.setValueAtTime(f,ac.currentTime);o.frequency.exponentialRampToValueAtTime(Math.max(40,f*0.3),ac.currentTime+d);g.gain.setValueAtTime(v,ac.currentTime);g.gain.exponentialRampToValueAtTime(0.001,ac.currentTime+d);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+d);}
const k={};addEventListener("keydown",e=>{k[e.code]=true;if(e.code==="KeyP")st.pause=!st.pause;if(e.code==="ShiftLeft"||e.code==="ShiftRight")hyp();if(e.code==="Enter"&&st.over)reset();});
addEventListener("keyup",e=>{k[e.code]=false;});
let st;
function mkRock(x,y,r){const a=Math.random()*Math.PI*2,sp=0.6+Math.random()*1.4+(st?st.wv*0.1:0);const pts=[];for(let i=0;i<10;i++){pts.push(0.75+Math.random()*0.4);}return{x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,r,a:Math.random()*6.28,va:(Math.random()-0.5)*0.04,pts};}
function reset(){st={score:0,combo:1,ct:0,wv:1,lives:3,over:false,pause:false,shake:0,cd:0,inv:90,ship:{x:450,y:300,vx:0,vy:0,a:-Math.PI/2},bul:[],rocks:[],saucer:null,sbul:[],pt:[]};spawnWave(1);hud();}
function spawnWave(n){st.wv=n;for(let i=0;i<3+n;i++){let x,y;do{x=Math.random()*900;y=Math.random()*600;}while(Math.hypot(x-st.ship.x,y-st.ship.y)<140);st.rocks.push(mkRock(x,y,38));}}
function hyp(){if(st.over||st.pause)return;st.ship.x=Math.random()*900;st.ship.y=Math.random()*600;st.ship.vx=0;st.ship.vy=0;st.inv=45;sfx(680,0.18,"triangle",0.08);}
function burst(x,y,n,col){for(let i=0;i<n;i++){const a=Math.random()*6.28,s=1+Math.random()*3;st.pt.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:20+Math.random()*20,col});}}
function hud(){scEl.textContent=st.score;cbEl.textContent=st.combo+"x";wvEl.textContent=st.wv;lvEl.textContent=st.lives;}
function wrap(o){if(o.x<0)o.x+=900;if(o.x>900)o.x-=900;if(o.y<0)o.y+=600;if(o.y>600)o.y-=600;}
function step(){if(st.pause||st.over)return;const s=st.ship;
if(k.ArrowLeft||k.KeyA)s.a-=0.065;if(k.ArrowRight||k.KeyD)s.a+=0.065;
if(k.ArrowUp||k.KeyW){s.vx+=Math.cos(s.a)*0.16;s.vy+=Math.sin(s.a)*0.16;if(Math.random()<0.5)st.pt.push({x:s.x-Math.cos(s.a)*14,y:s.y-Math.sin(s.a)*14,vx:-Math.cos(s.a)*2+(Math.random()-0.5),vy:-Math.sin(s.a)*2+(Math.random()-0.5),life:14,col:"#58d1ff"});}
s.vx*=0.992;s.vy*=0.992;s.x+=s.vx;s.y+=s.vy;wrap(s);if(st.inv>0)st.inv--;if(st.cd>0)st.cd--;if(st.ct>0){st.ct--;if(!st.ct)st.combo=1;}if(st.shake>0)st.shake*=0.88;
if((k.Space||k.KeyZ)&&st.cd<=0){st.bul.push({x:s.x+Math.cos(s.a)*16,y:s.y+Math.sin(s.a)*16,vx:s.vx+Math.cos(s.a)*7.5,vy:s.vy+Math.sin(s.a)*7.5,life:58});st.cd=11;sfx(520,0.09,"square",0.05);}
if(!st.saucer&&Math.random()<0.0025){const side=Math.random()<0.5?0:900;st.saucer={x:side,y:80+Math.random()*440,vx:side? -2.2:2.2,cd:60};}
if(st.saucer){const u=st.saucer;u.x+=u.vx;u.cd--;if(u.cd<=0){const a=Math.atan2(s.y-u.y,s.x-u.x);st.sbul.push({x:u.x,y:u.y,vx:Math.cos(a)*4.2,vy:Math.sin(a)*4.2,life:110});u.cd=70;sfx(260,0.12,"sawtooth",0.04);}if(u.x<-40||u.x>940)st.saucer=null;}
for(let i=st.bul.length-1;i>=0;i--){const b=st.bul[i];b.x+=b.vx;b.y+=b.vy;wrap(b);b.life--;if(b.life<=0){st.bul.splice(i,1);continue;}let hit=false;
for(let j=st.rocks.length-1;j>=0;j--){const r=st.rocks[j];if(Math.hypot(b.x-r.x,b.y-r.y)<r.r){hit=true;st.rocks.splice(j,1);burst(r.x,r.y,14,"#c9d1d9");sfx(180-r.r*2,0.16,"triangle",0.07);st.shake=Math.min(12,st.shake+5);st.score+=100*st.combo;st.combo=Math.min(8,st.combo+1);st.ct=180;if(r.r>18){st.rocks.push(mkRock(r.x,r.y,r.r*0.58),mkRock(r.x,r.y,r.r*0.58));}break;}}
if(!hit&&st.saucer&&Math.hypot(b.x-st.saucer.x,b.y-st.saucer.y)<18){hit=true;burst(st.saucer.x,st.saucer.y,22,"#ff7b72");sfx(120,0.28,"sawtooth",0.09);st.score+=500*st.combo;st.saucer=null;st.shake=10;}
if(hit){st.bul.splice(i,1);hud();}}
for(let i=st.sbul.length-1;i>=0;i--){const b=st.sbul[i];b.x+=b.vx;b.y+=b.vy;b.life--;if(b.life<=0){st.sbul.splice(i,1);continue;}if(st.inv<=0&&Math.hypot(b.x-s.x,b.y-s.y)<14){st.sbul.splice(i,1);die();}}
for(const r of st.rocks){r.x+=r.vx;r.y+=r.vy;r.a+=r.va;wrap(r);if(st.inv<=0&&Math.hypot(r.x-s.x,r.y-s.y)<r.r+10)die();}
for(let i=st.pt.length-1;i>=0;i--){const p=st.pt[i];p.x+=p.vx;p.y+=p.vy;p.life--;if(p.life<=0)st.pt.splice(i,1);}
if(!st.rocks.length)spawnWave(st.wv+1);hud();}
function die(){st.lives--;burst(st.ship.x,st.ship.y,24,"#58d1ff");sfx(90,0.35,"sawtooth",0.1);st.shake=14;st.combo=1;st.ship={x:450,y:300,vx:0,vy:0,a:-Math.PI/2};st.inv=120;if(st.lives<=0)st.over=true;hud();}
function draw(){cx.save();if(st.shake>0.5)cx.translate((Math.random()-0.5)*st.shake,(Math.random()-0.5)*st.shake);cx.fillStyle="#05070c";cx.fillRect(0,0,900,600);
for(const p of st.pt){cx.globalAlpha=Math.max(0,p.life/35);cx.fillStyle=p.col;cx.fillRect(p.x,p.y,3,3);}cx.globalAlpha=1;
for(const r of st.rocks){cx.save();cx.translate(r.x,r.y);cx.rotate(r.a);cx.strokeStyle="#8b9db5";cx.lineWidth=2;cx.beginPath();for(let i=0;i<r.pts.length;i++){const a=(i/r.pts.length)*6.28,d=r.r*r.pts[i];i?cx.lineTo(Math.cos(a)*d,Math.sin(a)*d):cx.moveTo(Math.cos(a)*d,Math.sin(a)*d);}cx.closePath();cx.stroke();cx.restore();}
if(st.saucer){cx.strokeStyle="#ff7b72";cx.lineWidth=2;cx.beginPath();cx.ellipse(st.saucer.x,st.saucer.y,18,8,0,0,6.28);cx.stroke();}
cx.fillStyle="#ffd866";for(const b of st.bul){cx.beginPath();cx.arc(b.x,b.y,3,0,6.28);cx.fill();}
cx.fillStyle="#ff7b72";for(const b of st.sbul){cx.beginPath();cx.arc(b.x,b.y,4,0,6.28);cx.fill();}
if(!st.over&&(st.inv<=0||Math.floor(st.inv/5)%2===0)){cx.save();cx.translate(st.ship.x,st.ship.y);cx.rotate(st.ship.a);cx.strokeStyle="#58d1ff";cx.lineWidth=2;cx.beginPath();cx.moveTo(16,0);cx.lineTo(-12,-10);cx.lineTo(-7,0);cx.lineTo(-12,10);cx.closePath();cx.stroke();cx.restore();}
if(st.over||st.pause){cx.fillStyle="rgba(5,7,12,0.7)";cx.fillRect(0,0,900,600);cx.fillStyle="#fff";cx.font="bold 34px monospace";cx.textAlign="center";cx.fillText(st.over?"GAME OVER":"PAUSED",450,290);cx.font="16px monospace";cx.fillText(st.over?"Press Enter to Restart":"Press P to Resume",450,330);}cx.restore();}
function loop(){step();draw();requestAnimationFrame(loop);}reset();loop();
