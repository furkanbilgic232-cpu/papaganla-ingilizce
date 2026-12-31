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
SEHIR_T = "https://esbilet.com.tr/tr/events/ea60ced0-ca6a-a127-fcc7-3a23366d9848"
AYLAR = "Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık".split()
BUGUN = (dt.datetime.now(dt.timezone.utc) + dt.timedelta(hours=3)).date()

# Sitelerde farklı yazılan mekânların tek adı (küçük harfle aranır)
MEKANLAR = [
    ("vehbi koç", "Vehbi Koç Kongre Merkezi"), ("hasan polatkan", "Hasan Polatkan Kültür Merkezi"),
    ("atatürk kültür", "Atatürk Kültür Sanat ve Kongre Merkezi"), ("100. yıl kültür", "Odunpazarı 100. Yıl Kültür Merkezi"),
    ("holly stone", "Holly Stone"), ("holly garden", "Holly Garden"), ("milyon", "Milyon Performance Hall"),
    ("mahfil", "Mahfil Sahne"), ("f stop", "F/Stop Salon"), ("izole", "İzole"), ("spr pub", "SPR Pub"),
    ("kim sahne", "Kim Sahne"), ("artcorner", "ArtCorner Sahne (Cassaba Modern)"), ("grand art", "Grand Art Sahne"),
    ("yunus emre", "Yunus Emre Kültür Merkezi"), ("metin sürel", "TED Koleji Metin Sürel Kültür Merkezi"),
    ("teras", "Teras Sahne"), ("runa stage", "Runa Stage Art Cafe"), ("ergin orbey", "Ergin Orbey Sahnesi"),
    ("dario fo", "Dario Fo Sahnesi"), ("fakülte", "Fakülte Osmangazi"), ("barok", "Barok Pub"), ("haus", "Haus"),
    ("froda", "Froda Food and Drink"), ("loba", "Loba Coffee & Bakery (Adalar)"), ("la boheme", "La Boheme Cafe"),
    ("orfe", "Orfe Rock Bar"), ("fuar", "Fuar Kongre Merkezi"), ("opera binası", "Büyükşehir Sanat ve Kültür Sarayı (Opera)"),
    ("sanat ve kültür sarayı", "Büyükşehir Sanat ve Kültür Sarayı (Opera)"), ("ilk adım", "İlk Adım 100. Yıl Düğün Salonları"), ("odunpazarı belediyesi şehir tiyatrosu", "Odunpazarı Belediye Tiyatrosu"),
]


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
    if re.search(r"quiz|party|parti|balo", k):
        return "diger"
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


def birlestir(tk, bi, el):
    liste = []
    for e in el:
        if e.pop("sehirT", 0):
            e |= dict(link=SEHIR_T, linkAd="Esbilet'te bak", kaynak="Şehir Tiyatroları programı (2 Eylül Gazetesi)")
            e.setdefault("not", "Büyükşehir Şehir Tiyatroları. Saat, salon ve bileti Esbilet'ten teyit et.")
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
    isler = [(takvim, "/konser", "konser"), (takvim, "/tiyatro", "tiyatro"), (takvim, "/stand-up", "standup"),
             (takvim, "/cocuk", "cocuk"), (takvim, "/workshop", "kurs"),
             (biletinial, "tiyatro", "tiyatro"), (biletinial, "muzik", "konser"), (biletinial, "etkinlik", "diger")]
    with ThreadPoolExecutor(4) as h:
        sonuc = list(h.map(lambda i: i[0](i[1], i[2]), isler))
    for (f, yol, _), s in zip(isler, sonuc):
        print(f"{f.__name__:11}{yol:12}{len(s):4}")
    if any(not sonuc[i] for i in (0, 1, 5, 6)):
        sys.exit("Ana kaynaklardan biri boş döndü; sayfa yapısı değişmiş olabilir. veriler.js değiştirilmedi.")
    el = json.loads((KLASOR / "elle.json").read_text("utf-8"))
    liste = birlestir(sum(sonuc[:5], []), sum(sonuc[5:], []), el)
    liste = [e for e in liste if e.get("bit", e["bas"]) >= str(BUGUN)]
    for e in liste:
        e["id"] = re.sub(r"\W+", "-", kucuk(f"{e['ad']} {e['bas']} {e['mekan']}")).strip("-")
        for k in [k for k, v in e.items() if v is None]:
            del e[k]
    liste.sort(key=lambda e: (e["bas"], e.get("saat", ["99"])[0], e["ad"]))
    assert len({e["id"] for e in liste}) == len(liste), "aynı kimlik iki kez"
    govde = ",\n".join(json.dumps(e, ensure_ascii=False) for e in liste)
    (KLASOR / "veriler.js").write_text(f'window.VERI={{"guncel":"{BUGUN}","liste":[\n{govde}\n]}};\n', "utf-8")
    print("toplam", len(liste), "etkinlik")


if __name__ == "__main__":
    main()
