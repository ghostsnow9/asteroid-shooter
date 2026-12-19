const cv=document.getElementById("cv"),cx=cv.getContext("2d"),path=[[0,3],[4,3],[4,1],[8,1],[8,5],[11,5]];
const cost={basic:40,slow:60,splash:80};let gold=120,hp=20,wv=0,towers=[],enemies=[],shots=[],spQ=0,spT=0;
function isPath(gx,gy){for(let i=0;i<path.length-1;i++){const[a,b]=path[i],[c,d]=path[i+1];if(gx>=Math.min(a,c)&&gx<=Math.max(a,c)&&gy>=Math.min(b,d)&&gy<=Math.max(b,d))return true;}return false;}
