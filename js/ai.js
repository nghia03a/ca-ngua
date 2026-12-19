// AI chỉ biết kết quả xúc xắc hiện tại, không biết trước lượt sau.
(function(){const C=window.CCN,R=C.Rules;
C.AI={pick(st,moves,level){if(level==='easy')return moves[Math.floor(Math.random()*moves.length)];
 const pi=st.turn,p=st.players[pi],d=st.dice;let best=-1e9,bk=moves[0];
 moves.forEach(k=>{const pos=p.pieces[k],np=pos===-1?0:pos+d;let sc=np*.5+Math.random()*2;
  if(pos===-1)sc+=50;if(np===56)sc+=100;else if(np>50)sc+=25;
  p.pieces[k]=np;
  R.captures(st,pi,k).forEach(([oi,ok])=>sc+=80+st.players[oi].pieces[ok]);
  if(level==='hard'){sc-=R.danger(st,pi,np)*(30+np*.4);sc+=R.danger(st,pi,pos)*(25+Math.max(pos,0)*.3);if(np<=50&&R.isSafe(p.color,np))sc+=12}
  p.pieces[k]=pos;if(sc>best){best=sc;bk=k}});return bk}};})();
