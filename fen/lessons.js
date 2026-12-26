/* Konu anlatımları. t: anlatım, d: büyük çizim (pics.js), p: resimler [resim, başlık, açıklama], r: iki sütunlu tablo, ex: örnekler
   try: [soru, doğru, yanlış, yanlış, neden] */
const LESSONS={
u1:[
{h:'Yer kabuğunun yapısı',s:[
{t:'Dünya’mız kat kat bir top gibidir. Üzerinde yaşadığımız en dıştaki katı katmana yer kabuğu denir.',d:'crust'},
{t:'Dağlar, ovalar, evlerimiz ve denizlerin tabanı yer kabuğunun üzerindedir.',p:[['mountain','Dağ',''],['house','Ev',''],['water-wave','Deniz tabanı','suyun altında da yer kabuğu var']]},
{t:'Toprağı kazarsak altından taş ve kayalar çıkar. Çünkü yer kabuğu kayaçlardan oluşur.'}],
try:[['Üzerinde yaşadığımız katı katmanın adı ne?','Yer kabuğu','Bulut','Çekirdek','En dıştaki katı katman yer kabuğudur.'],['Denizlerin altında yer kabuğu var mı?','Var','Yok','Yalnızca yazın var','Deniz tabanı da yer kabuğudur.']]},
{h:'Yer kabuğu ve kayaçlar',s:[
{t:'Yer kabuğunu oluşturan kaya ve taşlara kayaç denir. Her kayacın rengi, sertliği ve şekli farklı olabilir.',p:[['rock','Kayaç',''],['my-sandstone','Kat kat kayaç',''],['my-marble','Damarlı kayaç','']]},
{t:'Rüzgâr, yağmur, akarsular, sıcak ve soğuk kayaçları yavaş yavaş ufalar.',d:'break'},
{t:'Çok uzun yıllar sonra ufalanan kayaçlar, bitki ve hayvan kalıntılarıyla karışır ve toprak oluşur.'}],
try:[['Hangisi en küçük tanelidir?','Kum','Çakıl','Kaya','Sıra: kaya, çakıl, kum.'],['Kayaçları ne ufalar?','Rüzgâr ve su','Gölge','Ses','Rüzgâr, su, sıcak ve soğuk kayaçları ufalar.']]},
{h:'Kayaçlar ve madenler',s:[
{t:'Kayaçların yapısında mineraller vardır. Ekonomik değeri olan mineraller, yani işimize çok yarayanlar, maden olarak çıkarılır.',p:[['rock','Kayaç','içinde mineral var'],['my-gold','Maden','değerli olan mineral'],['ring','Eşya','madenden yapılır']]},
{t:'Her maden başka bir işe yarar.',r:[['Altın','takı'],['Demir','çivi, köprü, araba'],['Bakır','elektrik kablosu'],['Mermer','tezgâh, heykel'],['Bor','temizlik ürünü, cam'],['Kömür','yakıt']]},
{t:'Ülkemizde bor, mermer, kömür, demir, bakır ve altın çıkarılır. Dünya’da en çok bor Türkiye’dedir!'},
{t:'Madenler çok uzun sürede oluşur ve bir gün bitebilir. Bu yüzden onları boşa harcamamalıyız.'}],
try:[['Elektrik kablosu hangi madenden yapılır?','Bakır','Mermer','Kömür','Kabloların içinde bakır tel vardır.'],['Dünya’da en çok bor nerede?','Türkiye’de','Japonya’da','Mısır’da','Bor yataklarının büyük bölümü ülkemizdedir.'],['Madenler nereden çıkar?','Kayaçlardan','Bulutlardan','Ağaçlardan','Madenler yer kabuğundaki kayaçlardadır.']]},
{h:'Fosiller nasıl oluşur?',s:[
{t:'Çok eskiden yaşamış canlıların taşlaşmış kalıntısına ya da izine fosil denir.',p:[['my-ammonite','Kabuk fosili',''],['bone','Kemik fosili',''],['my-leaf','Yaprak izi','']]},
{t:'Bir fosil şu adımlarla oluşur.',d:'fossil'},
{t:'Fosilleri inceleyen kişiye fosil bilimci denir. Dinozorları fosiller sayesinde tanıyoruz!',p:[['sauropod','Dinozor','milyonlarca yıl önce yaşadı'],['bone','Fosili','kayaçta bulundu'],['magnifying-glass-tilted-left','Fosil bilimci','inceliyor']]}],
try:[['Fosil nedir?','Taşlaşmış canlı kalıntısı','Yeni bir oyuncak','Bir tür bulut','Fosiller eski canlıların kalıntı ya da izleridir.'],['Ölen canlıya fosil olması için ne olmalı?','Üstü çamurla hızla örtülmeli','Rüzgârda uçmalı','Boyanmalı','Örtülen kalıntı çürümeden korunur.']]},
{h:'Dünya’mızın hareketleri',s:[
{t:'Dünya’nın iki hareketi vardır. Birincisi dönme: Dünya bir topaç gibi kendi ekseni etrafında döner.',d:'spin'},
{t:'İkincisi dolanma: Dünya, Güneş’in etrafında yörünge denen yolda ilerler.',d:'orbit'},
{t:'Dünya bu iki hareketi aynı anda yapar.',r:[['Dönme','kendi etrafında'],['Dolanma','Güneş’in etrafında']]}],
try:[['Dünya’nın topaç gibi hareketi hangisi?','Dönme','Dolanma','Durma','Kendi etrafında: dönme.'],['Dünya’nın Güneş çevresinde izlediği yola ne denir?','Yörünge','Eksen','Köprü','Yörünge: izlediği yol. Eksen: etrafında döndüğü çizgi.']]},
{h:'Dönme ve dolanmanın sonuçları',s:[
{t:'Dünya dönerken Güneş’e bakan taraf aydınlanır: gündüz. Öteki taraf karanlık kalır: gece.',d:'daynight'},
{t:'Bir tam dönüş 24 saat sürer. Buna 1 gün deriz.',r:[['1 dönüş','24 saat = 1 gün'],['1 dolanma','365 gün 6 saat = 1 yıl']]},
{t:'Artan 6 saatler dört yılda bir toplanır ve 1 gün eder. O yıl şubat 29 gün olur.',ex:[['6 + 6 + 6 + 6 = 24 saat','tam 1 gün']]},
{t:'Güneş gökyüzünde geziyor gibi görünür. Aslında dönen biziz! Bu yüzden gölgemizin yeri ve boyu gün içinde değişir.'}],
try:[['Gece ve gündüz hangi hareketle oluşur?','Dönme','Dolanma','Zıplama','Dünya kendi etrafında döndüğü için.'],['1 yıl hangi hareketle oluşur?','Dolanma','Dönme','İkisi de değil','Güneş’in etrafında bir tur: 1 yıl.'],['Dünya kaç saatte bir kez döner?','24','12','365','24 saat = 1 gün.']]}
],
u2:[
{h:'Besinler ve özellikleri',s:[
{t:'Büyümek, oynamak ve sağlıklı kalmak için besinlere ihtiyacımız var. Besinleri iki kaynaktan alırız.',p:[['cow-face','Hayvansal','süt, et, yumurta, bal'],['sheaf-of-rice','Bitkisel','ekmek, sebze, meyve']]},
{t:'Besinlerin içinde bize yarayan içerikler vardır.',r:[['Karbonhidrat','ekmek, makarna'],['Protein','et, süt, yumurta'],['Yağ','tereyağı, zeytinyağı'],['Vitamin','sebze, meyve'],['Su ve mineral','hepsinde']]}],
try:[['Yumurta nasıl bir besindir?','Hayvansal','Bitkisel','İkisi de değil','Yumurta tavuktan elde edilir.'],['Hangisi bitkisel bir besindir?','Mercimek','Peynir','Balık','Mercimek bir bitkinin tohumudur.']]},
{h:'Besin içeriklerinin görevleri',s:[
{t:'Karbonhidratlar bize enerji verir. Koşarken ilk onları kullanırız.',p:[['bread','Ekmek',''],['spaghetti','Makarna',''],['potato','Patates','']]},
{t:'Proteinler büyümemizi sağlar, yaralarımızı onarır.',p:[['cut-of-meat','Et',''],['egg','Yumurta',''],['beans','Baklagiller','']]},
{t:'Yağlar da enerji verir ve vücudumuzu soğuktan korur. Fazlası zararlıdır.',p:[['butter','Tereyağı',''],['olive','Zeytin',''],['chestnut','Kuruyemiş','']]},
{t:'Vitaminler bizi hastalıklara karşı korur.',p:[['tangerine','Portakal',''],['carrot','Havuç',''],['broccoli','Brokoli','']]},
{t:'Hepsini bir arada hatırla:',r:[['Karbonhidrat','enerji'],['Protein','büyüme, onarma'],['Yağ','enerji, ısı koruma'],['Vitamin','hastalıktan koruma']]}],
try:[['Hangisi büyümemizi sağlar?','Protein','Yağ','Su','Proteinler yapıcı ve onarıcıdır.'],['Koşarken enerjiyi önce hangisinden alırız?','Karbonhidrat','Vitamin','Mineral','İlk enerji kaynağı karbonhidrattır.'],['Hastalıklara karşı hangisi korur?','Vitamin','Yağ','Karbonhidrat','Sebze ve meyvede bol vitamin vardır.']]},
{h:'Su ve mineraller',s:[
{t:'Su ve mineraller bütün besinlerde bulunur. Kuru görünen ekmekte bile su vardır!',p:[['watermelon','Karpuz','çok su'],['bread','Ekmek','az su'],['droplet','Su','hepsinde var']]},
{t:'Su, besinleri vücudumuzda taşır ve ter ile vücut ısımızı dengeler. Mineraller kemik ve dişlerimizi güçlendirir.',p:[['droplet','Su','taşır, serinletir'],['bone','Kemik','mineralle güçlenir'],['tooth','Diş','mineralle güçlenir']]}],
try:[['Hangisi bütün besinlerde vardır?','Su','Yağ','Protein','Su ve mineral her besinde bulunur.'],['Kemik ve dişler için hangisi önemlidir?','Mineral','Şeker','Katkı maddesi','Mineraller kemik ve dişi güçlendirir.']]},
{h:'Doğal ve taze besinler',s:[
{t:'Taze sebze ve meyveler daha çok vitamin içerir. Paketli gıdalarda ise katkı maddesi olabilir.',p:[['red-apple','Taze meyve','doğal'],['my-chips','Cips','paketli']]},
{t:'Paketli besin alırken üç şeye bak:',ex:[['Son tüketim tarihi','geçmemiş olmalı'],['Paket','yırtık ya da şişmiş olmamalı'],['İçindekiler','ne yediğimizi yazar']]},
{t:'Besinlerin bozulmaması için onları uygun biçimde saklarız.',r:[['Dondurma','et, bezelye'],['Kurutma','kayısı, üzüm'],['Tuzlama','peynir, zeytin'],['Konserve','domates, bezelye']]},
{t:'Sebze ve meyveleri yemeden önce bol suyla yıkamayı unutma!'}],
try:[['Paketli besinde önce neye bakarız?','Son tüketim tarihine','Paketin rengine','Reklamına','Tarihi geçen besin yenmez.'],['Kuru üzüm hangi yolla saklanmıştır?','Kurutma','Dondurma','Konserve','Üzümün suyu azaltılmıştır.']]},
{h:'Dengeli beslenme',s:[
{t:'Her besin içeriğinden yeteri kadar yemeye dengeli beslenme denir.',d:'plate'},
{t:'Çok fazla şekerli ve yağlı yer, az hareket edersek vücudumuzda yağ birikir. Buna obezite denir.'},
{t:'Sağlıklı kalmak için:',ex:[['Kahvaltıyı atlama','güne enerjiyle başla'],['Bol su iç','vücudun suya ihtiyacı var'],['Hareket et','koş, oyna, bisiklete bin'],['Yiyeceğin kadar al','israf etme']]}],
try:[['Hangisi dengeli bir öğün?','Tavuk, pilav, salata, ayran','Cips ve kola','Yalnızca pasta','Her içerikten biraz var.'],['Obeziteden nasıl korunuruz?','Dengeli yiyip hareket ederek','Hiç yemeyerek','Çok uyuyarak','Dengeli beslenme ve spor.']]},
{h:'Sigara ve alkolün zararları',s:[
{t:'Sigara en çok akciğerlere zarar verir. Kalbi de yorar, nefes almayı zorlaştırır.',p:[['lungs','Akciğer','en çok zarar gören'],['anatomical-heart','Kalp','yorulur'],['no-smoking','Sigara','içilmemeli']]},
{t:'Sigara içmeyen biri de dumandan zarar görür. Ona pasif içici denir. Bu yüzden evde ve arabada sigara içilmemelidir.'},
{t:'Alkol karaciğere, beyne ve kalbe zarar verir. İnsan doğru düşünemez, dengesini kaybeder, kaza yapabilir.'},
{t:'Yeşilay bu bağımlılıklarla mücadele eder. Sigarayı bırakmak isteyen büyükler ALO 171 hattını arayabilir.'}],
try:[['Sigara en çok hangi organa zarar verir?','Akciğer','Saç','Tırnak','Duman akciğerlere gider.'],['Dumanı soluyan ama içmeyen kişi kimdir?','Pasif içici','Sporcu','Doktor','Pasif içiciler de zarar görür.'],['Bağımlılıkla hangi kuruluş mücadele eder?','Yeşilay','Postane','Belediye otobüsü','Yeşilay bağımlılıkla mücadele eder.']]}
],
u3:[
{h:'Kuvvetin etkileri',s:[
{t:'Bir cismi itmek ya da çekmek ona kuvvet uygulamaktır. Kuvveti göremeyiz ama ne yaptığını görürüz.',p:[['my-push','İtme','bizden uzaklaşır'],['my-pull','Çekme','bize yaklaşır']]},
{t:'Kuvvet cisimlere şunları yapabilir:',ex:[['Harekete geçirir','duran topa vurmak'],['Durdurur','kalecinin topu tutması'],['Hızlandırır','salıncağı arkadan itmek'],['Yavaşlatır','frene basmak'],['Yönünü değiştirir','raketle topa vurmak'],['Şeklini değiştirir','hamuru sıkmak']]},
{t:'Hareket ettiği yönde itersek hızlanır. Ters yönde kuvvet uygularsak yavaşlar.',d:'force'},
{t:'Sünger ve lastik sıkılıp bırakılınca eski hâline döner. Oyun hamuru ve buruşan kâğıt dönmez.'}],
try:[['Çekmeceyi açarken hangi kuvveti uygularsın?','Çekme','İtme','Hiçbiri','Çekmece sana yaklaşır: çekme.'],['Frene basınca bisiklet ne yapar?','Yavaşlar','Hızlanır','Uçar','Fren hareketi yavaşlatır.'],['Hamuru sıkınca ne değişir?','Şekli','Kokusu','Adı','Kuvvet şekil değiştirebilir.']]},
{h:'Mıknatısların uyguladığı kuvvet',s:[
{t:'Mıknatıs, bazı cisimleri kendine çeker. Üstelik değmeden! Buna temas gerektirmeyen kuvvet denir.',p:[['magnet','Mıknatıs',''],['my-nail','Çivi','çekilir']]},
{t:'İki mıknatıs birbirini hem çekebilir hem itebilir. Bu, kutuplarına bağlıdır.',d:'poles'}],
try:[['Mıknatıs çekmek için değmek zorunda mı?','Hayır','Evet','Yalnızca geceleri','Mıknatısın kuvveti temas gerektirmez.'],['Aynı kutuplar ne yapar?','Birbirini iter','Birbirini çeker','Hiçbir şey','Aynı kutup iter, zıt kutup çeker.']]},
{h:'Mıknatısları tanıyalım',s:[
{t:'Her mıknatısın iki kutbu vardır: N kuzey, S güney.',p:[['my-bar','Çubuk mıknatıs',''],['magnet','U mıknatıs',''],['my-ring','Halka mıknatıs','']]},
{t:'Mıknatısı ikiye kırarsan ne olur? Her parça yine iki kutuplu bir mıknatıs olur!',d:'split'},
{t:'Çekim en güçlü uçlardadır, yani kutuplardadır.'}],
try:[['Bir mıknatısın kaç kutbu var?','2','1','5','N ve S.'],['Kuzey kutbunun harfi hangisi?','N','S','K','N kuzey, S güney.'],['Mıknatıs kırılınca ne olur?','Her parça iki kutuplu olur','Mıknatıslık biter','Demir olur','Kutuplar tek başına kalmaz.']]},
{h:'Mıknatısın etki ettiği maddeler',s:[
{t:'Mıknatıs demir, nikel ve kobaltı çeker. Bunlardan yapılmış cisimler mıknatısa yapışır.',p:[['my-nail','Çivi',''],['paperclip','Ataç',''],['scissors','Çelik makas','']]},
{t:'Tahta, cam, plastik, kâğıt ve kumaşı çekmez.',p:[['wood','Tahta',''],['newspaper','Kâğıt',''],['socks','Kumaş','']]},
{t:'Dikkat! Her metal çekilmez. Altın, gümüş, bakır ve alüminyum mıknatısla çekilmez.',r:[['Çekilir','demir, nikel, kobalt'],['Çekilmez','altın, gümüş, bakır, alüminyum']]}],
try:[['Hangisi mıknatısla çekilir?','Demir çivi','Altın yüzük','Tahta kaşık','Demir çekilir.'],['Bakır tel mıknatısla çekilir mi?','Çekilmez','Çekilir','Yalnızca ıslakken','Her metal çekilmez.']]},
{h:'Mıknatısın günlük hayatta kullanımı',s:[
{t:'Mıknatıslar çevremizde her yerde!',p:[['compass','Pusula','kuzeyi gösterir'],['my-fridge','Buzdolabı kapısı','sıkıca kapanır'],['speaker-high-volume','Hoparlör','ses çıkarır']]},
{t:'Hurdalıkta manyetik vinç demirleri kaldırır. Terzi, yere düşen iğneleri mıknatısla toplar.',p:[['building-construction','Manyetik vinç','demir kaldırır'],['my-pin','İğne toplama','kolayca toplar']]},
{t:'Mıknatısı düşürme ve ısıtma, gücü azalır. Telefon ve banka kartından uzak tut. Asla ağzına alma!'}],
try:[['Yönümüzü hangisiyle buluruz?','Pusula','Hoparlör','Buzdolabı','Pusula iğnesi mıknatıstır.'],['Yere dökülen iğneleri nasıl kolay toplarsın?','Mıknatısla','Süngerle','Kâğıtla','İğneler demir içerir, mıknatıs çeker.']]}
],
u4:[
{h:'Madde nedir?',s:[
{t:'Yer kaplayan ve kütlesi olan her şey maddedir.',p:[['rock','Taş',''],['droplet','Su',''],['balloon','Hava','balonun içinde']]},
{t:'Işık, ses ve gölge madde değildir. Yer kaplamazlar, kütleleri yoktur.',r:[['Madde','taş, su, hava, tahta'],['Madde değil','ışık, ses, gölge']]}],
try:[['Hangisi maddedir?','Su','Ses','Gölge','Su yer kaplar ve kütlesi vardır.'],['Hava madde midir?','Evet','Hayır','Yalnızca kışın','Hava balonu doldurur, yer kaplar.']]},
{h:'Beş duyumuzla tanıyalım',s:[
{t:'Maddeleri duyu organlarımızla tanırız.',p:[['eye','Göz','renk, şekil'],['nose','Burun','koku'],['tongue','Dil','tat'],['hand-with-fingers-splayed','Deri','sert mi, sıcak mı'],['ear','Kulak','ses']]},
{t:'Dokunarak ve bakarak şu özellikleri buluruz:',r:[['Sert','taş'],['Yumuşak','pamuk'],['Esnek','lastik'],['Kırılgan','cam'],['Pürüzlü','zımpara'],['Pürüzsüz','ayna']]},
{t:'Dikkat! Bilmediğin bir maddeye dokunma, onu koklama ve tadına bakma. Zehirli olabilir. Önce bir büyüğüne sor.'}],
try:[['Pamuk nasıldır?','Yumuşak','Sert','Kırılgan','Bastırınca şekli kolay değişir.'],['Çiçeğin kokusunu hangi organla alırız?','Burun','Göz','Kulak','Koku: burun.'],['Bilmediğin bir maddeyi tadar mısın?','Hayır, asla','Evet','Biraz','Zehirli olabilir.']]},
{h:'Suda yüzer mi, batar mı?',s:[
{t:'Bazı maddeler suyun üstünde kalır, bazıları dibe iner.',d:'float'},
{t:'Büyüklük tek başına belirlemez. Kocaman bir kütük yüzer, minik bir çakıl batar!',r:[['Yüzer','tahta, mantar, buz'],['Batar','taş, çivi, para']]}],
try:[['Hangisi suda yüzer?','Tahta','Taş','Çivi','Tahta suyun üstünde kalır.'],['Madenî parayı suya atarsan ne olur?','Batar','Yüzer','Erir','Metal para dibe iner.']]},
{h:'Suyu emer mi? Mıknatıs çeker mi?',s:[
{t:'Sünger, havlu ve peçete suyu içine çeker. Plastik, cam ve naylon çekmez.',p:[['sponge','Sünger','suyu emer'],['umbrella','Şemsiye','suyu emmez']]},
{t:'Demir, nikel ve kobalttan yapılmış maddeler mıknatısla çekilir.',p:[['magnet','Mıknatıs',''],['my-nail','Çivi','çekilir'],['wood','Tahta','çekilmez']]},
{t:'Eşya yaparken maddenin özelliğine bakarız.',ex:[['Yağmurluk','suyu emmeyen maddeden'],['Havlu','suyu emen maddeden'],['Can simidi','suda yüzen maddeden']]}],
try:[['Dökülen suyu hangisiyle silersin?','Havlu','Naylon poşet','Cam tabak','Havlu suyu emer.'],['Yağmurluk nasıl bir maddeden yapılır?','Suyu emmeyen','Suyu emen','Kırılgan','Bizi kuru tutması gerekir.']]}
]};
