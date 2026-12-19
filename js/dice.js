(function(){const C=window.CCN;const F={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
let el;
C.Dice={roll(){return 1+Math.floor(Math.random()*6)},
 show(v){el=el||document.getElementById('dice');el.innerHTML='';for(let i=0;i<9;i++){const s=document.createElement('i');if(v&&F[v].includes(i))s.className='on';el.appendChild(s)}},
 animate(v){el=el||document.getElementById('dice');el.classList.add('rolling');let n=0;
  return new Promise(r=>{const t=setInterval(()=>{C.Dice.show(1+Math.floor(Math.random()*6));if(++n>=8){clearInterval(t);el.classList.remove('rolling');C.Dice.show(v);r()}},80)})}};})();
