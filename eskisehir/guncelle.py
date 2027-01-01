#!/usr/bin/env python3
"""Etkinlikleri bilet sitelerinden toplar, elle.json ile birleştirir, veriler.js yazar.

    python3 eskisehir/guncelle.py

Yalnızca Python gerekir. Bir kaynak okunamazsa veriler.js'e dokunmadan durur.
"""
import datetime as dt, html, json, pathlib, re, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor

KLASOR = pathlib.Path(__file__).resolve().parent
TAKVIM = "https://bilettakvimi.com"
BILETINIAL = "https://biletinial.com"
UCRETSIZ = "https://ucretsizetkinliktakvimi.com.tr"
KONSERBILET = "https://konserbilet.com"
ORASI = "https://orasiburasi.tr"
EFKM = "https://www.efkm.com.tr/etkinlikler"
BILETLINK = "https://biletlink.co"
SEHIR_T = "https://esbilet.com.tr/tr/events/ea60ced0-ca6a-a127-fcc7-3a23366d9848"
AYLAR = "Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık".split()
BUGUN = (dt.datetime.now(dt.timezone.utc) + dt.timedelta(hours=3)).date()

# Sitelerde farklı yazılan mekânların tek adı (küçük harfle aranır)
MEKANLAR = [
    ("vehbi koç", "Vehbi Koç Kongre Merkezi"), ("hasan polatkan", "Hasan Polatkan Kültür Merkezi"),
    ("atatürk kültür", "Atatürk Kültür Sanat ve Kongre Merkezi"), ("100. yıl kültür", "Odunpazarı 100. Yıl Kültür Merkezi"),
    ("holly stone", "Holly Stone"), ("holly garden", "Holly Garden"), ("milyon", "Milyon Performance Hall"),
    ("mahfil", "Mahfil Sahne"), ("f stop", "F/Stop Salon"), ("izole", "İzole"), ("spr pub", "SPR Pub"),
    ("kim sahne", "Kim Sahne"), ("artcorner", "ArtCorner Sahne (Cassaba Modern)"), ("art corner", "ArtCorner Sahne (Cassaba Modern)"), ("modern müze", "Odunpazarı Modern Müze (OMM)"), ("grand art", "Grand Art Sahne"),
    ("yunus emre k", "Yunus Emre Kültür Merkezi"), ("metin sürel", "TED Koleji Metin Sürel Kültür Merkezi"),
    ("teras", "Teras Sahne"), ("runa stage", "Runa Stage Art Cafe"), ("ergin orbey", "Ergin Orbey Sahnesi"),
    ("dario fo", "Dario Fo Sahnesi"), ("fakülte osmangazi", "Fakülte Osmangazi"), ("barok", "Barok Pub"), ("haus", "Haus"),
    ("froda", "Froda Food and Drink"), ("loba", "Loba Coffee & Bakery (Adalar)"), ("la boheme", "La Boheme Cafe"),
    ("kent park", "Kent Park Festival Alanı"), ("masterpiece", "Masterpiece Eskişehir"), ("adalar sahne", "Adalar Sahne"), ("koral çalgan", "Anadolu Ü. Koral Çalgan Konser Salonu"),
    ("yunus emre salonu", "Anadolu Ü. Öğrenci Merkezi Yunus Emre Salonu"), ("nasrettin hoca", "Anadolu Ü. Öğrenci Merkezi Nasrettin Hoca Salonu"),
    ("faris akarsu", "Anadolu Ü. Faris Akarsu Salonu"), ("salon 2009", "Anadolu Ü. Salon 2009"), ("fuaye alanı", "Anadolu Ü. Öğrenci Merkezi Fuaye"),
    ("osmangazi üniversitesi kongre", "ESOGÜ Kongre ve Kültür Merkezi"),
    ("orfe", "Orfe Rock Bar"), ("fuar", "Fuar Kongre Merkezi"), ("opera binası", "Büyükşehir Sanat ve Kültür Sarayı (Opera)"),
    ("sanat ve kültür sarayı", "Büyükşehir Sanat ve Kültür Sarayı (Opera)"), ("ilk adım", "İlk Adım 100. Yıl Düğün Salonları"), ("odunpazarı belediyesi şehir tiyatrosu", "Odunpazarı Belediye Tiyatrosu"),
]

