/* Yapboz: resim 12 parçayla kapalıdır. Çocuk bir parça seçer, sorusunu bilirse parça açılır. İstediği an resmi tahmin edebilir:
   erken ve doğru tahmin, kapalı her parça için 1 altın kazandırır. Biten resimler albümde toplanır.
   G (kaydedilebilir): u konu, sc sahne kimliği, open açılan parçalar, cur seçili parça, q soru, g cevap, y, x, b bonus, gs tahmin, go şıklar, end */
function Puzzle(h){
const A=(id,x,y,s)=>PIC.art(id,x,y,s);
/* ortam, papağanın eşyaları, resmin İngilizcesi, Türkçesi, ortama eklenen çizimler */
const SC=[
['pirate','ship',{h:'pirate',a:'chest'},'a pirate parrot on a ship','gemide korsan papağan'],
['snowy','snow',{h:'party',n:'scarf',c:'blue'},'a blue parrot on a snowy mountain','karlı dağda mavi papağan',A('penguin',300,250,84)],
['diver','sea',{e:'ski',c:'mint'},'a parrot under the sea','denizin altında papağan',A('snail',24,250,70)],
['chef','candy',{h:'chef',a:'ice',c:'pink'},'a pink chef in candy land','şeker diyarında pembe aşçı',A('birthday-cake',300,40,90)],
['astro','space',{h:'astro',w:'jet'},'an astronaut in space','uzayda astronot',A('globe-showing-europe-africa',20,30,96)],
['king','palace',{h:'king',w:'royal',c:'purple'},'a king in a golden palace','altın sarayda kral'],
['player','stad',{n:'medal',c:'green'},'a football player in a stadium','stadyumda futbolcu',A('soccer-ball',310,246,76)],
['wizard','castle',{h:'wizard',a:'wand',c:'nightc'},'a wizard in a castle','kalede büyücü'],
['hero','city',{w:'cape',e:'visor'},'a hero in the city at night','gece şehirde kahraman'],
['dinos','dino',{h:'cowboy',c:'lava'},'a cowboy in dinosaur valley','dinozor vadisinde kovboy',A('elephant',300,240,90)],
['singer','jungle',{e:'starg',a:'mic',c:'snowy'},'a white singer in the jungle','ormanda beyaz şarkıcı',A('guitar',18,40,96)],
['beach','beach',{e:'sun',a:'ice',c:'rainbow'},'a rainbow parrot on the beach','kumsalda gökkuşağı papağan',A('umbrella',290,120,110)],
['dragon','skyp',{w:'dragon',a:'drag2',c:'goldc'},'a gold parrot in a sky castle','gökyüzü kalesinde altın papağan'],
['cave','crystal',{h:'tiara',w:'butter',c:'galaxy'},'a princess in a crystal cave','kristal mağarada prenses']];
const get=id=>SC.find(s=>s[0]===id),W=140,H=107.5;
const art=s=>`${h.item(s[1]).art}${s[5]||''}${h.branch}${h.parrot({b:s[1],...s[2]})}<path d="M128 332v22M142 332v24M172 333v22M186 332v22" stroke="#2a1a3e" stroke-width="9" stroke-linecap="round"/>`;
const thumb=s=>`<svg viewBox="0 0 420 430" aria-hidden="true">${art(s)}</svg>`;
/* parça kenarı: iki komşu aynı çıkıntıyı paylaşır, dış kenarlar düzdür */
const dir=(a,b)=>(a*7+b*5)%3===1?-1:1;
function edge(x1,y1,x2,y2,d){if(!d)return`L${x2} ${y2}`;const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),u=[dx/L,dy/L],n=[-u[1]*d,u[0]*d],p=(t,o)=>`${(x1+dx*t+n[0]*o).toFixed(1)} ${(y1+dy*t+n[1]*o).toFixed(1)}`;
 return`L${p(.38,0)}C${p(.45,-2)} ${p(.3,24)} ${p(.5,24)}C${p(.7,24)} ${p(.55,-2)} ${p(.62,0)}L${x2} ${y2}`}
const piece=i=>{const c=i%3,r=i/3|0,x=c*W,y=r*H,X=x+W,Y=y+H,hz=(c,r)=>r===0||r===4?0:dir(c,r),vt=(c,r)=>c===0||c===3?0:dir(c+3,r);
 return`M${x} ${y}${edge(x,y,X,y,hz(c,r))}${edge(X,y,X,Y,vt(c+1,r))}${edge(X,Y,x,Y,-hz(c,r+1))}${edge(x,Y,x,y,-vt(c,r))}Z`};
const FILL=['#1f6fe0','#e8372c','#12a37f','#ff8a1e','#8c5be8'];
const start=(u,done)=>{const left=SC.filter(s=>!done.includes(s[0])),s=(left.length?left:h.shuf(SC))[0];
 return{u,sc:s[0],open:[],cur:-1,q:null,g:null,y:[],x:[],b:0,gs:null,go:h.shuf([s,...h.shuf(SC.filter(x=>x!==s)).slice(0,3)]).map(x=>x[0]),ask:0,end:0}};
