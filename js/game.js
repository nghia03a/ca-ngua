// Quản lý trạng thái và luồng lượt chơi.
(function(){const C=window.CCN,R=C.Rules;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
class Game{
 constructor(ui){this.ui=ui;this.state=null;this.busy=false;this.paused=false;this.gen=0}
 start(cfg){this.load(C.Player.create(cfg))}
 load(st){this.gen++;this.state=st;this.busy=false;this.paused=false;C.Board.reset();this.ui.reset();C.Storage.save(st);this.flow()}
 stop(){this.gen++;this.busy=false}
 async tick(ms,g){await sleep(ms);while(this.paused&&g===this.gen)await sleep(100);return g===this.gen}
 log(t){this.state.log.unshift(t);this.state.log.length=Math.min(this.state.log.length,40);this.ui.log(this.state.log)}
 cur(){return this.state.players[this.state.turn]}
 hints(){const s=this.state;return s.phase==='move'?R.legal(this.cur(),s.dice):[]}
 canRoll(){const s=this.state;return !!s&&s.phase==='roll'&&!this.busy&&!this.paused&&!this.cur().ai}
 async flow(){const g=this.gen,s=this.state,p=this.cur();this.ui.render(s,this.hints());
  if(s.phase==='roll'&&p.ai){if(!await this.tick(700,g))return;this.roll(true)}
  else if(s.phase==='move'){const m=R.legal(p,s.dice);
   if(p.ai){if(!await this.tick(700,g))return;this.move(C.AI.pick(s,m,p.ai),true)}
   else if(m.length===1||m.every(k=>p.pieces[k]===-1)){if(!await this.tick(450,g))return;this.move(m[0],true)}}}
 async roll(fromAI){const s=this.state,p=this.cur(),g=this.gen;
  if(this.busy||this.paused||s.phase!=='roll'||(p.ai&&!fromAI))return;
  this.busy=true;s.phase='busy';this.ui.render(s,[]);C.Sound.play('dice');
  const v=C.Dice.roll();await C.Dice.animate(v);if(g!==this.gen)return;
  s.dice=v;this.log(`${p.name} tung được ${v}`);const m=R.legal(p,v);
  if(!m.length){this.log(`${p.name} không có nước đi`);this.ui.toast('Không có nước đi hợp lệ');this.ui.render(s,[]);
   if(!await this.tick(1000,g))return;this.busy=false;return this.endTurn(v===6)}
  s.phase='move';this.busy=false;C.Storage.save(s);this.flow()}
 async move(k,fromAuto){const s=this.state,p=this.cur(),d=s.dice,g=this.gen;
  if(this.busy||this.paused||s.phase!=='move'||!R.legal(p,d).includes(k)||(p.ai&&!fromAuto))return;
  this.busy=true;s.phase='busy';this.ui.render(s,[]);
  if(p.pieces[k]===-1){p.pieces[k]=0;C.Sound.play('move');this.ui.render(s,[]);await sleep(350)}
  else for(let i=0;i<d;i++){p.pieces[k]++;C.Sound.play('step');this.ui.render(s,[]);if(!await this.tick(170,g))return}
  if(g!==this.gen)return;
  const caps=R.captures(s,s.turn,k);
  caps.forEach(([oi,ok])=>{const o=s.players[oi];o.pieces[ok]=-1;this.log(`${p.name} đá quân ${o.name}!`)});
  if(caps.length){C.Sound.play('capture');this.ui.render(s,[]);await sleep(400)}
  if(p.pieces[k]===56){p.done++;C.Sound.play('home');this.log(`${p.name} đưa 1 quân về đích (${p.done}/4)`)}
  if(g!==this.gen)return;
  if(p.done===4){s.phase='over';s.winner=s.turn;C.Storage.clear();this.busy=false;this.ui.render(s,[]);C.Sound.play('win');this.ui.win(p);return}
  this.busy=false;this.endTurn(d===6)}
 endTurn(extra){const s=this.state;if(extra)this.log(`${this.cur().name} được thêm lượt`);else s.turn=(s.turn+1)%s.players.length;
  s.phase='roll';s.dice=null;C.Storage.save(s);this.flow()}
 pause(){this.paused=true}
 resume(){this.paused=false}}
C.Game=Game;})();