# Sayfada görünen ad. Kimlikler yukarıdaki adla üretilir; değişirse takipler kaybolur.
GORUNEN = {"Vehbi Koç Kongre Merkezi": "ETO Fuar Kongre Merkezi (Vehbi Koç Salonu)", "Fuar Kongre Merkezi": "ETO Fuar Kongre Merkezi",
           "Haldun Dormen Sahnesi": "Haller Gençlik Merkezi (Haldun Dormen Sahnesi)"}


def kucuk(s):
    return s.replace("I", "ı").replace("İ", "i").lower()


def oku(url):
    istek = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(istek, timeout=40) as r:
        return r.read().decode("utf-8", "replace")


def satirlar(s):
    """HTML'i satırlara çevirir; bağlantılar '@@adres' satırı olur."""
    s = re.sub(r"(?s)<(script|style|svg)\b.*?</\1>", "", s)
    s = re.sub(r'<a\b[^>]*?href="([^"]*)"[^>]*>', r"\n@@\1\n", s)
    s = re.sub(r"<(?:br|/p|/div|/li|/h\d|/a|/address)[^>]*>", "\n", s)
    s = html.unescape(re.sub(r"<[^>]+>", " ", s))
    return [l for l in (re.sub(r"\s+", " ", x).strip() for x in s.split("\n")) if l]


def fiyat(s):
    """Başlangıç fiyatı. 50.000 ve üstü, sitelerin 'henüz belli değil' için yazdığı sayıdır."""
    m = re.search(r"\d[\d.]*", s)
    n = int(m.group().replace(".", "")) if m else None
    return n if n is not None and n < 50000 else None


def mekan(s):
    k = kucuk(s)
    duz = " ".join(w[0].replace("i", "İ").upper() + w[1:] for w in k.split()) if s.isupper() else s.strip(" .")
    return next((ad for ara, ad in MEKANLAR if ara in k), duz)


def tur_sec(ad, tur, saat):
    k = kucuk(ad)
    if re.search(r"kongre|sempozyum|konferans|zirve|eğitimi$|tatbikat|hastalıklar", k):
        return "soylesi"
    if re.search(r"(müziği|çalgılar) topluluğu", k):
        return "konser"
    if "quiz" in k or "balo" in k or (tur != "konser" and re.search(r"party|parti", k)):
        return "diger"  # DJ ve parti geceleri konser sayfasından geldiyse konser sayılır
    if re.search(r"stand.?up", k):
        return "standup"
    if "çocuk" in k or (tur == "tiyatro" and saat and saat <= "17:00"):
        return "cocuk"  # gündüz sahnelenen oyunlar çocuk oyunudur
    return tur


def takvim(yol, tur):
    out, gorulen, sayfa = [], set(), 1
    while sayfa <= 15:
        l = satirlar(oku(f"{TAKVIM}/eskisehir{yol}" + (f"?sayfa={sayfa}" if sayfa > 1 else "")))
        yeni = 0
        for i, x in enumerate(l):
            m = re.fullmatch(r"(\d\d)\.(\d\d)\.(\d{4}) (\d\d:\d\d)", x)
            if not m:
                continue
            link = next((y[2:] for y in reversed(l[max(0, i - 5):i]) if y.startswith("@@")), "")
            if not link.startswith("/eskisehir/") or link in gorulen:
                continue
            gorulen.add(link)
            yeni += 1
            ad = next(y for y in reversed(l[:i]) if y != "1+1" and not y.startswith("@@"))
            f = next((y for y in l[i + 2:i + 5] if "₺" in y), "")
            out.append(dict(ad=ad, tur=tur_sec(ad, tur, m[4]), bas=f"{m[3]}-{m[2]}-{m[1]}", saat=[m[4]],
                            mekan=mekan(l[i + 1]), fiyat=fiyat(f), link=TAKVIM + link, kaynak="Bilet Takvimi"))
        if not yeni:
            break
        sayfa += 1
    return out


