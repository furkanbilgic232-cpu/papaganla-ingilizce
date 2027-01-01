/* node kontrol.js : her kalıptan 300 soru üretip şıkları denetler; node kontrol.js ornek : her kalıptan bir örnek yazar */
const fs=require('fs');eval(fs.readFileSync(__dirname+'/konular1.js','utf8')+fs.readFileSync(__dirname+'/konular2.js','utf8')+`
let e=0;const b=(...a)=>{if(e++<40)console.log(...a)},duz=s=>String(s).replace(/<[^>]+>/g,' ').replace(/\\u00a0/g,' ');
console.log(KONU.length,'konu',KONU.reduce((a,t)=>a+t.k.reduce((x,k)=>x+k[3].length,0),0),'kalıp');
for(const t of KONU){if(t.k.length!==3||new Set(t.ex[1]).size!==4||!t.ex[1][t.ex[2]])b(t.id,'konu');
 t.k.forEach((k,i)=>k[3].forEach((_,v)=>{const S=new Set();let eksik=0;for(let s=1;s<=300;s++){const id=[t.id,i,v,s*7919].join('.'),q=getQ(id);S.add(q.q);
  if(q.o.length!==4||new Set(q.o).size!==4)b(id,'şık',q.o);if(Object.keys(q.why).length<3)eksik++;
  if(/NaN|undefined|null|Infinity|\\d\\.\\d|−−/.test([q.q,...q.o,q.w,...Object.values(q.why)].join(' ')))b(id,'metin',duz(q.q),q.o,duz(q.w));
  for(const m of(q.w+' ').matchAll(/(?<![\\d\\u00a0×÷+−] ?)(\\d[\\d\\u00a0]*) ([+−×÷]) (\\d[\\d\\u00a0]*) = (\\d[\\d\\u00a0]*)(?! [×÷+−])/g)){const[x,y,z]=[m[1],m[3],m[4]].map(n=>+n.replace(/\\u00a0/g,'')),c={'+':x+y,'−':x-y,'×':x*y,'÷':x/y}[m[2]];if(c!==z)b(id,'hesap',m[0])}
  const m=/^(\\d[\\d\\u00a0]*) ([+−×÷]) (\\d[\\d\\u00a0]*) işleminin sonucu kaçtır/.exec(q.q);if(m){const[x,y]=[m[1],m[3]].map(n=>+n.replace(/\\u00a0/g,'')),c={'+':x+y,'−':x-y,'×':x*y,'÷':x/y}[m[2]];if(F(c)!==q.a)b(id,'cevap',q.q,q.a)}}
  if(S.size<5||eksik>90)console.log('bilgi',t.id,i,v,'farklı',S.size,'nedensiz',eksik);
  if(process.argv[2]){const q=getQ([t.id,i,v,4242].join('.'));console.log('['+t.id+' '+i+v+'] '+duz(q.q)+' => '+q.a+' | '+q.o.slice(1).map(x=>x+' ('+(q.why[x]||'-')+')').join(' ; ')+' || '+duz(q.w))}}))}
console.log('hata',e)`)
