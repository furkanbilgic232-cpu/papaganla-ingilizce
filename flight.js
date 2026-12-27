/* Bulut uçuşu. Papağan parmağın olduğu yüksekliğe uçar: fırtına bulutlarından kaçar, altın toplar, sonra doğru cevabın yazdığı buluttan geçer.
   G (kaydedilebilir) parkour.js ile aynıdır: u, qs, i, y, x, hp, b, run, max, end   h.im(id): resimli sorunun resmi */
function Flight(h){
let R=null;
const SKY=[['#5ec8f2','#e4f7ff'],['#ff8a7a','#ffe3a0'],['#1b1450','#6a4fc4']],lv=i=>i<4?0:i<7?1:2,calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const view=G=>`<h1 class="mute" tabindex="-1" style="font-size:18px">Bulut uçuşu</h1><div class="pkh">${h.hud(G)}</div><div class="pkq flq"><b role="status">Hazır ol!</b></div>
<div class="pkw flw"><canvas></canvas><div class="lanes"></div><canvas></canvas><p class="msg" role="status"></p></div>
<div class="act"><button data-a="home">Çık</button><button class="go pkj" disabled>Hızlan</button></div>`;
const $=s=>R.w.closest('main').querySelector(s);
function mount(G){const w=h.app.querySelector('.flw');if(!w)return;
  const l=G.qs[G.i];if(l&&(G.y.at(-1)===l.id||G.x.at(-1)===l.id))G.i++;
  if(G.hp<1||G.i>=G.qs.length){G.end=G.hp<1?'out':'win';return h.done()}
  const[bg,fg]=w.querySelectorAll('canvas'),bird=new Image();bird.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(h.svg());
  R={G,w,bg:bg.getContext('2d'),fg:fg.getContext('2d'),bird,d:Math.min(2,devicePixelRatio||1),t:0,far:0,parts:[],hurt:0,rot:0};size();R.y=R.ty=R.H/2;fly();
  const aim=e=>{if(R?.w===w){const b=w.getBoundingClientRect();R.ty=e.clientY-b.top}};
  w.addEventListener('pointerdown',e=>{aim(e);try{w.setPointerCapture(e.pointerId)}catch{}});w.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='mouse')aim(e)});
  $('.pkj').addEventListener('click',()=>{if(R?.ph==='ask')R.fast=1});
  const me=R;let old=0;requestAnimationFrame(function f(now){if(R!==me||!h.live()||!w.isConnected)return;const dt=Math.min(.035,old?(now-old)/1000:0);old=now;step(dt);if(R===me){paint();requestAnimationFrame(f)}})}
function size(){R.W=R.w.clientWidth;R.H=R.w.clientHeight;for(const c of[R.bg,R.fg]){c.canvas.width=R.W*R.d;c.canvas.height=R.H*R.d;c.setTransform(R.d,0,0,R.d,0,0)}R.px=Math.max(56,R.W*.17)}
addEventListener('resize',()=>{if(R?.w.isConnected)size()});
addEventListener('keydown',e=>{if(!R||!h.live()||!R.w.isConnected)return;const n=R.G.qs[R.G.i]?.o.length||3,s=R.ph==='ask'?R.H/n:64;if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();R.ty=Math.max(30,Math.min(R.H-30,R.ty+(e.key==='ArrowUp'?-s:s)))}if(e.key==='ArrowRight'&&R.ph==='ask')R.fast=1});
/* soru arası: fırtına bulutları ve altınlar */
function fly(){const G=R.G,n=calm()?0:3+(G.i>2)+(G.i>5)+(G.i>7);R.ph='fly';R.v=190+G.i*13;R.storm=[];R.coin=[];let x=R.W+90,last=-1;
  for(let i=0;i<n;i++){let l=Math.floor(Math.random()*3);if(l===last)l=(l+1)%3;last=l;R.storm.push({x,y:R.H*(.18+l*.32)});const c=(l+1+Math.floor(Math.random()*2))%3;if(i<3)R.coin.push({x:x+20,y:R.H*(.18+c*.32)});x+=Math.max(150,R.v*(1.05-G.i*.02))}
  R.left=calm()?20:x-R.px;$('.flq').innerHTML=`<b role="status">${G.i?'Kara bulutlardan kaç, altınları topla!':'Parmağını ekranda yukarı aşağı sürükle, papağan oraya uçsun.'}</b>`;$('.pkj').disabled=true;$('.pkh').innerHTML=h.hud(G);R.w.querySelector('.msg').textContent=''}