def tarih(g, a):
    ay = AYLAR.index(a) + 1
    t = dt.date(BUGUN.year, ay, int(g))
    return t if t >= BUGUN - dt.timedelta(days=60) else t.replace(year=BUGUN.year + 1)


def biletinial(yol, tur):
    l, out = satirlar(oku(f"{BILETINIAL}/tr-tr/{yol}/eskisehir")), []
    for i, x in enumerate(l):
        if x not in ("Tiyatro", "Müzik", "Etkinlik") or i + 4 >= len(l) or not l[i + 1].startswith(f"@@/tr-tr/{yol}/"):
            continue
        ad, yer, zaman = l[i + 2], l[i + 3], l[i + 4]
        f = next((y for y in l[i + 5:i + 9] if "₺" in y or y == "Ücretsiz"), "")
        e = dict(ad=ad, tur=tur_sec(ad, tur, ""), mekan=mekan(yer), fiyat=0 if f == "Ücretsiz" else fiyat(f),
                 link=BILETINIAL + l[i + 1][2:], kaynak="Biletinial")
        ay = "|".join(AYLAR)
        if m := re.fullmatch(rf"(\d+)(?: ({ay}))? – (\d+) ({ay}) arası", zaman):
            out.append(e | dict(bas=str(tarih(m[1], m[2] or m[4])), bit=str(tarih(m[3], m[4]))))
        else:
            for gunler, a in re.findall(rf"([\d, ]+) ({ay})", zaman):
                out += [e | dict(bas=str(tarih(g, a))) for g in re.findall(r"\d+", gunler)]
    return out


def ucretsiz():
    """Ücretsiz Etkinlik Takvimi: önce liste sayfalarından adresler, sonra her etkinliğin kendi sayfası.

    Sayfalardaki schema.org kaydı tarihi ve saati kesin verir; birden çok seansı olanlarda hepsi sayılır.
    """
    liste = ["", "/konserler", "/sergiler", "/festivaller", "/soylesiler", "/atolyeler", "/tiyatro", "/tiyatro?sayfa=2", "/diger", "?sayfa=2", "?sayfa=3", "?sayfa=4"]
    with ThreadPoolExecutor(6) as h:
        sayfalar = list(h.map(lambda y: oku(f"{UCRETSIZ}/eskisehir{y}"), liste))
        yollar = sorted({y for s in sayfalar for y in re.findall(r'href="(/etkinlik/[^"?#]+)"', s)})
        return [e for l in h.map(ucretsiz_tek, yollar) for e in l]


def ucretsiz_tek(yol):
    try:
        s = oku(UCRETSIZ + yol)
    except OSError:
        return []
    kayitlar = []
    for b in re.findall(r'(?s)<script[^>]*ld\+json[^>]*>(.*?)</script>', s):
        k = json.loads(b)
        kayitlar += [x for x in (k if isinstance(k, list) else k.get("@graph", [k])) if str(x.get("@type", "")).endswith("Event")]
    if not kayitlar:
        return []
    k = kayitlar[0]
    adres = k.get("location", {})
    if "Eskişehir" not in json.dumps(adres, ensure_ascii=False):
        return []
    rozet = next((x for x in satirlar(s) if re.fullmatch(r"(Ücretsiz|Ücretli) \w+", x)), " Diğer").split()[-1]
    tur = {"Konser": "konser", "Tiyatro": "tiyatro", "Atölye": "kurs", "Sergi": "sergi", "Söyleşi": "soylesi", "Festival": "festival"}.get(rozet, "diger")
    ad = re.sub(r"''|“|”", '"', html.unescape(k["name"])).strip()
    out = []
    for x in kayitlar + [y for y in k.get("subEvent", []) if isinstance(y, dict)]:
        bas, bit = x.get("startDate", ""), x.get("endDate") or ""
        if not bas:
            continue
        saat = bas[11:16] if len(bas) > 10 else ""
        e = dict(ad=ad, tur=tur_sec(ad, tur, "") if tur != "konser" else "konser", bas=bas[:10], mekan=mekan(adres.get("name", "Eskişehir")),
                 fiyat=0 if k.get("isAccessibleForFree") else None, link=UCRETSIZ + yol, linkAd="Ayrıntılar ve bilet", kaynak="Ücretsiz Etkinlik Takvimi")
        if saat and saat != "00:00":
            e["saat"] = [saat]
        # Gece yarısını geçen konser iki günlük sayılmaz
        if bit[:10] > bas[:10] and not (saat >= "18:00" and bit[11:16] <= "06:00" and (dt.date.fromisoformat(bit[:10]) - dt.date.fromisoformat(bas[:10])).days == 1):
            e["bit"] = bit[:10]
            e.pop("saat", None)
        if e not in out:
            out.append(e)
    return out


