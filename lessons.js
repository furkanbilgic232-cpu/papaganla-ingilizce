/* Konu anlatımları. Her ders küçük adımlardan oluşur, ekranda tek adım görünür.
   s (adımlar): t: anlatım, b: renkli cümle parçaları, tr: cümlenin Türkçesi, p: resimler, r: küçük tablo, ex: örnekler
   b yazımı: İngilizce:Türkçe:tür  (k kim, y yardımcı kelime, e eylem, n diğer, s soru kelimesi)
   try: [soru, doğru, yanlış, yanlış, neden] */
const LESSONS = {
u0: [
 { h: 'Kim? I, you, he, she, it', s: [
   { t: 'Kendinden söz ederken I dersin. Karşındakine you dersin.', p: [['me','I','ben'],['girl','you','sen']] },
   { t: 'Başkasından söz ederken Türkçede hep “o” deriz. İngilizcede üç farklı “o” var: erkek için he, kız için she, hayvan ve eşya için it.', p: [['boy','he','o (erkek)'],['girl','she','o (kız)'],['cat','it','o (hayvan, eşya)']] },
   { t: 'Birden çok kişi varsa: ben de içindeysem we, içinde değilsem they.', p: [['two','we','biz'],['three','they','onlar']] }],
   try: [['Ali için hangisini kullanırsın?','he','she','it','Ali erkek, o yüzden he.'],['Ayşe için hangisini kullanırsın?','she','he','it','Ayşe kız, o yüzden she.'],['Bir masa için hangisini kullanırsın?','it','he','she','Masa bir eşya, o yüzden it.'],['“Biz” nasıl denir?','we','they','you','we = biz, they = onlar.']] },
 { h: 'am, is, are', s: [
   { t: 'Türkçede “mutluyum” tek kelimedir. İngilizcede araya küçük bir kelime girer: am, is ya da are.', b: 'I:ben:k|am:-im:y|happy:mutlu:n', tr: 'Mutluyum.' },
   { t: 'Hangisi gelecek? Kimden söz ettiğine bakarsın.', r: [['I','am'],['he, she, it','is'],['you, we, they','are']] },
   { t: 'Cümle hep aynı sırayla kurulur: önce kim, sonra am, is ya da are, en sonda anlatmak istediğin şey.', b: 'She:o (kız):k|is:-dir:y|ten:on yaşında:n', tr: 'O on yaşında.', ex: [['He is tall.','O uzun boylu.'],['They are happy.','Onlar mutlu.']] },
   { t: 'Konuşurken kısaltırız. Anlam değişmez.', r: [['I am','I’m'],['he is','he’s'],['she is','she’s'],['you are','you’re']] }],
   try: [['I ____ happy.','am','is','are','I ile hep am gelir.'],['She ____ ten.','is','am','are','He, she, it ile is gelir.'],['They ____ tall.','are','is','am','You, we, they ile are gelir.'],['“He is” kısaca nasıl yazılır?','he’s','he’m','he’re','he is = he’s']] },
 { h: '“Değil” demek: not', s: [
   { t: '“Değil” demek için am, is, are’dan hemen sonra not koyarız.', b: 'I:ben:k|am:-im:y|not:değil:s|tired:yorgun:n', tr: 'Yorgun değilim.' },
   { t: 'Bunun da kısası var.', r: [['I am not','I’m not'],['is not','isn’t'],['are not','aren’t']], ex: [['He isn’t tall.','O uzun boylu değil.'],['They aren’t happy.','Onlar mutlu değil.']] }],
   try: [['I’m ____ tired. (değilim)','not','no','don’t','“Değil” için am’den sonra not gelir.'],['She ____ tall. (değil)','isn’t','aren’t','am not','She ile is gelir: is not = isn’t.'],['They ____ happy. (değil)','aren’t','isn’t','am not','They ile are gelir: are not = aren’t.']] },
 { h: 'Soru sormak: Are you …?', s: [
   { t: 'Düz cümlede önce kişi gelir.', b: 'You:sen:k|are:-sin:y|happy:mutlu:n', tr: 'Sen mutlusun.' },
   { t: 'Soru yapmak için ilk iki kelimenin yerini değiştir. Bu kadar!', b: 'Are:-sin:y|you:sen:k|happy:mutlu:n|?::x', tr: 'Mutlu musun?' },
   { t: 'Cevap kısadır. Sana “you” diye sorulur, sen “I” diye cevap verirsin.', ex: [['Are you ten?','On yaşında mısın?'],['Yes, I am.','Evet.'],['No, I’m not.','Hayır.']] }],
   try: [['Hangisi bir sorudur?','Are you happy?','You are happy.','You happy are.','Soruda are başa geçer.'],['____ she tall?','Is','Are','Am','She ile is kullanılır, soruda başa geçer.'],['“Are you ten?” sorusuna ne dersin?','Yes, I am.','Yes, you are.','Yes, she is.','Kendin için konuşuyorsun: I am.']] },
 { h: 'Cümlede kelime sırası', s: [
   { t: 'Türkçede eylem en sonda durur: Ben süt severim. İngilizcede eylem kişiden hemen sonra gelir.', b: 'I:ben:k|like:severim:e|milk:süt:n', tr: 'Ben süt severim.' },
   { t: 'Şu sırayı aklında tut: kim, ne yapıyor, neyi.', ex: [['We read books.','Biz kitap okuruz.'],['They play football.','Onlar futbol oynar.']] }],
   try: [['“Ben elma severim” hangisi?','I like apples.','I apples like.','Apples I like.','Önce kim, sonra eylem, sonra neyi.'],['“Biz kitap okuruz” hangisi?','We read books.','We books read.','Read we books.','Önce kim (we), sonra eylem (read).']] },
 { h: 'have ve has: var', s: [
   { t: '“Benim bir kedim var” derken have kullanırız. Have, bende bir şey var demektir.', b: 'I:ben:k|have:var:e|a cat:bir kedi:n', tr: 'Bir kedim var.' },
   { t: 'He, she ve it ile have değişir, has olur.', r: [['I, you, we, they','have'],['he, she, it','has']], ex: [['She has a bike.','Onun bir bisikleti var.'],['They have a ball.','Onların bir topu var.']] }],
   try: [['I ____ a book.','have','has','is','I ile have gelir.'],['He ____ a ball.','has','have','are','He, she, it ile has gelir.'],['We ____ a cat.','have','has','am','We ile have gelir.']] },
 { h: 'a, an ve çoğul -s', s: [
   { t: '“Bir” demek için a kullanırız.', ex: [['a book','bir kitap'],['a pencil','bir kurşun kalem']] },
   { t: 'Kelime a, e, i, o, u sesiyle başlıyorsa an deriz. Böyle söylemek daha kolaydır.', ex: [['an apple','bir elma'],['an eraser','bir silgi'],['an umbrella','bir şemsiye']] },
   { t: 'Birden fazlaysa kelimenin sonuna -s ekleriz. O zaman a ya da an demeyiz. Türkçedeki -ler, -lar gibi.', r: [['a book','books'],['a pen','pens'],['an apple','apples']], ex: [['two books','iki kitap']] }],
   try: [['____ apple','an','a','two','Apple a sesiyle başlar: an apple.'],['____ book','a','an','three','Book b sesiyle başlar: a book.'],['“Üç kalem” hangisi?','three pens','three pen','a three pen','Birden fazla olduğu için -s ekleriz.']] },
 { h: 'this ve that', s: [
   { t: 'Yakındaki şeye this, uzaktaki şeye that deriz.', p: [['near','this','bu'],['far','that','şu, o']] },
   { t: 'Sonra is gelir.', b: 'This:bu:k|is:-dir:y|a desk:bir sıra:n', tr: 'Bu bir sıra.', ex: [['That is a door.','Şu bir kapı.'],['Is this a pen?','Bu bir kalem mi?']] }],
   try: [['Elindeki kalemi gösterip ne dersin?','This is a pen.','That is a pen.','They are a pen.','Yakında olduğu için this.'],['Uzaktaki kapıyı gösterip ne dersin?','That is a door.','This is a door.','I am a door.','Uzakta olduğu için that.']] },
 { h: 'Soru kelimeleri', s: [
   { t: 'Soru kelimesi hep en başta durur. Önce üç tanesini öğren.', r: [['What?','ne?'],['Who?','kim?'],['Where?','nerede?']] },
   { t: 'Örneklere bak. Soru kelimesinden sonra is ya da are gelir.', b: 'What:ne:s|is:-dir:y|this:bu:k|?::x', tr: 'Bu ne?', ex: [['Who is she?','O kim?'],['Where is my book?','Kitabım nerede?']] },
   { t: 'How “nasıl” demektir. How old ise “kaç yaşında” demektir.', ex: [['How are you?','Nasılsın?'],['I’m fine, thanks.','İyiyim, teşekkürler.'],['How old are you?','Kaç yaşındasın?'],['I’m ten.','On yaşındayım.']] }],
   try: [['“Bu ne?” nasıl sorulur?','What is this?','Who is this?','Where is this?','what = ne'],['____ is my bag? (nerede)','Where','Who','What','where = nerede'],['“How old are you?” sorusuna ne dersin?','I’m ten.','I’m fine.','I’m happy.','How old yaşını sorar.']] }
],
u1: [
 { h: 'Komut vermek', s: [
   { t: 'Birine ne yapacağını söylemek kolaydır: doğrudan eylemle başla.', b: 'Open:aç:e|the window:pencereyi:n', tr: 'Pencereyi aç.' },
   { t: 'Aynı kalıpla başka komutlar da kurabilirsin. Dokun ve dinle.', ex: [['Close the door.','Kapıyı kapat.'],['Clean the board.','Tahtayı sil.'],['Raise your hand.','Elini kaldır.']] },
   { t: 'Bazı komutlar iki kelimeliktir. Bunları birlikte öğren.', r: [['Stand up','ayağa kalk'],['Sit down','otur'],['Turn on','aç (ışık)'],['Turn off','kapat (ışık)']] },
   { t: 'Kibar olmak için please ekle.', b: 'Sit down:otur:e|please:lütfen:n', tr: 'Otur lütfen.' }],
   try: [['“Kapıyı aç” hangisi?','Open the door.','The door open.','You door open.','Komut eylemle başlar.'],['Öğretmen “Sit down” dedi. Ne yaparsın?','Otururum','Kalkarım','Koşarım','Sit down = otur.'],['Işığı kapatmak için ne dersin?','Turn off the lights.','Turn on the lights.','Close the book.','off kapatmak, on açmak.']] },
 { h: '“Yapma!” demek: Don’t', s: [
   { t: 'Komutun önüne Don’t koyarsan “yapma” demek olur.', b: 'Don’t:yapma:s|run:koş:e', tr: 'Koşma.' },
   { t: 'İki cümleyi karşılaştır. Tek fark Don’t.', r: [['Run!','Koş!'],['Don’t run!','Koşma!'],['Shout!','Bağır!'],['Don’t shout!','Bağırma!']] },
   { t: 'Sınıfta duyabileceğin örnekler:', ex: [['Don’t shout.','Bağırma.'],['Don’t open the window.','Pencereyi açma.'],['Don’t be late.','Geç kalma.']] }],
   try: [['“Koşma” hangisi?','Don’t run.','No run.','Run not.','Don’t + eylem.'],['“Don’t shout” ne demek?','Bağırma','Bağır','Konuş','Don’t “yapma” anlamı verir.']] },
 { h: 'İzin istemek: May I …?', s: [
   { t: 'Bir şey yapmak için izin isterken May I ile başlarsın.', b: 'May I:-ebilir miyim:y|come in:içeri gir:e|?::x', tr: 'Girebilir miyim?' },
   { t: 'May I yerine Can I da diyebilirsin. İkisi de doğrudur.', ex: [['May I go out?','Çıkabilir miyim?'],['Can I open the window?','Pencereyi açabilir miyim?']] },
   { t: 'in içeri, out dışarı demektir. Karıştırma!', r: [['come in','içeri gir'],['go out','dışarı çık']] },
   { t: 'Sana şöyle cevap verirler:', ex: [['Yes, you can.','Evet, yapabilirsin.'],['Not right now.','Şimdi olmaz.']] }],
   try: [['Sınıfın kapısındasın, geç kaldın. Ne dersin?','May I come in?','May I go out?','Come in!','come in = içeri gir.'],['Tuvalete gitmek istiyorsun. Ne dersin?','May I go out?','May I come in?','Go out!','go out = dışarı çık.'],['____ I open the door?','Can','Are','Don’t','İzin isterken Can I ya da May I.']] },
 { h: 'Rica etmek: Can you …?', s: [
   { t: 'Başkasından bir şey yapmasını istiyorsan Can you ile başla.', b: 'Can you:-er misin:y|help me:bana yardım et:e|please:lütfen:n|?::x', tr: 'Bana yardım eder misin lütfen?' },
   { t: 'Kim yapacak? Ona bak.', r: [['Can I …?','ben yapacağım'],['Can you …?','sen yapacaksın']] },
   { t: 'Bir şeyi uzatırken ve alırken şunları söyleriz:', ex: [['Here you are.','Buyur, al.'],['Thank you.','Teşekkür ederim.']] }],
   try: [['Arkadaşından yardım istiyorsun. Ne dersin?','Can you help me?','Can I help me?','Help you can?','Yardımı o yapacak: Can you.'],['Arkadaşına kalemi verirken ne dersin?','Here you are.','Thank you.','Sit down.','Here you are = buyur, al.']] },
 { h: 'Sayılar: 1–50', s: [
   { t: '1’den 12’ye kadar olanları ezberle. Dokun, dinle, tekrar et.', ex: [['one, two, three, four','1, 2, 3, 4'],['five, six, seven, eight','5, 6, 7, 8'],['nine, ten, eleven, twelve','9, 10, 11, 12']] },
   { t: '13’ten 19’a kadar sayıların sonu -teen ile biter.', r: [['14','fourteen'],['16','sixteen'],['17','seventeen']], ex: [['thirteen','13'],['fifteen','15']] },
   { t: 'Onluklar -ty ile biter.', r: [['20','twenty'],['30','thirty'],['40','forty'],['50','fifty']] },
   { t: '21 ve sonrası: önce onluk, sonra birlik. Tıpkı Türkçedeki gibi.', b: 'twenty:yirmi:n|three:üç:k', tr: '23, yazarken: twenty-three' }],
   try: [['15 hangisi?','fifteen','fifty','five','-teen: 13–19 arası.'],['30 hangisi?','thirty','thirteen','three','-ty: onluklar.'],['forty-two kaçtır?','42','24','14','forty 40, two 2.']] }
],
u2: [
 { h: 'Nerelisin?', s: [
   { t: 'Birine nereli olduğunu böyle sorarız:', b: 'Where:nere:s|are:-sin:y|you:sen:k|from:-den:n|?::x', tr: 'Nerelisin?' },
   { t: 'Cevap verirken I’m from der, sonra ülkeni söylersin. From “-den, -dan” demektir.', b: 'I’m:ben:k|from:-den:n|Türkiye:Türkiye:n', tr: 'Ben Türkiyeliyim.' },
   { t: 'Ülkeyi değiştir, cümle aynı kalır.', ex: [['I’m from Germany.','Almanya’danım.'],['I’m from Japan.','Japonya’danım.']] }],
   try: [['“Where are you from?” ne sorar?','Nereli olduğunu','Yaşını','Adını','from = -den, -dan'],['I’m ____ Türkiye.','from','for','in','Nereli olduğunu söylerken from.']] },
 { h: 'O nereli?', s: [
   { t: 'He ve she ile are yerine is kullanırız.', p: [['boy','He is from Spain.','O İspanyalı.'],['girl','She is from Italy.','O İtalyalı.']] },
   { t: 'Soruda da is kullanılır.', b: 'Where:nere:s|is:-dir:y|she:o (kız):k|from:-den:n|?::x', tr: 'O nereli?' }],
   try: [['Where ____ he from?','is','are','am','He ile is.'],['Lucy Fransa’dan. Hangisi doğru?','She is from France.','He is from France.','She are from France.','Lucy kız adı: she is.']] },
 { h: 'Ülke mi, milliyet mi?', s: [
   { t: 'Ülke bir yerdir: Türkiye. Milliyet kişiyi anlatır: Turkish, yani Türk.', r: [['Türkiye','Turkish'],['Germany','German'],['France','French'],['England','English'],['Japan','Japanese']] },
   { t: 'Cümlede from varsa ülke gelir.', b: 'I’m:ben:k|from:-den:n|Germany:Almanya:n', tr: 'Almanya’danım.' },
   { t: 'Cümlede from yoksa milliyet gelir.', b: 'I’m:ben:k|German:Alman:n', tr: 'Almanım.' }],
   try: [['I’m from ____.','Türkiye','Turkish','English','from varsa ülke.'],['I’m ____.','Turkish','Türkiye','France','from yoksa milliyet.'],['She’s from Japan. She’s ____.','Japanese','Japan','Germany','Japan → Japanese']] },
 { h: 'Türk müsün?', s: [
   { t: 'Soruda Are başa geçer.', b: 'Are:-sin:y|you:sen:k|Turkish:Türk:n|?::x', tr: 'Türk müsün?' },
   { t: 'İki kısa cevap var.', r: [['evet','Yes, I am.'],['hayır','No, I’m not.']] },
   { t: '“Hayır” dedikten sonra doğrusunu söyleyebilirsin.', ex: [['Are you French?','Fransız mısın?'],['No, I’m not. I’m Turkish.','Hayır. Ben Türküm.']] }],
   try: [['“Are you Turkish?” Evet demek istiyorsun.','Yes, I am.','Yes, I can.','Yes, you are.','Are you … → Yes, I am.'],['“Are you English?” Hayır demek istiyorsun.','No, I’m not.','No, I am.','No, I don’t.','I’m not = değilim.']] },
 { h: 'Yönler: Nerede?', s: [
   { t: 'Haritada dört yön vardır.', p: [['compass','','']] , r: [['north','kuzey (yukarı)'],['south','güney (aşağı)'],['east','doğu (sağ)'],['west','batı (sol)']] },
   { t: 'Bir şehrin yerini sormak için:', b: 'Where:nerede:s|is:-dir:y|Antalya:Antalya:k|?::x', tr: 'Antalya nerede?' },
   { t: 'Cevapta yönü in the … of ile söyleriz.', b: 'It is:o:k|in the south:güneyinde:n|of Türkiye:Türkiye’nin:n', tr: 'Türkiye’nin güneyinde.' },
   { t: 'Başka örnekler:', ex: [['Samsun is in the north of Türkiye.','Samsun Türkiye’nin kuzeyinde.'],['Van is in the east of Türkiye.','Van Türkiye’nin doğusunda.'],['Ankara is in the middle of Türkiye.','Ankara Türkiye’nin ortasında.']] }],
   try: [['north ne demek?','kuzey','güney','doğu','north = kuzey, haritada yukarı.'],['İzmir is in the ____ of Türkiye.','west','east','north','İzmir batıda: west.'],['“Ankara nerede?” nasıl sorulur?','Where is Ankara?','Who is Ankara?','What is Ankara?','where = nerede']] },
 { h: 'Kıtalar', s: [
   { t: 'Kıta, içinde birçok ülke olan çok büyük kara parçasıdır.', ex: [['Europe','Avrupa'],['Asia','Asya'],['Africa','Afrika'],['North America','Kuzey Amerika'],['South America','Güney Amerika'],['Australia','Avustralya'],['Antarctica','Antarktika']] },
   { t: 'Ülkenin hangi kıtada olduğunu in ile söyleriz.', b: 'France:Fransa:k|is:-dir:y|in:-de:n|Europe:Avrupa:n', tr: 'Fransa Avrupa’da.', ex: [['Japan is in Asia.','Japonya Asya’da.'],['Egypt is in Africa.','Mısır Afrika’da.']] }],
   try: [['Hangisi bir kıtadır?','Africa','Germany','Ankara','Germany ülke, Ankara şehir.'],['Japan is ____ Asia.','in','from','you','“-de, -da” için in.']] }
],
u3: [
 { h: 'Yapabilirim: can', s: [
   { t: 'Bir şeyi yapabiliyorsan can dersin. Can, eylemden önce gelir.', b: 'I:ben:k|can:-ebilirim:y|swim:yüz:e', tr: 'Yüzebilirim.' },
   { t: 'Can hiç değişmez. Kim olursa olsun aynıdır.', r: [['I can jump','zıplayabilirim'],['he can jump','o zıplayabilir'],['they can jump','onlar zıplayabilir']] },
   { t: 'Kahramanlar neler yapabilir? Dinle.', ex: [['She can fly.','O uçabilir.'],['He can run fast.','O hızlı koşabilir.'],['I can ride a bike.','Bisiklete binebilirim.']] }],
   try: [['I ____ swim. (yüzebilirim)','can','am','is','can = -ebilmek'],['“O (erkek) uçabilir” hangisi?','He can fly.','He cans fly.','He can flies.','Can de eylem de ek almaz.']] },
 { h: 'Yapamam: can’t', s: [
   { t: 'Yapamıyorsan can yerine can’t dersin.', b: 'I:ben:k|can’t:-emem:s|fly:uç:e', tr: 'Uçamam.' },
   { t: 'İkisini karşılaştır.', r: [['I can swim','yüzebilirim'],['I can’t swim','yüzemem']] },
   { t: 'İki zıt şeyi but ile bağlarız. But “ama” demektir.', ex: [['A fish can swim, but it can’t climb.','Balık yüzebilir ama tırmanamaz.']] }],
   try: [['A fish ____ fly. (balık uçamaz)','can’t','can','is','Yapamıyor: can’t.'],['I can sing, ____ I can’t dance.','but','from','in','but = ama']] },
 { h: 'Yapabilir misin?', s: [
   { t: 'Soruda can başa geçer. You ile yer değiştirir.', b: 'Can:-ebilir misin:y|you:sen:k|swim:yüz:e|?::x', tr: 'Yüzebilir misin?' },
   { t: 'Cevapta yine can kullanılır.', r: [['evet','Yes, I can.'],['hayır','No, I can’t.']] },
   { t: 'He ve she için de sorabilirsin.', ex: [['Can she sing?','O şarkı söyleyebilir mi?'],['Yes, she can.','Evet, söyleyebilir.']] }],
   try: [['Hangisi bir sorudur?','Can you dance?','You can dance.','You dance can.','Can başa geçer.'],['“Can you jump?” sorusuna ne dersin?','Yes, I can.','Yes, I am.','Yes, you can.','Can ile soruldu, can ile cevapla.']] },
 { h: 'my ve your', s: [
   { t: 'Benim olan şeye my, senin olan şeye your deriz.', p: [['me','my bag','benim çantam'],['girl','your bag','senin çantan']] },
   { t: 'My ve your’dan hemen sonra eşya gelir.', b: 'This:bu:k|is:-dir:y|my:benim:s|bag:çanta:n', tr: 'Bu benim çantam.', ex: [['This is your hat.','Bu senin şapkan.'],['Is this your ball?','Bu senin topun mu?']] }],
   try: [['“Benim topum” hangisi?','my ball','your ball','I ball','my = benim'],['“Senin şapkan” hangisi?','your hat','my hat','you hat','your = senin']] },
 { h: 'his ve her', s: [
   { t: 'Türkçede ikisine de “onun” deriz. İngilizcede erkeğin eşyasına his, kızın eşyasına her denir.', p: [['boy','his ball','onun topu'],['girl','her ball','onun topu']] },
   { t: 'Eşyaya değil, sahibine bak.', r: [['he','his'],['she','her']], ex: [['Ali has a bike. It’s his bike.','Ali’nin bisikleti var. O, onun bisikleti.'],['Ece has a bag. It’s her bag.','Ece’nin çantası var. O, onun çantası.']] }],
   try: [['Elif’in kedisi:','her cat','his cat','my cat','Elif kız: her.'],['Mert’in çantası:','his bag','her bag','your bag','Mert erkek: his.'],['This is Ali. It’s ____ kite.','his','her','she','Ali erkek: his.']] },
 { h: 'Bu kimin? Whose', s: [
   { t: 'Bir eşyanın sahibini sorarken Whose ile başlarız. Hemen ardından eşya gelir.', b: 'Whose:kimin:s|bag:çanta:n|is:-dir:y|this:bu:k|?::x', tr: 'Bu kimin çantası?' },
   { t: 'Cevapta my, your, his ya da her kullanırsın.', ex: [['It’s my bag.','Benim çantam.'],['It’s his bag.','Onun (erkek) çantası.'],['It’s her bag.','Onun (kız) çantası.']] }],
   try: [['____ hat is this? (kimin)','Whose','Where','What','whose = kimin'],['“Whose ball is this?” Top senin. Ne dersin?','It’s my ball.','It’s your ball.','I’m a ball.','Benim = my.']] }
],
u4: [
 { h: 'Seviyorum: I like', s: [
   { t: 'Sevdiğin şeyi söylemek için I like dersin.', b: 'I:ben:k|like:severim:e|music:müzik:n', tr: 'Müzik severim.' },
   { t: 'Bir şeyi yapmayı seviyorsan eylemin sonuna -ing gelir. Türkçedeki “-mayı, -meyi” gibi düşün.', b: 'I:ben:k|like:severim:e|playing:oynamayı:e|chess:satranç:n', tr: 'Satranç oynamayı severim.' },
   { t: 'Dokun ve dinle:', ex: [['I like reading books.','Kitap okumayı severim.'],['I like drawing pictures.','Resim çizmeyi severim.'],['I like listening to music.','Müzik dinlemeyi severim.']] }],
   try: [['I like ____ chess.','playing','play to','plays','like + eylem-ing'],['“Kitap okumayı severim” hangisi?','I like reading books.','I reading like books.','I like books read.','Önce I like, sonra reading.']] },
 { h: '-ing nasıl eklenir?', s: [
   { t: 'Çoğu eyleme doğrudan -ing eklenir.', r: [['play','playing'],['read','reading'],['draw','drawing']] },
   { t: 'Kelimenin sonunda okunmayan bir e varsa e düşer.', r: [['ride','riding'],['dance','dancing'],['take','taking']] },
   { t: 'Bazı kısa kelimelerde son harf iki kez yazılır.', r: [['swim','swimming'],['run','running'],['skip','skipping']] }],
   try: [['play + ing','playing','plaing','playying','Doğrudan ekle.'],['ride + ing','riding','rideing','ridding','Sondaki e düşer.'],['swim + ing','swimming','swiming','swimeing','m iki kez yazılır.']] },
 { h: 'Sevmiyorum: I don’t like', s: [
   { t: 'Sevmediğin şeyi söylemek için like’ın önüne don’t koy.', b: 'I:ben:k|don’t:değil:s|like:sev:e|camping:kamp yapmayı:n', tr: 'Kamp yapmayı sevmem.' },
   { t: 'İkisini karşılaştır.', r: [['I like swimming','yüzmeyi severim'],['I don’t like swimming','yüzmeyi sevmem']] },
   { t: 'But ile ikisini birden söyleyebilirsin.', ex: [['I like reading, but I don’t like drawing.','Okumayı severim ama çizmeyi sevmem.']] }],
   try: [['I ____ like camping. (sevmem)','don’t','not','am not','like’ın önüne don’t gelir.'],['“I don’t like swimming” ne demek?','Yüzmeyi sevmem','Yüzmeyi severim','Yüzemem','don’t like = sevmem']] },
 { h: 'Sever misin?', s: [
   { t: 'Soruyu Do ile başlatırız. Do’nun Türkçe karşılığı yoktur, yalnızca soru yapar.', b: 'Do::y|you:sen:k|like:sever:e|swimming:yüzmeyi:n|?::x', tr: 'Yüzmeyi sever misin?' },
   { t: 'Do ile soruldu, do ile cevap verirsin.', r: [['evet','Yes, I do.'],['hayır','No, I don’t.']] },
   { t: 'Ne yapmayı sevdiğini sormak için başa What gelir.', ex: [['What do you like doing?','Ne yapmayı seversin?'],['I like playing football.','Futbol oynamayı severim.']] }],
   try: [['____ you like football?','Do','Are','Is','like ile soru Do ile başlar.'],['“Do you like chess?” Evet demek istiyorsun.','Yes, I do.','Yes, I am.','Yes, I can.','Do → Yes, I do.']] },
 { h: 'O seviyor: likes', s: [
   { t: 'He ve she ile like’ın sonuna -s gelir.', b: 'She:o (kız):k|likes:sever:e|dancing:dans etmeyi:n', tr: 'O dans etmeyi sever.' },
   { t: 'Sadece he, she ve it ile.', r: [['I, you, we, they','like'],['he, she, it','likes']], ex: [['He likes playing chess.','O satranç oynamayı sever.']] }],
   try: [['He ____ swimming.','likes','like','liking','He ile likes.'],['I ____ swimming.','like','likes','liking','I ile like.'],['Ece ____ reading.','likes','like','do like','Ece = she, o yüzden likes.']] },
 { h: 'O sevmiyor, o sever mi?', s: [
   { t: 'He ve she ile don’t yerine doesn’t deriz. Dikkat: like’ın -s’si gider.', b: 'He:o (erkek):k|doesn’t:değil:s|like:sev:e|camping:kamp yapmayı:n', tr: 'O kamp yapmayı sevmez.' },
   { t: 'Soruda da Do yerine Does gelir.', b: 'Does::y|she:o (kız):k|like:sever:e|singing:şarkı söylemeyi:n|?::x', tr: 'O şarkı söylemeyi sever mi?' },
   { t: 'Hepsi bir arada:', r: [['I don’t like','he doesn’t like'],['Do you like?','Does she like?'],['Yes, I do.','Yes, she does.']] }],
   try: [['She ____ like camping.','doesn’t','don’t','isn’t','She ile doesn’t.'],['____ he like chess?','Does','Do','Is','He ile Does.'],['Hangisi doğru?','He doesn’t like singing.','He doesn’t likes singing.','He don’t like singing.','doesn’t varsa like ek almaz.']] }
]
};
