(function(){const C=window.CCN;
C.Player={NAMES:{red:'Đỏ',green:'Xanh lá',yellow:'Vàng',blue:'Xanh dương'},
 create(cfg){const order=C.Rules.COLORS;
  const players=cfg.players.map(p=>({name:p.name,color:p.color,ai:p.ai?cfg.level:null,pieces:[-1,-1,-1,-1],done:0}));
  players.sort((a,b)=>order.indexOf(a.color)-order.indexOf(b.color));
  return{cfg,players,turn:0,dice:null,phase:'roll',log:[],winner:null}}};})();
