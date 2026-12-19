(function(){const C=window.CCN,R=C.Rules;let el,pcs={},cls={};
const YARD={red:[0,0],green:[0,9],yellow:[9,9],blue:[9,0]},DIR={red:[-1,0],green:[0,-1],yellow:[1,0],blue:[0,1]};
const SLOT=[[1.5,1.5],[1.5,3.5],[3.5,1.5],[3.5,3.5]];
function build(){el=document.getElementById('board');el.innerHTML='';pcs={};cls={};
 R.PATH.forEach(([r,c],i)=>{cls[r+','+c]='tr'+(R.SAFE.has(i)?' sf':'')});
 R.COLORS.forEach(col=>{for(let i=0;i<5;i++){const[r,c]=R.HOME[col](i);cls[r+','+c]='hc '+col}
  const[r,c]=R.PATH[R.START[col]];cls[r+','+c]='tr st '+col});
 for(let r=0;r<15;r++)for(let c=0;c<15;c++){const d=document.createElement('div');let k=cls[r+','+c];
  if(!k){const col=R.COLORS.find(x=>r>=YARD[x][0]&&r<YARD[x][0]+6&&c>=YARD[x][1]&&c<YARD[x][1]+6);k=col?'yd '+col:'none'}
  d.className='cell '+k;if(k.includes('sf')&&!k.includes('st'))d.textContent='★';el.appendChild(d)}
 R.COLORS.forEach(col=>SLOT.forEach(([y,x])=>{const s=document.createElement('div');s.className='slot';s.style.left=(YARD[col][1]+x)/15*100+'%';s.style.top=(YARD[col][0]+y)/15*100+'%';el.appendChild(s)}));
 const ct=document.createElement('div');ct.className='center-tri';el.appendChild(ct)}
function render(st,hints,onClick){if(!el||!el.firstChild)build();
 const groups={};
 st.players.forEach((p,pi)=>p.pieces.forEach((pos,k)=>{if(pos>=0&&pos<56){const key=R.cell(p.color,pos).join();(groups[key]=groups[key]||[]).push(pi+'-'+k)}}));
 st.players.forEach((p,pi)=>p.pieces.forEach((pos,k)=>{const id=pi+'-'+k;let e=pcs[id];
  if(!e){e=pcs[id]=document.createElement('div');e.className='piece '+p.color;e.innerHTML='<span>♞</span>';el.appendChild(e)}
  let x,y,small=false;
  if(pos===-1){const o=YARD[p.color],s=SLOT[k];x=o[1]+s[1];y=o[0]+s[0]}
  else if(pos===56){const d=DIR[p.color];x=7.5+d[0]*.7+(k-1.5)*.22*Math.abs(d[1]);y=7.5+d[1]*.7+(k-1.5)*.22*Math.abs(d[0]);small=true}
  else{const[r,c]=R.cell(p.color,pos),g=groups[r+','+c],n=g.length,i=g.indexOf(id);x=c+.5;y=r+.5;
   if(n>1){small=true;const a=i/n*Math.PI*2;x+=Math.cos(a)*.22;y+=Math.sin(a)*.22}}
  e.style.left=x/15*100+'%';e.style.top=y/15*100+'%';e.classList.toggle('small',small);
  const can=pi===st.turn&&hints.includes(k)&&!p.ai;e.classList.toggle('can',can);
  e.onclick=can?()=>onClick(k):null}))}
C.Board={render,reset(){el=null}};})();