def konserbilet():
    out = []
    for n in range(5):
        ay, yil = (BUGUN.month - 1 + n) % 12, BUGUN.year + (BUGUN.month - 1 + n) // 12
        ad_ay = AYLAR[ay].lower().translate(str.maketrans("şğıü", "sgiu"))
        try:
            l = satirlar(oku(f"{KONSERBILET}/takvim/{ad_ay}-{yil}/eskisehir"))
        except OSError:  # o ay için sayfa yok
            continue
        gun = None
        for i, x in enumerate(l):
            if m := re.fullmatch(rf"(\d+) ({'|'.join(AYLAR)}) (\d{{4}}) · \d+ konser", x):
                gun = f"{m[3]}-{AYLAR.index(m[2]) + 1:02}-{int(m[1]):02}"
            m = re.fullmatch(r"(\d\d:\d\d) (.+) · Eskişehir(?: ₺([\d.]+))?", x)
            if not (m and gun and l[i - 1].startswith("@@/etkinlikler/")):
                continue
            # Başlık ve mekân aynı satırda; mekânın başladığı yer bilinen adlardan bulunur
            g, k = m[2], kucuk(m[2])
            yer = [(k.rfind(a), a) for a, _ in MEKANLAR if k.rfind(a) > 0]
            if not yer:
                print("  mekânı tanınmayan konser atlandı:", g)
                continue
            bas = min(yer)[0]
            ad = re.sub(r"\s+(Konseri\s+)?(Eskişehir\s*)?$", "", g[:bas])
            out.append(dict(ad=ad, tur=tur_sec(ad, "konser", ""), bas=gun, saat=[m[1]], mekan=mekan(g[bas:]), fiyat=fiyat(m[3] or ""),
                            link=KONSERBILET + l[i - 1][2:], kaynak="KonserBilet"))
    return out


def orasi():
    """Elle seçilmiş küçük liste: senfoni, koro, sergi."""
    out = []
    for yol, tur in (("konser", "konser"), ("sergi", "sergi"), ("", "diger")):
        l = satirlar(oku(f"{ORASI}/eskisehir/{yol}"))
        for i, x in enumerate(l[:-3]):
            m = re.fullmatch(r"(\d+) (\w{3})", l[i + 1])
            if not (x.startswith(f"@@{ORASI}/eskisehir/etkinlik/") and m):
                continue
            ay = next((a for a in AYLAR if a.startswith(m[2])), None)
            y = re.fullmatch(r"\w+ (?:(\d\d:\d\d) )?(.+)", l[i + 3])
            if not ay or not y or any(o["link"] == x[2:] for o in out):
                continue
            ad = l[i + 2].removeprefix("Eskişehir ")
            out.append(dict(ad=ad, tur=tur, bas=str(tarih(m[1], ay)), mekan=mekan(y[2]), fiyat=None, link=x[2:], kaynak="Orası Burası")
                       | ({"saat": [y[1]]} if y[1] else {}))
    return out


