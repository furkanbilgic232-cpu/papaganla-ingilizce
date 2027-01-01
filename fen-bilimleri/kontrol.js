const fs=require('fs');eval(fs.readFileSync(__dirname+'/konular1.js','utf8')+fs.readFileSync(__dirname+'/konular2.js','utf8')+`
let e=0,b=(...a)=>{e++;console.log(...a)};console.log(KONU.length);const seen={};
for(const t of KONU){if(t.q.length!==12)b(t.id,'n',t.q.length);const c=[0,0,0];
t.q.forEach((q,i)=>{c[q[0]]++;const o=q.slice(2,6);if(new Set(o).size<4)b(t.id,i,'dup',o);if(q.length!==(q[7]?8:7)||q.some(x=>x===undefined))b(t.id,i,'len',q.length);const k=q[1]+q[2]+(q[7]||'');if(seen[k])b('tekrar',k);seen[k]=1;
 if(o[0].length>1.6*Math.max(...o.slice(1).map(x=>x.length))&&o[0].length>25)console.log('uzun cevap',t.id,i,o[0])});
if(c.join()!=='4,4,4')b(t.id,'beceri',c);if(t.k.length!==3||t.ex[1].length!==4||!t.ex[1][t.ex[2]]||new Set(t.ex[1]).size<4)b(t.id,'ex');
if([0,1,2,3,4,5].map(i=>t.q[i][0]).join('')!=='001122')b(t.id,'sıra');if(/<(?!b>|.b>)/.test(JSON.stringify(t.k))||/[<>]/.test(JSON.stringify(t.q)))b(t.id,'html');const kinds=[0,1,2,3,4,5].map(i=>t.q[i][0]);console.log(t.id,kinds.join(''),'|',t.ex[1][t.ex[2]])}
const uz=KONU.flatMap(t=>t.q).filter(q=>q[2].length>Math.max(...q.slice(3,6).map(x=>x.length))).length;console.log('doğru şıkkın tek başına en uzun olduğu soru',uz,'hata',e)`)