const board=G=>{const s=get(G.sc),just=G.g!==null&&G.g===G.q?.a?G.cur:-1;
 return`<div class="pzb"><svg viewBox="0 0 420 430" role="img" aria-label="${G.open.length} parçası açık resim">${art(s)}${[...Array(12)].map((_,i)=>{const o=G.open.includes(i);if(o&&i!==just)return'';return`<g class="${o?'pzo':G.cur===i?'pzs':''}" style="transform-origin:${(i%3+.5)*W}px ${((i/3|0)+.5)*H}px"><path d="${piece(i)}" fill="${FILL[(i%3+(i/3|0)*2)%5]}" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><text x="${(i%3+.5)*W}" y="${((i/3|0)+.5)*H+16}" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="46" fill="#fff">${G.cur===i?'?':i+1}</text></g>`}).join('')}</svg>
${[...Array(12)].map((_,i)=>`<button data-a="pz" data-x="${i}" style="left:${i%3*33.33}%;top:${(i/3|0)*25}%" aria-label="${i+1}. parça${G.open.includes(i)?', açık':''}" ${G.open.includes(i)||G.cur>=0||G.ask?'disabled':''}></button>`).join('')}</div>`};
function view(G){const q=G.q,done=G.g!==null,ok=done&&G.g===q?.a,left=12-G.open.length;let b;
 if(G.ask)b=`<div class="ask" lang="en">What is in the picture?</div><div class="opts">${G.go.map(id=>`<button data-a="pz" data-x="g${id}" lang="en">${get(id)[3]}</button>`).join('')}</div><p class="mute" style="margin-top:12px">Tek tahmin hakkın var. Doğruysa ${left} altın kazanırsın.</p><div class="act"><button data-a="pz" data-x="back">Vazgeç</button></div>`;
 else if(G.cur<0)b=`${G.gs?`<div class="fb ${G.b?'ok':'no'}" role="status"><strong>${G.b?`Doğru tahmin! +${G.b} altın`:'Bu değil.'}</strong><p>${G.b?`${get(G.sc)[3]} = ${get(G.sc)[4]}`:'Parçaları açmaya devam et, resmin tamamını gör.'}</p></div>`:''}<div class="ask" style="margin-top:14px">${G.open.length?'Sıradaki parçayı seç.':'Resmin arkasında ne var? Bir parçaya dokun, soruyu bil, parça açılsın.'}</div><div class="act"><button data-a="home">Çık</button>${G.gs||!G.open.length?'':`<button class="go" data-a="pz" data-x="ask">Resmi tahmin et: +${left} altın</button>`}</div>`;
 else b=`<div class="ask">${h.esc(q.q)}</div><div class="opts">${q.o.map((o,j)=>`<button data-a="pz" data-x="a${j}" ${done?'disabled':''} class="${done?o===q.a?'ok':o===G.g?'no':'':''}"><span>${'ABCD'[j]}</span>${h.esc(o)}</button>`).join('')}</div>${done?`<div class="fb ${ok?'ok':'no'}" role="status"><strong>${ok?'Great! Parça açıldı.':'Bu değil, parça kapalı kaldı.'}</strong>${ok?'':`<p>Doğrusu: <b lang="en">${h.esc(q.a)}</b></p>`}<p>${h.esc(q.w)}</p></div>`:''}<div class="act"><button data-a="home">Çık</button>${done?`<button class="go" data-a="pz" data-x="next">${left?'Devam':'Resmi gör'}</button>`:''}</div>`;
 return`<h1 class="mute" tabindex="-1" style="font-size:18px">Yapboz, ${G.open.length} / 12 parça</h1><div class="pzg">${board(G)}<div class="pzq">${b}</div></div>`}
/* true: ekranı yenile, 'end': kaydet */
function act(G,x,newQ){if(G.end)return;
 if(x==='ask'){if(G.cur>=0||G.gs||!G.open.length)return;G.ask=1;return true}
 if(x==='back'){G.ask=0;return true}
 if(x==='next'){if(G.g===null)return;G.cur=-1;G.q=G.g=null;if(G.open.length===12){G.end=1;return'end'}return true}
 if(x[0]==='g'){if(!G.ask||G.gs)return;G.gs=x.slice(1);G.ask=0;if(G.gs===G.sc){G.b=12-G.open.length;h.say(get(G.sc)[3])}return true}
 if(x[0]==='a'){if(!G.q||G.g!==null)return;G.g=G.q.o[+x.slice(1)];const ok=G.g===G.q.a;(ok?G.y:G.x).push(G.q.id);if(ok)G.open.push(G.cur);if(!/[çğıöşüİ]/.test(G.q.a))h.say(G.q.a);return true}
 if(G.cur>=0||G.ask||G.open.includes(+x))return;G.cur=+x;G.q=newQ([...G.y,...G.x]);G.g=null;return true}
return{SC,get,thumb,art,start,view,act}}
