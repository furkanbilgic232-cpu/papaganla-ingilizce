/* Soru üretici. Kalıplardan yüzlerce soru türetir, böylece her test farklı olur.
   Her sorunun sabit bir kimliği vardır (ör. u0g:be:She:happy). Kayıtlı sonuçlar bu kimliği
   kullanır: yeni kalıp ve kelime ekleyebilirsiniz, var olan anahtarları değiştirmeyin.
   k: c çoktan seçmeli, o cümle kurma, y yazma   d: yanlış şık havuzu, her seferinde üçü seçilir */
const ones='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '),tens=['','','twenty','thirty','forty','fifty'];
const num=n=>n<20?ones[n]:tens[n/10|0]+(n%10?'-'+ones[n%10]:'');
const nearNums=n=>[n+1,n-1,n+10,n-10,n%10*10+(n/10|0),n>12&&n<16?(n-10)*10:n+2].filter((x,j,a)=>x>0&&x<=50&&x!==n&&a.indexOf(x)===j);
const GEN={};
{
let bank;
const c=(fam,key,q,a,d,w)=>{bank[`${fam}:${key}`]={k:'c',fam,q,a,d:[...new Set(d)].filter(x=>x!==a),w}};
const o=(fam,key,q,a,w)=>{bank[`${fam}:${key}`]={k:'o',fam,q,a,w}};
const y=(fam,key,q,all,w)=>{bank[`${fam}:${key}`]={k:'y',fam,q,a:all[0],all,w}};
const unit=(id,f)=>{bank=GEN[id]={};f()};
const art=x=>(/^[aeiou]/.test(x)?'an ':'a ')+x;
const cap=s=>s[0].toLocaleUpperCase('tr')+s.slice(1),Cap=s=>s[0].toUpperCase()+s.slice(1);
const low=s=>/^(You|He|She|It|We|They|My)\b/.test(s)?s[0].toLowerCase()+s.slice(1):s;
const boys=['Ali','Mehmet','Efe','Mert','Emir','Kerem'],girls=['Elif','Zeynep','Ece','Defne','Azra','Nehir'];

/* özne, am/is/are, he/she gibi tekil mi */
const SUB=[['I','am'],['You','are'],['He','is'],['She','is'],['We','are'],['They','are'],['Ali','is'],['Elif','is'],['My mum','is'],['Ali and Ece','are'],['My friends','are']];
const beWhy={am:'I ile am kullanılır.',is:'Tek bir kişi (he, she) için is kullanılır.',are:'You, we, they ile are kullanılır.'};
const one=s=>SUB.find(x=>x[0]===s)[1]==='is';
const short=(fam,key,ask,s,yes,no)=>{ /* kısa cevap: yes/no kalıpları özneye göre */
  const P=['I','he','she','they'];
  c(fam,key+':y',`“${ask}” Evet demek istiyorsun. Hangisi doğru?`,`Yes, ${s} ${yes(s)}.`,[...P.map(p=>`Yes, ${p} ${yes(p)}.`),`Yes, ${s} ${no(s)}.`],`Evet cevabı: Yes, ${s} ${yes(s)}.`);
  c(fam,key+':n',`“${ask}” Hayır demek istiyorsun. Hangisi doğru?`,`No, ${s} ${no(s)}.`,[...P.map(p=>`No, ${p} ${no(p)}.`),`No, ${s} ${yes(s)}.`],`Hayır cevabı: No, ${s} ${no(s)}.`)};
const beYes=p=>({I:'am',he:'is',she:'is',they:'are'})[p],beNo=p=>({I:'am not',he:'isn’t',she:'isn’t',they:'aren’t'})[p];

unit('u0',()=>{
  /* sıfat, Türkçesi, ben, sen, biz ekleri, soru eki */
  const ADJ=[['happy','mutlu','yum','sun','yuz','mu'],['sad','üzgün','üm','sün','üz','mü'],['tired','yorgun','um','sun','uz','mu'],['tall','uzun boylu','yum','sun','yuz','mu'],['short','kısa boylu','yum','sun','yuz','mu']];
  for(const[s,b]of SUB)for(const[a]of ADJ){const key=s+':'+a;
    c('be',key,`“${s} ____ ${a}.”`,b,['am','is','are','have'],beWhy[b]);
    c('not',key,`“${s} ____ ${a}.” (değil)`,b==='am'?'am not':b+'n’t',['am not','isn’t','aren’t','don’t'],`“Değil” derken: ${b} not.`);
    c('ask',key,`“____ ${low(s)} ${a}?”`,Cap(b),['Am','Is','Are','Do'],'Soruda '+b+' başa geçer. '+beWhy[b]);
    y('ybe',key,`Boşluğu doldur (am, is, are): “${s} ____ ${a}.”`,[b],beWhy[b])}
  for(const[a,tr,p1,p2,p3,mi]of ADJ){
    const F={I:['Ben '+tr+p1,`Ben ${tr} değilim`],You:['Sen '+tr+p2,`Sen ${tr} değilsin`,`Sen ${tr} ${mi}${p2}?`],He:[`O (erkek) ${tr}`,`O (erkek) ${tr} değil`,`O (erkek) ${tr} ${mi}?`],She:[`O (kız) ${tr}`,`O (kız) ${tr} değil`,`O (kız) ${tr} ${mi}?`],We:['Biz '+tr+p3,`Biz ${tr} değiliz`],They:[`Onlar ${tr}`,`Onlar ${tr} değil`,`Onlar ${tr} ${mi}?`]};
    for(const s in F)F[s].forEach((t,i)=>{const b=SUB.find(x=>x[0]===s)[1],en=[`${s} ${b} ${a}.`,`${s} ${b} not ${a}.`,`${Cap(b)} ${s.toLowerCase()} ${a}?`][i],why=['Sıra: kim, '+b+', nasıl.',`not, ${b} kelimesinden sonra gelir.`,`Soruda ${b} başa geçer.`][i];
      c('mean',s+':'+a+':'+i,`“${en}” ne demek?`,t,[...F[s],...Object.values(F).map(f=>f[i]).filter(Boolean)],why);
      o('obe',s+':'+a+':'+i,t+(i===2?'':'.'),en,why)});
  }
  for(const[ask,s]of[['Are you','I'],['Is he','he'],['Is she','she'],['Are they','they']])for(const[a]of ADJ)short('sh',s+':'+a,`${ask} ${a}?`,s,beYes,beNo);
  const pro=(n,a,w)=>c('pro',n,`“${n}” yerine hangisini kullanırsın?`,a,['he','she','it','we','they'],w);
  boys.forEach(n=>pro(n,'he',n+' bir erkek: he.'));girls.forEach(n=>pro(n,'she',n+' bir kız: she.'));
  pro('my mum','she','mum = anne: she.');pro('my dad','he','dad = baba: he.');
  ['the book','the cat','the ball','the door','the bike','the chair'].forEach(n=>pro(n,'it','Hayvanlar ve eşyalar için it.'));
  boys.forEach((n,i)=>{pro(`${n} and ${girls[i]}`,'they','Birden çok kişi: they.');pro(`${n} and I`,'we','Ben de varım: we.')});
  const TH=[['book','kitap'],['pen','tükenmez kalem'],['pencil','kurşun kalem'],['ruler','cetvel'],['ball','top'],['bag','çanta'],['cat','kedi'],['chair','sandalye'],['eraser','silgi'],['umbrella','şemsiye'],['apple','elma'],['egg','yumurta'],['orange','portakal'],['bike','bisiklet'],['hat','şapka'],['kite','uçurtma']];
  for(const[en,tr]of TH){const v=/^[aeiou]/.test(en);
    c('an',en,`“____ ${en}” (bir ${tr})`,v?'an':'a',['a','an','am','are'],v?`${Cap(en)} ünlü sesle başlar: an ${en}.`:`${Cap(en)} ünsüz sesle başlar: a ${en}.`);
    for(const[n,t]of[['two','iki'],['three','üç'],['four','dört'],['five','beş'],['six','altı']])c('pl',n+':'+en,`“${cap(t)} ${tr}” hangisi?`,`${n} ${en}s`,[`${n} ${en}`,`a ${n} ${en}s`,`${en}s ${n}`],'Birden fazlaysa kelimenin sonuna -s gelir.')}
  for(const[s,b]of SUB)for(const[en]of TH.slice(0,6).concat(TH.slice(13))){const h=b==='is'?'has':'have';
    c('have',s+':'+en,`“${s} ____ ${art(en)}.” (var)`,h,['have','has','are','is'],h==='has'?'He, she, it ile has kullanılır.':'I, you, we, they ile have kullanılır.');
    y('yhave',s+':'+en,`Boşluğu doldur (have, has): “${s} ____ ${art(en)}.”`,[h],h==='has'?'He, she, it ile has kullanılır.':'I, you, we, they ile have kullanılır.')}
  /* eylem, nesne, Türkçe nesne, ben, biz, onlar */
  const ACT=[['like','apples','elma','severim','severiz','sever'],['like','milk','süt','severim','severiz','sever'],['read','books','kitap','okurum','okuruz','okur'],['play','football','futbol','oynarım','oynarız','oynar'],['drink','milk','süt','içerim','içeriz','içer'],['eat','bananas','muz','yerim','yeriz','yer'],['speak','English','İngilizce','konuşurum','konuşuruz','konuşur']];
  for(const[v,n,tn,...t]of ACT)['I','We','They'].forEach((s,i)=>{const tr=`${['Ben','Biz','Onlar'][i]} ${tn} ${t[i]}`,a=`${s} ${v} ${n}.`,w='Sıra: kim, eylem, neyi.';
    c('ord',s+':'+v+':'+n,`“${tr}” hangisi?`,a,[`${s} ${n} ${v}.`,`${Cap(n)} ${v} ${s==='I'?s:s.toLowerCase()}.`,`${Cap(v)} ${s==='I'?s:s.toLowerCase()} ${n}.`],w);o('oord',s+':'+v+':'+n,tr+'.',a,w)});
  const point=(x,tr,near)=>c('this',x,near?`${cap(tr)} elinde. Onu gösterip ne dersin?`:`${cap(tr)} çok uzakta. Onu gösterip ne dersin?`,`${near?'This':'That'} is ${art(x)}.`,[`This is ${art(x)}.`,`That is ${art(x)}.`,`They are ${art(x)}.`,`Where is ${art(x)}?`],near?'Yakındaki şey için this.':'Uzaktaki şey için that.');
  TH.filter(x=>!['bike','chair','cat','kite'].includes(x[0])).forEach(x=>point(...x,1));
  [['door','kapı'],['window','pencere'],['desk','sıra'],['board','tahta'],['chair','sandalye'],['bike','bisiklet'],['kite','uçurtma']].forEach(x=>point(...x,0));
  const qw=(key,q,a,w)=>c('qw',key,q,a,['What','Who','Where','How old'].concat(a==='How'?[]:a),w);
  TH.slice(0,10).forEach(([x])=>{qw('what:'+x,`“____ is this?” “It’s ${art(x)}.”`,'What','Eşyayı sorarken what, yani “ne”.');qw('where:'+x,`“____ is my ${x}?” “It’s on the desk.”`,'Where','Yer sorarken where, yani “nerede”.');
    c('ans','what:'+x,'“What is this?” sorusunun cevabı hangisi?',`It’s ${art(x)}.`,['I’m ten.','I’m fine, thanks.','She’s Elif.','Yes, I am.'],'What bir eşyayı sorar.')});
  girls.forEach(n=>{qw('who:'+n,`“____ is she?” “She’s ${n}.”`,'Who','Kişiyi sorarken who, yani “kim”.');c('ans','who:'+n,'“Who is she?” sorusunun cevabı hangisi?',`She’s ${n}.`,['She’s ten.','It’s a book.','I’m fine, thanks.','She’s happy.'],'Who kişinin kim olduğunu sorar.')});
  [7,8,9,10,11,12].forEach(n=>{qw('old:'+n,`“____ are you?” “I’m ${num(n)}.”`,'How old','Yaş sorarken how old, yani “kaç yaşında”.');c('ans','old:'+n,'“How old are you?” sorusunun cevabı hangisi?',`I’m ${num(n)}.`,['I’m fine, thanks.','I’m Ali.','It’s a pen.','I’m happy.'],'How old yaş sorar.')});
  qw('how','“____ are you?” “I’m fine, thanks.”','How','How are you? = Nasılsın?');
  const CO=UNITS[0].groups.find(g=>g[0]==='Renkler')[1];
  for(const[x,tr]of[['bag','çanta'],['ball','top'],['door','kapı'],['book','kitap'],['bike','bisiklet'],['hat','şapka']])for(const[en,t]of CO)c('col',x+':'+en,`“The ${x} is ${en}.” ${cap(tr)} ne renk?`,t,CO.map(z=>z[1]),`${en} = ${t}`);
  for(const[en,t]of CO)y('ycol',en,`“${t}” rengini İngilizce yaz.`,[en],`${en} = ${t}`);
  [['Sabah okula geldin. Öğretmenine ne dersin?','Good morning'],['Uyumaya gidiyorsun. Annene ne dersin?','Good night'],['Okuldan ayrılıyorsun. Arkadaşına ne dersin?','Goodbye'],['Arkadaşın sana hediye verdi. Ne dersin?','Thank you'],['Arkadaşına nasıl olduğunu soracaksın. Ne dersin?','How are you?']].forEach(([q,a],i)=>c('hi',i,q,a,['Good morning','Good night','Goodbye','Thank you','How are you?'],`${a} = ${UNITS[0].groups[2][1].find(z=>z[0]===a)[1]}`));
});

unit('u1',()=>{
  /* eylem, yap, yapma, yapabilir miyim, yapar mısın */
  const R=[['open the window','Pencereyi aç','Pencereyi açma','Pencereyi açabilir miyim?','Pencereyi açar mısın?'],['close the window','Pencereyi kapat','Pencereyi kapatma','Pencereyi kapatabilir miyim?','Pencereyi kapatır mısın?'],['open the door','Kapıyı aç','Kapıyı açma','Kapıyı açabilir miyim?','Kapıyı açar mısın?'],['close the door','Kapıyı kapat','Kapıyı kapatma','Kapıyı kapatabilir miyim?','Kapıyı kapatır mısın?'],['clean the board','Tahtayı sil','Tahtayı silme','Tahtayı silebilir miyim?','Tahtayı siler misin?'],['turn on the lights','Işıkları aç','Işıkları açma','Işıkları açabilir miyim?','Işıkları açar mısın?'],['turn off the lights','Işıkları kapat','Işıkları kapatma','Işıkları kapatabilir miyim?','Işıkları kapatır mısın?'],['open your book','Kitabını aç','Kitabını açma','Kitabını açabilir miyim?','Kitabını açar mısın?'],['close your book','Kitabını kapat','Kitabını kapatma','Kitabını kapatabilir miyim?','Kitabını kapatır mısın?'],['sit down','Otur','Oturma','Oturabilir miyim?','Oturur musun?'],['stand up','Ayağa kalk','Ayağa kalkma','Ayağa kalkabilir miyim?','Ayağa kalkar mısın?'],['come here','Buraya gel','Buraya gelme','Buraya gelebilir miyim?','Buraya gelir misin?']];
  const why=['Komut doğrudan eylemle başlar.','Don’t “yapma” anlamı verir.','Can I …? ile izin isteriz.','Can you …? ile rica ederiz.'];
  R.forEach(([v,...t],r)=>{const E=[`${Cap(v)}.`,`Don’t ${v}.`,`Can I ${v}?`,`Can you ${v}?`],other=R[(r+3)%R.length];
    t.forEach((tr,i)=>{
      c('mean',v+':'+i,`“${E[i]}” ne demek?`,tr,[...t,other[i+1]],why[i]);
      c('say',v+':'+i,`“${tr}” hangisi?`,E[i],i===1?[E[0],`No ${v}.`,`Not ${v}.`,E[3]]:E,why[i]);
      if(E[i].split(' ').length>2&&!v.startsWith('turn'))o('osay',v+':'+i,tr+(i>1?'':'.'),E[i],why[i])});
    c('dont',v,`“____ ${v}!” (${t[1].toLocaleLowerCase('tr')})`,'Don’t',['Not','No','Are'],why[1]);
    c('may',v,`“____ I ${v}, please?”`,r%2?'May':'Can',['Are','Don’t','Is'],'İzin isterken May I ya da Can I deriz.');
    c('canu',v,`“____ you ${v}, please?”`,'Can',['Are','Is','Don’t'],why[3]);
    y('ydont',v,`Boşluğu doldur: “____ ${v}!” (${t[1].toLocaleLowerCase('tr')})`,['Don’t','Do not'],why[1])});
  for(let n=1;n<=50;n++){const d=nearNums(n).map(num);
    c('nw',n,`${n} sayısı İngilizce nasıl söylenir?`,num(n),d,`${n} = ${num(n)}`);
    c('nr',n,`“${num(n)}” hangi sayıdır?`,String(n),nearNums(n).map(String),`${num(n)} = ${n}`);
    if(n<47)c('next',n,`“${num(n)}, ${num(n+1)}, ____” Sıradaki sayı hangisi?`,num(n+2),nearNums(n+2).filter(x=>x!==n&&x!==n+1).map(num),`${n}, ${n+1}, ${n+2}: ${num(n+2)}.`);
    if(n>13)c('big',n,'Hangisi en büyük sayıdır?',num(n),[n-1,n-2,n-10,n-3].map(num),`${num(n)} = ${n}`);
    y('ynum',n,`${n} sayısını İngilizce yaz.`,n>20&&n%10?[num(n),num(n).replace('-',' ')]:[num(n)],`${n} = ${num(n)}`)}
  for(let a=2;a<=20;a++)for(let b=2;b<=12;b++)c('sum',a+'+'+b,`“${num(a)} + ${num(b)}” kaç eder?`,num(a+b),nearNums(a+b).map(num),`${a} + ${b} = ${a+b}, yani ${num(a+b)}.`);
  [['Yanlış yazdın, silmek istiyorsun. Ne kullanırsın?','an eraser',['a ruler','a chair','a bin']],['Yoruldun, oturmak istiyorsun. Neye oturursun?','a chair',['a pencil','a window','a ruler']],['Kalemlerini nereye koyarsın?','in the pencil case',['on the window','in the bin','on the door']],['Kitaplarını okula neyle taşırsın?','a school bag',['a ruler','a pen','scissors']],['Öğretmen ders anlatırken nereye yazar?','on the board',['on the chair','on the door','in the bin']],['Sınıfa nereden girersin?','the door',['the board','the desk','the bin']]].forEach(([q,a,d],i)=>c('use',i,q,a,d,'Sınıf eşyalarını Kelimeler bölümünde dinleyebilirsin.'));
});

unit('u2',()=>{
  /* ülke, milliyet, -den, -denim, Türkçe milliyet, soru eki, kıta */
  const C=[['Türkiye','Turkish','Türkiye’den','im','Türk','mü'],['Germany','German','Almanya’dan','ım','Alman','mı','Europe'],['France','French','Fransa’dan','ım','Fransız','mı','Europe'],['England','English','İngiltere’den','im','İngiliz','mi','Europe'],['Spain','Spanish','İspanya’dan','ım','İspanyol','mu','Europe'],['Italy','Italian','İtalya’dan','ım','İtalyan','mı','Europe'],['Russia','Russian','Rusya’dan','ım','Rus','mu'],['Japan','Japanese','Japonya’dan','ım','Japon','mu','Asia'],['China','Chinese','Çin’den','im','Çinli','mi','Asia'],['Azerbaijan','Azerbaijani','Azerbaycan’dan','ım','Azerbaycanlı','mı'],['Egypt','Egyptian','Mısır’dan','ım','Mısırlı','mı','Africa'],['the USA','American','Amerika’dan','ım','Amerikalı','mı','North America']];
  const co=C.map(x=>x[0]),na=C.map(x=>x[1]),KI=['Europe','Asia','Africa','North America','South America','Antarctica'];
  C.forEach(([en,nat,from,p,tr,mi,kita],i)=>{const o3=k=>[1,4,7].map(j=>k[(i+j)%C.length]);
    for(const s of['I’m','He’s','She’s','They’re']){
      c('nat',s+':'+en,`“${s} from ${en}. ${s} ____.”`,nat,[en,...o3(na).slice(0,2)],`${en} ülke, ${nat} milliyettir.`);
      c('cou',s+':'+en,`“${s} ${nat}. ${s} from ____.”`,en,[nat,...o3(co).slice(0,2)],`from’dan sonra ülke gelir: ${en}.`)}
    ['Emma','Leo','Mia','Tom'].forEach(n=>c('read',n+':'+en,`“This is ${n}. ${/Emma|Mia/.test(n)?'She':'He'} is from ${en}.” ${n} için hangisi doğru?`,`${from} geliyor`,C.map(x=>x[2]+' geliyor'),`from “-den, -dan” demektir: ${from}.`));
    if(kita)c('kita',en,`“${Cap(en)} is in ____.”`,kita,KI,`${Cap(en)} ${kita} kıtasındadır.`);
    c('type','ulke:'+en,'Hangisi bir ülkedir?',en,[na[(i+2)%12],na[(i+5)%12],KI[i%6],KI[(i+1)%6]],`${en} bir ülke adıdır.`);
    c('type','mil:'+nat,'Hangisi bir milliyettir?',nat,[co[(i+2)%12],co[(i+5)%12],KI[i%6],KI[(i+1)%6]],`${nat} = ${tr}`);
    o('ofrom','I:'+en,`Ben ${from}${p}.`,`I am from ${en}.`,'I am + from + ülke.');
    o('ofrom','She:'+en,`O (kız) ${from}.`,`She is from ${en}.`,'She is + from + ülke.');
    o('ofrom','They:'+en,`Onlar ${from}.`,`They are from ${en}.`,'They are + from + ülke.');
    o('oask','he:'+en,`O (erkek) ${tr} ${mi}?`,`Is he ${nat}?`,'Soruda is başa geçer.');
    o('oask','she:'+en,`O (kız) ${tr} ${mi}?`,`Is she ${nat}?`,'Soruda is başa geçer.');
    for(const[ask,s]of[['Are you','I'],['Is he','he'],['Is she','she'],['Are they','they']])short('sh',s+':'+nat,`${ask} ${nat}?`,s,beYes,beNo);
    if(i<9)y('ynat',en,`Milliyeti yaz: “He’s from ${en}. He’s ____.”`,[nat],`${en} → ${nat}`)});
  KI.forEach((k,i)=>c('type','kita:'+k,'Hangisi bir kıtadır?',k,[co[i],co[(i+4)%12],na[(i+2)%12],na[(i+7)%12]],`${k} bir kıtadır.`));
  for(const[s,b]of SUB.slice(1))for(const k of['c','y']){const q=`“Where ____ ${low(s)} from?”`;k==='c'?c('wb',s,q,b,['is','are','am','do'],beWhy[b]):y('ywb',s,'Boşluğu doldur (is, are): '+q,[b],beWhy[b])}
  const D={north:'kuzeyinde',south:'güneyinde',east:'doğusunda',west:'batısında',middle:'ortasında'};
  /* şehir, yön, şık olarak kullanılmayacak yakın yön */
  for(const[s,d,x]of[['Samsun','north'],['Sinop','north'],['Trabzon','north','east'],['Zonguldak','north','west'],['Antalya','south','west'],['Mersin','south','middle'],['Adana','south','east'],['Van','east','south'],['Ağrı','east','north'],['Muş','east','south'],['İzmir','west'],['Manisa','west'],['Aydın','west','south'],['Ankara','middle','north'],['Konya','middle','south'],['Kayseri','middle','east'],['Kırşehir','middle']]){
    c('city',s,`“Where is ${s}?” “It’s in the ____ of Türkiye.”`,d,Object.keys(D).filter(k=>k!==x),`${s} Türkiye’nin ${D[d]}: ${d}.`);
    c('dir',s,`“${s} is in the ${d} of Türkiye.” ${s} nerede?`,'Türkiye’nin '+D[d],Object.values(D).map(z=>'Türkiye’nin '+z),`${d}: Türkiye’nin ${D[d]}`);
    o('ocity','w:'+s,`${s} nerede?`,`Where is ${s}?`,'Where is + yer adı.');o('ocity','a:'+s,`${s} Türkiye’nin ${D[d]}.`,`${s} is in the ${d} of Türkiye.`,'in the + yön + of + ülke.')}
  [['north','south','kuzey','yukarı'],['south','north','güney','aşağı'],['east','west','doğu','sağ'],['west','east','batı','sol']].forEach(([a,b,t,m])=>{c('op',a,`“${a}” kelimesinin tersi hangisi?`,b,['north','south','east','west','middle'].filter(z=>z!==a),`${a} ve ${b} karşılıklı yönlerdir.`);c('map',a,`Haritada ${m} taraf hangi yöndür?`,a,['north','south','east','west'],`${a} = ${t}`);y('ydir',a,`“${t}” yönünü İngilizce yaz.`,[a],`${a} = ${t}`)});
});

unit('u3',()=>{
  /* eylem, yapabilir, yapama(m/z) */
  const VB=[['run','koşabilir','koşama'],['jump','zıplayabilir','zıplayama'],['swim','yüzebilir','yüzeme'],['fly','uçabilir','uçama'],['climb','tırmanabilir','tırmanama'],['sing','şarkı söyleyebilir','şarkı söyleyeme'],['dance','dans edebilir','dans edeme'],['draw','resim çizebilir','resim çizeme'],['read','okuyabilir','okuyama'],['write','yazabilir','yazama'],['ride a bike','bisiklete binebilir','bisiklete bineme'],['play the guitar','gitar çalabilir','gitar çalama'],['speak English','İngilizce konuşabilir','İngilizce konuşama']];
  VB.forEach(([v,can,cant],i)=>{
    const T={I:['Ben '+can+'im','Ben '+cant+'m'],He:['O (erkek) '+can,'O (erkek) '+cant+'z'],She:['O (kız) '+can,'O (kız) '+cant+'z']};
    for(const s in T)[0,1].forEach(n=>{const w=n?'can’t = yapamamak':'can = yapabilmek',en=`${s} ${n?'can’t':'can'} ${v}.`,ot=VB[(i+4)%13];
      c('mean',s+':'+v+':'+n,`“${en}” ne demek?`,T[s][n],[T.I[n],T.He[n],T.She[n],T[s][1-n]],w);
      c('fill',s+':'+v+':'+n,`“${s} ____ ${v}.” (${T[s][n]})`,n?'can’t':'can',['can','can’t','is','are'],w);
      c('form',s+':'+v+':'+n,`“${T[s][n]}” hangisi?`,en,[`${s} ${n?'can':'can’t'} ${v}.`,`${s} ${v} ${n?'can’t':'can'}.`,`${s} ${n?'can’t':'can'} ${ot[0]}.`],'Sıra: kim, can ya da can’t, eylem.');
      o('ocan',s+':'+v+':'+n,T[s][n]+'.',en,n?'can’t + yalın eylem.':'can + yalın eylem.')});
    o('ocan','you:'+v,`Sen ${can} misin?`,`Can you ${v}?`,'Soruda can başa geçer.');
    for(const[p,s]of[['you','I'],['he','he'],['she','she'],['they','they']])short('sh',s+':'+v,`Can ${p} ${v}?`,s,()=>'can',()=>'can’t');
    const a=VB[(i+2)%13],b=VB[(i+5)%13],z=VB[(i+7)%13];
    [['Mina','she'],['Zuzu','he']].forEach(([n,p])=>c('read',n+':'+v,`“${n} can ${a[0]} and ${b[0]}, but ${p} can’t ${v}.” ${n} neyi yapamaz?`,cap(cant)+'z',[a,b,z].map(q=>cap(q[2])+'z'),`can’t ${v} = ${cant}z`))});
  [['A fish','swim'],['A duck','swim'],['A bird','fly'],['A parrot','fly'],['A monkey','climb'],['A rabbit','jump'],['A horse','run'],['A dog','run']].forEach(([n,v])=>{
    c('ani',n,`“${n} can ____.”`,v,['read','write','speak English','ride a bike','play the guitar'].filter(z=>n!=='A parrot'||z!=='speak English'),`${n} can ${v}.`);
    ['read a book','ride a bike','play the guitar','write'].forEach(z=>c('anin',n+':'+z,`“${n} ____ ${z}.”`,'can’t',['can','is','are'],'Bunu hayvanlar yapamaz: can’t.'))});
  /* eşya, benim, senin, onun */
  const IT=[['bag','çantam','çantan','çantası'],['ball','topum','topun','topu'],['hat','şapkam','şapkan','şapkası'],['umbrella','şemsiyem','şemsiyen','şemsiyesi'],['bike','bisikletim','bisikletin','bisikleti'],['kite','uçurtmam','uçurtman','uçurtması'],['book','kitabım','kitabın','kitabı'],['watch','kol saatim','kol saatin','kol saati'],['toy car','oyuncak arabam','oyuncak araban','oyuncak arabası']];
  const PO=['my','your','his','her'],pw={my:'my = benim',your:'your = senin',his:'Erkeğin eşyası için his.',her:'Kızın eşyası için her.'};
  IT.forEach(([x,m,yo,h])=>{const t={my:'Benim '+m,your:'Senin '+yo,his:'Onun (erkek) '+h,her:'Onun (kız) '+h};
    for(const p of PO){c('pmean',p+':'+x,`“It’s ${p} ${x}.” ne demek?`,t[p],Object.values(t),pw[p]);
      o('oposs',p+':'+x,`Bu ${t[p][0].toLocaleLowerCase('tr')+t[p].slice(1)}.`,`This is ${p} ${x}.`,pw[p])}
    o('oposs','whose:'+x,`Bu kimin ${h}?`,`Whose ${x} is this?`,'Whose’dan hemen sonra eşya gelir.');
    c('poss','I:'+x,`“I have ${art(x)}. It is ____ ${x}.”`,'my',PO,pw.my);c('poss','You:'+x,`“You have ${art(x)}. It is ____ ${x}.”`,'your',PO,pw.your);
    [[boys,'his','He'],[girls,'her','She']].forEach(([l,p,s])=>l.forEach((n,j)=>{
      c('poss',n+':'+x,`“${n} has ${art(x)}. It is ____ ${x}.”`,p,PO,pw[p]);
      if(j<3)c('own',n+':'+x,`“Whose ${x} is this?” Sahibi ${n}. Ne dersin?`,`It’s ${p} ${x}.`,PO.map(q=>`It’s ${q} ${x}.`),pw[p]);
      y('yposs',n+':'+x,`Boşluğu doldur (his, her): “This is ${n}. It’s ____ ${x}.”`,[p],pw[p])}));
    c('who',x,`“____ ${x} is this?” “It’s my ${x}.”`,'Whose',['Where','Who','How'],'Whose “kimin” demektir.')});
  for(const n of['Zuzu','Kiki','Momo'])for(const[A,B]of[[['tall','uzun boylu'],['short','kısa boylu']],[['big','büyük'],['small','küçük']]])for(const a of[A,B])for(const s of[['fast','hızlı'],['slow','yavaş']])
    c('look',n+':'+a[0]+':'+s[0],`“${n} is ${a[0]} and ${s[0]}.” ${n} nasıldır?`,cap(`${a[1]} ve ${s[1]}`),[A,B].flatMap(p=>['hızlı','yavaş'].map(q=>cap(`${p[1]} ve ${q}`))),`${a[0]} = ${a[1]}, ${s[0]} = ${s[1]}`);
  for(const n of['Kiki','Luna','Momo'])for(const e of[['blue','Mavi'],['green','Yeşil']])for(const h of[['long','uzun'],['short','kısa']])
    c('look',n+':'+e[0]+':'+h[0]+'hair',`“${n} has ${e[0]} eyes and ${h[0]} hair.” ${n} nasıldır?`,`${e[1]} gözlü, ${h[1]} saçlı`,['Mavi','Yeşil'].flatMap(p=>['uzun','kısa'].map(q=>`${p} gözlü, ${q} saçlı`)),`${e[0]} eyes: ${e[1].toLowerCase()} gözler, ${h[0]} hair: ${h[1]} saç`);
  [['tall','short'],['fast','slow'],['big','small']].flatMap(([a,b])=>[[a,b],[b,a]]).forEach(([a,b])=>{if(a!=='short')c('op',a,`“${a}” kelimesinin tersi hangisi?`,b,['strong','fast','big','slow','tall'].filter(z=>z!==a&&!(b==='small'&&z==='short')),`${a} ve ${b} zıt anlamlıdır.`)});
});

unit('u4',()=>{
  /* eylem-ing, devamı, Türkçesi, uygun olmayan eylemler */
  const H=[['reading','books','kitap okumayı','riding swimming listening'],['reading','comics','çizgi roman okumayı','riding listening skipping'],['watching','cartoons','çizgi film izlemeyi','listening riding skipping'],['drawing','pictures','resim çizmeyi','riding listening skipping'],['listening','to music','müzik dinlemeyi','watching reading riding'],['doing','puzzles','yapboz yapmayı','riding flying listening'],['taking','photos','fotoğraf çekmeyi','riding listening swimming'],['flying','a kite','uçurtma uçurmayı','reading listening doing'],['riding','a bike','bisiklete binmeyi','reading listening doing'],['making','a cake','pasta yapmayı','riding listening flying'],['playing','chess','satranç oynamayı','reading riding listening'],['playing','football','futbol oynamayı','reading riding flying'],['playing','basketball','basketbol oynamayı','reading riding flying'],['playing','volleyball','voleybol oynamayı','doing riding reading'],['playing','computer games','bilgisayar oyunu oynamayı','riding listening skipping'],['playing','hide and seek','saklambaç oynamayı','riding reading listening'],['skipping','rope','ip atlamayı','reading listening riding'],['swimming','','yüzmeyi'],['camping','','kamp yapmayı'],['dancing','','dans etmeyi'],['singing','','şarkı söylemeyi']].map(h=>({en:(h[0]+' '+h[1]).trim(),v:h[0],r:h[1],tr:h[2],bad:(h[3]||'').split(' ')}));
  const P=SUB.filter(x=>x[0]!=='My friends');
  const TR={I:['Ben','severim','sevmem'],You:['Sen','seversin','sevmezsin'],He:['O (erkek)','sever','sevmez'],She:['O (kız)','sever','sevmez'],We:['Biz','severiz','sevmeyiz'],They:['Onlar','sever','sevmez']};
  H.forEach((h,i)=>{const o1=H[(i+5)%21],o2=H[(i+9)%21],o3=H[(i+14)%21];
    for(const[s]of P){const S=one(s),l=S?'likes':'like',key=s+':'+h.en;
      if(h.r&&['I','She','They','Ali'].includes(s))c('gap',key,`“${s} ${l} ____ ${h.r}.”`,h.v,h.bad,`${h.en} = ${h.tr.replace(/y[ıi]$/,'k')}`);
      c('like',key,`“${s} ____ ${h.en}.” (sevmek)`,l,['like','likes','liking','is like'],S?'Tek kişide (he, she) like, -s alır: likes.':'I, you, we, they ile like, ek almaz.');
      c('dont',key,`“${s} ____ like ${h.en}.” (sevmez)`.replace('sevmez',s==='I'?'sevmem':s==='You'?'sevmezsin':s==='We'?'sevmeyiz':'sevmez'),S?'doesn’t':'don’t',['don’t','doesn’t','isn’t','not'],S?'He ve she ile doesn’t gelir.':'I, you, we, they ile don’t gelir.');
      if(s!=='I')c('do',key,`“____ ${low(s)} like ${h.en}?”`,S?'Does':'Do',['Do','Does','Is','Are'],S?'He ve she ile soru Does ile başlar.':'I, you, we, they ile soru Do ile başlar.');
      y('ylike',key,`Boşluğu doldur (like, likes): “${s} ____ ${h.en}.”`,[l],S?'He ve she ile likes.':'I, you, we, they ile like.');
      if(s!=='I')y('ydo',key,`Boşluğu doldur (Do, Does): “____ ${low(s)} like ${h.en}?”`,[S?'Does':'Do'],S?'He ve she ile Does.':'I, you, we, they ile Do.')}
    for(const s in TR){const[k,a,n]=TR[s],S=one(s);[0,1].forEach(j=>{const en=j?`${s} ${S?'doesn’t':'don’t'} like ${h.en}.`:`${s} ${S?'likes':'like'} ${h.en}.`,tr=x=>`${k} ${x.tr} ${j?n:a}`,w=j?'don’t ve doesn’t “sevmemek” anlamı verir.':'like + eylem-ing: yapmayı sevmek.';
      c('mean',s+':'+h.en+':'+j,`“${en}” ne demek?`,tr(h),[`${k} ${h.tr} ${j?a:n}`,tr(o1),tr(o2)],w);o('olike',s+':'+h.en+':'+j,tr(h)+'.',en,w)})}
    o('olike','you?:'+h.en,`Sen ${h.tr} sever misin?`,`Do you like ${h.en}?`,'Soru Do ile başlar.');
    for(const[p,s]of[['Do you','I'],['Does he','he'],['Does she','she'],['Do they','they']])short('sh',s+':'+h.en,`${p} like ${h.en}?`,s,q=>/he$/.test(q)?'does':'do',q=>/he$/.test(q)?'doesn’t':'don’t');
    [['Efe','he'],['Ela','she']].forEach(([n,p])=>['sevmez','sever'].forEach((t,j)=>c('read',n+':'+h.en+':'+j,`“${n} likes ${j?h.en:o1.en}, but ${p} doesn’t like ${j?o1.en:h.en}.” ${n} neyi ${t}?`,cap(h.tr),[o1,o2,o3].map(z=>cap(z.tr)),j?'likes = sever':'doesn’t like = sevmez')))});
  [['play','playing','plaing','playying','plaiing'],['read','reading','readding','reeding','readeing'],['draw','drawing','drawwing','draweing','draing'],['fly','flying','fliing','flyying','flieing'],['ride','riding','rideing','ridding','rideng'],['dance','dancing','danceing','danccing','danceng'],['take','taking','takeing','takking','takeng'],['make','making','makeing','makking','makeng'],['write','writing','writeing','writting','writeng'],['swim','swimming','swiming','swimeing','swimmeing'],['run','running','runing','runeing','runneing'],['skip','skipping','skiping','skipeing','skippeing']].forEach(([v,a,...d],i)=>{const w=i<4?'Doğrudan -ing eklenir.':i<9?'Sondaki e düşer, sonra -ing gelir.':'Son harf iki kez yazılır.';c('ing',v,`“${v} + ing” nasıl yazılır?`,a,d,w);y('ying',v,`“${v}” kelimesine -ing ekle ve yaz.`,[a],w)});
});

/* ---------- Boşluğa yaz: yalnızca yazma alıştırmasında çıkan sorular (f:1) ---------- */
const f=(fam,key,q,all,w)=>{y(fam,key,q,all,w);bank[`${fam}:${key}`].f=1};
const more=(id,fn)=>{bank=GEN[id];fn(Object.entries(bank))};
const long={'am not':['’m not'],'isn’t':['is not'],'aren’t':['are not'],'can’t':['cannot','can not'],'don’t':['do not'],'doesn’t':['does not']};
const alt=a=>[a,...long[a]||[]];
/* çoktan seçmeli bir kalıbı yazma sorusuna çevirir; h: ipucu, all: kabul edilen cevaplar */
const turn=(E,fam,h,all)=>{for(const[k,q]of E)if(q.fam===fam&&q.k==='c'){const key=k.slice(fam.length+1),A=all?all(q.a,key):alt(q.a);if(A)f('f'+fam,key,q.q.replace('Sıradaki sayı hangisi?','Sıradaki sayıyı yaz.')+(h?h(q.a,key):''),A,q.w)}};
const shorts=E=>{for(const[k,q]of E)if(q.fam==='sh'){const m=/^(Yes|No), (\w+) (.+)\.$/.exec(q.a);f('fsh',k.slice(3),`${q.q.split('”')[0]}” “${m[1]}, ${m[2]} ____.”`,alt(m[3]),q.w)}};
const thing=(en,tr,w)=>f('fthing',en,`“This is ${/^[aeiou]/.test(en)?'an':'a'} ____.” (${tr})`,[en,...({eraser:['rubber'],bike:['bicycle'],bin:['dustbin'],board:['blackboard','whiteboard'],'school bag':['schoolbag','bag'],'pencil case':['pencilcase'],ball:[]}[en]||[])],`${en} = ${tr}`);
more('u0',E=>{
  turn(E,'not');turn(E,'an',()=>' (a, an)');shorts(E);
  const Q={What:'ne',Who:'kim',Where:'nerede','How old':'kaç yaşında',How:'nasıl'};turn(E,'qw',a=>` (${Q[a]})`);
  for(const[en,tr]of[['book','kitap'],['pen','tükenmez kalem'],['ball','top'],['bag','çanta'],['cat','kedi'],['apple','elma'],['chair','sandalye']])for(const[n,t]of[['two','iki'],['three','üç'],['four','dört']])f('fpl',n+':'+en,`“${n} ____” (${t} ${tr})`,[en+'s'],'Birden fazlaysa kelimenin sonuna -s gelir.');
  UNITS[0].groups.find(g=>g[0]==='Renkler')[1].forEach(([en,t])=>f('fcol',en,`“The ball is ____.” (${t})`,[en],`${en} = ${t}`));
});
more('u1',E=>{
  turn(E,'may',null,()=>['Can','May','Could']);turn(E,'canu',null,()=>['Can','Could','Will','Would']);
  turn(E,'next',null,(a,n)=>n<=30?[a,a.replace('-',' ')]:null);
  UNITS[1].groups[0][1].filter(w=>w[0]!=='scissors').forEach(w=>thing(...w));
  [['____ the window, please.','aç','Open'],['____ the door, please.','kapat','Close'],['____ the board, please.','sil','Clean'],['____ your hand.','kaldır','Raise'],['____ to me.','dinle','Listen'],['Stand ____.','ayağa kalk','up'],['Sit ____.','otur','down'],['Line ____.','sıraya gir','up'],['Come ____.','buraya gel','here'],['Turn ____ the lights.','ışıkları aç','on'],['Turn ____ the lights.','ışıkları kapat','off'],['May I come ____?','girebilir miyim','in'],['May I go ____?','çıkabilir miyim','out'],['Open the ____, please.','pencereyi aç','window'],['Clean the ____, please.','tahtayı sil','board']].forEach(([q,t,a])=>f('frule',q+t,`“${q}” (${t})`,a==='Close'?[a,'Shut']:a==='Raise'?[a,'Put up']:a==='board'?[a,'blackboard','whiteboard']:[a],'Doğru cümle: '+q.replace('____',a)));
});
more('u2',E=>{
  const X={Türkiye:['Türkiye','Turkiye','Turkey'],'the USA':['the USA','USA','America'],England:['England','the UK','UK']};
  turn(E,'nat',null,a=>/Azer|Egyp/.test(a)?null:[a]);turn(E,'cou',null,a=>X[a]||[a]);shorts(E);
  const K=Object.fromEntries(UNITS[2].groups[2][1]);turn(E,'kita',a=>` (${K[a]})`);
  const D={north:'kuzey',south:'güney',east:'doğu',west:'batı',middle:'orta'};turn(E,'city',a=>` (${D[a]})`,a=>a==='middle'?[a,'centre','center']:[a]);
  ['you','he','she','they','Ali'].forEach(s=>{const b=/you|they/.test(s)?'are':'is';f('ffrom',s,`“Where ${b} ${s} ____?” (nereli)`,['from'],'Where … from? nereli olduğunu sorar.');f('fwhere',s,`“____ ${b} ${s} from?” (nereli)`,['Where'],'Yer sorarken where kullanırız.')});
});
more('u3',E=>{
  turn(E,'fill');turn(E,'who',()=>' (kimin)');shorts(E);
  turn(E,'poss',null,(a,k)=>/^(I|You):/.test(k)?[a]:null);
  UNITS[3].groups[0][1].forEach(([en,tr])=>{const[v,...r]=en.split(' '),t=r.length?tr:tr;f('fverb',en,`“I can ____${r.length?' '+r.join(' '):''}.” (${t})`,v==='draw'?[v,'paint']:[v],`${en} = ${tr}`)});
  UNITS[3].groups[2][1].forEach(w=>thing(...w));
  [['tall','uzun boylu'],['short','kısa boylu'],['strong','güçlü'],['fast','hızlı'],['slow','yavaş'],['small','küçük']].forEach(([a,t])=>f('flook',a,`“He is ____.” (${t})`,a==='small'?[a,'little']:a==='fast'?[a,'quick']:[a],`${a} = ${t}`));
});
more('u4',E=>{
  const G={reading:'okumak',watching:'izlemek',drawing:'çizmek',listening:'dinlemek',doing:'yapmak',taking:'çekmek',flying:'uçurmak',riding:'binmek',making:'yapmak',playing:'oynamak',skipping:'atlamak'};
  turn(E,'gap',a=>` (${G[a]})`,(a,k)=>k.endsWith('a cake')?[a,'baking']:k.endsWith('puzzles')?[a,'making']:[a]);turn(E,'dont');shorts(E);
  UNITS[4].groups.slice(0,2).flatMap(g=>g[1]).filter(w=>/ing (?!to )\w+$/.test(w[0])).forEach(([en,tr])=>{const n=en.split(' ').slice(1).join(' ');f('fnoun',en,`“I like ${en.split(' ')[0]} ____.” (${tr})`,n==='football'?[n,'soccer']:n==='pictures'?[n,'a picture']:n==='photos'?[n,'pictures','a photo']:n==='books'?[n,'a book']:n==='comics'?[n,'comic books']:[n],`${en} = ${tr}`)});
  [['swimming','yüzmek'],['camping','kamp yapmak'],['dancing','dans etmek'],['singing','şarkı söylemek']].forEach(([a,t])=>['I like','I don’t like','Do you like'].forEach(b=>f('fhob',b+a,`“${b} ____${b[0]==='D'?'?':'.'}” (${t})`,[a],`like + eylem-ing: ${a}`)));
});

/* ---------- Cümle kur: yalnızca cümle alıştırmasında çıkan sorular ---------- */
const g=(fam,key,q,a,w,...alts)=>{o(fam,key,q,a,w);Object.assign(bank[`${fam}:${key}`],{f:1,alts})};
const mi=t=>({a:'mı',ı:'mı',o:'mu',u:'mu',e:'mi',i:'mi',ö:'mü',ü:'mü'})[[...t].reverse().find(x=>'aıoueiöü'.includes(x))];
const min=t=>{const m=mi(t);return m+'s'+m[1]+'n'},im=t=>{const v=mi(t)[1];return t+(/[aıoueiöü]$/.test(t)?'y':'')+v+'m'};
more('u0',()=>{
  for(const[en,m,s,h]of[['book','kitabım','kitabın','kitabı'],['ball','topum','topun','topu'],['bag','çantam','çantan','çantası'],['cat','kedim','kedin','kedisi'],['pencil','kurşun kalemim','kurşun kalemin','kurşun kalemi'],['ruler','cetvelim','cetvelin','cetveli'],['bike','bisikletim','bisikletin','bisikleti'],['kite','uçurtmam','uçurtman','uçurtması']]){
    const w='have ve has “var” demektir. He, she, it ile has.';
    g('ghave','I'+en,`Benim bir ${m} var.`,`I have a ${en}.`,w);g('ghave','You'+en,`Senin bir ${s} var.`,`You have a ${en}.`,w);g('ghave','He'+en,`Onun (erkek) bir ${h} var.`,`He has a ${en}.`,w);g('ghave','She'+en,`Onun (kız) bir ${h} var.`,`She has a ${en}.`,w);
    g('gwhere',en,`Benim ${m} nerede?`,`Where is my ${en}?`,'Soru kelimesi where en başta, sonra is.')}
  for(const[en,tr]of[['book','kitap'],['pencil','kurşun kalem'],['ruler','cetvel'],['chair','sandalye'],['door','kapı'],['cat','kedi'],['eraser','silgi'],['umbrella','şemsiye'],['apple','elma']]){const a=art(en);
    g('gthis','t'+en,`Bu bir ${tr}.`,`This is ${a}.`,'Yakındaki şey için this.');g('gthis','f'+en,`Şu bir ${tr}.`,`That is ${a}.`,'Uzaktaki şey için that.');g('gthis','q'+en,`Bu bir ${tr} ${mi(tr)}?`,`Is this ${a}?`,'Soruda is başa geçer.')}
  for(const[x,tr]of[['ball','top'],['bag','çanta'],['bike','bisiklet'],['door','kapı']])for(const[c,t]of UNITS[0].groups.find(z=>z[0]==='Renkler')[1])g('gcol',x+c,`${cap(tr)} ${t}.`,`The ${x} is ${c}.`,'Sıra: ne, is, renk.');
  [['Kaç yaşındasın?','How old are you?'],['Nasılsın?','How are you?'],['O (kız) kim?','Who is she?'],['O (erkek) kim?','Who is he?'],['Ben on yaşındayım.','I am ten.']].forEach(([q,a],i)=>g('gask',i,q,a,i<4?'Soru kelimesi en başta durur.':'Sıra: kim, am, kaç yaşında.'));
});
more('u1',()=>{
  [['Sessiz ol lütfen.','Be quiet please.'],['Beni dinle lütfen.','Listen to me please.'],['Sınıfta bağırma.','Don’t shout in the classroom.'],['Sınıfta koşma lütfen.','Don’t run in the classroom please.'],['Geç kalma.','Don’t be late.'],['Kitabını aç lütfen.','Open your book please.'],['Kitabını kapat lütfen.','Close your book please.'],['Elini kaldır lütfen.','Raise your hand please.'],['Buraya gel lütfen.','Come here please.'],['Ayağa kalk lütfen.','Stand up please.']].forEach(([q,a],i)=>g('grule',i,q,a,a[0]==='D'?'“Yapma” derken Don’t en başta.':'Komut eylemle başlar.'));
  g('grule','on','Işıkları aç.','Turn on the lights.','Turn on = aç (ışık).','Turn the lights on.');g('grule','off','Işıkları kapat.','Turn off the lights.','Turn off = kapat (ışık).','Turn the lights off.');
  [['Dışarı çıkabilir miyim?','May I go out?'],['İçeri girebilir miyim?','May I come in?'],['Kapıyı açabilir miyim?','May I open the door?'],['Pencereyi kapatabilir miyim?','May I close the window?'],['Silgini kullanabilir miyim?','Can I use your eraser?'],['Cetvelini kullanabilir miyim?','Can I use your ruler?'],['Makasını kullanabilir miyim?','Can I use your scissors?'],['Kurşun kalemini ödünç alabilir miyim?','Can I borrow your pencil?'],['Tükenmez kalemini ödünç alabilir miyim?','Can I borrow your pen?']].forEach(([q,a],i)=>g('gmay',i,q,a,'İzin isterken May I ya da Can I başta.'));
  [['Bana yardım eder misin?','Can you help me?'],['Kapıyı açar mısın lütfen?','Can you open the door please?'],['Tahtayı siler misin lütfen?','Can you clean the board please?'],['Buraya gelir misin lütfen?','Can you come here please?']].forEach(([q,a],i)=>g('gcan',i,q,a,'Rica ederken Can you başta.'));
});
more('u2',()=>{
  const N=[['Türk','Turkish'],['Alman','German'],['Fransız','French'],['İngiliz','English'],['İspanyol','Spanish'],['İtalyan','Italian'],['Rus','Russian'],['Japon','Japanese'],['Çinli','Chinese'],['Azerbaycanlı','Azerbaijani'],['Mısırlı','Egyptian'],['Amerikalı','American']];
  N.forEach(([t,n],i)=>{const w='Milliyet söylerken from kullanmayız.';g('gnat','I'+n,`Ben ${im(t)}.`,`I am ${n}.`,w);g('gnat','S'+n,`O (kız) ${t}.`,`She is ${n}.`,w);g('gnat','T'+n,`Onlar ${t}.`,`They are ${n}.`,w);
    g('gareyou',n,`Sen ${t} ${min(t)}?`,`Are you ${n}?`,'Soruda are başa geçer.');g('gnot',n,`Ben ${t} değilim.`,`I am not ${n}.`,'not, am’den sonra gelir.')});
  [['Fransa Avrupa’da.','France is in Europe.'],['Almanya Avrupa’da.','Germany is in Europe.'],['İspanya Avrupa’da.','Spain is in Europe.'],['Japonya Asya’da.','Japan is in Asia.'],['Çin Asya’da.','China is in Asia.'],['Mısır Afrika’da.','Egypt is in Africa.'],['Türkiye nerede?','Where is Türkiye?'],['Mısır nerede?','Where is Egypt?']].forEach(([q,a],i)=>g('gkita',i,q,a,i<6?'“-de, -da” için in.':'Where is + yer adı.'));
  [['O (kız) nereli?','Where is she from?'],['O (erkek) nereli?','Where is he from?'],['Onlar nereli?','Where are they from?'],['Sen nerelisin?','Where are you from?'],['Senin milliyetin ne?','What is your nationality?']].forEach(([q,a],i)=>g('gfrom',i,q,a,'Soru kelimesi en başta durur.'));
});
more('u3',()=>{
  const V=[['run','koşabilir','koşama'],['jump','zıplayabilir','zıplayama'],['swim','yüzebilir','yüzeme'],['fly','uçabilir','uçama'],['climb','tırmanabilir','tırmanama'],['sing','şarkı söyleyebilir','şarkı söyleyeme'],['dance','dans edebilir','dans edeme']];
  V.forEach(([v,c1],i)=>{const[x,,n]=V[(i+3)%7],w='but = ama, iki zıt şeyi bağlar.';g('gbut','I'+v,`Ben ${c1}im ama ${n}m.`,`I can ${v} but I can’t ${x}.`,w);g('gbut','S'+v,`O (kız) ${c1} ama ${n}z.`,`She can ${v} but she can’t ${x}.`,w);g('gbut','H'+v,`O (erkek) ${c1} ama ${n}z.`,`He can ${v} but he can’t ${x}.`,w);
    g('gcanhe','S'+v,`O (kız) ${c1} mi?`,`Can she ${v}?`,'Soruda can başa geçer.');g('gcanhe','H'+v,`O (erkek) ${c1} mi?`,`Can he ${v}?`,'Soruda can başa geçer.')});
  const L=[['tall','uzun boylu'],['short','kısa boylu'],['strong','güçlü'],['fast','hızlı'],['slow','yavaş']];
  [[0,2],[1,3],[2,3],[0,4],[1,2],[0,3]].forEach(([a,b])=>[['He','erkek'],['She','kız']].forEach(([s,t])=>g('glook',s+a+b,`O (${t}) ${L[a][1]} ve ${L[b][1]}.`,`${s} is ${L[a][0]} and ${L[b][0]}.`,'and = ve',`${s} is ${L[b][0]} and ${L[a][0]}.`)));
  [['He','erkek'],['She','kız']].forEach(([s,t])=>{g('ghas',s+'e',`Onun (${t}) mavi gözleri var.`,`${s} has blue eyes.`,'He, she ile has.');g('ghas',s+'g',`Onun (${t}) yeşil gözleri var.`,`${s} has green eyes.`,'He, she ile has.');g('ghas',s+'l',`Onun (${t}) uzun saçı var.`,`${s} has long hair.`,'He, she ile has.');g('ghas',s+'s',`Onun (${t}) kısa saçı var.`,`${s} has short hair.`,'He, she ile has.')});
  for(const[x,t]of[['bag','çantan'],['ball','topun'],['hat','şapkan'],['umbrella','şemsiyen'],['bike','bisikletin'],['kite','uçurtman'],['book','kitabın'],['watch','kol saatin']])g('gyour',x,`Bu senin ${t} ${mi(t)}?`,`Is this your ${x}?`,'Soruda is başa geçer.');
});
more('u4',()=>{
  const H=[['reading books','kitap okumayı'],['watching cartoons','çizgi film izlemeyi'],['drawing pictures','resim çizmeyi'],['listening to music','müzik dinlemeyi'],['taking photos','fotoğraf çekmeyi'],['playing chess','satranç oynamayı'],['playing football','futbol oynamayı'],['swimming','yüzmeyi'],['camping','kamp yapmayı'],['dancing','dans etmeyi'],['doing puzzles','yapboz yapmayı']];
  H.forEach(([e,t],i)=>{const[e2,t2]=H[(i+4)%11];
    g('gbut',e,`Ben ${t} severim ama ${t2} sevmem.`,`I like ${e} but I don’t like ${e2}.`,'but = ama');
    g('glove',e,`Ben ${t} çok severim.`,`I love ${e}.`,'love = çok sevmek');
    [['she','kız'],['he','erkek']].forEach(([s,k])=>g('gdoes',s+e,`O (${k}) ${t} sever mi?`,`Does ${s} like ${e}?`,'He ve she ile soru Does ile başlar.'));
    g('gthey',e,`Onlar ${t} sever mi?`,`Do they like ${e}?`,'They ile soru Do ile başlar.');
    g('gand',e,`O (kız) ${t} ve ${t2} sever.`,`She likes ${e} and ${e2}.`,'and = ve',`She likes ${e2} and ${e}.`)});
});

/* ---------- Zor sorular (h:1): zor testte, her testin sonunda ve parkurun son sorularında çıkar ---------- */
const z=(fam,key,q,a,d,w)=>{c(fam,key,q,a,d,w);bank[`${fam}:${key}`].h=1};
const zy=(fam,key,q,all,w)=>{y(fam,key,q,all,w);bank[`${fam}:${key}`].h=1};
/* harfleri değişmiş yazımlar; soru kelimenin Türkçesini verdiği için yalnızca biri doğrudur */
const typos=w=>{const m=w.length>>1,sw=i=>w.slice(0,i)+w[i+1]+w[i]+w.slice(i+2);return[...new Set([sw(1),sw(w.length-2),w.slice(0,m)+w.slice(m+1),w.slice(0,m)+w[m]+w.slice(m),w.slice(0,-1)+w[w.length-1]+w[w.length-1]])].filter(x=>x!==w)};
const jumble=w=>{const a=[...w],o=[];while(a.length){o.push(a.pop());if(a.length)o.push(a.shift())}let r=o.join('');return r===w?w.slice(1)+w[0]:r};
const spell=(u,skip=[])=>UNITS[u].groups.flatMap(g=>g[1]).filter(([e,t])=>/^[A-Za-z]{4,}$/.test(e)&&!skip.includes(e)&&e!=='Türkiye').forEach(([e,t])=>{
  z('zspell',e,`“${t}” kelimesinin doğru yazılışı hangisi?`,e,typos(e),`${e} = ${t}`);
  if(e.length<10)zy('zjum',e,`Harfleri sırala, kelimeyi yaz: ${[...jumble(e.toLowerCase())].join(' - ')} (${t})`,[e],`${e} = ${t}`)});
/* düz cümleyi soruya ya da olumsuza çevirme */
const conv=(fam,key,en,to,a,d,w)=>z(fam,key,`“${en}” cümlesini ${to} çevir.`,a,d,w);
const ART=art,R1=[['open the window'],['close the door'],['clean the board'],['open your book'],['sit down'],['stand up'],['come here'],['line up'],['close the window'],['raise your hand']];
more('u0',()=>{
  spell(0);
  const AD=['happy','sad','tired','tall','short'],Q=SUB.filter(x=>x[0]!=='I');
  SUB.forEach(([s,b],i)=>AD.forEach((a,j)=>{const ok=k=>{const[t,v]=SUB[(i+k)%SUB.length];return`${t} ${v} ${AD[(j+k)%5]}.`},wr=b==='are'?'is':'are';
    z('zerr',s+a,'Hangi cümlede yanlış var?',`${s} ${wr} ${a}.`,[ok(2),ok(5),ok(8)],`Doğrusu: ${s} ${b} ${a}. ${beWhy[b]}`);
    if(s!=='I'){const l=low(s),o=b==='is'?'are':'is';
      conv('zask',s+a,`${s} ${b} ${a}.`,'soruya',`${Cap(b)} ${l} ${a}?`,[`${Cap(o)} ${l} ${a}?`,`${s} ${a} ${b}?`,`Do ${l} ${a}?`],`Soruda ${b} başa geçer.`);
      conv('zneg',s+a,`${s} ${b} ${a}.`,'olumsuza',`${s} ${b}n’t ${a}.`,[`${s} don’t ${a}.`,`${s} ${o}n’t ${a}.`,`${s} not ${b} ${a}.`],`${b} + not = ${b}n’t`)}}));
  const AN=[['cat','kedi'],['dog','köpek'],['bird','kuş'],['rabbit','tavşan']],CO=[['black','siyah'],['white','beyaz'],['orange','turuncu'],['yellow','sarı']];
  [...girls,...boys].forEach((n,i)=>{const g=girls.includes(n),P=g?'She':'He',A=AN[i%4],C=CO[(i+1)%4],C2=CO[(i+2)%4],age=7+i%5,t=`“This is ${n}. ${P} is ${num(age)}. ${P} has ${ART(A[0])} and a ball. The ${A[0]} is ${C[0]} but the ball is ${C2[0]}.”\n`;
    z('zread',n+1,t+`${n} kaç yaşında?`,String(age),[age+1,age-1,age+3].map(String),`${num(age)} = ${age}`);
    z('zread',n+2,t+'Top ne renk?',C2[1],CO.map(x=>x[1]),`The ball is ${C2[0]}: ${C2[1]}. ${C[1][0].toLocaleUpperCase('tr')+C[1].slice(1)} olan hayvan.`);
    z('zread',n+3,t+`${n} hangi hayvana sahip?`,A[1],AN.map(x=>x[1]),`has ${ART(A[0])} = bir ${A[1]} var`)});
  [['A: Hello! ____ B: I’m fine, thanks.','How are you?',['How old are you?','Who are you?','Where are you?']],['A: How old is your cat? B: ____','It’s two.',['It’s black.','I’m ten.','She’s Ece.']],['A: Who is he? B: ____','He’s my dad.',['He’s tall.','It’s a pen.','She’s my mum.']],['A: ____ B: It’s an umbrella.','What is this?',['Who is this?','How is this?','Where is this?']],['A: Is she your friend? B: ____ She’s my friend.','Yes, she is.',['No, she isn’t.','Yes, I am.','Yes, he is.']],['A: Are they tired? B: ____ They’re happy.','No, they aren’t.',['Yes, they are.','No, he isn’t.','No, I’m not.']],['A: Where is my bag? B: ____','It’s on the chair.',['It’s blue.','It’s a bag.','I’m fine.']],['A: Good night! B: ____','Good night!',['Good morning!','I’m fine.','I’m ten.']]].forEach(([t,a,d],i)=>z('zdia',i,`Konuşmayı tamamla:\n${t.replace(' B:','\nB:')}`,a,d,'Sorunun ne sorduğuna bak: '+a));
});
more('u1',()=>{
  spell(1);
  for(let a=12;a<=50;a++)for(const b of[3,5,7,10])if(a-b>1&&(a+b)%2)z('zsub',a+'-'+b,`“${num(a)} − ${num(b)}” kaç eder?`,num(a-b),nearNums(a-b).map(num),`${a} − ${b} = ${a-b}, yani ${num(a-b)}.`);
  for(const k of[2,3,4,5,10])for(let n=k===10?10:2;n+3*k<=50;n+=k===10?10:3){const r=n+3*k;z('zpat',n+'/'+k,`“${[n,n+k,n+2*k].map(num).join(', ')}, ____” Sıradaki sayı hangisi?`,num(r),[r+1,r-1,r+k,r-10,r-20,r+2].filter(x=>x>0&&x<=50&&x!==n+2*k).map(num),`Her seferinde ${k} artıyor: ${r} = ${num(r)}`)}
  [['twelve',['twelv','tweleve','twelfe']],['fourteen',['forteen','fourten','fourtteen']],['fifteen',['fiveteen','fiften','fivteen']],['thirteen',['threeteen','thirten','thriteen']],['eighteen',['eightteen','eighten','eigteen']],['nineteen',['ninteen','nineten','ninetteen']],['twenty',['twenti','twelty','tweny']],['thirty',['threety','thirdy','thrity']],['forty',['fourty','forti','fortty']],['fifty',['fivety','fiffty','fivty']],['eight',['eigth','eihgt','eght']],['three',['tree','thre','threee']]].forEach(([w,d])=>z('znspell',w,`${(ones.indexOf(w)+1||tens.indexOf(w)*10+1)-1} sayısının doğru yazılışı hangisi?`,w,d,`Doğru yazılış: ${w}`));
  for(let i=0;i<14;i++){const p=2+i%7,q=3+(i*3)%8,r=1+i%4;if(p===q)continue;const t=`“In my school bag, I have ${num(p)} pens, ${num(q)} pencils and ${num(r)} ruler${r>1?'s':''}.”\n`;
    z('zbag',i+'a',t+'Kaç kurşun kalemi var?',String(q),[p,p+q,q+1,q+2].map(String),`pencil = kurşun kalem, ${num(q)} = ${q}`);
    z('zbag',i+'b',t+'Kurşun ve tükenmez kalemlerin toplamı kaç?',num(p+q),[...nearNums(p+q),p+q+r].map(num),`${p} + ${q} = ${p+q}, yani ${num(p+q)}.`)}
  [['Öğretmen konuşuyor, arkadaşın bağırıyor. Arkadaşına ne dersin?','Don’t shout, please.',['Turn on the lights.','Line up, please.','May I go out?']],['Kalemin yok, arkadaşından istiyorsun. Ne dersin?','Can I borrow your pen?',['Here you are.','Can you borrow my pen?','Clean the board.']],['Sınıfta oturmak için izin istiyorsun. Ne dersin?','May I sit down?',['Sit down!','Can you sit down?','Don’t sit down.']],['Arkadaşın bir soruyu çözemiyor. Senden yardım isterse ne der?','Can you help me?',['Can I help you?','May I come in?','Be quiet.']],['Öğretmen yoklama yapıyor ama sen duyamıyorsun. Arkadaşlarına ne dersin?','Be quiet, please.',['Stand up, please.','Open the window.','Goodbye.']],['Geç kaldın. Kapıyı çaldın, ne dersin?','I’m sorry I’m late. May I come in?',['I’m sorry I’m late. May I go out?','Here you are. Sit down.','Don’t be late!']],['Teneffüse çıkarken ışık açık kalmış. Ne dersin?','Turn off the lights, please.',['Turn on the lights, please.','Open the door, please.','Listen to me, please.']],['Arkadaşın çöpünü yere attı. Çöpünü nereye atmasını söylersin?','Put it in the bin, please.',['Put it on the desk, please.','Put it in the school bag, please.','Put it on the board, please.']]].forEach(([q,a,d],i)=>z('zsit',i,q,a,d,'Uygun cümle: '+a));
  R1.forEach(([v],i)=>{const o=R1[(i+2)%R1.length][0],o2=R1[(i+4)%R1.length][0];
    z('zerr',v,'Hangi cümlede yanlış var?',i%2?`No ${v}, please.`:`Can I to ${v}?`,[`Don’t ${o}, please.`,`Can I ${o2}?`,`Can you ${o}, please?`],i%2?`Doğrusu: Don’t ${v}, please.`:`Doğrusu: Can I ${v}?`);
    conv('zneg',v,`${Cap(v)}.`,'olumsuza',`Don’t ${v}.`,[`Not ${v}.`,`No ${v}.`,`Can’t you ${v}.`],'“Yapma” derken Don’t ile başlarız.')});
});
more('u2',()=>{
  spell(2);
  const C=[['Germany','German','Berlin'],['France','French','Paris'],['England','English','London'],['Spain','Spanish','Madrid'],['Italy','Italian','Rome'],['Russia','Russian','Moscow'],['Japan','Japanese','Tokyo'],['China','Chinese','Beijing'],['Azerbaijan','Azerbaijani','Baku'],['Egypt','Egyptian','Cairo'],['Türkiye','Turkish','Ankara']],N=['Tom','Mia','Leo','Emma','Max','Lily'],n=C.length;
  C.forEach(([k,m,b],i)=>{const o=[2,5,8].map(j=>C[(i+j)%n]);
    z('zcap',k,`“I’m from ${b}. I’m ____.”`,m,[k,o[0][1],o[1][1]],`${b}, ${k} ülkesinin başkentidir. Milliyet: ${m}.`);
    z('zcity',k,`“${b} is in ____.”`,k,[m,o[0][0],o[1][0]],`${b}, ${k} ülkesinin başkentidir.`);
    z('zerr',k,'Hangi cümlede yanlış var?',i%2?`She is from ${m}.`:`He is ${k}.`,[`She is from ${o[0][0]}.`,`He is ${o[1][1]}.`,`They are from ${o[2][0]}.`],i%2?`from’dan sonra ülke gelir: from ${k}.`:`Milliyet gerekir: He is ${m}.`);
    const[p,q,r]=[0,1,2].map(j=>N[(i+j)%6]),t=`“${p} is from ${C[i][2]}. ${q} is ${o[0][1]}. ${r} is from ${o[1][0]}.”\n`;
    z('zwho',k+1,t+`Who is ${m}?`,p,[q,r,'Hiçbiri'],`${b}, ${k} ülkesindedir. ${p} is ${m}.`);
    z('zwho',k+2,t+`Who is from ${o[0][0]}?`,q,[p,r,'Hiçbiri'],`${q} is ${o[0][1]}, yani ${o[0][0]} ülkesinden.`);
    conv('zask',k,`She is ${m}.`,'soruya',`Is she ${m}?`,[`Are she ${m}?`,`She ${m} is?`,`Does she ${m}?`],'Soruda is başa geçer.');
    conv('zneg',k,`They are from ${k}.`,'olumsuza',`They aren’t from ${k}.`,[`They isn’t from ${k}.`,`They don’t from ${k}.`,`They not are from ${k}.`],'are + not = aren’t')});
  const D=['north','east','south','west'],T=['kuzey','doğu','güney','batı'];
  D.forEach((d,i)=>[['Sağ tarafın',1],['Arkan',2],['Sol tarafın',3]].forEach(([y1,k])=>z('zturn',d+k,`Yüzünü “${d}” yönüne döndün. ${y1} hangi yöndür?`,D[(i+k)%4],D,`Önün ${T[i]}, sağın ${T[(i+1)%4]}, arkan ${T[(i+2)%4]}, solun ${T[(i+3)%4]}.`)));
  [['Europe',['France','Spain','Italy'],['Japan','Egypt','China']],['Asia',['Japan','China','India'],['France','Egypt','Spain']],['Africa',['Egypt'],['Germany','Japan','Italy']]].forEach(([k,A,B])=>{if(A.length>2)B.forEach(x=>z('zcont',k+x,`Hangisi ${k} kıtasında değildir?`,x,A,`${x}, ${k} kıtasında değildir.`))});
});
more('u3',()=>{
  spell(3);
  const V=['run','jump','swim','fly','climb','sing','dance','draw','read','write'],n=V.length,TV=['koşmak','zıplamak','yüzmek','uçmak','tırmanmak','şarkı söylemek','dans etmek','çizmek','okumak','yazmak'],IT=['bag','ball','hat','umbrella','bike','kite','book','watch'];
  V.forEach((v,i)=>{const w=k=>V[(i+k)%n],tv=k=>TV[(i+k)%n];
    [['Mina','She'],['Zuzu','He']].forEach(([m,P])=>{const t=`“${m} can ${w(1)}, ${w(2)} and ${v}. ${P} can’t ${w(4)}, ${w(5)} or ${w(6)}.”\n`;
      z('zcan',m+v+1,t+`${m} hangisini yapabilir?`,tv(0),[tv(4),tv(5),tv(6)],`can ${v}: ${tv(0)}`);z('zcan',m+v+2,t+`${m} hangisini yapamaz?`,tv(5),[tv(0),tv(1),tv(2)],`can’t ${w(5)}`)});
    z('zerr',v,'Hangi cümlede yanlış var?',i%2?`He can ${v}s.`:`She cans ${v}.`,[`They can ${w(3)}.`,`He can’t ${w(5)}.`,`Can you ${w(7)}?`],'Can ve can’t hiç değişmez, sonrasındaki eylem de ek almaz.');
    conv('zask',v,`She can ${v}.`,'soruya',`Can she ${v}?`,[`Does she can ${v}?`,`Can she ${v}s?`,`Is she can ${v}?`],'Soruda can başa geçer.');
    conv('zneg',v,`They can ${v}.`,'olumsuza',`They can’t ${v}.`,[`They don’t can ${v}.`,`They aren’t ${v}.`,`They not can ${v}.`],'can + not = can’t')});
  IT.forEach((x,i)=>{const b=boys[i%6],g=girls[(i+2)%6];
    z('zown',b+x,`“This is ${b}’s ${x}.” = “This is ____ ${x}.”`,'his',['her','my','your','he'],`${b}’s = ${b} adlı erkeğin: his.`);z('zown',g+x,`“This is ${g}’s ${x}.” = “This is ____ ${x}.”`,'her',['his','my','your','she'],`${g}’s = ${g} adlı kızın: her.`);
    const o=IT[(i+3)%8],t=`“${b} has ${art(x)}. ${g} has ${art(o)}.”\n`;z('zwhose',x,t+`Whose ${o} is this?`,`It’s her ${o}.`,[`It’s his ${o}.`,`It’s her ${x}.`,`It’s my ${x}.`],`${cap(o)} ${g} adlı kızın: her ${o}.`);
    z('zword',x,`Bir eşyayı (${x}) gösterip “Bu kimin?” diye soruyorsun. Hangisi doğru?`,`Whose ${x} is this?`,[`Whose is ${x} this?`,`Who ${x} is this?`,`Whose this is ${x}?`],'Whose’dan hemen sonra eşya, sonra is this gelir.')});
  [['It is big and slow. It can’t fly or jump. It has a very long nose.','fil',['kuş','tavşan','balık']],['It is small and fast. It can jump. It has long ears.','tavşan',['kaplumbağa','fil','balık']],['It can swim. It can’t walk or fly.','balık',['kuş','at','kedi']],['It is very tall. It has a long neck.','zürafa',['tavşan','kedi','ördek']],['It can climb trees. It likes bananas.','maymun',['balık','at','penguen']],['It is slow and small. It has a hard shell.','kaplumbağa',['at','tavşan','maymun']]].forEach(([t,a,d],i)=>z('zanim',i,`“${t}” Bu hangi hayvan?`,a,d,`Bilmecenin cevabı: ${a}.`));
});
more('u4',()=>{
  spell(4);
  const H=[['reading books','kitap okumayı'],['watching cartoons','çizgi film izlemeyi'],['drawing pictures','resim çizmeyi'],['listening to music','müzik dinlemeyi'],['taking photos','fotoğraf çekmeyi'],['playing chess','satranç oynamayı'],['playing football','futbol oynamayı'],['swimming','yüzmeyi'],['camping','kamp yapmayı'],['dancing','dans etmeyi'],['doing puzzles','yapboz yapmayı'],['flying a kite','uçurtma uçurmayı']],n=H.length;
  H.forEach(([e,t],i)=>{const w=k=>H[(i+k)%n],E=['She like '+e+'.','He don’t like '+e+'.','I likes '+e+'.','They doesn’t like '+e+'.'],K=[`She likes ${e}.`,`He doesn’t like ${e}.`,`I like ${e}.`,`They don’t like ${e}.`];
    [0,1,2,3].forEach(j=>z('zerr',e+j,'Hangi cümlede yanlış var?',E[j],[`I like ${w(2)[0]}.`,`He likes ${w(5)[0]}.`,`She doesn’t like ${w(7)[0]}.`,`They like ${w(3)[0]}.`],'Doğrusu: '+K[j]));
    conv('zask',e,`She likes ${e}.`,'soruya',`Does she like ${e}?`,[`Do she like ${e}?`,`Does she likes ${e}?`,`Is she like ${e}?`],'Does başa gelir, likes yeniden like olur.');
    conv('zask',e+'t',`They like ${e}.`,'soruya',`Do they like ${e}?`,[`Does they like ${e}?`,`Are they like ${e}?`,`They do like ${e}?`],'They ile soru Do ile başlar.');
    conv('zneg',e,`He likes ${e}.`,'olumsuza',`He doesn’t like ${e}.`,[`He don’t like ${e}.`,`He doesn’t likes ${e}.`,`He isn’t like ${e}.`],'doesn’t gelince likes yeniden like olur.');
    const a=w(1),b=w(4),q=`“Efe likes ${e} and ${a[0]}. Ela likes ${b[0]} but she doesn’t like ${a[0]}.”\n`;
    z('ztwo',e+1,q+'Ela neyi sevmez?',cap(a[1]),[cap(t),cap(b[1]),cap(w(7)[1])],`doesn’t like ${a[0]} = ${a[1]} sevmez`);
    z('ztwo',e+2,q+'Ela neyi sever?',cap(b[1]),[cap(t),cap(a[1]),cap(w(7)[1])],`likes ${b[0]} = ${b[1]} sever`);
    z('ztwo',e+3,q+`Who likes ${a[0]}?`,'Efe',['Ela','Efe ve Ela','Hiçbiri'],`Efe sever, Ela sevmez (doesn’t like).`);
    z('zans',e,`“Does Ela like ${e}?” “No, ____ She likes ${w(3)[0]}.”`,'she doesn’t.',['she isn’t.','she don’t.','he doesn’t.'],'Does ile sorulana doesn’t ile cevap verilir.')});
});
}
