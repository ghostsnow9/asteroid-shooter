const cv=document.getElementById("cv"),cx=cv.getContext("2d"),path=[[0,3],[4,3],[4,1],[8,1],[8,5],[11,5]];
const cost={basic:40,slow:60,splash:80};let gold=120,hp=20,wv=0,towers=[],enemies=[],shots=[],spQ=0,spT=0;
function isPath(gx,gy){for(let i=0;i<path.length-1;i++){const[a,b]=path[i],[c,d]=path[i+1];if(gx>=Math.min(a,c)&&gx<=Math.max(a,c)&&gy>=Math.min(b,d)&&gy<=Math.max(b,d))return true;}return false;}
cv.onclick=e=>{const r=cv.getBoundingClientRect(),gx=Math.floor((e.clientX-r.left)/60),gy=Math.floor((e.clientY-r.top)/60),t=document.getElementById("tw").value;if(isPath(gx,gy)||towers.some(x=>x.gx===gx&&x.gy===gy)||gold<cost[t])return;gold-=cost[t];towers.push({gx,gy,t,cd:0});hud();};
document.getElementById("go").onclick=()=>{wv++;spQ+=5+wv*2;hud();};
function hud(){document.getElementById("gd").textContent=gold;document.getElementById("hp").textContent=hp;document.getElementById("wv").textContent=wv;}
function loop(){cx.fillStyle="#0b1012";cx.fillRect(0,0,720,420);for(let y=0;y<7;y++)for(let x=0;x<12;x++){cx.fillStyle=isPath(x,y)?"#26343c":"#141d22";cx.fillRect(x*60+1,y*60+1,58,58);}
if(spQ>0){spT--;if(spT<=0){enemies.push({pi:0,x:30,y:210,hp:20+wv*12,max:20+wv*12,sp:1.2+wv*0.08,slow:0});spQ--;spT=38;}}
for(let i=enemies.length-1;i>=0;i--){const e=enemies[i],tp=path[e.pi+1];if(!tp){hp--;enemies.splice(i,1);hud();continue;}const tx=tp[0]*60+30,ty=tp[1]*60+30,dx=tx-e.x,dy=ty-e.y,d=Math.hypot(dx,dy),v=e.sp*(e.slow>0?0.5:1);if(e.slow>0)e.slow--;if(d<v){e.pi++;}else{e.x+=dx/d*v;e.y+=dy/d*v;}
cx.fillStyle=e.slow>0?"#60a5fa":"#f87171";cx.beginPath();cx.arc(e.x,e.y,11,0,6.28);cx.fill();}
for(const t of towers){cx.fillStyle=t.t==="basic"?"#fbbf24":t.t==="slow"?"#38bdf8":"#fb923c";cx.fillRect(t.gx*60+14,t.gy*60+14,32,32);if(t.cd>0){t.cd--;continue;}const tgt=enemies.find(e=>Math.hypot(e.x-(t.gx*60+30),e.y-(t.gy*60+30))<150);if(tgt){shots.push({x:t.gx*60+30,y:t.gy*60+30,tx:tgt.x,ty:tgt.y,l:8});if(t.t==="slow")tgt.slow=90;if(t.t==="splash")enemies.forEach(o=>{if(Math.hypot(o.x-tgt.x,o.y-tgt.y)<60)o.hp-=12;});else tgt.hp-=18;t.cd=t.t==="splash"?45:26;}}
for(let i=enemies.length-1;i>=0;i--)if(enemies[i].hp<=0){gold+=12;enemies.splice(i,1);hud();}
cx.strokeStyle="#fff";for(let i=shots.length-1;i>=0;i--){const s=shots[i];cx.beginPath();cx.moveTo(s.x,s.y);cx.lineTo(s.tx,s.ty);cx.stroke();s.l--;if(s.l<=0)shots.splice(i,1);}