function ask(){const G=R.G,q=G.qs[G.i];R.ph='ask';R.fast=0;$('.pkj').disabled=false;
  $('.flq').innerHTML=(q.pic?h.im(q.id):'')+`<b role="status">${h.esc(q.ask)}</b>`;if(q.say)h.say(q.say);
  /* okumaya yetecek süre: uzun cevap ve resim daha geç gelir */
  R.sec=Math.max(6,5+(q.ask.length+q.o.join('').length)/10+(q.pic?2:0)-G.i*.35);R.k=0;
  R.w.querySelector('.lanes').className='lanes';R.w.querySelector('.lanes').innerHTML=q.o.map((o,j)=>`<div class="lane" style="top:${(j+.5)/q.o.length*100}%"><span lang="${/[çğışöü]/i.test(o)?'tr':'en'}">${h.esc(o)}</span></div>`).join('');R.L=[...R.w.querySelectorAll('.lane')];place()}
const lane=()=>Math.max(0,Math.min(R.L.length-1,Math.floor(R.y/R.H*R.L.length)));
/* bulutlar sağdan girip okunacak yerde yavaşlar, sonunda papağana gelir */
function place(){const w=R.L[0].offsetWidth,a=R.W-w-8,x=R.k<.1?R.W-(R.W-a)*(R.k/.1):a-(a-R.px+10)*Math.pow((R.k-.1)/.9,3);R.L.forEach((e,j)=>{e.style.transform=`translate(${x}px,-50%)`;e.classList.toggle('on',j===lane())})}
const next=(ms,f)=>{const me=R;setTimeout(()=>{if(R===me&&h.live())f()},ms)};
function through(){const G=R.G,q=G.qs[G.i],j=lane(),ok=q.o[j]===q.a,msg=R.w.querySelector('.msg');R.ph='stand';$('.pkj').disabled=true;
  R.L.forEach((e,i)=>{e.classList.remove('on');e.classList.add(q.o[i]===q.a?'ok':i===j?'no':'dim')});
  if(ok){G.y.push(q.id);G.run++;G.max=Math.max(G.max,G.run);puff(R.px+20,R.y,26,'#ffd02e','#3ccf6a','#fff');msg.textContent=G.run>2?`Great! ${G.run} doğru üst üste!`:'Great!'}
  else{G.x.push(q.id);G.run=0;G.hp--;R.hurt=1;puff(R.px,R.y,16,'#7b8bab','#fff');msg.textContent='Doğrusu: '+q.a+(q.a.endsWith('.')?' ':'. ')+q.w}
  if(q.en)h.say(q.en);G.i++;$('.pkh').innerHTML=h.hud({...G,i:G.i-1});
  msg.classList.toggle('up',(q.o.indexOf(q.a)+.5)/q.o.length>.5);
  next(ok?1500:4300,()=>{R.w.querySelector('.lanes').classList.add('out');if(G.hp<1)return over('out');if(G.i>=G.qs.length)return over('win');fly()})}
