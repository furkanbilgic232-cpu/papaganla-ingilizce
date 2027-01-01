# Papağanla İngilizce

4. sınıf ilk dönem İngilizce konuları için çalışma uygulaması: konu anlatımı, sesli kelimeler, eşleştirme, alıştırma, test, zor test, balon ve parkur oyunları, papağan giydirme ve ebeveyn ekranı.

**Üniteler:** First Steps (temel bilgiler), Classroom Rules, Nationality, Cartoon Characters, Free Time

## Çalıştırma

Kurulum gerekmez. `index.html`, `content.js`, `lessons.js`, `generator.js`, `pet.js`, `pet-plus.js`, `parkour.js`, `flight.js`, `compass.js`, `puzzle.js`, `nations.js`, `questions-plus.js`, `modals.js`, `exam.js`, `pictures.js` ve `pics.js` dosyalarını aynı klasöre indirip `index.html` dosyasını tarayıcıda açın. Sonuçlar o cihazdaki tarayıcıda saklanır.

### Telefona ekleme

GitHub Pages ile yayınlanan adresi iPhone'da Safari ile açın, **Paylaş → Ana Ekrana Ekle** deyin. Çocuğun adını simgeden açtıktan sonra yazın: kayıtlar o simgenin içinde, yalnızca o telefonda saklanır.

## Dosyalar

- `index.html`: ekranlar, çizimler ve uygulamanın çalışması
- `lessons.js`: adım adım konu anlatımları
- `content.js`: kelimeler ve elle yazılmış sorular
- `generator.js`: kalıplardan yeni sorular türeten üretici
- `pet.js`: papağanın dükkânındaki eşyalar, fiyatları ve çizimleri
- `pet-plus.js`: dükkânın nadir ve efsane eşyaları, kanatlar, ışıltılar ve yeni ortamlar
- `parkour.js`: parkur oyunu
- `flight.js`: bulut uçuşu oyunu
- `compass.js`: Yön Ustası, yönleri öğreten harita oyunu
- `nations.js`: Milletler bölümü, pasaport ve ülke soruları
- `puzzle.js`: yapboz oyunu ve resimleri
- `questions-plus.js`: ek soru kalıpları (bilmece, durum, kısa metin)
- `modals.js`: Can ve May bölümü: beş ders, soruları, cümle makinesi
- `exam.js`: “Yazılı provası” soruları; MEB çalışma fasiküllerindeki soru türlerine benzer, metinleri özgündür
- `pictures.js`: resimli sorular, çocuk ve ülke çizimleri
- `pics.js`: kelime resimleri (Fluent Emoji ve Circle Flags, MIT lisanslı)

Ünite testleri 15 sorudur. “Boşluğa yaz” alıştırması 10 sorudur ve bütün cevaplar yazılır. “Cümle kur” alıştırmasında 10 cümle, fazladan iki kelimenin de bulunduğu parçalardan kurulur. “Zor test” 12 sorudur, her sorunun süresi vardır; soruları `generator.js` içinde `h:1` ile işaretlidir. Pahalı eşyaların bir kısmı altının yanında test yıldızı da ister (`pet-plus.js` içinde `s`). Her testte daha önce sorulmamış sorular öne alınır.

Yeni soruları `content.js` içindeki listelerin **sonuna** ekleyin. Kayıtlı sonuçlar soruları sırasına göre tanıdığı için aradan soru silmeyin. `generator.js` içindeki var olan anahtarları da değiştirmeyin.

## Türkçe

`turkce/` klasörü ayrı bir uygulamadır: **Adım Adım Türkçe**. 4. sınıf Türkçe dersinin 25 konusunu sınava yönelik, sırayla çalıştırır: konu, çözümlü soru, 6 soru, açıklama ve yanlışta aynı kuraldan düzeltme sorusu. Her 5 konuda bir ara deneme, sonda genel deneme vardır. Papağan, altın ve oyun yoktur.

Çalıştırmak için `turkce/index.html`, `konular1.js` ve `konular2.js` aynı klasörde olmalıdır. Sonuçlar o cihazdaki tarayıcıda, diğer uygulamalardan ayrı saklanır.

- `turkce/index.html`: ekranlar ve uygulamanın çalışması
- `turkce/konular1.js`, `turkce/konular2.js`: konu anlatımları, çözümlü sorular ve 300 soru
- `turkce/kontrol.js`: soruları değiştirdikten sonra `node turkce/kontrol.js` ile şıkları ve soru sayılarını denetler

Kayıtlı sonuçlar soruları sırasına göre tanır. Var olan soruların yerini değiştirmeyin.

## Matematik

`matematik/` klasörü ayrı bir uygulamadır: **Adım Adım Matematik**. 4. sınıf matematik dersinin 25 konusunu Türkçe uygulamasıyla aynı düzende çalıştırır. Sorular kalıplardan üretilir, sayılar her seferinde değişir; yanlış şıkkın olası nedeni açıklamada yazar. `node matematik/kontrol.js` her kalıptan 300 soru üretip denetler.

## Fen Bilimleri

`fen-bilimleri/` klasörü ayrı bir uygulamadır: **Adım Adım Fen**. 4. sınıf Fen Bilimleri dersinin 4 ünitedeki 18 konusunu Türkçe uygulamasıyla aynı düzende çalıştırır. 216 soru vardır; `node fen-bilimleri/kontrol.js` soruları denetler. Kayıtlı sonuçlar soruları sırasına göre tanır, yeni soruları sona ekleyin.

## Sosyal Bilgiler ve Din Kültürü

`sosyal-din/` klasörü ayrı bir uygulamadır: **Adım Adım Sosyal ve Din**. 4. sınıf Sosyal Bilgiler (15 konu, `konular1.js`) ile Din Kültürü ve Ahlak Bilgisi (10 konu, `konular2.js`) derslerini Türkçe uygulamasıyla aynı düzende çalıştırır. 300 soru vardır; `node sosyal-din/kontrol.js` soruları denetler. Kayıtlı sonuçlar soruları sırasına göre tanır, yeni soruları sona ekleyin.
