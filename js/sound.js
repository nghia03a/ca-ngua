(function(){const C=window.CCN;let ctx;
function tone(f,t,d,type,v){if(!C.Sound.on)return;try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();
 const o=ctx.createOscillator(),g=ctx.createGain(),s=ctx.currentTime+t;o.type=type||'sine';o.frequency.value=f;
 g.gain.setValueAtTime(v||.15,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g);g.connect(ctx.destination);o.start(s);o.stop(s+d)}catch(e){}}
const P={dice:()=>[0,.08,.16,.24,.32].forEach(t=>tone(200+Math.random()*300,t,.06,'square',.08)),
 step:()=>tone(520,0,.07,'triangle'),move:()=>tone(440,0,.12,'triangle'),
 capture:()=>{tone(300,0,.12,'sawtooth');tone(150,.1,.25,'sawtooth')},
 home:()=>[523,659,784].forEach((f,i)=>tone(f,i*.1,.2)),
 win:()=>[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,i*.15,.3))};
C.Sound={on:C.Storage.getSound(),play(n){P[n]&&P[n]()},set(v){this.on=v;C.Storage.setSound(v)}};})();
