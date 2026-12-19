(function(){const C=window.CCN=window.CCN||{};const K='ccn_save_v1',S='ccn_sound';
C.Storage={
 save(s){try{localStorage.setItem(K,JSON.stringify(s))}catch(e){}},
 load(){try{const s=JSON.parse(localStorage.getItem(K));return s&&s.players&&s.phase!=='over'?s:null}catch(e){return null}},
 clear(){try{localStorage.removeItem(K)}catch(e){}},
 getSound(){try{return localStorage.getItem(S)!=='0'}catch(e){return true}},
 setSound(v){try{localStorage.setItem(S,v?'1':'0')}catch(e){}}};})();