def efkm():
    """Fuar Kongre Merkezi'nin kendi takvimi. Saat ve salon etkinliğin sayfasında."""
    l = satirlar(oku(EFKM))
    liste = []
    for i, x in enumerate(l[:-2]):
        m = re.fullmatch(rf"(\d+) ({'|'.join(AYLAR)}) (\d{{4}})", l[i + 1])
        if x.startswith("@@" + EFKM + "/") and m:
            liste.append((x[2:], f"{m[3]}-{AYLAR.index(m[2]) + 1:02}-{int(m[1]):02}", l[i + 2]))

    def tek(k):
        link, gun, ad = k
        e = dict(ad=ad, tur="tiyatro", bas=gun, mekan="Vehbi Koç Kongre Merkezi", fiyat=None, link=link, linkAd="Fuar Kongre Merkezi'nde bak", kaynak="Fuar Kongre Merkezi")
        try:
            d = satirlar(oku(link))
        except OSError:
            return e
        for i, x in enumerate(d[:-1]):
            if re.fullmatch(r"\d\d\.\d\d", x):
                e |= dict(saat=[x.replace(".", ":")], mekan=mekan(d[i + 1]))
                break
        metin = kucuk(" ".join(d))
        e["tur"] = "konser" if "konser" in kucuk(ad) else "standup" if re.search(r"stand.?up", metin) else "tiyatro" if re.search(r"yönet|oyun", metin) else "konser"
        return e

    with ThreadPoolExecutor(4) as h:
        return list(h.map(tek, liste))


def biletlink():
    """Biletix, Bubilet, Biletinial, Mobilet, Bugece ve BiletimGO ilanlarını toplayan site."""
    turler = {"Konser": "konser", "Tiyatro": "tiyatro", "Stand-Up": "standup", "Festival": "festival", "Sanat": "diger",
              "Workshop": "kurs", "Çocuk / Aile": "cocuk", "Ücretsiz": "soylesi"}
    out, gorulen = [], set()
    for sayfa in range(1, 12):
        s = oku(f"{BILETLINK}/eskisehir?sayfa={sayfa}")
        yeni = 0
        for yol, govde in re.findall(r'(?s)<a data-kart="true"[^>]*href="(/etkinlik/[^"]+)"[^>]*>(.*?)</a>', s):
            def al(sinif):
                m = re.search(rf'(?s)<span class="{sinif}\b[^"]*">(.*?)</span>', govde)
                return html.unescape(re.sub(r"<[^>]+>", "", m[1])).strip() if m else ""
            t = re.search(r"<b>(\d+)</b><span>(\w+)</span>(?:<small[^>]*>(\d\d:\d\d))?", govde)
            yer = al("ky-b-yer")
            if yol in gorulen or not t:
                continue
            gorulen.add(yol)
            yeni += 1
            if kucuk(yer) in ("", "eskişehir"):  # salonu yazmayan ilanlar çoğunlukla başka ilanın kopyası
                continue
            ay = next(a for a in AYLAR if kucuk(a).startswith(kucuk(t[2])))
            ad, kat = al("ky-b-ad"), al("ky-a-kat")
            f = re.search(r"([\d.]+) TL", html.unescape(re.sub(r"<[^>]+>", " ", govde)).split(yer)[-1])
            tur = "kurs" if re.match(r"(Resim|Heykel) -", ad) else turler.get(kat, "diger")
            e = dict(ad=ad, tur=tur_sec(ad, tur, ""), bas=str(tarih(t[1], ay)), mekan=mekan(re.sub(r"\s*·\s*Eskişehir$", "", yer)),
                     fiyat=0 if kat == "Ücretsiz" else fiyat(f[1]) if f else None, link=BILETLINK + yol, linkAd="Bileti bul", kaynak="BiletLink")
            out.append(e | ({"saat": [t[3]]} if t[3] else {}))
        if not yeni:
            break
    return out


def sozler(ad):
    s = set(re.findall(r"\w+", kucuk(ad).replace("â", "a")))
    return s - {"ve", "ile", "the", "tiyatro", "oyunu", "konseri", "stand", "up", "gösterisi", "eskişehir", "interaktif", "oyun", "müzikli"}


def ayni(a, b):
    x, y = sozler(a["ad"]), sozler(b["ad"])
    return bool(x and y) and len(x & y) >= 0.6 * min(len(x), len(y))


ODUNPAZARI = "Odunpazarı Belediye Tiyatrosu"  # Bilet Takvimi salon yerine kurumu yazıyor


