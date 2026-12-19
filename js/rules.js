// Luật chơi + đường đi. pos: -1 chuồng, 0..50 đường chung (tính từ ô xuất phát), 51..55 đường về đích, 56 đích.
(function(){const C=window.CCN;
const COLORS=['red','green','yellow','blue'],START={red:0,green:13,yellow:26,blue:39};
const SAFE=new Set([0,13,26,39,8,21,34,47]);
const segs=[[6,1,0,1,5],[5,6,-1,0,6],[0,7,0,1,2],[1,8,1,0,5],[6,9,0,1,6],[7,14,1,0,2],[8,13,0,-1,5],[9,8,1,0,6],[14,7,0,-1,2],[13,6,-1,0,5],[8,5,0,-1,6],[7,0,-1,0,2]];
const PATH=[];segs.forEach(([r,c,dr,dc,n])=>{for(let i=0;i<n;i++)PATH.push([r+dr*i,c+dc*i])});
const HOME={red:i=>[7,1+i],green:i=>[1+i,7],yellow:i=>[7,13-i],blue:i=>[13-i,7]};
const idx=(col,pos)=>(START[col]+pos)%52;
C.Rules={COLORS,START,SAFE,PATH,HOME,idx,
 cell(col,pos){return pos<=50?PATH[idx(col,pos)]:pos<56?HOME[col](pos-51):[7,7]},
 isSafe(col,pos){return pos<=50&&SAFE.has(idx(col,pos))},
 legal(p,d){const r=[];p.pieces.forEach((x,k)=>{if(x===-1?d===6:x+d<=56)r.push(k)});return r},
 captures(st,pi,k){const me=st.players[pi],pos=me.pieces[k];if(pos<0||pos>50)return[];const t=idx(me.color,pos);if(SAFE.has(t))return[];
  const out=[];st.players.forEach((o,oi)=>{if(oi!==pi)o.pieces.forEach((x,ok)=>{if(x>=0&&x<=50&&idx(o.color,x)===t)out.push([oi,ok])})});return out},
 danger(st,pi,pos){if(pos<0||pos>50)return 0;const t=idx(st.players[pi].color,pos);if(SAFE.has(t))return 0;let n=0;
  st.players.forEach((o,oi)=>{if(oi!==pi)o.pieces.forEach(x=>{if(x<0||x>50)return;const d=(t-idx(o.color,x)+52)%52;if(d>=1&&d<=6&&x+d<=50)n++})});return n}};})();
