/* Yön Ustası: north, south, east, west öğreten oyun. Dört bölüm: yönü bul, hazineye git, nerede söyle, Türkiye haritası.
   Yanlışta can gitmez: ipucu gösterilir, çocuk aynı adımı yeniden dener. Yalnızca ilk denemede bilinen adım sayılır.
   G (kaydedilebilir): lv 1 kolay (pusula açık) | 2 usta (pusula yok), card tanıtım kartı, T görevler, i, st adım, x0/y0 önceki yer, bad yanlış yön, miss, y, x, end */
function Compass(h){
const DIR={north:[0,-1,'kuzey','#2f7fe0'],east:[1,0,'doğu','#e09a00'],south:[0,1,'güney','#e0522a'],west:[-1,0,'batı','#7a4fc4']},K=Object.keys(DIR);
const HINT={north:'North yukarıda. Kuzey Kutbu haritanın tepesinde, orası karlı.',south:'South aşağıda. South da Sıcak da S ile başlar.',east:'East sağda. Haritada soldan sağa WE yazar: W solda, E sağda.',west:'West solda. Haritada soldan sağa WE yazar: W solda, E sağda.'};
const shuf=h.shuf,pickD=()=>shuf(K)[0],opp=d=>K[(K.indexOf(d)+2)%4];
const THING=[['tent','çadır','tent'],['castle','kale','castle'],['tree','ağaç',''],['bike','bisiklet','bicycle'],['ball','top','soccer-ball'],['penguin','penguen','penguin']];
/* boylam, enlem, yön, karışabilecek yön şık olmaz */
const CITY=[['Samsun',36.3,41.3,'north'],['Sinop',35.1,42,'north'],['Trabzon',39.7,41,'north','east'],['Antalya',30.7,36.9,'south','west'],['Mersin',34.6,36.8,'south','middle'],['Adana',35.3,37,'south','east'],['Van',43.4,38.5,'east','south'],['Ağrı',43,39.7,'east','north'],['İzmir',27.1,38.4,'west'],['Aydın',27.8,37.8,'west','south'],['Ankara',32.9,39.9,'middle','north'],['Kırşehir',34.2,39.1,'middle']];
const OUT=[[26.1,40.6],[26.6,41.9],[28,42],[28.1,41.6],[29.1,41.2],[31.4,41.3],[32.3,41.7],[33.6,42],[35.1,42.1],[36,41.7],[36.6,41.3],[38.4,40.95],[40.3,41.1],[41.5,41.5],[42.6,41.5],[43.5,41.1],[43.7,40.1],[44.8,39.7],[44.4,38.9],[44.5,37.8],[44.6,37.1],[42.4,37.1],[40.7,37.05],[38.8,36.7],[37,36.7],[36.6,35.9],[36,36],[36.2,36.6],[35.5,36.6],[34.6,36.75],[33.7,36.15],[32.6,36],[31.6,36.7],[30.6,36.85],[30.4,36.2],[29.3,36.2],[28.2,36.7],[27.3,37],[27.1,37.7],[26.3,38.3],[26.8,39],[26.1,39.5],[27.3,40.35],[29,40.45],[29,40.95],[27.5,40.95],[26.3,40.2]];
const mx=l=>(l-25.4)*20+4,my=l=>(42.8-l)*27+6;
/* görevler */
function make(lv,weak){
  const T=[];
  /* 1: tek yön. Daha önce yanıldığı yönler iki kez gelir */
  [...shuf(K),...shuf([...weak,...shuf(K)]).slice(0,2)].forEach((d,i,a)=>{if(d===a[i-1])d=opp(d);T.push({t:'go',path:[d],n:[1],s:[2,2]})});
  /* 2: hazine. Yol ızgaradan çıkmaz, aynı eksende geri dönmez */
  for(let r=0;r<3;r++){const legs=lv+1,s=[2,2],p=[],n=[];let c=[...s];for(let i=0;i<legs;i++){const o=shuf(K).find(d=>(!i||K.indexOf(d)%2!==K.indexOf(p[i-1])%2)&&c[0]+DIR[d][0]>=0&&c[0]+DIR[d][0]<5&&c[1]+DIR[d][1]>=0&&c[1]+DIR[d][1]<5&&!(i>1&&d===opp(p[i-2])));if(!o)break;
      let m=0;const mx=1+Math.floor(Math.random()*2);while(m<mx){const z=[c[0]+DIR[o][0],c[1]+DIR[o][1]];if(z[0]<0||z[0]>4||z[1]<0||z[1]>4)break;c=z;m++}p.push(o);n.push(m)}
    T.push({t:'hunt',path:p.flatMap((d,i)=>Array(n[i]).fill(d)),legs:p.map((d,i)=>[d,n[i]]),s,g:c})}
  /* 3: yönü İngilizce söyle */
  shuf(K).slice(0,3).forEach((d,i)=>T.push({t:'say',d,o:shuf(K),th:shuf(THING.map((_,j)=>j))[i]}));
  /* 4: Türkiye haritası */
  const seen={};shuf(CITY).filter(c=>!seen[c[3]]&&(seen[c[3]]=1)).slice(0,3).forEach(c=>T.push({t:'city',c:c[0],d:c[3],o:shuf([...K,'middle'].filter(x=>x!==c[4]))}));
  return T}
const start=(lv,weak,intro)=>{const T=make(lv,weak);return{lv,card:intro?0:-1,T,i:0,st:0,pos:T[0].s||null,bad:'',miss:0,ok:0,y:[],x:[],end:0}};
const task=G=>G.T[G.i];
/* ---------- çizim ---------- */
const letters=(x,y,s,full)=>`<g transform="translate(${x} ${y}) scale(${s})" font-family="Baloo 2,sans-serif" font-weight="800" text-anchor="middle"><circle r="40" fill="#fff" stroke="#2a1a3e" stroke-width="4"/><path d="M0-30L9 0H-9Z" fill="#e8372c"/><path d="M0 30L9 0H-9Z" fill="#b9c4da"/><circle r="5" fill="#2a1a3e"/>${[['N','north',0,-48,0],['E','east',55,8,30],['S','south',0,68,0],['W','west',-56,8,-30]].map(([l,w,a,b])=>`<text x="${a}" y="${b}" font-size="${full?24:28}" fill="${DIR[w][3]}">${l}</text>`).join('')}</g>`;
const word=(d,x,y)=>`<g><rect x="${x-39}" y="${y-17}" width="78" height="32" rx="16" fill="${DIR[d][3]}"/><text x="${x}" y="${y+6}" font-family="Baloo 2,sans-serif" font-weight="800" font-size="20" fill="#fff" text-anchor="middle">${d}</text></g>`;
const tree='<path d="M27 40h10v18H27z" fill="#7a4526"/><circle cx="32" cy="26" r="21" fill="#2f9341"/><circle cx="24" cy="21" r="8" fill="#57bd62"/>';
const chest='<path d="M8 28Q8 12 24 12h16q16 0 16 16z" fill="#a85f2c"/><path d="M6 28h52v26H6z" fill="#8a4b26"/><path d="M16 14v40M48 14v40" stroke="#ffc21a" stroke-width="5"/><rect x="26" y="24" width="12" height="13" rx="3" fill="#ffc21a"/><path d="M10 27q22-14 44 0" stroke="#ffe25a" stroke-width="6" fill="none"/>';
/* harita: üst karlı, alt sıcak kumsal, sağ gün doğumu, sol gün batımı. Renkler yönü hatırlatır */
const cx=x=>40+x*64,cy=y=>40+y*64;
function board(G,show){const T=task(G),pos=G.pos,from=G.from||pos;
  return`<svg class="cmap" viewBox="0 0 400 400" role="img" aria-label="Harita"><defs><linearGradient id="cgV" x2="0" y2="1"><stop stop-color="#e9f6ff"/><stop offset=".3" stop-color="#8fd08a"/><stop offset=".7" stop-color="#8fd08a"/><stop offset="1" stop-color="#ffd98a"/></linearGradient><linearGradient id="cgH"><stop stop-color="#7a4fc4" stop-opacity=".55"/><stop offset=".25" stop-color="#7a4fc4" stop-opacity="0"/><stop offset=".75" stop-color="#ffb300" stop-opacity="0"/><stop offset="1" stop-color="#ffb300" stop-opacity=".6"/></linearGradient></defs>
<rect width="400" height="400" rx="26" fill="url(#cgV)"/><rect width="400" height="400" rx="26" fill="url(#cgH)"/>
<g transform="translate(32 32)">${[0,1,2,3,4].flatMap(y=>[0,1,2,3,4].map(x=>`<rect x="${11+x*64}" y="${11+y*64}" width="58" height="58" rx="14" fill="#fff" opacity="${(x+y)%2?.35:.5}"/>`)).join('')}
${T.t==='hunt'?`<svg x="${cx(T.g[0])-27}" y="${cy(T.g[1])-27}" width="54" height="54" viewBox="0 0 64 64">${chest}</svg>`:''}
${T.t==='say'?(()=>{const[a,b]=DIR[T.d],t=THING[T.th];return`<svg x="${cx(2+a*2)-29}" y="${cy(2+b*2)-29}" width="58" height="58" viewBox="${t[2]?`0 0 ${ART[t[2]][0]} ${ART[t[2]][0]}`:'0 0 64 64'}">${t[2]?ART[t[2]][1]:tree}</svg><path d="M${cx(2+a*.65)} ${cy(2+b*.65)}L${cx(2+a*1.3)} ${cy(2+b*1.3)}" stroke="#2a1a3e" stroke-width="7" stroke-dasharray="1 13" stroke-linecap="round"/>`})():''}
<g class="cbird" style="--fx:${(from[0]-pos[0])*64}px;--fy:${(from[1]-pos[1])*64}px"><svg x="${cx(pos[0])-32}" y="${cy(pos[1])-36}" width="64" height="70" viewBox="40 -20 300 450">${h.parrot()}</svg></g></g>
${show?word('north',200,19)+word('south',200,384)+`<g transform="rotate(-90 18 200)">${word('west',18,200)}</g><g transform="rotate(90 382 200)">${word('east',382,200)}</g>`:''}</svg>`}
function turkey(G){const T=task(G),c=CITY.find(x=>x[0]===T.c),x=mx(c[1]),y=my(c[2]);
  return`<svg class="cmap wide" viewBox="0 0 400 216" role="img" aria-label="Türkiye haritasında ${T.c}"><rect width="400" height="216" rx="20" fill="#8fdcff"/><path d="M${OUT.map(p=>mx(p[0]).toFixed(0)+' '+my(p[1]).toFixed(0)).join('L')}Z" fill="#ffe9a8" stroke="#c98a00" stroke-width="3" stroke-linejoin="round"/>
<path d="M${x} ${y}C${x-22} ${y-24} ${x-12} ${y-42} ${x} ${y-42}S${x+22} ${y-24} ${x} ${y}Z" fill="#e8372c" stroke="#fff" stroke-width="2"/><circle cx="${x}" cy="${y-27}" r="6" fill="#fff"/><text x="${Math.max(44,Math.min(356,x))}" y="${y+20}" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="19" fill="#2a1a3e" stroke="#ffe9a8" stroke-width="4" paint-order="stroke">${T.c}</text></svg>`}
const CARDS=[
 ['North ve South',`<svg class="cmap" viewBox="0 0 400 300"><rect width="400" height="300" rx="26" fill="#8fd08a"/><path d="M0 26Q0 0 26 0H374Q400 0 400 26V96Q300 126 200 96T0 96Z" fill="#f4faff"/><path d="M0 214Q100 184 200 214T400 214V274Q400 300 374 300H26Q0 300 0 274Z" fill="#ffd98a"/><circle cx="330" cy="256" r="24" fill="#ff9d2e"/>PENG<path d="M200 170V116M200 130V184" stroke="#2a1a3e" stroke-width="8"/><path d="M200 100l16 22h-32zM200 200l16-22h-32z" fill="#2a1a3e"/>N1S1</svg>`,'<b>North</b> kuzey, haritada <b>yukarı</b>. Kuzey Kutbu tepede, orası karlı.<br><b>South</b> güney, haritada <b>aşağı</b>. <b>S</b>outh, <b>S</b>ıcak: ikisi de S ile başlar.'],
 ['West ve East: WE hilesi',`<svg class="cmap" viewBox="0 0 400 300"><rect width="400" height="300" rx="26" fill="#bfe6ff"/><rect width="150" height="300" rx="26" fill="#c9b3ff"/><rect x="250" width="150" height="300" rx="26" fill="#ffe08a"/><path d="M0 230Q100 200 200 230T400 230V274Q400 300 374 300H26Q0 300 0 274Z" fill="#6fc36a"/><g font-family="Baloo 2,sans-serif" font-weight="800" font-size="150" text-anchor="middle"><text x="110" y="160" fill="#7a4fc4">W</text><text x="290" y="160" fill="#d98a00">E</text></g>W1E1</svg>`,'İngilizcede <b>WE</b> “biz” demek. Haritaya soldan sağa <b>WE</b> yaz.<br><b>W</b> solda: <b>West</b>, batı. <b>E</b> sağda: <b>East</b>, doğu. Güneş doğudan doğar.']];
const card=n=>CARDS[n][1].replace('PENG',()=>`<svg x="44" y="14" width="72" height="72" viewBox="0 0 32 32">${ART.penguin[1]}</svg>`).replace('N1S1',word('north',200,54)+word('south',200,250)).replace('W1E1',word('west',110,250)+word('east',290,250));
const en=l=>l.map(([d,n],i)=>`${i?i===l.length-1&&l.length>2?'and then ':'then ':'Go '}${n} step${n>1?'s':''} ${d}`).join(', ')+'.';
const speech=G=>{const T=task(G);return T.t==='go'?`Go ${T.path[0]}!`:T.t==='hunt'?en(T.legs):T.t==='say'?`Where is the ${THING[T.th][0]}?`:`Where is ${T.c}?`};
const pad=G=>`<div class="cpad">${K.map(d=>`<button class="c-${d} ${G.bad===d?'no':''}" data-a="yn" data-x="${d}" aria-label="${{north:'yukarı',south:'aşağı',east:'sağ',west:'sol'}[d]} ok" ${G.ok?'disabled':''}><svg viewBox="0 0 24 24" aria-hidden="true"><path transform="rotate(${K.indexOf(d)*90} 12 12)" d="M12 3l8 9h-5v9H9v-9H4z" fill="currentColor"/></svg></button>`).join('')}</div>`;
const PART={go:'1. bölüm: Yönü bul',hunt:'2. bölüm: Hazineye git',say:'3. bölüm: Nerede?',city:'4. bölüm: Türkiye haritası'};
function view(G){
  if(G.card>=0)return`<h1 tabindex="-1" style="font-size:clamp(26px,6vw,36px);margin-bottom:14px">${CARDS[G.card][0]}</h1>${card(G.card)}<p class="big1" style="margin:16px 0">${CARDS[G.card][2]}</p><div class="act"><button data-a="home">Çık</button><button class="go" data-a="yn" data-x="card">${G.card?'Anladım, oynayalım':'Devam'}</button></div>`;
  const T=task(G),help=G.lv===1||G.miss>0,first=G.lv===1&&T.t==='go'&&G.i<2,need=T.t==='go'||T.t==='hunt'?T.path[G.st]:T.d;
  let hint='';if(G.miss&&!G.ok)hint=`<div class="fb no" role="status"><strong>Bu değil, tekrar dene.</strong><p>${HINT[need]||'Middle orta demek. Şehir haritanın ortasında.'}</p></div>`;
  if(G.ok)hint=`<div class="fb ok" role="status"><strong>${G.miss?'Şimdi oldu.':'Great!'}</strong><p>${T.t==='city'?`${T.c} is in the ${T.d} of Türkiye.`:T.t==='say'?`The ${THING[T.th][0]} is in the ${T.d}. (${THING[T.th][1]}, ${DIR[T.d][2]})`:T.t==='hunt'?'Hazineyi buldun!':`${T.path[0]} = ${DIR[T.path[0]][2]}`}</p></div>`;
  /* hazinede hangi adımda olduğunu gösterir */
  let k=G.st;const q=T.t==='hunt'?T.legs.map(([d,n],i)=>{const z=Math.min(n,Math.max(0,k));k-=n;return`<span class="${z===n?'dn':''}">${i?'then ':'Go '}<b>${n} step${n>1?'s':''} ${d}</b></span>`}).join(' '):h.esc(speech(G));
  return`<h1 class="mute" tabindex="-1" style="font-size:18px">Yön Ustası${G.lv>1?', usta seviye':''}. ${PART[T.t]}</h1><div class="row" style="margin-top:8px"><div class="bar"><i style="width:${(G.i+(G.ok?1:0))/G.T.length*100}%"></i></div></div>
<div class="cq"><button data-a="say" data-x="${h.esc(speech(G))}">${h.spk}<span lang="en">${q}</span></button></div>
<div class="cbox"><div>${T.t==='city'?turkey(G):board(G,first||G.miss>1)}</div><div class="cside">${help&&!first?`<svg class="crose" viewBox="-70 -76 140 156" role="img" aria-label="Pusula: N yukarı, E sağ, S aşağı, W sol">${letters(0,0,1)}</svg>`:''}
${T.t==='go'||T.t==='hunt'?pad(G):`<p class="csay" lang="en">It’s in the ____${T.t==='city'?' of Türkiye':''}.</p><div class="copt">${T.o.map(d=>`<button data-a="yn" data-x="${d}" lang="en" class="${G.ok&&d===T.d?'ok':G.bad===d?'no':''}" ${G.ok?'disabled':''}>${d}</button>`).join('')}</div>`}</div></div>
${hint}<div class="act"><button data-a="home">Çık</button>${G.ok?`<button class="go" data-a="yn" data-x="next">Devam</button>`:''}</div>`}
/* true dönerse ekran yenilenir, 'end' dönerse sonuç kaydedilir */
function act(G,x){
  if(x==='card'){G.card=G.card?-1:1;if(G.card<0)h.say(speech(G));return true}
  if(x==='next'){if(!G.ok)return;G.i++;G.st=G.miss=G.ok=0;G.bad='';G.from=null;if(G.i>=G.T.length){G.end=1;return'end'}G.pos=task(G).s||[2,2];h.say(speech(G));return true}
  if(G.ok||G.card>=0)return;const T=task(G),move=T.t==='go'||T.t==='hunt',need=move?T.path[G.st]:T.d;G.from=null;
  if(x!==need){if(move&&!K.includes(x))return;if(!G.miss)G.x.push(T.t==='city'?'u2g:city:'+T.c:'u2g:dgo:'+need);G.miss++;G.bad=x;h.say(need==='middle'?'in the middle':need);return true}
  G.bad='';if(move){G.from=G.pos;G.pos=[G.pos[0]+DIR[x][0],G.pos[1]+DIR[x][1]];G.st++;if(G.st<T.path.length)return true}
  G.ok=1;if(!G.miss)G.y.push(T.t==='city'?'u2g:city:'+T.c:T.t==='say'?'u2g:map:'+T.d:'u2g:dgo:'+x);h.say(T.t==='city'?`It’s in the ${T.d} of Türkiye.`:T.t==='say'?`It’s in the ${T.d}.`:T.t==='hunt'?'Great!':x);return true}
return{start,view,act,speech}}