def yer_ayni(a, b):
    return a["mekan"] == b["mekan"] or ODUNPAZARI in (a["mekan"], b["mekan"])


def dk(s):
    return int(s[:2]) * 60 + int(s[3:])


def birlestir(tk, bi, ek, el):
    liste = []
    for e in el:
        if e.pop("sehirT", 0):
            e |= dict(link=SEHIR_T, linkAd="Esbilet'te bak", kaynak="Şehir Tiyatroları programı (2 Eylül Gazetesi)")
            e.setdefault("not", "Büyükşehir Şehir Tiyatroları. Saat, salon ve bileti Esbilet'ten teyit et.")
        if gunler := e.pop("haftalik", None):  # her hafta olanlar: önümüzdeki dört hafta (0 = pazartesi)
            for n in range(28):
                g = BUGUN + dt.timedelta(n)
                if g.weekday() in gunler and e["bas"] <= str(g) <= e.get("bit", "9999"):
                    liste.append({k: v for k, v in e.items() if k != "bit"} | dict(bas=str(g), saat=list(e["saat"])))
            continue
        liste.append(e)

    # Aynı gün ve mekândaki aynı oyun tek satır olur; seans saatleri birikir
    for e in tk:
        es = next((x for x in liste if x["bas"] == e["bas"] and yer_ayni(x, e) and ayni(x, e)), None)
        if not es:
            liste.append(e)
            continue
        if not any(abs(dk(e["saat"][0]) - dk(s)) < 45 for s in es.get("saat", [])):
            es["saat"] = sorted(es.get("saat", []) + e["saat"])
        if e["fiyat"] is not None and es.get("fiyat") is None:
            es["fiyat"] = e["fiyat"]
        elif e["fiyat"] is not None and es["fiyat"]:
            es["fiyat"] = min(es["fiyat"], e["fiyat"])

    # Biletinial: eşleşen etkinliğe doğrudan bilet linki ekler, eşleşmeyeni listeye alır
    for b in bi:
        es = [x for x in liste if ayni(x, b) and b["bas"] <= x["bas"] <= b.get("bit", b["bas"])]
        for x in es:
            if x["link"] != b["link"]:
                x["link2"] = b["link"]
            if x["mekan"] == ODUNPAZARI:
                x["mekan"] = b["mekan"]
            if x.get("fiyat") is None:
                x["fiyat"] = b["fiyat"]
        if not es:
            liste.append(b)

    # Ek kaynaklar: yalnızca listede olmayanlar girer. Aynı gün ve benzer ad yeterli, çünkü siteler
    # salonu farklı yazar; ama aynı ad iki ayrı salonda farklı saatteyse ikisi de kalır.
    for e in ek:
        # Aynı salonda yarım saat içinde başlayan iki gösteri, adı farklı yazılmış tek gösteridir
        es = next((x for x in liste if "kurs" not in (x["tur"], e["tur"]) and x["bas"] == e["bas"] and x["mekan"] == e["mekan"]
                   and x.get("saat") and e.get("saat") and abs(dk(x["saat"][0]) - dk(e["saat"][0])) <= 30), None)
        # Biletli bir konser aynı gün iki salonda olamaz
        es = es or next((x for x in liste if x["tur"] == e["tur"] == "konser" and x["bas"] == e["bas"] and e.get("fiyat") and ayni(x, e)), None)
        es = es or next((x for x in liste if ayni(x, e) and x["bas"] <= e["bas"] <= x.get("bit", x["bas"])
                   and (yer_ayni(x, e) or not (x.get("saat") and e.get("saat")) or abs(dk(x["saat"][0]) - dk(e["saat"][0])) <= 60)), None)
        if not es:
            liste.append(e)
            continue
        bilinen = {ad for _, ad in MEKANLAR}
        if es["tur"] == e["tur"] == "konser" and es["mekan"] != e["mekan"] and {es["mekan"], e["mekan"]} <= bilinen and not es.get("not"):
            es["not"] = f"Başka bir sitede salon {GORUNEN.get(e['mekan'], e['mekan'])} olarak geçiyor; bileti almadan salonu kontrol et."
        # Konser günde bir kez olur; farklı saat kapı açılışıdır, seans değil
        if e["tur"] != "konser" and yer_ayni(es, e) and e.get("saat") and not any(abs(dk(e["saat"][0]) - dk(s)) < 45 for s in es.get("saat", [])):
            es["saat"] = sorted(es.get("saat", []) + e["saat"])
        if es.get("fiyat") is None:
            es["fiyat"] = e["fiyat"]

    # Aynı kafede aynı saatteki boyama atölyeleri tek satır olur
    grup, son = {}, []
    for e in liste:
        if e["ad"].startswith("Workshop:"):
            k = (e["bas"], e["saat"][0], e["mekan"])
            if k in grup:
                grup[k].append(e)
                continue
            grup[k] = [e]
        son.append(e)
    for g in grup.values():
        adlar = [x["ad"].split(":", 1)[1].strip() for x in g]
        if len(g) > 1:
            g[0] |= dict(ad="Boyama ve el işi atölyeleri", fiyat=min((x["fiyat"] for x in g if x["fiyat"] is not None), default=None),
                         secenek=[dict(ad=a, link=x["link"], fiyat=x["fiyat"]) for a, x in zip(adlar, g)])
        else:
            g[0]["ad"] = adlar[0]
    return son