function over(e){const G=R.G;R.ph='end';if(e==='win')puff(R.px,R.y,40,'#ffd02e','#ff5fa2','#3ccf6a','#2f86f0');next(1300,()=>{R=null;G.end=e;h.done()})}
function puff(x,y,n,...c){for(let i=0;i<n;i++)R.parts.push({x,y,vx:(Math.random()-.4)*280,vy:(Math.random()-.6)*260,t:.8,c:c[i%c.length],r:3+Math.random()*4})}
function step(dt){R.t+=dt;R.hurt=Math.max(0,R.hurt-dt);R.ty=Math.max(34,Math.min(R.H-34,R.ty));const dy=(R.ty-R.y)*Math.min(1,dt*7);R.y+=dy;R.rot+=(Math.max(-.4,Math.min(.4,dy*.07))-R.rot)*Math.min(1,dt*8);R.far+=dt*(R.ph==='fly'?R.v:90);
  if(R.ph==='fly'){const dx=R.v*dt;R.left-=dx;for(const s of R.storm){s.x-=dx;if(!R.hurt&&!s.hit&&Math.abs(s.x-R.px)<42&&Math.abs(s.y-R.y)<38){s.hit=1;R.hurt=1.4;R.G.hp--;puff(R.px,R.y,14,'#ffe25a','#7b8bab');$('.pkh').innerHTML=h.hud(R.G);if(R.G.hp<1)return over('out')}}
    for(const c of R.coin){c.x-=dx;if(!c.got&&Math.abs(c.x-R.px)<34&&Math.abs(c.y-R.y)<38){c.got=1;R.G.b++;puff(c.x,c.y,7,'#ffc21a','#fff3b0');$('.pkh').innerHTML=h.hud(R.G)}}
    if(R.left<=0)ask()}
  else if(R.ph==='ask'){R.k=Math.min(1,R.k+dt/(R.fast?.9:R.sec));place();if(R.k===1)through()}
  for(const p of R.parts){p.t-=dt;p.vy+=380*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}R.parts=R.parts.filter(p=>p.t>0)}
const el=(c,x,y,a,b)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fill()};
const cloud=(c,x,y,s)=>{el(c,x-22*s,y+4*s,18*s,14*s);el(c,x,y-7*s,24*s,20*s);el(c,x+23*s,y+3*s,19*s,15*s);el(c,x,y+8*s,34*s,11*s)};
function paint(){const{bg,fg,W,H,far}=R,l=lv(Math.min(R.G.i,9)),c=SKY[l],s=bg.createLinearGradient(0,0,0,H);s.addColorStop(0,c[0]);s.addColorStop(1,c[1]);bg.fillStyle=s;bg.fillRect(0,0,W,H);
  bg.fillStyle=l===2?'#fff3b0':'#ffe25a';el(bg,W*.8,54,26,26);if(l===2){bg.fillStyle='#fff';for(let i=0;i<16;i++)el(bg,(i*97)%W,(i*53)%H,1.5+i%2,1.5+i%2)}
  bg.fillStyle='#fff';for(const[n,sp,z,a]of[[4,.15,.8,.35],[3,.4,1.35,.5]]){bg.globalAlpha=a*(l===2?.45:1);for(let i=0;i<n;i++){const w=W+220,x=(((i*w/n-far*sp)%w)+w)%w-110;cloud(bg,x,H*(.2+((i*37+n*13)%60)/80),z)}}bg.globalAlpha=1;
  fg.clearRect(0,0,W,H);
  if(R.ph==='fly'||R.ph==='end'){for(const k of R.storm)if(k.x>-60&&k.x<W+60){fg.fillStyle='#4a4766';cloud(fg,k.x,k.y,.95);fg.fillStyle='#ffd92e';fg.beginPath();fg.moveTo(k.x+3,k.y+10);fg.lineTo(k.x-11,k.y+30);fg.lineTo(k.x-2,k.y+30);fg.lineTo(k.x-7,k.y+46);fg.lineTo(k.x+12,k.y+23);fg.lineTo(k.x+2,k.y+23);fg.fill()}
    for(const k of R.coin)if(!k.got&&k.x<W+30){const q=Math.abs(Math.cos(R.t*4))*.7+.3;fg.fillStyle='#a86f00';el(fg,k.x,k.y,15*q+1,16);fg.fillStyle='#ffc21a';el(fg,k.x,k.y,13*q,14);fg.fillStyle='#fff3b0';el(fg,k.x-3*q,k.y-4,3*q,4)}}
  if(!(R.hurt&&Math.floor(R.t*14)%2)&&R.bird.complete&&R.bird.naturalWidth){fg.save();fg.translate(R.px,R.y+Math.sin(R.t*5)*3);fg.rotate(R.rot+.5);const f=1+Math.sin(R.t*16)*.05;fg.scale(1/f,f);fg.drawImage(R.bird,-46,-50,88,98);fg.restore()}
  for(const p of R.parts){fg.globalAlpha=Math.min(1,p.t*2);fg.fillStyle=p.c;el(fg,p.x,p.y,p.r,p.r)}fg.globalAlpha=1}
return{view,mount};
}
