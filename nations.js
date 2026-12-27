/* Milletler bölümü: 12 ülkenin pasaportu. Ülke kartı, ülkeye özel 8 soru, karışık dünya turu.
   Soruları generator.js'teki u2 havuzuna ekler, böylece ünite testlerinde de çıkarlar. Var olan anahtarları değiştirmeyin.
   mode n: u 'mil:France' tek ülke, u 'mil' dünya turu. Damga kayıtlı sonuçlardan hesaplanır */
const NAT=(()=>{
const{C,CL,child,box,art,place,LAND}=PIC;
/* Türkçe ülke, milliyet, erkek ve kız adı, ek ailesi, uydurma milliyetler, akılda tutma ipucu */
const X={
Türkiye:['Türkiye','Türk','Efe','Elif','ish',['Turkian','Turkese','Turkeyan'],'Türk’ün sonuna -ish gelir: Turk + ish.'],
Germany:['Almanya','Alman','Hans','Lena','x',['Germanish','Germanese','Germanyan'],'Germany’nin sonundaki y düşer: German. Başka ek gelmez.'],
France:['Fransa','Fransız','Louis','Marie','x',['Francish','Francian','Francese'],'Kuralsızdır, böyle ezberle: France, French. Sonu -ch ile biter.'],
England:['İngiltere','İngiliz','Tom','Emily','ish',['Englandish','Englian','Englese'],'England’daki -and gider, -ish gelir: English.'],
Spain:['İspanya','İspanyol','Pablo','Lucia','ish',['Spainese','Spanian','Spainian'],'Spain’deki i düşer, -ish gelir: Spanish.'],
Italy:['İtalya','İtalyan','Marco','Sofia','an',['Italish','Italyish','Italese'],'Italy’deki y gider, -ian gelir: Italian. “İtalyan” gibi söylenir.'],
Russia:['Rusya','Rus','Ivan','Olga','an',['Russish','Russese','Russiish'],'Sonuna yalnızca n gelir: Russia + n.'],
Japan:['Japonya','Japon','Kenji','Yuki','ese',['Japanish','Japanian','Japish'],'Sonuna -ese gelir: Japan + ese.'],
China:['Çin','Çinli','Li Wei','Mei','ese',['Chinish','Chinian','Chinan'],'China’daki a gider, -ese gelir: Chinese.'],
Azerbaijan:['Azerbaycan','Azerbaycanlı','Orhan','Aysel','x',['Azerbaijanish','Azerbaijanese','Azerbaijish'],'Sonuna yalnızca i gelir: Azerbaijan + i.'],
Egypt:['Mısır','Mısırlı','Omar','Nour','an',['Egyptish','Egyptese','Egypish'],'Sonuna -ian gelir: Egypt + ian.'],
'the USA':['Amerika','Amerikalı','Jack','Kate','an',['Amerish','Americanese','USAish'],'USA’den değil America’dan gelir: America + n.']};
const N=C.map(([en,nat,flag])=>({en,nat,flag,tr:X[en][0],trn:X[en][1],b:X[en][2],g:X[en][3],end:X[en][4],bad:X[en][5],tip:X[en][6]}));
const at=(i,j)=>N[(i+j)%12],B=GEN.u2;
const add=(fam,key,o)=>{B[`${fam}:${key}`]={k:'c',fam,...o,...(o.d?{d:[...new Set(o.d)].filter(x=>x!==o.a)}:{})}};
const flagPic=n=>box('#dbe8ff',`<path d="M88 24V196" stroke="#59301a" stroke-width="10" stroke-linecap="round"/>${art(n.flag,96,24,140)}`);
const scene=(n,...k)=>box(LAND[n.en][1],place(n.en)+art(n.flag,k.length>1?144:176,14,44)+k.join(''));
N.forEach((n,i)=>{const{en,nat}=n,o=[at(i,1),at(i,4),at(i,7)],g=i%2,S=g?'She':'He',s=S.toLowerCase(),w=`${en} ülke, ${nat} milliyettir.`,p={p:1,pic:1};
 add('nflag',en,{...p,q:'Bu hangi bayrak?',a:`It’s the ${nat} flag.`,d:[`It’s the ${en.replace('the ','')} flag.`,...o.map(x=>`It’s the ${x.nat} flag.`)],w:`Bayrağı söylerken milliyet kullanılır: the ${nat} flag.`,im:()=>flagPic(n)});
 add('nneg',en,{...p,q:`Resme bak. “Is ${s} ${o[0].nat}?”`,a:`No, ${s} isn’t. ${S}’s ${nat}.`,d:[`Yes, ${s} is. ${S}’s ${o[0].nat}.`,`No, ${s} isn’t. ${S}’s ${en}.`,`No, ${g?'he':'she'} isn’t. ${g?'He':'She'}’s ${nat}.`],w:`Bayrak ${n.tr} bayrağı: ${nat}. ${w}`,im:()=>scene(n,child(262,g,i,CL[i%5]))});
 add('nthey',en,{...p,q:'Resme bak. Hangisi doğru?',a:`They are ${nat}.`,d:[`They is ${nat}.`,`They are ${en}.`,`${S} is ${nat}.`],w:`İki kişi: They are. ${w}`,im:()=>scene(n,child(214,0,i,CL[i%5]),child(278,1,i+1,CL[(i+2)%5]))});
 add('nend',en,{q:`“${en}” ülkesinin milliyeti hangisi?`,a:nat,d:n.bad,w:n.tip});
 add('nlive',en,{q:`“Hi! I’m ${g?n.g:n.b}. I’m not ${o[1].nat}. I’m from ${en}, so I’m ____.”`,a:nat,d:[en,o[1].nat,o[2].nat],w:`so = bu yüzden. ${w}`});
 add('nlang',en,{q:`“In ${en}, people speak ____.”`,a:en==='Egypt'?'Arabic':en==='the USA'?'English':nat,d:en==='Egypt'?['Egypt','Egyptian','Turkish']:en==='the USA'?['American','the USA','Spanish']:[en,o[0].nat,o[1].en],w:en==='Egypt'?'Mısırlılar Arapça konuşur: Arabic.':en==='the USA'?'Amerikalılar İngilizce konuşur: English.':`Dilin adı milliyetle aynıdır: ${nat}.`});
 add('npair',en,{q:'Hangi ülke ve milliyet eşleşmesi doğru?',a:`${en}, ${nat}`,d:[`${o[0].en}, ${nat}`,`${en}, ${o[1].nat}`,`${o[2].en}, ${o[0].nat}`],w});
 add('nwho',en,{h:1,q:`“${o[0].b} is ${o[0].nat}. ${n.g} is ${nat}. ${o[1].b} is ${o[1].nat}. ${o[2].g} is ${o[2].nat}.”\nWho is from ${en}?`,a:n.g,d:[o[0].b,o[1].b,o[2].g],w:`from ${en} = ${nat}. ${n.g} is ${nat}.`});
 add('nmail',en,{h:1,q:`“Hello! I’m ${n.b}. I’m ${nat}. My friend ${o[2].g} is ${o[2].nat}. We like football.”\nWhere is ${n.b} from?`,a:n.b+' is from '+en+'.',d:[`${n.b} is from ${nat}.`,`${n.b} is from ${o[2].en}.`,`${n.b} is ${o[2].nat}.`],w:`${n.b}: “I’m ${nat}.” Demek ki ${en} ülkesinden.`});
 add('nmail2',en,{h:1,q:`“My friends are ${n.g} and ${o[1].b}. ${n.g} is from ${en}. ${o[1].b} isn’t ${nat}. He’s from ${o[1].en}.”\nWhat nationality is ${o[1].b}?`,a:o[1].nat,d:[nat,o[1].en,en],w:`${o[1].b} ${o[1].en} ülkesinden: ${o[1].nat}. Milliyet sorulunca ülke adı söylenmez.`});
 add('ntype',en,{k:'y',q:`“${n.g} is from ${en}. She is ____.”`,a:nat,all:[nat],w:n.tip});
 add('nctype',en,{k:'y',q:`“${n.b} is ${nat}. He is from ____.”`,a:en,all:en==='Türkiye'?['Türkiye','Turkiye','Turkey']:en==='the USA'?['the USA','USA','America','the United States']:en==='England'?['England','the UK']:[en],w:`${nat} = ${n.trn}. Ülkesi: ${en}.`});
 add('nnot',en,{k:'o',q:`${n.g} ${n.trn}, ${o[0].trn} değil.`,a:`${n.g} is ${nat} not ${o[0].nat}.`,w:'Kim + is + milliyet, not + öbür milliyet.'})});
const who=n=>N.indexOf(n)%2?'She’s':'He’s',id=x=>'u2g:'+x;
/* bir ülkenin 8 sorusu: tanımadan yazmaya doğru zorlaşır */
const visit=en=>{const n=N.find(x=>x.en===en);return['nflag:'+en,'pnat:'+(N.indexOf(n)%2?0:1)+en,'nend:'+en,`nat:${who(n)}:${en}`,(Math.random()<.5?'nlang:':'npair:')+en,'nneg:'+en,`cou:They’re:${en}`,'ntype:'+en].map(id)};
/* her ülkeden bir soru; yanlış yaptığı varsa önce o gelir */
const tour=(shuf,wrong)=>shuf(N).map(n=>{const mine=['nflag:','nneg:','nthey:','nend:','nlive:','nlang:','nwho:','nmail:','nmail2:','ntype:','nctype:','nnot:'].map(f=>id(f+n.en));return shuf(mine.filter(x=>wrong.includes(x)))[0]||shuf(mine)[0]});
const pool=N.flatMap(n=>['nend:','nlive:','nlang:','npair:','nwho:','nmail:','nmail2:'].map(f=>id(f+n.en)).concat(id('nat:They’re:'+n.en),id('cou:He’s:'+n.en)));
const flag=n=>`<svg viewBox="0 0 512 512" aria-hidden="true">${ART[n.flag][1]}</svg>`;
const picOf=n=>scene(n,child(214,0,N.indexOf(n),CL[N.indexOf(n)%5]),child(278,1,N.indexOf(n)+1,CL[(N.indexOf(n)+2)%5]));
const ENDS=[['ish','-ish ile bitenler'],['an','-an ile bitenler'],['ese','-ese ile bitenler'],['x','Kendine özel olanlar']];
return{N,visit,tour,pool,flag,picOf,ENDS};
})();
