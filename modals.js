/* Can ve May bölümü: beş adımda konu anlatımı, her adımın kendi soruları, cümle makinesi ve karışık prova.
   Soruları generator.js'teki u1 ve u3 havuzuna ekler (kalıp adları x ile başlar). Var olan anahtarları değiştirmeyin.
   Kayıt: ders u 'mod' m 'l', adım soruları u 'mod:izin' m 'm', karışık prova u 'mod' m 'm'. e:1 yazılı provasında da çıkar */
const MOD=(()=>{
const{child,box,art,CL}=PIC,P={izin:[],rica:[],guc:[],yer:[],cevap:[]},up=s=>s[0].toUpperCase()+s.slice(1),low=s=>s[0].toLowerCase()+s.slice(1);
const word=(w,x,y,s)=>wordPic(w,PIC.kid).replace('class="wp"',`x="${x}" y="${y}" width="${s}" height="${s}"`);
const add=(st,u,fam,key,o)=>{GEN[u][`${fam}:${key}`]={fam,...o,...(o.d?{d:[...new Set(o.d)].filter(x=>x!==o.a)}:{})};P[st].push(`${u}g:${fam}:${key}`)};
const c=(st,u,fam,key,q,a,d,w,x)=>add(st,u,fam,key,{k:'c',q,a,d,w,...x});
const list=(st,u,fam,L,x)=>L.forEach(([q,a,d,w,en],i)=>c(st,u,fam,i,q,a,d,w,{...x,...(en?{en}:{})}));
/* çift yönlü sıralama: anahtar sabit kalsın diye karışım sıraya göre, rastgele değil */
const rot=(L,i,n)=>[...Array(n)].map((_,j)=>L[(i+j)%L.length]);

/* ---------- izin ve rica: aynı işi kim yapacak? ---------- */
/* eylem, izin Türkçesi, izin durumu, rica Türkçesi, rica durumu */
const V=[
['open the window','Pencereyi açabilir miyim?','Sınıf çok sıcak. Pencereyi sen açmak istiyorsun.','Pencereyi açar mısın?','Sınıf çok sıcak. Pencere arkadaşının yanında, onun açmasını istiyorsun.'],
['close the window','Pencereyi kapatabilir miyim?','Üşüdün. Pencereyi sen kapatmak istiyorsun.','Pencereyi kapatır mısın?','Üşüdün. Pencerenin yanında arkadaşın oturuyor, onun kapatmasını istiyorsun.'],
['clean the board','Tahtayı silebilir miyim?','Tahta dolu. Tahtayı sen silmek istiyorsun.','Tahtayı siler misin?','Tahta dolu. Arkadaşının silmesini istiyorsun.'],
['turn on the lights','Işıkları açabilir miyim?','Sınıf karanlık, tahtayı göremiyorsun. Işıkları sen açmak istiyorsun.','Işıkları açar mısın?','Sınıf karanlık. Düğme arkadaşının yanında, onun açmasını istiyorsun.'],
['turn off the lights','Işıkları kapatabilir miyim?','Film başlıyor. Işıkları sen kapatmak istiyorsun.','Işıkları kapatır mısın?','Film başlıyor. Işıkları arkadaşının kapatmasını istiyorsun.'],
['close the door','Kapıyı kapatabilir miyim?','Koridor çok gürültülü. Kapıyı sen kapatmak istiyorsun.','Kapıyı kapatır mısın?','Koridor çok gürültülü. Kapıyı arkadaşının kapatmasını istiyorsun.'],
['read the text','Metni okuyabilir miyim?','Metni sınıfa sen okumak istiyorsun.','Metni okur musun?','Gözlüğün evde kaldı. Metni sana arkadaşının okumasını istiyorsun.'],
['answer the question','Soruyu cevaplayabilir miyim?','Cevabı biliyorsun ve elini kaldırdın.','Soruyu cevaplar mısın?','Cevabı bilmiyorsun. Arkadaşının cevaplamasını istiyorsun.']];
const IZ=[...V.map(v=>v.slice(0,3)),
['come in','İçeri girebilir miyim?','Geç kaldın. Sınıfın kapısındasın.'],
['go out','Dışarı çıkabilir miyim?','Ders sırasında tuvalete gitmen gerekti.'],
['sit down','Oturabilir miyim?','Ayaktasın. Yerine oturmak istiyorsun.'],
['take your ruler','Cetvelini alabilir miyim?','Cetvelini evde unuttun. Arkadaşınınkini almak istiyorsun.'],
['take your eraser','Silgini alabilir miyim?','Yanlış yazdın ama silgin yok. Arkadaşının silgisini istiyorsun.'],
['join your group','Grubuna katılabilir miyim?','Arkadaşların oyun kuruyor. Sen de gruba girmek istiyorsun.'],
['drink water','Su içebilir miyim?','Derste çok susadın.']];
const RI=[...V.map(v=>[v[0],v[3],v[4]]),
['help me','Bana yardım eder misin?','Soruyu çözemedin. Arkadaşından yardım istiyorsun.'],
['give me the ruler','Bana cetveli verir misin?','Cetvel arkadaşının önünde. Sana uzatmasını istiyorsun.'],
['say that again','Onu tekrar söyler misin?','Arkadaşının ne dediğini duymadın.'],
['carry my bag','Çantamı taşır mısın?','Kolun ağrıyor. Çantanı arkadaşının taşımasını istiyorsun.'],
['come here','Buraya gelir misin?','Arkadaşın uzakta. Yanına gelmesini istiyorsun.'],
['spell your name','Adını harf harf söyler misin?','Yeni arkadaşının adını yazacaksın ama nasıl yazıldığını bilmiyorsun.']];
const NM=['Ece','Ali','Nil','Efe','Ada','Mert','Ela','Umut'];

IZ.forEach(([v,t,s],i)=>{const o=IZ[(i+4)%IZ.length][0],e=`May I ${v}?`;
 c('izin','u1','xizsit',v,`${s} Nasıl izin istersin?`,e,[`Can you ${v}?`,`I can ${v}.`,`May I ${o}?`],'İşi sen yapacaksın ve izin istiyorsun: May I.',{en:e,e:1});
 c('izin','u1','xizmean',v,`“${i%2?'Can':'May'} I ${v}?” ne demek?`,t,[IZ[(i+3)%IZ.length][1],IZ[(i+6)%IZ.length][1],RI[(i+1)%RI.length][1]],`${i%2?'Can':'May'} I = -ebilir miyim. Konuşan kişi izin istiyor.`,{en:`${i%2?'Can':'May'} I ${v}?`});
 add('izin','u1','xizo',v,{k:'o',q:t,a:e,alts:[`Can I ${v}?`],w:'İzin sorusu May ile başlar, sonra I gelir.',en:e});
 add('izin','u1','xizy',v,{k:'y',q:`“____ I ${v}, please?” (izin iste)`,a:'May',all:['May','Can'],w:'I’dan önce May ya da Can yazılır. İkisi de doğru.',en:`May I ${v}, please?`});
 const f=v.split(' ')[0],r=v.slice(f.length),ing={sit:'sitting',come:'coming',close:'closing',take:'taking'}[f]||f+'ing';
 c('izin','u1','xizform',v,`“May I ____${r}?”`,f,[`to ${f}`,ing,/[sxh]$/.test(f)?f+'es':f+'s'],`May’den sonra eylem yalın kalır. to, -s, -ing gelmez: ${f}.`,{en:e})});
list('izin','u1','xizgap',[
['“____ I come in, please?”','May',['Do','Am','Is'],'İzin isterken May I (ya da Can I).','May I come in, please?'],
['“____ I go out, please?”','Can',['Are','Am','Does'],'İzin isterken Can I da olur.','Can I go out, please?'],
['“May ____ open the door, please?” (kapıyı sen açacaksın)','I',['you','me','my'],'İzni kendin için istiyorsun: I.','May I open the door, please?'],
['“May I ____ your ruler, please?”\n“Sure, here you are.”','take',['come','listen','sit'],'Here you are = buyur, al. Demek ki cetveli almak istedi.','May I take your ruler, please?'],
['“May I ____ in?”\n“Yes, of course. Sit down, please.”','come',['sit','take','open'],'come in = içeri gir','May I come in?'],
['“May I ____ on the lights? It’s dark.”','turn',['go','clean','open'],'turn on = açmak (ışık). dark = karanlık.','May I turn on the lights?'],
['“May I go ____?” (tuvalete gideceksin)','out',['in','on','up'],'go out = dışarı çık','May I go out?'],
['“May I ____ the board? It’s full.”','clean',['sit','come','listen'],'clean = temizlemek','May I clean the board?']],{e:1});
{const T='Ali: May I open the window?\nEce: May I come in?\nMert: May I go out?\nAda: May I clean the board?\n';
 list('izin','u1','xizwho',[['Okula kim geç kaldı?','Ece','come in = içeri gir. Ece kapıda bekliyor.'],['Kim çok sıcakladı?','Ali','Sıcaklayan kişi pencereyi açmak ister.'],['Kim tuvalete gitmek istiyor?','Mert','go out = dışarı çık'],['Kim tahtayı silmek istiyor?','Ada','clean the board = tahtayı sil']].map(([q,a,w])=>[T+q,a,['Ali','Ece','Mert','Ada'],w]),{e:1})}

RI.forEach(([v,t,s],i)=>{const e=`Can you ${v}, please?`,o=RI[(i+5)%RI.length][0];
 c('rica','u1','xrisit',v,`${s} Ne dersin?`,e,[`May I ${v}, please?`,`I can ${v}.`,`Can you ${o}, please?`],'İşi arkadaşın yapacak: Can you.',{en:e,e:1});
 c('rica','u1','xrimay',v,`“____ you ${v}, please?”`,'Can',['May','Are','Am'],'Rica ederken May kullanılmaz. May yalnızca izin ister: May I. Ricada Can you denir.',{en:e});
 c('rica','u1','xriyou',v,`“Can ____ ${v}, please?” (${low(t).replace('?','')})`,'you',['I','me','my'],'İşi karşındaki yapacak: you.',{en:e});
 add('rica','u1','xrio',v,{k:'o',q:t.replace('?',' lütfen?'),a:e,w:'Rica Can you ile başlar, please en sona gelir.',en:e});
 add('rica','u1','xriy',v,{k:'y',q:`“Can ____ ${v}, please?” (${low(t).replace('?','')})`,a:'you',all:['you'],w:'İşi karşındaki yapacak: you.',en:e})});
V.forEach(([v],i)=>[0,1].forEach(y=>{const a=NM[i],b=NM[(i+3)%8],q=y?'Can you':'Can I',ans=y?b:a;
 c(y?'rica':'izin','u1',y?'xriwho':'xizdo',v,`${a}: ${q} ${v}, ${b}?\n${b}: Sure.\nBu işi kim yapacak?`,ans,[y?a:b,'İkisi birlikte','Öğretmen'],y?`Can you = sen yapar mısın? ${a} soruyor, ${b} yapacak.`:`Can I = ben yapabilir miyim? ${a} kendisi yapacak.`,{e:1})}));

/* cümlenin işi: izin mi, rica mı, yetenek mi? */
const JOB={izin:'İzin istiyor',rica:'Rica ediyor',guc:'Yapabildiğini söylüyor',no:'Yapamadığını söylüyor'},JW={izin:'May I ya da Can I: ben yapabilir miyim? İzin sorusu.',rica:'Can you: sen yapar mısın? Rica.',guc:'I can: yapabilirim. Soru değil, yetenek.',no:'I can’t: yapamam.'};
[['izin','May I use your pen?'],['izin','Can I sit here?'],['izin','May I ask a question?'],['izin','Can I go to the library?'],['rica','Can you open your bag, please?'],['rica','Can you speak slowly, please?'],['rica','Can you wait for me, please?'],['rica','Can you turn off the TV, please?'],['guc','I can swim.'],['guc','I can speak English.'],['guc','I can ride a horse.'],['guc','I can sing.'],['no','I can’t drive a car.'],['no','I can’t fly.'],['no','I can’t play the piano.']].forEach(([j,s],i)=>c(j==='no'?'guc':j,j==='izin'||j==='rica'?'u1':'u3','xjob',i,`“${s}” Bu cümleyi söyleyen ne yapıyor?`,JOB[j],Object.values(JOB),JW[j],{en:s}));

/* ---------- yetenek ---------- */
/* eylem, yapabilirim kökü, yapamam kökü */
const G=[['swim','yüzebilir','yüzeme'],['run fast','hızlı koşabilir','hızlı koşama'],['ride a bike','bisiklete binebilir','bisiklete bineme'],['play chess','satranç oynayabilir','satranç oynayama'],['sing','şarkı söyleyebilir','şarkı söyleyeme'],['climb a tree','ağaca tırmanabilir','ağaca tırmanama'],['play the guitar','gitar çalabilir','gitar çalama'],['speak English','İngilizce konuşabilir','İngilizce konuşama'],['draw a horse','at çizebilir','at çizeme'],['jump high','yükseğe zıplayabilir','yükseğe zıplayama']];
const W=[['I','Ben','im','m','miyim'],['You','Sen','sin','zsin','misin'],['He','O (erkek)','','z','mi'],['She','O (kız)','','z','mi'],['They','Onlar','ler','zler','mi']];
const back=s=>/a$/.test(s);
/* w kişi, g eylem, t: 0 düz, 1 olumsuz, 2 soru */
const tr=(w,g,t)=>{const[,p,a,n,q]=W[w],s=t===1?g[2]+(back(g[2])?n.replace('zsin','zsın').replace('zler','zlar'):n):g[1]+(t===2?(w===4?'ler ':' ')+q+'?':a);return`${p} ${s}${t===2?'':'.'}`};
const en=(w,g,t)=>{const p=W[w][0];return t===2?`Can ${p==='I'?p:p.toLowerCase()} ${g[0]}?`:`${p} can${t?'’t':''} ${g[0]}.`};
G.forEach((g,i)=>[0,1].forEach(z=>{const w=(i+z*2)%5,no=(i+z)%2,p=W[w][0],f=g[0].split(' ')[0],r=g[0].slice(f.length),s=en(w,g,no),ing={swim:'swimming',run:'running',ride:'riding'}[f]||f+'ing',k=i+'_'+z;
 c('guc','u3','xgumay',k,`“${p} ____ ${g[0]}.” (${tr(w,g,no)})`,no?'can’t':'can',no?['can','may','not']:['may','can’t','am'],no?'Yapamamak = can’t.':'Yapabilmek = can. May yalnızca izin istemek içindir.',{en:s});
 c('guc','u3','xguform',k,`“${p} can${no?'’t':''} ____${r}.”`,f,[f+'s',ing,'to '+f],`can${no?'’t':''} sonrasında eylem hiç ek almaz: ${f}.`,{en:s});
 c('guc','u3','xgumean',k,`“${s}” ne demek?`,tr(w,g,no),[tr(w,g,1-no),tr(w,g,2),tr((w+1)%5,g,no)],no?'can’t = yapamamak':'can = yapabilmek',{en:s});
 add('guc','u3','xguo',k,{k:'o',q:tr(w,g,no),a:s,w:`Kişi + can${no?'’t':''} + eylem.`,en:s});
 add('guc','u3','xguy',k,{k:'y',q:`“${p} ____ ${g[0]}.” (${tr(w,g,no)})`,a:no?'can’t':'can',all:no?['can’t','cannot']:['can'],w:no?'Yapamamak = can’t.':'Yapabilmek = can.',en:s})}));
[['Efe','He','swim','ride a horse'],['Nil','She','play the guitar','drive a car'],['Mert','He','run fast','jump high'],['Ela','She','take photos','cook'],['Umut','He','fly a kite','swim'],['Ada','She','sing','dance']].forEach(([n,p,a,b],i)=>[0,1].forEach(z=>c('guc','u3','xgutwo',i+'_'+z,`${n}:  ${a} ${z?'✗':'✓'}   ${b} ${z?'✓':'✗'}\n“${n} ____ ${a}, but ${p.toLowerCase()} ____ ${b}.”`,z?'can’t / can':'can / can’t',['can / can’t','can’t / can','can / can','can’t / can’t'],'✓ can, ✗ can’t. but iki zıt şeyi bağlar.',{en:`${n} can${z?'’t':''} ${a}, but ${p.toLowerCase()} can${z?'':'’t'} ${b}.`,e:1})));

/* ---------- yer: can ve may cümlede nereye gelir? ---------- */
const N='①②③④⑤',slot=L=>L.map((x,i)=>N[i]+' '+x).join('  ');
G.forEach((g,i)=>{const w=[2,3,0,4,3,2,4,0,1,3][i],p=W[w][0],f=g[0].split(' ')[0],r=g[0].slice(f.length).trim(),L=[p,f,...(r?[r]:['very well'])],d=['①','②','③','④'],s=r?g[0]:g[0]+' very well',lp=p==='I'?p:p.toLowerCase();
 c('yer','u3','xyepos','d'+i,`${slot(L)}  ④.\nBu düz cümlede “can” nereye gelir?`,'②',d,`Düz cümlede can kişiden sonra, eylemden önce: ${p} can ${s}.`,{en:`${p} can ${s}.`,e:1});
 c('yer','u3','xyepos','s'+i,`${slot([lp,...L.slice(1)])}  ④?\nBunu soru yapmak için “Can” nereye gelir?`,'①',d,`Soruda Can en başa geçer: Can ${lp} ${s}?`,{en:`Can ${lp} ${s}?`,e:1});
 c('yer','u3','xyeask',i,`“${p} can ${g[0]}.” cümlesini soruya çevir.`,`Can ${lp} ${g[0]}?`,[`${p} can ${g[0]}?`,`Can ${g[0]} ${lp}?`,`${p} ${g[0]} can?`],'Tek yapacağın can’i en başa almak.',{en:`Can ${lp} ${g[0]}?`});
 c('yer','u3','xyeerr',i,'Hangi cümlede yanlış var?',[`${p} can to ${g[0]}.`,`${p} ${f} can${r?' '+r:''}.`,`${p} cans ${g[0]}.`,`${p} can ${f}s${r?' '+r:''}.`][i%4],[`${p} can ${G[(i+1)%10][0]}.`,`Can ${lp} ${G[(i+2)%10][0]}?`,`${p} can’t ${G[(i+3)%10][0]}.`],['can’den sonra to gelmez.','can eylemden önce gelir.','can hiç ek almaz.','can’den sonra eylem ek almaz.'][i%4]+` Doğrusu: ${p} can ${g[0]}.`,{h:1});
 add('yer','u3','xyeo',i,{k:'o',q:tr(w,g,2),a:`Can ${lp} ${g[0]}?`,w:'Soruda Can en başta, sonra kişi, sonra eylem.',en:`Can ${lp} ${g[0]}?`})});
IZ.slice(0,11).forEach(([v,t],i)=>{const f=v.split(' ')[0],r=v.slice(f.length).trim(),d=['①','②','③','④'],e=`May I ${v}?`,x=r.split(' ').pop();
 c('yer','u1','xyemay',v,`${slot(['I',f,r])}  ④?\nİzin istiyorsun. “May” nereye gelir?`,'①',d,`May izin sorusunun ilk kelimesidir: ${e}`,{en:e});
 c('yer','u1','xyebuild',v,`Kelimeleri sırala: ${rot([...r.split(' '),'I',f,'may'],i,r.split(' ').length+3).join(' / ')}`,e,[`I may ${v}?`,`May ${v} I?`,`May I ${r} ${f}?`],`May + I + eylem: ${e}`,{en:e,e:1})});
list('yer','u1','xyeok',[
['Pencereyi açmak için izin istiyorsun. Hangisi doğru?','May I open the window?',['I may open the window?','May open I the window?','May I to open the window?'],'May, I, eylem. Araya to girmez.','May I open the window?'],
['İçeri girmek için izin istiyorsun. Hangisi doğru?','Can I come in?',['I can come in?','Can I to come in?','Can come I in?'],'Can, I, eylem.','Can I come in?'],
['Arkadaşından yardım istiyorsun. Hangisi doğru?','Can you help me?',['You can help me?','Can help you me?','Can you to help me?'],'Can, you, eylem.','Can you help me?'],
['Tahtayı silmek için izin istiyorsun. Hangisi doğru?','May I clean the board, please?',['May I board the clean, please?','I may clean the board, please?','May clean I the board, please?'],'May, I, eylem, eşya.','May I clean the board, please?'],
['Arkadaşından kapıyı kapatmasını istiyorsun. Hangisi doğru?','Can you close the door, please?',['Can close you the door, please?','You can close the door, please?','Can you the door close, please?'],'Can, you, eylem, eşya.','Can you close the door, please?'],
['Silgi almak için izin istiyorsun. Hangisi doğru?','May I take your eraser?',['May I taking your eraser?','May I takes your eraser?','I may take your eraser?'],'May I’dan sonra eylem yalın kalır: take.','May I take your eraser?']],{h:1});

/* ---------- cevap ---------- */
list('cevap','u1','xceyes',[
['“May I take your ruler?”\n“____ Here you are.”','Sure.',['Sorry.','Not right now.','Goodbye.'],'Here you are dediğine göre izin verdi: Sure.','Sure. Here you are.'],
['“May I come in?”\n“Yes, ____ Sit down, please.”','of course.',['not right now.','I am sorry.','you are.'],'of course = tabii ki','Yes, of course.'],
['“Can I open the window?”\n“Yes, ____.”','you can',['I can','you are','you do'],'Can I diye sordu, sen ona cevap veriyorsun: you can.','Yes, you can.'],
['“May I go out?”\n“Yes, ____.”','you may',['I may','you are','you do'],'May I diye sordu, cevap: you may.','Yes, you may.'],
['“May I clean the board?”\n“____ Thank you.”','Of course.',['No, you can’t.','Sorry.','Not right now.'],'Teşekkür ettiğine göre izin verdi.','Of course. Thank you.'],
['“Can you help me, please?”\n“Yes, ____.”','I can',['you can','I am','I do'],'you ile soruldu, sen I ile cevap verirsin.','Yes, I can.'],
['“Can you give me the pen, please?”\n“Sure. ____”','Here you are.',['Come in.','Not right now.','Stand up.'],'Bir şey verirken: Here you are.','Sure. Here you are.']],{e:1});
list('cevap','u1','xceno',[
['“May I go out?”\n“Sorry, ____.” (şimdi olmaz)','not right now',['of course','here you are','sure'],'not right now = şimdi olmaz','Sorry, not right now.'],
['“Can I sit here?”\n“No, ____.”','you can’t',['I can’t','you aren’t','you don’t'],'Can I diye sordu: you can’t.','No, you can’t.'],
['Hangisi izin vermez?','Sorry, not right now.',['Sure.','Of course.','Yes, you can.'],'Öbür üçü “olur” demektir.','Sorry, not right now.'],
['Hangisi izin verir?','Of course.',['Sorry, you can’t.','No, not now.','Not right now.'],'Of course = tabii ki','Of course.'],
['“Can you help me?”\n“Sorry, I ____. I’m busy.” (meşgulüm)','can’t',['can','may','am'],'Yardım edemiyor: can’t.','Sorry, I can’t. I’m busy.'],
['“May I turn off the lights?”\n“____ We are reading.”','Sorry, not right now.',['Yes, of course.','Sure.','Here you are.'],'Okuyorlar, ışık lazım. İzin vermiyor.','Sorry, not right now.']],{e:1});
list('cevap','u1','xcemiss',[
['A: May I take your eraser?\nB: ____\nA: Eraser, please.\nB: Sure, here you are.','Say that again, please.',['Here you are.','You’re welcome.','Thank you.'],'A aynı şeyi yeniden söyledi. Demek ki B duymadı.','Say that again, please.'],
['A: Can you give me the book, please?\nB: Here you are.\nA: Thank you.\nB: ____','You’re welcome.',['Sorry, not now.','May I come in?','Pardon?'],'Teşekküre cevap: You’re welcome.','You’re welcome.'],
['A: ____\nB: Of course. Come in and sit down.','May I come in?',['May I go out?','Can you come in?','Can I open the door?'],'B “gir ve otur” diyor.','May I come in?'],
['A: ____\nB: Sure. The window is open now.','Can you open the window, please?',['May I close the window?','Can I go out?','Open your book, please.'],'Pencereyi B açtı. Demek ki A ondan rica etti: Can you.','Can you open the window, please?'],
['A: ____\nB: Sorry, not right now. I need my ruler.','May I take your ruler?',['Can you take my ruler?','Here you are.','Is this my ruler?'],'B cetvelini vermiyor. A onu almak için izin istemiş.','May I take your ruler?'],
['A: ____\nB: Yes, I can. I swim every summer.','Can you swim?',['May I swim?','Can I swim?','Do you like swimming?'],'Yes, I can cevabı Can you sorusuna verilir.','Can you swim?']],{h:1,e:1});
[['Of ____.','course','tabii ki'],['Sorry, not right ____.','now','şimdi olmaz'],['Here you ____.','are','buyur, al'],['You’re ____.','welcome','bir şey değil'],['Say that ____, please.','again','bir daha söyle lütfen'],['Yes, you ____.','can','evet, yapabilirsin',['can','may']],['No, you ____.','can’t','hayır, yapamazsın',['can’t','cannot','may not']]].forEach(([q,a,t,all],i)=>add('cevap','u1','xcey',i,{k:'y',q:`“${q}” (${t})`,a,all:all||[a],w:`${q.replace('____',a)} = ${t}`,en:q.replace('____',a)}));
G.slice(0,8).forEach((g,i)=>{const w=i%5,p=W[w][0],s=w===0?'you':p.toLowerCase(),r=w<2?(w?'I':'I'):s,no=i%2,lp=w===1||w===0?'you':s;
 c('cevap','u3','xceshort',i,`“Can ${lp} ${g[0]}?”\n“${no?'No':'Yes'}, ____.”`,`${r} can${no?'’t':''}`,[`${r} ${r==='I'?'am':r==='they'?'are':'is'}${no?' not':''}`,`${r==='I'?'you':'I'} can${no?'’t':''}`,`${r} ${r==='I'||r==='they'?'do':'does'}${no?'n’t':''}`],`Can ile sorulan soruya can ile cevap verilir: ${no?'No':'Yes'}, ${r} can${no?'’t':''}.`,{en:`${no?'No':'Yes'}, ${r} can${no?'’t':''}.`})});
/* konuşmayı sıraya koy: exam.js de kullanır. L doğru sıradaki cümleler, i karışım */
const R=['I','II','III','IV','V'],MX=[[2,0,3,1],[1,3,0,2],[3,1,0,2],[2,3,1,0],[1,2,3,0],[3,0,2,1]];
const order=(L,i)=>{const m=MX[i%6],s=[0,1,2,3].map(x=>m.indexOf(x)),f=a=>a.map(x=>R[x]).join(' - '),sw=(a,x,y)=>{a=[...a];[a[x],a[y]]=[a[y],a[x]];return a};
 return{k:'c',q:'Cümleleri sıraya koy, konuşmayı oluştur.\n'+m.map((x,j)=>`${R[j]}. ${L[x]}`).join('\n'),a:f(s),d:[f(sw(s,0,1)),f(sw(s,1,2)),f(sw(s,2,3)),f(sw(s,0,2))],w:L.join(' '),h:1,e:1,en:L.join(' ')}};
[['May I take your ruler?','Sure, here you are.','Thank you.','You’re welcome.'],['Can you help me, please?','Yes, of course. What’s wrong?','I can’t open my bag.','OK. Give it to me.'],['I’m sorry I’m late. May I come in?','Yes, come in.','Where can I sit?','Sit next to Ece, please.'],['Can I open the window?','Say that again, please.','The window. Can I open it?','Sorry, not right now. It’s cold.'],['Can you play the guitar?','No, I can’t. Can you?','Yes, I can.','Great! Play a song, please.']].forEach((L,i)=>add('cevap',i===4?'u3':'u1','xceord',i,order(L,i)));

/* ---------- resimli sorular ---------- */
const think=h=>`<circle cx="118" cy="78" r="6" fill="#fff"/><circle cx="134" cy="66" r="10" fill="#fff"/><circle cx="222" cy="92" r="80" fill="#fff"/>${h}`;
const PI=[['open the window','Open the window'],['close the door','Close the door'],['clean the board','Clean the board'],['turn on the lights','Turn on the lights'],['turn off the lights','Turn off the lights'],['sit down','Sit down'],['take your ruler','ruler'],['take your eraser','eraser'],['read your book','book'],['play the guitar','play the guitar'],['ride your bike','ride a bike'],['drink water','']].filter(x=>x[1]);
PI.forEach(([v,w],i)=>{const g=i%2,o=PI[(i+3)%PI.length][0],im=()=>box('#ffe9b8',child(62,g,i,CL[i%5],{arm:1})+think(word(w,166,36,112))),e=`May I ${v}?`;
 c('izin','u1','xizpic',v,`Çocuk bunu kendisi yapmak istiyor. Nasıl izin ister?`,e,[`May I ${o}?`,`Can you ${v}?`,`I may ${v}?`],'Kendisi yapacak: May I.',{p:1,pic:1,im,en:e,e:1})});
/* iki çocuk, ok işi kimin yapacağını gösterir */
const two=(w,i,you)=>()=>box('#d3f3e4',child(52,i%2,i,CL[i%5],{arm:1})+child(268,1-i%2,i+1,CL[(i+2)%5])+`<rect x="112" y="${26}" width="96" height="96" rx="22" fill="#fff"/>${word(w,122,36,76)}<path d="${you?'M112 150H196':'M208 150H124'}" stroke="#e8372c" stroke-width="10" stroke-linecap="round"/><path d="${you?'M192 132L220 150L192 168Z':'M128 132L100 150L128 168Z'}" fill="#e8372c"/><g font-family="Baloo 2,sans-serif" font-weight="800" font-size="17" text-anchor="middle" fill="#2a1a3e"><text x="52" y="24">konuşan</text></g>`);
PI.slice(0,6).forEach(([v,w],i)=>[0,1].forEach(y=>{const e=y?`Can you ${v}, please?`:`May I ${v}, please?`;
 c(y?'rica':'izin','u1',y?'xripic':'xizarr',v,'Kırmızı ok, işi kimin yapacağını gösteriyor. Konuşan çocuk ne der?',e,[y?`May I ${v}, please?`:`Can you ${v}, please?`,`I can ${v}.`,y?`May you ${v}, please?`:`I may ${v}, please?`],y?'Ok öbür çocuğu gösteriyor: Can you.':'Ok konuşan çocuğu gösteriyor: May I.',{p:1,pic:1,im:two(w,i,y),en:e,e:1})}));

/* ---------- konu anlatımı (index.html'deki ders ekranı gösterir) ---------- */
LESSONS.mod=[
{h:'İzin iste: May I …?',s:[
 {im:()=>two('Open the window',0,0)(),t:'Pencereyi sen açmak istiyorsun, ama önce izin alman gerek. O zaman May I ile başla.',b:'May:izin sözü:y|I:ben:k|open:aç:e|the window:pencereyi:n|?::x',tr:'Pencereyi açabilir miyim?'},
 {t:'May yerine Can da diyebilirsin. İkisi de doğrudur. May biraz daha kibardır.',ex:[['May I go out?','Dışarı çıkabilir miyim?'],['Can I go out?','Dışarı çıkabilir miyim?']]},
 {t:'May’in 4. sınıfta tek işi vardır: izin istemek. Bu yüzden yanında hep I görürsün.',r:[['May I …? ✓','ben yapabilir miyim?'],['May you …? ✗','böyle söylenmez']]},
 {t:'Sınıfta en çok lazım olanlar. Dokun, dinle, sen de söyle.',ex:[['May I come in?','İçeri girebilir miyim?'],['May I take your ruler?','Cetvelini alabilir miyim?'],['May I clean the board?','Tahtayı silebilir miyim?']]}],
 try:[['Geç kaldın, kapıdasın. Ne dersin?','May I come in?','May you come in?','I may come in.','May I + eylem'],['“____ I go out?” İzin isterken hangisi olmaz?','Are','May','Can','İzin isterken May I ya da Can I.']]},
{h:'Rica et: Can you …?',s:[
 {im:()=>two('Open the window',0,1)(),t:'Bu kez pencereyi arkadaşın açacak. Ondan rica ediyorsun: Can you.',b:'Can:rica sözü:y|you:sen:k|open:aç:e|the window:pencereyi:n|?::x',tr:'Pencereyi açar mısın?'},
 {t:'Kendine şunu sor: İşi kim yapacak?',r:[['Can I …?','ben yapacağım: izin'],['Can you …?','sen yapacaksın: rica']]},
 {t:'Sona please eklersen daha kibar olur.',ex:[['Can you help me, please?','Bana yardım eder misin lütfen?'],['Can you give me the ruler, please?','Bana cetveli verir misin lütfen?'],['Can you say that again, please?','Bir daha söyler misin lütfen?']]},
 {t:'Dikkat: Rica ederken May kullanma.',r:[['Can you help me? ✓','bana yardım eder misin?'],['May you help me? ✗','böyle söylenmez']]}],
 try:[['Çantan çok ağır. Arkadaşının taşımasını istiyorsun.','Can you carry my bag?','May I carry my bag?','May you carry my bag?','Arkadaşın yapacak: Can you'],['Ece: “Can you close the door, Ali?” Kapıyı kim kapatacak?','Ali','Ece','Öğretmen','you = Ali']]},
{h:'Yapabilirim: I can',s:[
 {im:()=>box('#bfe6ff',child(70,0,1,CL[1],{arm:1})+think(word('swim',166,30,84)+art('check-mark-button',200,116,40))),t:'Bir şeyi yapmayı biliyorsan can dersin. Bu kez soru sormuyorsun, kendini anlatıyorsun.',b:'I:ben:k|can:-ebilirim:y|swim:yüz:e',tr:'Yüzebilirim.'},
 {t:'Yapamıyorsan can’t dersin.',b:'I:ben:k|can’t:-emem:s|fly:uç:e',tr:'Uçamam.'},
 {t:'Can hiç değişmez. Eylem de ek almaz.',r:[['I can swim','ben yüzebilirim'],['She can swim','o yüzebilir'],['They can swim','onlar yüzebilir']]},
 {t:'Yetenek anlatırken May kullanılmaz.',r:[['I can swim. ✓','yüzebilirim'],['I may swim. ✗','“yüzebilirim” demek için olmaz']]}],
 try:[['“Bisiklete binebilirim” hangisi?','I can ride a bike.','May I ride a bike?','I can rides a bike.','Kişi + can + eylem'],['A cat ____ fly. (kedi uçamaz)','can’t','can','may','Yapamıyor: can’t']]},
{h:'Nereye koyarım?',s:[
 {t:'Düz cümlede can ortadadır: önce kişi, sonra can, sonra eylem.',b:'She:o (kız):k|can:-ebilir:y|swim:yüz:e',tr:'O yüzebilir.'},
 {t:'Soru sorarken can en başa zıplar. Başka hiçbir şey değişmez.',b:'Can:-ebilir mi:y|she:o (kız):k|swim:yüz:e|?::x',tr:'O yüzebilir mi?'},
 {t:'Kendin dene: “Soru”ya dokun, can’in nereye gittiğini izle.',mk:1},
 {t:'May hep sorudadır, onun için yeri hep en baştır.',b:'May:izin sözü:y|I:ben:k|sit:otur:e|here:burada:n|?::x',tr:'Buraya oturabilir miyim?'},
 {t:'En sık yapılan üç yanlış:',r:[['I can to swim ✗','to gelmez'],['He can swims ✗','-s gelmez'],['I can swim? ✗','soruda can başa geçer']]}],
 try:[['“He can jump.” Soru yap.','Can he jump?','He can jump?','Can jump he?','Can en başa'],['Hangisi doğru?','May I open the door?','May open I the door?','I may open the door?','May + I + eylem']]},
{h:'Cevap ver: Sure, Sorry',s:[
 {t:'Biri senden izin isterse ve “olur” diyeceksen:',ex:[['Yes, you can.','Evet, yapabilirsin.'],['Sure.','Tabii.'],['Of course.','Tabii ki.']]},
 {t:'“Olmaz” diyeceksen kibarca söyle:',ex:[['Sorry, not right now.','Üzgünüm, şimdi olmaz.'],['No, you can’t.','Hayır, yapamazsın.']]},
 {t:'I ile you yer değiştirir. Sana you diye sorulursa sen I dersin.',r:[['Can I sit here?','Yes, you can.'],['Can you swim?','Yes, I can.']]},
 {t:'Bir eşya istenirse, verirken Here you are denir.',ex:[['May I take your ruler?','Cetvelini alabilir miyim?'],['Sure. Here you are.','Tabii. Buyur, al.'],['Thank you.','Teşekkür ederim.'],['You’re welcome.','Bir şey değil.']]}],
 try:[['“Can you help me?” Yardım edeceksin. Ne dersin?','Yes, I can.','Yes, you can.','Yes, I am.','you ile soruldu, I ile cevapla'],['“May I go out?” Hangisi “olmaz” demek?','Sorry, not right now.','Sure.','Of course.','not right now = şimdi olmaz']]}];

const ST=[['izin','May I, Can I'],['rica','Can you'],['guc','I can, I can’t'],['yer','Cümledeki yeri'],['cevap','Yes, Sure, Sorry']];
return{P,ST,W,G,tr,order,two,word,all:Object.values(P).flat(),
 /* cümle makinesi: kelimeler, sırası ve türü */
 blocks:(w,g,t)=>{const p=W[w][0],lp=p==='I'?p:p.toLowerCase(),k=['k',t===2?lp:p,'k'],m=['m',t===2?'Can':t?'can’t':'can',t===1?'s':'y'],e=['e',G[g][0],'e'];return t===2?[m,k,e,['q','?','x']]:[k,m,e]},
 say:(w,g,t)=>en(w,G[g],t)}
})();
