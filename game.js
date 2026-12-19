const cv=document.getElementById("cv"),cx=cv.getContext("2d"),path=[[0,3],[4,3],[4,1],[8,1],[8,5],[11,5]];
const cost={basic:40,slow:60,splash:80};let gold=120,hp=20,wv=0,towers=[],enemies=[],shots=[],spQ=0,spT=0;
