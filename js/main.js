(function(){const C=window.CCN,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const ov=$('#overlay');let mode=1;
function go(n){$$('.screen').forEach(s=>s.classList.toggle('active',s.id==='s-'+n));if(n==='menu')$('#btn-continue').classList.toggle('hidden',!C.Storage.load())}
function modal(html,btns){ov.innerHTML='<div class="modal">'+html+'<div class="row"></div></div>';const row=ov.querySelector('.row');
 btns.forEach(([t,f,c])=>{const b=document.createElement('button');b.className='btn '+(c||'');b.textContent=t;b.onclick=()=>{ov.classList.add('hidden');f&&f()};row.appendChild(b)});ov.classList.remove('hidden')}
let tt;const ui={
 reset(){$('#log').innerHTML='';$('#msg').textContent='';C.Dice.show(0)},
 log(l){$('#log').innerHTML=l.map(t=>'<li>'+t+'</li>').join('')},
 toast(t){const m=$('#msg');m.textContent=t;clearTimeout(tt);tt=setTimeout(()=>m.textContent='',1800)},
 render(s,h){C.Board.render(s,h,k=>G.move(k));const p=s.players[s.turn];
  $('#players').innerHTML=s.players.map((q,i)=>`<div class="pcard ${q.color}${i===s.turn&&s.phase!=='over'?' on':''}"><b>${q.name}</b>${q.ai?' <em>máy</em>':''}<span>Về đích: ${q.done}/4</span></div>`).join('');
  $('#turn').innerHTML=s.phase==='over'?'Kết thúc':`Lượt của <b class="t-${p.color}">${p.name}</b>`+(s.phase==='move'&&!p.ai?'<br><small>Chọn quân đang sáng</small>':'');
  if(s.dice&&s.phase!=='roll')C.Dice.show(s.dice);
  $('#btn-roll').disabled=!G.canRoll()},
 win(p){const c=Array.from({length:60},(_,i)=>`<i style="left:${Math.random()*100}%;animation-delay:${Math.random()*2}s;background:hsl(${Math.random()*360},90%,60%)"></i>`).join('');
  modal(`<div class="confetti">${c}</div><h2>🏆 ${p.name} chiến thắng!</h2><p>Đã đưa đủ 4 quân về đích.</p>`,[['Chơi lại',()=>G.start(G.state.cfg)],['Về menu',()=>{G.stop();go('menu')}]])}};
const G=new C.Game(ui);

// Cài đặt người chơi
function setupRows(){const ai=mode===1?+($('#ai-count')||{value:1}).value:0,n=mode===1?1+ai:mode,box=$('#setup-rows');
 box.innerHTML='';for(let i=0;i<n;i++){const isAI=mode===1&&i>0,r=document.createElement('div');r.className='prow';
  r.innerHTML=`<input maxlength="14" value="${isAI?'Máy '+i:'Người chơi '+(i+1)}"><select class="col">${C.Rules.COLORS.map((c,j)=>`<option value="${c}"${j===i?' selected':''}>${C.Player.NAMES[c]}</option>`).join('')}</select><select class="typ"><option value="0"${isAI?'':' selected'}>Người</option><option value="1"${isAI?' selected':''}>Máy</option></select>`;box.appendChild(r)}}
function openSetup(m){mode=m;const e=$('#setup-extra');
 e.innerHTML=m===1?'<div class="row">Số máy: <select id="ai-count"><option>1</option><option>2</option><option selected>3</option></select> Độ khó: <select id="level"><option value="easy">Dễ</option><option value="medium" selected>Trung bình</option><option value="hard">Khó</option></select></div>':'<div class="row">Độ khó máy: <select id="level"><option value="easy">Dễ</option><option value="medium" selected>Trung bình</option><option value="hard">Khó</option></select></div>';
 const a=$('#ai-count');if(a)a.onchange=setupRows;setupRows();go('setup')}
function startGame(){const rows=$$('.prow'),cols=rows.map(r=>r.querySelector('.col').value);
 if(new Set(cols).size!==cols.length)return alert('Mỗi người chơi cần một màu khác nhau.');
 if(rows.every(r=>r.querySelector('.typ').value==='1'))return alert('Cần ít nhất một người chơi thật.');
 const cfg={level:$('#level').value,players:rows.map((r,i)=>({name:r.querySelector('input').value.trim()||'Người chơi '+(i+1),color:cols[i],ai:r.querySelector('.typ').value==='1'}))};
 go('game');G.start(cfg)}
// Sự kiện
$$('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
$$('[data-mode]').forEach(b=>b.onclick=()=>openSetup(+b.dataset.mode));
$('#btn-start').onclick=startGame;
$('#btn-roll').onclick=()=>G.roll();
$('#btn-continue').onclick=()=>{const s=C.Storage.load();if(s){go('game');G.load(s)}};
$('#btn-pause').onclick=()=>{G.pause();modal('<h2>Tạm dừng</h2>',[['Tiếp tục',()=>{G.resume();ui.render(G.state,G.hints())}]])};
$('#btn-restart').onclick=()=>{G.pause();modal('<h2>Chơi lại từ đầu?</h2><p>Trận hiện tại sẽ mất.</p>',[['Chơi lại',()=>G.start(G.state.cfg)],['Hủy',()=>{G.resume();ui.render(G.state,G.hints())},'ghost']])};
$('#btn-menu').onclick=()=>{G.pause();modal('<h2>Thoát về menu?</h2><p>Trận đấu được lưu, bạn có thể tiếp tục sau.</p>',[['Thoát',()=>{G.stop();go('menu')}],['Ở lại',()=>{G.resume();ui.render(G.state,G.hints())},'ghost']])};
const snd=$('#opt-sound');snd.checked=C.Sound.on;snd.onchange=()=>{C.Sound.set(snd.checked);$('#btn-snd').textContent=snd.checked?'🔊':'🔇'};
$('#btn-snd').textContent=C.Sound.on?'🔊':'🔇';
$('#btn-snd').onclick=()=>{snd.checked=!snd.checked;snd.onchange()};
go('menu');})();
