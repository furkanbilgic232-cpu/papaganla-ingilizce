/* Soru bankası. Kayıtlı sonuçlar soruları sırasına göre tanır:
   yeni soruları listelerin SONUNA ekleyin, aradan soru silmeyin.
   c: çoktan seçmeli [soru, doğru, yanlış, yanlış, yanlış, açıklama]
   o: cümle kurma [Türkçesi, İngilizce cümle, açıklama]
   y: yazma [soru, kabul edilen cevaplar, açıklama] */
const UNITS = [
{
  id: 'u1', en: 'Classroom Rules', tr: 'Sınıf kuralları',
  groups: [
    ['Sınıf eşyaları', [['board','tahta'],['desk','sıra'],['chair','sandalye'],['book','kitap'],['notebook','defter'],['pencil','kurşun kalem'],['pen','tükenmez kalem'],['eraser','silgi'],['ruler','cetvel'],['pencil case','kalem kutusu'],['school bag','okul çantası'],['scissors','makas'],['window','pencere'],['door','kapı'],['bin','çöp kutusu']]],
    ['Komutlar ve kurallar', [['Stand up','Ayağa kalk'],['Sit down','Otur'],['Be quiet','Sessiz ol'],['Listen to me','Beni dinle'],['Open the window','Pencereyi aç'],['Close the door','Kapıyı kapat'],['Clean the board','Tahtayı sil'],['Raise your hand','Elini kaldır'],['Turn on the lights','Işıkları aç'],['Turn off the lights','Işıkları kapat'],['Line up','Sıraya gir'],['Come here','Buraya gel']]]
  ],
  lessons: [
    { h: 'Komut vermek', p: 'Birine ne yapacağını söylerken cümleye doğrudan eylemle başlarız. Başına “you” koymayız.',
      ex: [['Open your book.','Kitabını aç.'],['Clean the board.','Tahtayı sil.'],['Sit down, please.','Otur lütfen.']], tip: '“Please” eklersen daha kibar olur.' },
    { h: '“Yapma!” demek', p: 'Bir şeyi yasaklarken eylemin önüne Don’t koyarız.',
      ex: [['Don’t run.','Koşma.'],['Don’t shout.','Bağırma.'],['Don’t be late.','Geç kalma.']], tip: 'Don’t + eylem. “No run” denmez.' },
    { h: 'İzin istemek', p: 'Kendin bir şey yapmak için izin isterken May I …? ya da Can I …? kullanırsın.',
      ex: [['May I come in?','Girebilir miyim?'],['May I go out?','Çıkabilir miyim?'],['Can I open the window?','Pencereyi açabilir miyim?'],['Yes, you can.','Evet, yapabilirsin.'],['Not right now.','Şimdi olmaz.']], tip: 'İçeri girmek “come in”, dışarı çıkmak “go out”.' },
    { h: 'Rica etmek', p: 'Başka birinden bir şey yapmasını rica ederken Can you …, please? deriz.',
      ex: [['Can you help me, please?','Bana yardım eder misin lütfen?'],['Can you close the door, please?','Kapıyı kapatır mısın lütfen?'],['Of course.','Tabii ki.'],['Here you are.','Buyur, al.']], tip: 'Ben yapacaksam “Can I”, sen yapacaksan “Can you”.' },
    { h: 'Sayılar: 1–50', p: '13–19 arası sayılar -teen ile, onluklar -ty ile biter. 21’den sonra onluğun yanına birliği ekleriz.',
      ex: [['thirteen','13'],['thirty','30'],['twenty-one','21'],['forty-five','45'],['fifty','50']], tip: '“Four” ile “fourteen” içinde u var, “forty” içinde u yok.' }
  ],
  c: [
    ['Sınıfa geç kaldın ve kapıdasın. Öğretmenine ne dersin?','May I come in?','May I go out?','Sit down, please.','Here you are.','İçeri girmek “come in” demektir. İzin isterken “May I …?” ile başlarız.'],
    ['Tuvalete gitmek istiyorsun. Öğretmenine ne dersin?','May I go out?','May I come in?','Stand up.','Open the door.','Dışarı çıkmak “go out” demektir.'],
    ['Hava çok sıcak. Öğretmen ne der?','Open the window, please.','Close the window, please.','Turn on the lights, please.','Raise your hand, please.','“Open the window” pencereyi aç demektir.'],
    ['Sınıf karanlık. Öğretmen ne der?','Turn on the lights.','Turn off the lights.','Clean the board.','Line up.','“Turn on” açmak, “turn off” kapatmak demektir.'],
    ['Sınıf çok gürültülü. Öğretmen ne der?','Be quiet, please.','Stand up, please.','Come here, please.','Open your books, please.','“Be quiet” sessiz ol demektir.'],
    ['Tahta dolu. Öğretmen ne der?','Clean the board, please.','Close the door, please.','Sit down, please.','Line up, please.','“Clean the board” tahtayı sil demektir.'],
    ['Söz almak istiyorsun. Hangi kurala uymalısın?','Raise your hand.','Turn off the lights.','Close your book.','Line up.','“Raise your hand” elini kaldır demektir.'],
    ['Hangisi bir sınıf kuralı olabilir?','Don’t shout.','Don’t listen.','Be late.','Run in the classroom.','“Don’t shout” bağırma demektir. Diğerleri iyi bir kural değil.'],
    ['“____ run in the classroom.” Boşluğa ne gelmeli?','Don’t','Not','No','Can','Yasaklarken eylemin önüne “Don’t” gelir.'],
    ['“____ I borrow your pencil, please?” Boşluğa ne gelmeli?','Can','Are','Do not','Am','İzin isterken “Can I …?” kullanırız. “Borrow” ödünç almak demektir.'],
    ['“____ you help me, please?” Boşluğa ne gelmeli?','Can','Are','Is','Don’t','Rica ederken “Can you …, please?” deriz.'],
    ['Arkadaşın “Can I use your ruler?” dedi. Cetveli uzatırken ne dersin?','Here you are.','Thank you.','I’m sorry I’m late.','May I come in?','Bir şeyi verirken “Here you are” deriz.'],
    ['Arkadaşın sana silgisini verdi. Ne dersin?','Thank you.','Here you are.','Sit down.','Be quiet.','Bir şey aldığımızda teşekkür ederiz: “Thank you.”'],
    ['Hangisi izin istemektir?','May I open the door?','Open the door.','Don’t open the door.','The door is open.','“May I …?” izin sorusudur.'],
    ['Düz çizgi çizmek için ne kullanırsın?','a ruler','an eraser','a bin','a chair','“Ruler” cetvel demektir.'],
    ['Kâğıt kesmek için ne kullanırsın?','scissors','a notebook','a pen','a desk','“Scissors” makas demektir.'],
    ['Çöpünü nereye atarsın?','in the bin','on the board','in the pencil case','on the desk','“Bin” çöp kutusu demektir.'],
    ['“twelve + three” kaç eder?','fifteen','fifty','thirteen','five','12 + 3 = 15, yani fifteen. Fifty ise 50 demektir.'],
    ['Hangisi en büyük sayıdır?','forty','fourteen','thirteen','thirty','forty 40, thirty 30, fourteen 14, thirteen 13.'],
    ['“twenty-eight, twenty-nine, ____” Sıradaki sayı hangisi?','thirty','thirteen','twenty','forty','28, 29, 30: thirty.'],
    ['Öğretmen “Stand up” dedi. Ne yaparsın?','Ayağa kalkarım','Otururum','Tahtayı silerim','Kapıyı açarım','“Stand up” ayağa kalk, “sit down” otur demektir.'],
    ['Hangisi “Stand up” komutunun tersidir?','Sit down','Come in','Line up','Turn on','Kalkmanın tersi oturmaktır: “Sit down.”']
  ],
  o: [
    ['Girebilir miyim?','May I come in?','İzin sorusu: May I + eylem.'],
    ['Pencereyi açabilir miyim?','Can I open the window?','Önce Can I, sonra eylem, sonra eşya.'],
    ['Bana yardım eder misin lütfen?','Can you help me please?','Rica: Can you + eylem.'],
    ['Sınıfta koşma.','Don’t run in the classroom.','Yer bilgisi sonda söylenir.'],
    ['Tahtayı sil lütfen.','Clean the board please.','Komut eylemle başlar.'],
    ['Elini kaldır.','Raise your hand.','Komut eylemle başlar.']
  ],
  y: [
    ['17 sayısını İngilizce yaz.',['seventeen'],'seven + teen = seventeen'],
    ['40 sayısını İngilizce yaz.',['forty'],'Forty içinde u harfi yoktur.'],
    ['Boşluğu doldur: “____ I go out?” (izin iste)',['may','can'],'“May I …?” ya da “Can I …?” ikisi de olur.'],
    ['“silgi” kelimesini İngilizce yaz.',['eraser','rubber'],'eraser ya da rubber'],
    ['Boşluğu doldur: “Be ____!” (Sessiz ol!)',['quiet'],'quiet = sessiz']
  ]
},
{
  id: 'u2', en: 'Nationality', tr: 'Ülkeler ve milliyetler',
  groups: [
    ['Ülkeler', [['Türkiye','Türkiye'],['Germany','Almanya'],['France','Fransa'],['England','İngiltere'],['Spain','İspanya'],['Italy','İtalya'],['Russia','Rusya'],['Japan','Japonya'],['China','Çin'],['Azerbaijan','Azerbaycan'],['Egypt','Mısır'],['the USA','Amerika Birleşik Devletleri']]],
    ['Milliyetler', [['Turkish','Türk'],['German','Alman'],['French','Fransız'],['English','İngiliz'],['Spanish','İspanyol'],['Italian','İtalyan'],['Russian','Rus'],['Japanese','Japon'],['Chinese','Çinli'],['Azerbaijani','Azerbaycanlı'],['Egyptian','Mısırlı'],['American','Amerikalı']]],
    ['Kıtalar', [['Europe','Avrupa'],['Asia','Asya'],['Africa','Afrika'],['North America','Kuzey Amerika'],['South America','Güney Amerika'],['Australia','Avustralya'],['Antarctica','Antarktika']]],
    ['Yönler', [['north','kuzey'],['south','güney'],['east','doğu'],['west','batı'],['in the middle','ortada']]]
  ],
  lessons: [
    { h: 'Nerelisin?', p: 'Birinin nereli olduğunu Where are you from? ile sorarız. Cevapta I’m from + ülke deriz.',
      ex: [['Where are you from?','Nerelisin?'],['I’m from Türkiye.','Türkiyeliyim.'],['Where is he from?','O (erkek) nereli?'],['He’s from Spain.','O İspanyalı.']], tip: 'He erkek için, she kız için kullanılır. İkisinde de “is” gelir.' },
    { h: 'Ülke mi, milliyet mi?', p: 'From’dan sonra ülke gelir. From yoksa milliyet gelir.',
      ex: [['I’m from Germany.','Almanya’danım.'],['I’m German.','Almanım.'],['She’s from Japan.','O Japonya’dan.'],['She’s Japanese.','O Japon.']], tip: '“I’m from Turkish” ya da “I’m Türkiye” denmez.' },
    { h: 'Milliyet sorusu', p: 'Are you …? sorusuna Yes, I am. ya da No, I’m not. diye kısa cevap veririz.',
      ex: [['Are you Turkish?','Türk müsün?'],['Yes, I am.','Evet.'],['Are you French?','Fransız mısın?'],['No, I’m not. I’m Italian.','Hayır. İtalyanım.'],['What’s your nationality?','Milliyetin ne?']], tip: 'Milliyetler ve ülkeler her zaman büyük harfle başlar.' },
    { h: 'Nerede?', p: 'Yer sorarken Where is …? deriz. Yönü in the + yön + of ile anlatırız.',
      ex: [['Where is Ankara?','Ankara nerede?'],['It’s in the middle of Türkiye.','Türkiye’nin ortasında.'],['Samsun is in the north of Türkiye.','Samsun Türkiye’nin kuzeyinde.'],['Antalya is in the south of Türkiye.','Antalya Türkiye’nin güneyinde.'],['Egypt is in Africa.','Mısır Afrika’da.']], tip: 'Haritada yukarı north, aşağı south, sağ east, sol west.' }
  ],
  c: [
    ['“Where are you from?” sorusunun cevabı hangisi?','I’m from Türkiye.','I’m ten years old.','I’m fine, thanks.','I like football.','“Where … from?” nereli olduğunu sorar.'],
    ['“I’m from Türkiye. I’m ____.”','Turkish','Türkiye','Turkey','German','Burada milliyet gerekir: Turkish.'],
    ['“She’s from France. She’s ____.”','French','France','Spanish','English','France ülke, French milliyettir.'],
    ['“He’s Japanese. He’s from ____.”','Japan','Japanese','China','Germany','From’dan sonra ülke adı gelir: Japan.'],
    ['“They are from Germany. They are ____.”','German','Germany','French','Russian','Germany ülke, German milliyettir.'],
    ['“Pablo is Spanish. He’s from ____.”','Spain','Italy','Spanish','France','Spanish milliyet, Spain ülkedir.'],
    ['“____ are you from?” Boşluğa ne gelmeli?','Where','What','Who','How','Yer sorarken “Where” kullanırız.'],
    ['“Are you Turkish?” sorusunun doğru cevabı hangisi?','Yes, I am.','Yes, I can.','Yes, he is.','Yes, I do.','“Are you …?” sorusuna “Yes, I am” denir.'],
    ['“Are you English?” “No, I’m ____.”','not','no','don’t','can’t','Kısa olumsuz cevap: “No, I’m not.”'],
    ['“Where ____ she from?” Boşluğa ne gelmeli?','is','are','am','do','She, he ve it ile “is” kullanılır.'],
    ['Hangisi bir kıtadır?','Asia','Japan','Ankara','Spain','Asia, yani Asya, bir kıtadır. Japan ve Spain ülke, Ankara şehirdir.'],
    ['Hangisi bir ülkedir?','Italy','Africa','Europe','Russian','Italy İtalya’dır. Africa ve Europe kıta, Russian milliyettir.'],
    ['“Egypt is in ____.”','Africa','Europe','South America','Antarctica','Mısır Afrika kıtasındadır.'],
    ['“France is in ____.”','Europe','Asia','Africa','North America','Fransa Avrupa kıtasındadır.'],
    ['“China is in ____.”','Asia','Europe','Africa','Australia','Çin Asya kıtasındadır.'],
    ['“Where is Antalya?” “It’s in the ____ of Türkiye.”','south','north','east','middle','Antalya güneydedir: south.'],
    ['“Where is İzmir?” “It’s in the ____ of Türkiye.”','west','east','north','middle','İzmir batıdadır: west.'],
    ['“Where is Samsun?” “It’s in the ____ of Türkiye.”','north','south','west','middle','Samsun kuzeydedir: north.'],
    ['“Where is Van?” “It’s in the ____ of Türkiye.”','east','west','north','middle','Van doğudadır: east.'],
    ['“north” kelimesinin tersi hangisi?','south','east','west','middle','Kuzeyin karşısı güneydir.'],
    ['Hangisi doğru yazılmıştır?','I’m from Italy.','I’m from Italian.','I from Italy.','I’m Italy.','I’m + from + ülke adı.'],
    ['“Hi! I’m Emily. I’m from London.” Emily’nin milliyeti ne olabilir?','English','Turkish','Italian','Chinese','London İngiltere’nin başkentidir, bu yüzden English en uygun cevaptır.'],
    ['“This is Marco. He is from Italy. He is ten.” Marco nerelidir?','İtalyalı','İspanyalı','Fransalı','Almanyalı','“He is from Italy” İtalya’dan demektir. “He is ten” yaşını söyler.']
  ],
  o: [
    ['Nerelisin?','Where are you from?','Soru kelimesi başta, from sonda.'],
    ['Ben Türkiyeliyim.','I am from Türkiye.','I am + from + ülke.'],
    ['O (kız) Japon mu?','Is she Japanese?','Soruda is başa geçer.'],
    ['Ankara nerede?','Where is Ankara?','Where is + yer adı.'],
    ['İzmir Türkiye’nin batısında.','İzmir is in the west of Türkiye.','in the + yön + of + ülke.'],
    ['Milliyetin ne?','What is your nationality?','your = senin']
  ],
  y: [
    ['“I’m from Türkiye. I’m ____.”',['turkish'],'Türkiye → Turkish'],
    ['“He’s French. He’s from ____.”',['france'],'French → France'],
    ['Boşluğu doldur: “Where are you ____?”',['from'],'Where are you from? = Nerelisin?'],
    ['“güney” kelimesini İngilizce yaz.',['south'],'south = güney'],
    ['“Avrupa” kelimesini İngilizce yaz.',['europe'],'Europe = Avrupa']
  ]
},
{
  id: 'u3', en: 'Cartoon Characters', tr: 'Yapabilirim, kimin eşyası?',
  groups: [
    ['Yetenek bildiren eylemler', [['run','koşmak'],['jump','zıplamak'],['swim','yüzmek'],['fly','uçmak'],['climb','tırmanmak'],['sing','şarkı söylemek'],['dance','dans etmek'],['draw','çizmek'],['read','okumak'],['write','yazmak'],['ride a bike','bisiklete binmek'],['play the guitar','gitar çalmak'],['speak English','İngilizce konuşmak']]],
    ['Görünüş', [['tall','uzun boylu'],['short','kısa'],['strong','güçlü'],['fast','hızlı'],['slow','yavaş'],['big','büyük'],['small','küçük'],['long hair','uzun saç'],['blue eyes','mavi gözler']]],
    ['Kişisel eşyalar', [['bag','çanta'],['ball','top'],['hat','şapka'],['umbrella','şemsiye'],['bike','bisiklet'],['watch','kol saati'],['kite','uçurtma'],['toy car','oyuncak araba']]],
    ['Sahiplik', [['my','benim'],['your','senin'],['his','onun (erkek)'],['her','onun (kız)']]]
  ],
  lessons: [
    { h: 'Yapabilirim: can', p: 'Yapabildiğimiz şeyleri can + eylem ile söyleriz. Can kimseye göre değişmez.',
      ex: [['I can swim.','Yüzebilirim.'],['She can fly.','O uçabilir.'],['They can run fast.','Onlar hızlı koşabilir.']], tip: '“She cans fly” ya da “She can flies” denmez.' },
    { h: 'Yapamam: can’t', p: 'Yapamadığımız şeyler için can’t kullanırız. Açık hâli cannot’tur.',
      ex: [['I can’t fly.','Uçamam.'],['He can’t sing.','O şarkı söyleyemez.'],['A fish can swim, but it can’t climb.','Balık yüzebilir ama tırmanamaz.']], tip: 'But “ama” demektir. İki zıt şeyi bağlar.' },
    { h: 'Yapabilir misin?', p: 'Soruda can başa geçer. Cevap yine can ya da can’t ile biter.',
      ex: [['Can you ride a bike?','Bisiklete binebilir misin?'],['Yes, I can.','Evet, binebilirim.'],['Can he swim?','O yüzebilir mi?'],['No, he can’t.','Hayır, yüzemez.']], tip: '“Can you …?” sorusuna “Yes, I am” denmez.' },
    { h: 'Kimin eşyası?', p: 'Bir eşyanın sahibini Whose … is this? ile sorarız. Whose “kimin” demektir.',
      ex: [['Whose bag is this?','Bu kimin çantası?'],['It’s my bag.','Benim çantam.'],['Is this your hat?','Bu senin şapkan mı?'],['No, it isn’t. It’s his hat.','Hayır. Onun şapkası.']], tip: 'My, your, his ve her’den hemen sonra eşya gelir.' },
    { h: 'my, your, his, her', p: 'Eşya bana aitse my, sana aitse your, bir erkeğe aitse his, bir kıza aitse her deriz.',
      ex: [['This is my kite.','Bu benim uçurtmam.'],['This is your ball.','Bu senin topun.'],['Ali has a bike. It’s his bike.','Ali’nin bisikleti var. Onun bisikleti.'],['Ece has a bag. It’s her bag.','Ece’nin çantası var. Onun çantası.']], tip: 'Türkçede ikisi de “onun”. İngilizcede erkekse his, kızsa her.' }
  ],
  c: [
    ['“A bird can ____.”','fly','read','write','speak English','Kuşlar uçabilir: fly.'],
    ['“A fish can ____.”','swim','climb','run','sing','Balıklar yüzebilir: swim.'],
    ['“A fish ____ ride a bike.”','can’t','can','is','are','Balık bisiklete binemez: can’t.'],
    ['“Can you swim?” sorusunun doğru cevabı hangisi?','Yes, I can.','Yes, I am.','Yes, it is.','Yes, she can.','Can ile sorulan soruya can ile cevap verilir. “You” sorulduğu için “I” deriz.'],
    ['“Can he dance?” “No, he ____.”','can’t','isn’t','not','can','Olumsuz cevap: “No, he can’t.”'],
    ['Hangisi doğrudur?','She can jump.','She can jumps.','She cans jump.','She jump can.','Can’den sonra eylem yalın gelir, ek almaz.'],
    ['Robot Zuzu güçlü ama yavaş. Hangisi Zuzu’yu anlatır?','He is strong but slow.','He is fast but small.','He is slow and short.','He is strong and fast.','Strong güçlü, slow yavaş, but ama demektir.'],
    ['“I can sing, ____ I can’t dance.”','but','from','whose','my','İki zıt şeyi “but” yani “ama” bağlar.'],
    ['“____ bag is this?” “It’s my bag.”','Whose','Where','Who','How','Whose “kimin” demektir.'],
    ['“This is Ali. This is ____ ball.”','his','her','my','your','Ali erkek olduğu için “his”.'],
    ['“This is Elif. She has a kite. It is ____ kite.”','her','his','your','my','She bir kızı anlatır, bu yüzden “her”.'],
    ['“I have a hat. It is ____ hat.”','my','your','his','her','Bana ait olan şey için “my” deriz.'],
    ['“You have a bike. It is ____ bike.”','your','my','his','her','Sana ait olan şey için “your” deriz.'],
    ['“Is this your umbrella?” sorusunun doğru cevabı hangisi?','Yes, it is.','Yes, I can.','Yes, he is.','Yes, I like.','“Is this …?” sorusuna “Yes, it is” denir.'],
    ['“Whose watch is this?” sorusunun cevabı hangisi?','It’s his watch.','It’s ten o’clock.','He can swim.','I’m from Spain.','Whose sahibini sorar. “His watch” onun saati demektir.'],
    ['“play” ile hangisi kullanılır?','the guitar','a bike','English','a tree','Çalgı çalmak için “play the guitar” deriz.'],
    ['“ride” ile hangisi kullanılır?','a bike','a song','a book','a picture','Bisiklete binmek “ride a bike” demektir.'],
    ['“tall” kelimesinin tersi hangisi?','short','strong','fast','big','Uzun boylunun tersi kısadır: short.'],
    ['“fast” kelimesinin tersi hangisi?','slow','small','tall','strong','Hızlının tersi yavaştır: slow.'],
    ['“Mina can fly and swim, but she can’t climb.” Mina neyi yapamaz?','Tırmanamaz','Uçamaz','Yüzemez','Koşamaz','“Can’t climb” tırmanamaz demektir.'],
    ['“Captain Kiki has blue eyes and long hair.” Kiki nasıldır?','Mavi gözlü, uzun saçlı','Mavi gözlü, kısa saçlı','Yeşil gözlü, uzun saçlı','Uzun boylu, güçlü','Blue eyes mavi gözler, long hair uzun saç demektir.'],
    ['Arkadaşına yüzüp yüzemediğini nasıl sorarsın?','Can you swim?','Can I swim?','You can swim.','Whose swim is this?','Soruda can başa, ardından you gelir.']
  ],
  o: [
    ['Bisiklete binebilirim.','I can ride a bike.','can + yalın eylem.'],
    ['Bu kimin çantası?','Whose bag is this?','Whose’dan hemen sonra eşya gelir.'],
    ['Yüzebilir misin?','Can you swim?','Soruda can başa geçer.'],
    ['O (kız) uçamaz.','She can’t fly.','can’t + yalın eylem.'],
    ['Bu onun (erkek) topu.','This is his ball.','his = onun (erkek)'],
    ['Bu senin şapkan mı?','Is this your hat?','Soruda is başa geçer.']
  ],
  y: [
    ['Boşluğu doldur: “____ hat is this?” (kimin)',['whose'],'Whose = kimin'],
    ['Boşluğu doldur: “This is Can. He has a ball. It’s ____ ball.”',['his'],'Erkek için his.'],
    ['Boşluğu doldur: “This is Zeynep. She has a bag. It’s ____ bag.”',['her'],'Kız için her.'],
    ['“yüzmek” kelimesini İngilizce yaz.',['swim','to swim'],'swim = yüzmek'],
    ['Boşluğu doldur: “Can you fly?” “No, I ____.”',['can’t','cannot','can not'],'Olumsuz cevap: No, I can’t.']
  ]
},
{
  id: 'u4', en: 'Free Time', tr: 'Boş zaman ve hobiler',
  groups: [
    ['Hobiler', [['reading books','kitap okumak'],['reading comics','çizgi roman okumak'],['watching cartoons','çizgi film izlemek'],['drawing pictures','resim çizmek'],['listening to music','müzik dinlemek'],['doing puzzles','yapboz yapmak'],['taking photos','fotoğraf çekmek'],['flying a kite','uçurtma uçurmak'],['riding a bike','bisiklete binmek'],['making a cake','pasta yapmak']]],
    ['Spor ve oyunlar', [['playing chess','satranç oynamak'],['playing football','futbol oynamak'],['playing basketball','basketbol oynamak'],['playing volleyball','voleybol oynamak'],['playing computer games','bilgisayar oyunu oynamak'],['playing hide and seek','saklambaç oynamak'],['swimming','yüzmek'],['skipping rope','ip atlamak'],['camping','kamp yapmak']]],
    ['Sevmek ve sevmemek', [['like','sevmek, hoşlanmak'],['love','çok sevmek'],['dislike','sevmemek'],['free time','boş zaman'],['hobby','hobi']]]
  ],
  lessons: [
    { h: 'Seviyorum: I like', p: 'Sevdiğimiz aktiviteleri like + eylem-ing ile söyleriz.',
      ex: [['I like swimming.','Yüzmeyi severim.'],['I like playing chess.','Satranç oynamayı severim.'],['We like watching cartoons.','Çizgi film izlemeyi severiz.']], tip: 'Ek alırken: swim → swimming, ride → riding, play → playing.' },
    { h: 'Sevmiyorum: I don’t like', p: 'Sevmediğimiz aktiviteler için like’ın önüne don’t koyarız.',
      ex: [['I don’t like camping.','Kamp yapmayı sevmem.'],['I like reading, but I don’t like drawing.','Okumayı severim ama çizmeyi sevmem.'],['I dislike skipping rope.','İp atlamayı sevmem.']], tip: '“I not like” denmez.' },
    { h: 'Sever misin?', p: 'Do you like …? diye sorarız. Cevap Yes, I do. ya da No, I don’t. olur.',
      ex: [['Do you like playing football?','Futbol oynamayı sever misin?'],['Yes, I do.','Evet, severim.'],['No, I don’t.','Hayır, sevmem.'],['What do you like doing?','Ne yapmayı seversin?']], tip: 'Do ile soruldu, do ile cevaplanır.' },
    { h: 'Başkası ne sever?', p: 'He ve she ile like, likes olur. Olumsuzda doesn’t like, soruda Does … like? kullanırız.',
      ex: [['She likes reading comics.','O çizgi roman okumayı sever.'],['He doesn’t like swimming.','O yüzmeyi sevmez.'],['Does he like playing chess?','O satranç oynamayı sever mi?'],['Yes, he does.','Evet, sever.']], tip: 'Does ya da doesn’t varsa like’ın sonundaki s düşer.' }
  ],
  c: [
    ['“I like ____ chess.”','playing','reading','riding','doing','Satranç oynamak: “playing chess”.'],
    ['“I like ____ to music.”','listening','watching','reading','playing','Müzik dinlemek: “listening to music”.'],
    ['“I like ____ cartoons.”','watching','listening','riding','skipping','Çizgi film izlemek: “watching cartoons”.'],
    ['“I like ____ comics.”','reading','swimming','riding','listening','Çizgi roman okumak: “reading comics”.'],
    ['“I like ____ a kite.”','flying','reading','doing','listening','Uçurtma uçurmak: “flying a kite”.'],
    ['“I like ____ puzzles.”','doing','riding','flying','listening','Yapboz yapmak: “doing puzzles”.'],
    ['“Do you like swimming?” sorusunun doğru cevabı hangisi?','Yes, I do.','Yes, I am.','Yes, I can.','Yes, she does.','Do ile sorulan soruya do ile cevap verilir.'],
    ['“Do you like camping?” “No, I ____.”','don’t','am not','can’t','doesn’t','“I” ile olumsuz kısa cevap: “No, I don’t.”'],
    ['“She ____ reading books.”','likes','like','liking','don’t like','She ile “likes” kullanılır.'],
    ['“He ____ like playing football.”','doesn’t','don’t','isn’t','not','He ile olumsuzda “doesn’t” gelir.'],
    ['“____ she like drawing pictures?”','Does','Do','Is','Can','She ile soru “Does” ile başlar.'],
    ['“____ you like playing volleyball?”','Do','Does','Are','Is','You ile soru “Do” ile başlar.'],
    ['Satranç oynamayı sevmediğini nasıl söylersin?','I don’t like playing chess.','I like playing chess.','I can play chess.','I not like playing chess.','Sevmiyorum: “I don’t like …”'],
    ['Hangisi doğrudur?','I like riding a bike.','I like rideing a bike.','I likes riding a bike.','I riding like a bike.','Ride kelimesi -ing alınca sondaki e düşer: riding.'],
    ['Hangisi suda yapılır?','swimming','playing chess','reading books','riding a bike','Swimming yüzmek demektir.'],
    ['Hangisi bir top oyunudur?','playing basketball','playing chess','doing puzzles','skipping rope','Basketbol topla oynanır.'],
    ['Birine ne yapmayı sevdiğini nasıl sorarsın?','What do you like doing?','Where are you from?','What can you do?','Whose book is this?','“What do you like doing?” ne yapmayı seversin demektir.'],
    ['“What do you like doing?” sorusunun cevabı hangisi?','I like taking photos.','I’m from Spain.','Yes, I do.','It’s my hobby bag.','“What” sorusuna yes ya da no ile değil, aktiviteyle cevap veririz.'],
    ['“Efe likes swimming, but he doesn’t like camping.” Efe neyi sevmez?','Kamp yapmayı','Yüzmeyi','Resim çizmeyi','Satranç oynamayı','“Doesn’t like camping” kamp yapmayı sevmez demektir.'],
    ['“I love making a cake with my mum.” Bu çocuk ne yapmayı çok seviyor?','Pasta yapmayı','Fotoğraf çekmeyi','Yapboz yapmayı','İp atlamayı','“Making a cake” pasta yapmak demektir.'],
    ['“Does Ela like dancing?” “Yes, she ____.”','does','do','is','likes','Does ile sorulan soruya does ile cevap verilir.'],
    ['“I like drawing, ____ I don’t like singing.”','but','from','whose','can','Zıt iki şeyi “but” bağlar.']
  ],
  o: [
    ['Satranç oynamayı severim.','I like playing chess.','like + eylem-ing.'],
    ['Kamp yapmayı sevmem.','I don’t like camping.','don’t, like’tan önce gelir.'],
    ['Yüzmeyi sever misin?','Do you like swimming?','Soru Do ile başlar.'],
    ['O (kız) kitap okumayı sever.','She likes reading books.','She ile likes.'],
    ['Ne yapmayı seversin?','What do you like doing?','What + do you like + doing.'],
    ['O (erkek) futbol oynamayı sevmez.','He doesn’t like playing football.','He ile doesn’t like.']
  ],
  y: [
    ['Boşluğu doldur: “She ____ swimming.” (sever)',['likes','loves'],'She ile like, s alır: likes.'],
    ['Boşluğu doldur: “____ you like chess?”',['do'],'You ile soru Do ile başlar.'],
    ['“swim” kelimesine -ing ekle ve yaz.',['swimming'],'M harfi ikizlenir: swimming.'],
    ['Boşluğu doldur: “I like ____ books.” (okumak)',['reading'],'like + reading'],
    ['Boşluğu doldur: “Do you like camping?” “Yes, I ____.”',['do'],'Do ile soruldu, do ile cevaplanır.']
  ]
}
];
