/* Parkur oyunu. Papağan koşar, engellerin üstünden zıplar, sonra doğru cevabın yazdığı platforma atlar.
   G (kaydedilebilir durum): u ünite, qs sorular, i sıradaki soru, y/x bilinen ve bilinmeyen sorular, hp can, b toplanan altın, run seri, max en uzun seri, end 'win' | 'out'
   h: app kök eleman, esc, say, svg() papağanın çizimi, live() oyun ekranda mı, done() oyun bitti */
function Parkour(h){
let R=null; /* ekrandaki koşu: kaydedilmez, her açılışta yeniden kurulur */
const SKY=[['#8fd8ff','#dff4ff','#6fc36a','#4aa552','#8a5a32'],['#ff9a5c','#ffe0a0','#c96a8a','#8c3f7a','#6b2f4a'],['#1b1450','#5a3fb8','#3a2a86','#241a5c','#120c36']];
const lv=i=>i<4?0:i<7?1:2,calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const heart=f=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21C-3 11 3 2 8 3q3 .5 4 3 1-2.500 4-3c5-1 11 8-4 18z" fill="${f?'#ff3b5c':'none'}" stroke="${f?'#a3122b':'currentColor'}" stroke-width="2"/></svg>`;
const hud=G=>`<span class="hp" role="img" aria-label="${G.hp} can">${[1,2,3].map(i=>heart(i<=G.hp)).join('')}</span><b>${Math.min(G.i+1,G.qs.length)} / ${G.qs.length}</b><span class="pkc" aria-label="${G.b} altın topladın">${h.coin}<b>${G.b}</b></span>`;
const view=G=>`<h1 class="mute" tabindex="-1" style="font-size:18px">Parkur</h1><div class="pkh">${hud(G)}</div><div class="pkq"><b role="status">Hazır ol!</b><div class="bar"><i></i></div></div>
<div class="pkw"><canvas></canvas><div class="plats"></div><canvas></canvas><p class="msg" role="status"></p></div>
<div class="act"><button data-a="home">Çık</button><button class="go pkj">Zıpla</button></div>`;
const put=(s,v)=>{R.w.closest('main').querySelector(s).innerHTML=v};
function mount(G){
  const w=h.app.querySelector('.pkw');if(!w)return;
  const l=G.qs[G.i];if(l&&(G.y.at(-1)===l.id||G.x.at(-1)===l.id))G.i++; /* sayfa cevaptan hemen sonra yenilendiyse */
  if(G.hp<1||G.i>=G.qs.length){G.end=G.hp<1?'out':'win';return h.done()}
  const [bg,fg]=w.querySelectorAll('canvas'),bird=new Image(),d=Math.min(2,devicePixelRatio||1);
  bird.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(h.svg());
  R={G,w,bg:bg.getContext('2d'),fg:fg.getContext('2d'),bird,d,t:0,far:0,parts:[],hurt:0,j:0,rot:0};
  size();run();
  w.addEventListener('pointerdown',e=>{if(!e.target.closest('button'))jump()});
  const b=w.closest('main').querySelector('.pkj');b.addEventListener('pointerdown',e=>{e.preventDefault();jump()});b.addEventListener('click',e=>{if(!e.detail)jump()});
  const me=R;let old=0;
  requestAnimationFrame(function f(now){if(R!==me||!h.live()||!w.isConnected)return;const dt=Math.min(.035,old?(now-old)/1000:0);old=now;step(dt);if(R===me){paint();requestAnimationFrame(f)}});
}
function size(){const W=R.w.clientWidth,H=R.w.clientHeight;R.W=W;R.H=H;for(const c of[R.bg,R.fg]){c.canvas.width=W*R.d;c.canvas.height=H*R.d;c.setTransform(R.d,0,0,R.d,0,0)}R.gy=H-54;R.px=Math.max(52,W*.17);if(R.y===undefined||R.ph==='run')R.y=Math.min(R.y??R.gy,R.gy)}
addEventListener('resize',()=>{if(R?.w.isConnected&&R.ph!=='leap'&&R.ph!=='fall')size()});
addEventListener('keydown',e=>{if(!R||!h.live()||!R.w.isConnected||e.target.closest?.('.plats,[data-a]'))return;if([' ','ArrowUp'].includes(e.key)){e.preventDefault();if(!e.repeat&&!e.target.classList?.contains('pkj'))jump();else if(e.key==='ArrowUp')jump()}});
/* koşu bölümü: her soruda biraz daha hızlı ve daha çok engelli */
function run(){const G=R.G,v=215+G.i*15,n=calm()?0:2+(G.i>2)+(G.i>6);
  R.ph='run';R.v=v;R.x=R.px;R.vy=0;R.j=0;R.rot=0;R.obs=[];R.coins=[];
  let x=R.W+120;R.from=-50;
  for(let i=0;i<n;i++){const k=Math.floor(Math.random()*(G.i>3?4:3));R.obs.push({x,k,w:[34,40,30,62][k],h:[34,30,50,36][k]});
    if(i<2)R.coins.push({x:x+(i%2?v*.62:0),y:i%2?56:128});x+=v*(1.25+Math.random()*.45)}
  R.edge=calm()?R.W*.6:x-v*.25;R.w.dataset.lv=lv(G.i);put('.pkq b',calm()?'Hazır ol!':G.i?'Koş! Engellerin üstünden zıpla.':'Ekrana dokun, papağan zıplasın. İki kez dokunursan daha yükseğe çıkar!');put('.pkq i','');R.w.closest('main').querySelector('.pkq i').style.width='0';
  R.w.querySelector('.msg').textContent='';put('.pkh',hud(G));R.w.closest('main').querySelector('.pkj').disabled=false}
function jump(){if(!R||R.ph!=='run'||R.j>1)return;R.vy=R.j?-610:-740;R.j++;puff(R.x,R.y,5,'#fff')}
function puff(x,y,n,...c){for(let i=0;i<n;i++)R.parts.push({x,y,vx:(Math.random()-.5)*260,vy:-Math.random()*240,t:.7,c:c[i%c.length],r:3+Math.random()*4})}
function hit(){const G=R.G;G.hp--;R.hurt=1.4;puff(R.x,R.y-30,10,'#ff5a4a','#ffd02e');put('.pkh',hud(G));if(G.hp<1)over('out')}
function over(e){const G=R.G;R.ph='end';const me=R;setTimeout(()=>{if(R===me&&h.live()){R=null;G.end=e;h.done()}},e==='win'?1300:1500);if(e==='win')puff(R.x,R.y-40,40,'#ffd02e','#ff5fa2','#3ccf6a','#2f86f0')}
function ask(){const G=R.G,q=G.qs[G.i];R.ph='ask';R.sec=R.left=Math.max(6,9+(q.ask.length+q.o.join('').length)/11-G.i*.45);
  put('.pkq b',h.esc(q.ask));if(q.say)h.say(q.say);R.w.closest('main').querySelector('.pkj').disabled=true;
  const P=R.w.querySelector('.plats'),n=q.o.length;P.className='plats';
  P.innerHTML=q.o.map((o,j)=>`<button class="plat p${j}" style="top:${[30,53,76][j]}%;left:${[42,36,42][j]}%" data-j="${j}"><span>${h.esc(o)}</span></button>`).join('');
  P.onclick=e=>{const b=e.target.closest('.plat');if(b&&R?.ph==='ask')pick(+b.dataset.j)}}
/* kavisli atlayış */
function leap(x,y,s,then){R.ph='leap';R.arc={x0:R.x,y0:R.y,x1:x,y1:y,t:0,s,then,up:Math.max(60,Math.min(R.y,y)-Math.min(R.y,y)*.45)}}
function pick(j){const b=R.w.querySelectorAll('.plat'),a=b[j].getBoundingClientRect(),w=R.w.getBoundingClientRect(),q=R.G.qs[R.G.i];b.forEach(x=>x.disabled=true);
  leap(a.left-w.left+26,a.top-w.top+3,.55,()=>q.o[j]===q.a?good(b[j]):bad(b[j]))}
const next=(ms,f)=>{const me=R;setTimeout(()=>{if(R===me&&h.live())f()},ms)};
function good(b){const G=R.G,q=G.qs[G.i];G.y.push(q.id);G.run++;G.max=Math.max(G.max,G.run);b.classList.add('ok');puff(R.x,R.y,18,'#ffd02e','#3ccf6a','#fff');
  msg(G.run>2?`Great! ${G.run} doğru üst üste!`:'Great!');R.ph='stand';if(!q.say)h.say(q.en);
  next(950,()=>{clear();G.i++;if(G.i>=G.qs.length)return over('win');
    R.slide=1;R.from=R.W;leap(R.px,R.gy,.6,run)})}
function bad(b){const G=R.G,q=G.qs[G.i];G.x.push(q.id);G.run=0;G.hp--;b?.classList.add('no');R.ph='fall';R.vy=-120;R.gone=1;
  R.w.querySelectorAll('.plat').forEach((x,i)=>{x.disabled=true;if(q.o[i]===q.a)x.classList.add('ok')});
  msg((b?'Bu değil. ':'Süre bitti. ')+q.w);h.say(q.en);G.i++;const i=G.i;put('.pkh',hud({...G,i:i-1}));
  next(3200,()=>{clear();if(G.hp<1)return over('out');if(i>=G.qs.length)return over('win');R.gone=0;R.x=R.px;R.y=-20;R.hurt=1;run();R.y=-20;R.j=2})}
function msg(t){R.w.querySelector('.msg').textContent=t}
function clear(){R.w.querySelector('.plats').classList.add('out')}
function step(dt){const g=1900;R.t+=dt;R.hurt=Math.max(0,R.hurt-dt);
  if(R.ph==='run'){const dx=R.v*dt;R.far+=dx;R.edge-=dx;R.from-=dx;R.obs.forEach(o=>o.x-=dx);R.coins.forEach(c=>c.x-=dx);
    R.vy+=g*dt;R.y+=R.vy*dt;if(R.y>=R.gy){R.y=R.gy;R.vy=0;R.j=0}
    R.rot+=((R.j?-.12:.16)-R.rot)*Math.min(1,dt*10);
    for(const c of R.coins)if(!c.got&&Math.abs(c.x-R.x)<34&&Math.abs(R.gy-c.y-(R.y-38))<52){c.got=1;R.G.b++;puff(c.x,R.gy-c.y,6,'#ffc21a','#fff3b0');put('.pkh',hud(R.G))}
    if(!R.hurt)for(const o of R.obs)if(Math.abs(o.x-R.x)<o.w/2+9&&R.y>R.gy-o.h*.78){hit();break}
    if(R.ph==='run'&&R.edge<=R.px+38&&R.y===R.gy){R.edge=R.px+38;R.from=-50;ask()}
    else if(R.edge<R.px+38){R.edge=R.px+38}}
  else if(R.ph==='ask'){R.rot*=.85;R.left-=dt;const b=R.w.closest('main').querySelector('.pkq i');b.style.width=Math.max(0,R.left/R.sec*100)+'%';b.classList.toggle('low',R.left<4);if(R.left<=0)bad()}
  else if(R.ph==='leap'){const a=R.arc;a.t=Math.min(1,a.t+dt/a.s);const k=a.t;R.x=a.x0+(a.x1-a.x0)*k;R.y=a.y0+(a.y1-a.y0)*k-Math.sin(Math.PI*k)*a.up*.8;R.rot=Math.sin(Math.PI*k)*-.25;
    if(R.slide){R.edge=1e4;R.from=R.W*(1-k)-50*k}
    if(k===1){R.slide=0;R.rot=0;a.then()}}
  else if(R.ph==='fall'){R.vy+=g*dt;R.y+=R.vy*dt;R.rot+=dt*3}
  else R.rot*=.85;
  for(const p of R.parts){p.t-=dt;p.vy+=700*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}R.parts=R.parts.filter(p=>p.t>0)}
function paint(){const{bg,fg,W,H,gy,far}=R,c=SKY[lv(R.G.i)];
  const s=bg.createLinearGradient(0,0,0,H);s.addColorStop(0,c[0]);s.addColorStop(1,c[1]);bg.fillStyle=s;bg.fillRect(0,0,W,H);
  bg.fillStyle=lv(R.G.i)===2?'#fff3b0':'#ffe25a';bg.beginPath();bg.arc(W*.82,46,24,0,7);bg.fill();
  bg.fillStyle='#ffffff';bg.globalAlpha=lv(R.G.i)===2?.18:.75;for(let i=0;i<4;i++){const x=((i*170-far*.12)%680+680)%680-80,y=40+i%2*42;bg.beginPath();bg.arc(x,y,16,0,7);bg.arc(x+20,y-8,20,0,7);bg.arc(x+44,y,16,0,7);bg.fill()}bg.globalAlpha=1;
  for(const[k,sp,hh]of[[2,.25,92],[3,.45,54]]){bg.fillStyle=c[k];bg.beginPath();bg.moveTo(0,H);for(let x=0;x<=W+12;x+=12)bg.lineTo(x,H-hh-Math.sin((x+far*sp)/64)*20-Math.sin((x+far*sp)/27)*6);bg.lineTo(W,H);bg.fill()}
  fg.clearRect(0,0,W,H);
  /* zemin */
  if(!(R.gone&&!R.w.querySelector('.plat.no'))){const a=Math.max(-20,R.ph==='run'||R.slide?R.from:-20),b=Math.min(W+20,R.edge);if(b>a){fg.fillStyle=c[4];rr(fg,a,gy,b-a,H,10);fg.fillStyle=lv(R.G.i)===2?'#8c5be8':'#4cc45a';rr(fg,a,gy,b-a,14,7);
    fg.fillStyle='#ffffff30';for(let x=-(far%46);x<b-14;x+=46)if(x>a)fg.fillRect(x,gy+26,18,6)}}
  if(R.ph==='run'){for(const o of R.obs)if(o.x>-60&&o.x<W+60)thing(fg,o,gy);for(const k of R.coins)if(!k.got&&k.x>-30&&k.x<W+30){const y=gy-k.y,q=Math.abs(Math.cos(R.t*4))*.7+.3;fg.fillStyle='#a86f00';el(fg,k.x,y,15*q+1,16);fg.fillStyle='#ffc21a';el(fg,k.x,y,13*q,14);fg.fillStyle='#fff3b0';el(fg,k.x-3*q,y-4,3*q,4)}}
  /* papağan: bacaklar koşarken çizilir */
  if(R.hurt&&Math.floor(R.t*14)%2){}else{const z=82,air=R.ph!=='run'||R.j,ph=R.t*17;fg.save();fg.translate(R.x,R.y);
    fg.strokeStyle='#ff9d2e';fg.lineWidth=5;fg.lineCap='round';fg.beginPath();for(const k of[0,Math.PI]){const a=air?(k?.5:-.3)*(R.ph==='ask'||R.ph==='stand'?.4:1):Math.sin(ph+k)*.9,l=air?0:Math.max(0,Math.cos(ph+k))*7;fg.moveTo(k?-7:4,-18);fg.lineTo((k?-7:4)+Math.sin(a)*13,-l);fg.lineTo((k?-7:4)+Math.sin(a)*13+7,-l)}fg.stroke();
    fg.translate(0,-14);fg.rotate(R.rot);const bob=air?0:Math.abs(Math.sin(ph))*4;if(R.bird.complete&&R.bird.naturalWidth)fg.drawImage(R.bird,-z*.56,-z*.93-bob,z*1.06,z*1.18);fg.restore()}
  for(const p of R.parts){fg.globalAlpha=Math.min(1,p.t*2);fg.fillStyle=p.c;el(fg,p.x,p.y,p.r,p.r)}fg.globalAlpha=1}
const el=(c,x,y,a,b)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fill()};
const rr=(c,x,y,w,hh,r)=>{c.beginPath();c.roundRect?c.roundRect(x,y,w,hh,r):c.rect(x,y,w,hh);c.fill()};
/* engeller: kitap yığını, kütük, kurşun kalem, çit */
function thing(c,o,gy){const x=o.x-o.w/2,y=gy-o.h;
  if(o.k===0)['#e8372c','#1f5fe0','#ffd02e'].forEach((f,i)=>{c.fillStyle=f;rr(c,x+(i%2?3:0),gy-(i+1)*11,o.w-3,10,3);c.fillStyle='#fff';c.fillRect(x+(i%2?3:0)+o.w-9,gy-(i+1)*11+2,5,6)});
  if(o.k===1){c.fillStyle='#8a4b26';rr(c,x,y,o.w,o.h,14);c.fillStyle='#f0c890';el(c,o.x+7,gy-o.h/2,11,13);c.strokeStyle='#8a4b26';c.lineWidth=2;c.beginPath();c.ellipse(o.x+7,gy-o.h/2,6,7,0,0,7);c.stroke()}
  if(o.k===2){c.fillStyle='#ffb300';c.fillRect(o.x-9,y+16,18,o.h-16);c.fillStyle='#ffd95a';c.fillRect(o.x-9,y+16,6,o.h-16);c.fillStyle='#ffe2b8';c.beginPath();c.moveTo(o.x-9,y+17);c.lineTo(o.x,y);c.lineTo(o.x+9,y+17);c.fill();c.fillStyle='#2a1a3e';c.beginPath();c.moveTo(o.x-3,y+6);c.lineTo(o.x,y);c.lineTo(o.x+3,y+6);c.fill();c.fillStyle='#ff7ac0';c.fillRect(o.x-9,gy-8,18,8)}
  if(o.k===3){c.fillStyle='#fff';for(let i=0;i<4;i++){rr(c,x+i*16,y,12,o.h,4)}c.fillStyle='#e8372c';c.fillRect(x-2,y+9,o.w+2,7);c.fillRect(x-2,y+23,o.w+2,7)}}
return{view,mount,hud};
}