def main():
    ana = [(takvim, "/konser", "konser"), (takvim, "/tiyatro", "tiyatro"), (takvim, "/stand-up", "standup"),
           (takvim, "/cocuk", "cocuk"), (takvim, "/workshop", "kurs"),
           (biletinial, "tiyatro", "tiyatro"), (biletinial, "muzik", "konser"), (biletinial, "etkinlik", "diger")]
    ekler = [(efkm,), (ucretsiz,), (konserbilet,), (orasi,), (biletlink,)]
    hatalar = []

    def dene(i):
        try:
            return i[0](*i[1:])
        except Exception as h:  # bir site kapalıysa diğerleri yine yenilensin
            hatalar.append(f"{i[0].__name__} {' '.join(i[1:])}: {h}")
            return []

    with ThreadPoolExecutor(6) as h:
        sonuc = list(h.map(dene, ana + ekler))
    for i, s in zip(ana + ekler, sonuc):
        print(f"{i[0].__name__:12}{i[1] if len(i) > 1 else '':12}{len(s):4}{'' if s else '   BOŞ'}")
    for h in hatalar:
        print("HATA", h)
    if any(not sonuc[i] for i in (0, 1, 5, 6)):
        sys.exit("Ana kaynaklardan biri boş döndü; sayfa yapısı değişmiş olabilir. veriler.js değiştirilmedi.")
    el = json.loads((KLASOR / "elle.json").read_text("utf-8"))
    n = len(ana)
    liste = birlestir(sum(sonuc[:5], []), sum(sonuc[5:n], []), sum(sonuc[n:], []), el)
    liste = [e for e in liste if e.get("bit", e["bas"]) >= str(BUGUN)]
    tekil = {}
    for e in liste:
        kimlik = re.sub(r"\W+", "-", kucuk(f"{e['ad']} {e['bas']} {e['mekan']}")).strip("-")
        if kimlik in tekil:
            tekil[kimlik]["saat"] = sorted(set(tekil[kimlik].get("saat", []) + e.get("saat", [])))
            continue
        e["id"] = kimlik
        e["mekan"] = GORUNEN.get(e["mekan"], e["mekan"])
        for k in [k for k, v in e.items() if v is None or v == []]:
            del e[k]
        tekil[kimlik] = e
    liste = sorted(tekil.values(), key=lambda e: (e["bas"], e.get("saat", ["99"])[0], e["ad"]))
    govde = ",\n".join(json.dumps(e, ensure_ascii=False) for e in liste)
    (KLASOR / "veriler.js").write_text(f'window.VERI={{"guncel":"{BUGUN}","liste":[\n{govde}\n]}};\n', "utf-8")
    print("toplam", len(liste), "etkinlik")


if __name__ == "__main__":
    main()
