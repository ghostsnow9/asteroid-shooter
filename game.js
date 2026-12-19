const cv=document.getElementById("cv"),cx=cv.getContext("2d"),path=[[0,3],[4,3],[4,1],[8,1],[8,5],[11,5]];
const cost={basic:40,slow:60,splash:80};let gold=120,hp=20,wv=0,towers=[],enemies=[],shots=[],spQ=0,spT=0;
function isPath(gx,gy){for(let i=0;i<path.length-1;i++){const[a,b]=path[i],[c,d]=path[i+1];if(gx>=Math.min(a,c)&&gx<=Math.max(a,c)&&gy>=Math.min(b,d)&&gy<=Math.max(b,d))return true;}return false;}
cv.onclick=e=>{const r=cv.getBoundingClientRect(),gx=Math.floor((e.clientX-r.left)/60),gy=Math.floor((e.clientY-r.top)/60),t=document.getElementById("tw").value;if(isPath(gx,gy)||towers.some(x=>x.gx===gx&&x.gy===gy)||gold<cost[t])return;gold-=cost[t];towers.push({gx,gy,t,cd:0});hud();};
document.getElementById("go").onclick=()=>{wv++;spQ+=5+wv*2;hud();};
function hud(){document.getElementById("gd").textContent=gold;document.getElementById("hp").textContent=hp;document.getElementById("wv").textContent=wv;}
