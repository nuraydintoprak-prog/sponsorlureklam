"""Site yenileme kurucusu (2026-12). Çalıştırma: python scripts/yenileme/kur.py  → sonra: node build-inline-css.js
Tekrar çalıştırılabilir: eklediği parçaları işaretler ve yeniler."""
import glob, html, json, os, re, sys
sys.stdout.reconfigure(encoding="utf-8")
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..")); os.chdir(ROOT)
SITE = "https://sponsorlureklam.com.tr"; TODAY = "2026-12-28"; TODAY_TR = "28 Aralık 2026"
rd = lambda p: open(p, encoding="utf-8").read()
def wr(p, s):
    os.makedirs(os.path.dirname(p) or ".", exist_ok=True)
    open(p, "w", encoding="utf-8", newline="\n").write(s)
SSS = json.loads(rd("scripts/yenileme/sss.json")); KISA = json.loads(rd("scripts/yenileme/kisa.json"))

HEADER = '''<header class="site-header">
  <div class="header-inner">
    <a href="/" class="logo" aria-label="Sponsorlu Reklam ana sayfa">
      <img src="/img/logo.svg" alt="" width="38" height="38">
      <span class="logo-text">Sponsorlu Reklam<small>Google Ads ajansı</small></span>
    </a>
    <button class="nav-toggle" aria-label="Menüyü aç veya kapat"><span></span><span></span><span></span></button>
    <nav class="nav" aria-label="Ana menü">
      <a href="/hizmetler/google-ads.html">Google Ads yönetimi</a>
      <a href="/hizmetler/sahte-tiklama-engelleme.html">Saldırı engelleme</a>
      <a href="/hizmetler/web-tasarim.html">Web tasarım</a>
      <a href="/paketler.html">Paketler</a>
      <a href="/referanslar.html">Referanslar</a>
      <a href="/blog.html">Rehberler</a>
      <a href="/iletisim.html">İletişim</a>
      <a href="tel:+905468445576" class="btn-cta">0546 844 55 76</a>
    </nav>
  </div>
</header>'''
FOOTER = '''<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <div class="logo"><img src="/img/logo.svg" alt="" width="38" height="38"><span class="logo-text">Sponsorlu Reklam<small>Google Ads ajansı</small></span></div>
        <p>Aydın merkezli, Türkiye geneline çalışan Google Ads yönetimi, saldırı engelleme ve web tasarım ajansı.</p>
      </div>
      <div><h3>Google Ads</h3><ul>
        <li><a href="/hizmetler/google-ads.html">Google Ads yönetimi</a></li>
        <li><a href="/google-reklam-verme.html">Google reklam verme</a></li>
        <li><a href="/sponsorlu-reklam-nedir.html">Sponsorlu reklam nedir?</a></li>
        <li><a href="/blog/google-ads-butcesi-ne-kadar-olmali.html">Reklam bütçesi hesabı</a></li>
        <li><a href="/blog/google-ads-hesabi-kurulumu.html">Hesap açma</a></li>
      </ul></div>
      <div><h3>Saldırı engelleme</h3><ul>
        <li><a href="/hizmetler/sahte-tiklama-engelleme.html">Saldırı engelleme hizmeti</a></li>
        <li><a href="/blog/sahte-tiklama-nasil-tespit-edilir.html">Sahte tıklama tespiti</a></li>
        <li><a href="/blog/google-ads-gecersiz-tiklama-itiraz.html">Geçersiz tıklama itirazı</a></li>
        <li><a href="/blog/anticlick-nedir.html">AntiClick nedir?</a></li>
        <li><a href="/blog/huveyda-nedir.html">Hüveyda nedir?</a></li>
      </ul></div>
      <div><h3>Kurumsal</h3><ul>
        <li><a href="/hakkimizda.html">Hakkımızda</a></li>
        <li><a href="/vaka-calismalari.html">Vaka çalışmaları</a></li>
        <li><a href="/referanslar.html">Referanslar</a></li>
        <li><a href="/hizmetler/web-tasarim.html">Web tasarım</a></li>
        <li><a href="/paketler.html">Paketler</a></li>
        <li><a href="/sss.html">Sık sorulan sorular</a></li>
        <li><a href="/rezervasyon.html">Görüşme randevusu</a></li>
        <li><a href="/aylik-yonetim-sozlesmesi.html">Yönetim sözleşmesi</a></li>
      </ul></div>
      <div><h3>İletişim</h3><ul>
        <li><a href="tel:+905468445576">0546 844 55 76</a></li>
        <li><a href="mailto:info@sponsorlureklam.com.tr">info@sponsorlureklam.com.tr</a></li>
        <li>Mimar Sinan Mah. 2341 Sk. No:4, Efeler / Aydın</li>
        <li>Pazartesi-Cuma 09.00-18.00</li>
      </ul></div>
    </div>
    <div class="footer-bottom">© <span id="year">2026</span> Sponsorlu Reklam. Tüm hakları saklıdır.</div>
  </div>
</footer>'''
WA = re.search(r'<a href="https://wa\.me/905468445576" class="wa-float".*?</a>', rd("sss.html"), re.S)[0]
WA_LINK = "https://wa.me/905468445576?text=Merhaba%2C%20Google%20Ads%20hesab%C4%B1m%20i%C3%A7in%20bilgi%20almak%20istiyorum."

def cta(b, p):
    return f'<section class="cta-strip"><div class="container"><h2>{b}</h2><p>{p}</p><div class="hero-actions"><a class="btn btn-primary btn-lg" href="{WA_LINK}">WhatsApp\'tan yazın</a><a class="btn btn-outline btn-lg" href="tel:+905468445576">0546 844 55 76</a></div></div></section>'
def sss_html(k):
    return '<div class="sss">' + "".join(f"<details><summary>{html.escape(q, False)}</summary><p>{html.escape(a, False)}</p></details>" for q, a in SSS[k]) + "</div>"
def icerik(ad, k):
    s = rd(f"scripts/yenileme/icerik/{ad}.html")
    s = s.replace("{{sitesayisi}}", str(sum(len(v) for v in json.loads(rd("scripts/yenileme/referanslar.json")).values())))
    s = re.sub(r"\{\{kisa\|(.*?)\}\}", lambda m: f'<div class="kisa"><strong class="b">Kısa yanıt</strong><p>{m[1]}</p></div>', s, flags=re.S)
    s = re.sub(r"\{\{cta\|(.*?)\|(.*?)\}\}", lambda m: cta(m[1], m[2]), s, flags=re.S)
    return s.replace("{{sss}}", sss_html(k)).strip()

ORG = {"@type": "Organization", "@id": f"{SITE}/#organization", "name": "Sponsorlu Reklam", "url": f"{SITE}/", "logo": {"@type": "ImageObject", "url": f"{SITE}/img/logo.png", "width": 512, "height": 512}}
def head(title, desc, yol, graph, tip="website"):
    u = SITE + yol; e = lambda x: html.escape(x, True)
    assert len(title) <= 62, (len(title), title); assert 90 <= len(desc) <= 160, (len(desc), desc)
    ld = json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False, indent=1)
    return f'''<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<meta name="theme-color" content="#10213a">
<link rel="canonical" href="{u}">
<meta property="og:type" content="{tip}">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{u}">
<meta property="og:image" content="{SITE}/img/og-image.png">
<meta property="og:locale" content="tr_TR">
<meta property="og:site_name" content="Sponsorlu Reklam">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/svg+xml" href="/img/logo.svg">
<link rel="icon" type="image/png" sizes="32x32" href="/img/favicon-32.png">
<link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
<link rel="preload" as="font" type="font/woff2" href="/fonts/onest-latin.woff2" crossorigin>
<link rel="stylesheet" href="/css/style.css">
<script type="application/ld+json">
{ld}
</script>
</head>
<body>
'''
def crumbs(L):
    return {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": SITE + y} for i, (n, y) in enumerate(L)]}
def faq(k):
    return {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in SSS[k]]}
SON = "\n" + FOOTER + "\n\n" + WA + '\n\n<script src="/js/site.js" defer></script>\n</body>\n</html>\n'

YAN_SALDIRI = [("Saldırı engelleme hizmeti", "/hizmetler/sahte-tiklama-engelleme.html"), ("Sahte tıklama nasıl tespit edilir?", "/blog/sahte-tiklama-nasil-tespit-edilir.html"), ("Geçersiz tıklamaya itiraz", "/blog/google-ads-gecersiz-tiklama-itiraz.html"), ("AntiClick nedir?", "/blog/anticlick-nedir.html")]
YAN_ADS = [("Google Ads yönetimi", "/hizmetler/google-ads.html"), ("Google reklam verme", "/google-reklam-verme.html"), ("Bütçe ne kadar olmalı?", "/blog/google-ads-butcesi-ne-kadar-olmali.html"), ("Sponsorlu reklam nedir?", "/sponsorlu-reklam-nedir.html")]
YAN_WEB = [("Web tasarım hizmeti", "/hizmetler/web-tasarim.html"), ("Yaptığımız siteler", "/referanslar.html"), ("Hüveyda nedir?", "/blog/huveyda-nedir.html"), ("Google Ads yönetimi", "/hizmetler/google-ads.html")]
def yan(yol):
    ad = yol.lower()
    L = YAN_SALDIRI if re.search("saldiri|sahte|gecersiz|fraud|rakip|bot-|ip-engel|anticlick", ad) else YAN_WEB if re.search("web|site|mobil-uyumlu|landing|sayfalar|huveyda|seo", ad) else YAN_ADS
    li = "".join(f'<li><a href="{u}">{t}</a></li>' for t, u in L if u != yol)
    return f'<aside class="yan" aria-label="İlgili sayfalar"><p class="baslik">İlgili sayfalar</p><ul>{li}</ul><p class="baslik">Hesabınıza bakalım</p><p>Reklamınızdaki sorunu birlikte bulalım.</p><p><a class="btn btn-primary btn-block" href="{WA_LINK}">WhatsApp\'tan yazın</a></p></aside>'

def yazi(yol, dosya, k, title, desc, h1, giris, kirinti, graph, tip="website", meta=""):
    L = [("Ana sayfa", "/")] + kirinti
    bc = " / ".join(f'<a href="{y}">{n}</a>' for n, y in L[:-1]) + f" / {L[-1][0]}"
    s = head(title, desc, yol, graph + [crumbs(L), faq(k)], tip) + "\n" + HEADER + f'''

<main>
<section class="page-hero"><div class="container"><div class="breadcrumb">{bc}</div><h1>{h1}</h1><p>{giris}</p></div></section>
<section class="section"><div class="container article-content">
{yan(yol)}
<p class="article-meta">{meta or "Hazırlayan: Sponsorlu Reklam ekibi · Güncelleme: " + TODAY_TR}</p>
{icerik(dosya, k)}
</div></section>
''' + cta("Hesabınıza birlikte bakalım", "Reklamınız yayında ama telefon çalmıyorsa yazın. Önce sorunun nerede olduğunu söyleyelim.") + "\n</main>\n" + SON
    wr(yol.lstrip("/"), s)

def servis(ad, tur, desc, yol, fiyat=None):
    o = {"@type": "Service", "name": ad, "serviceType": tur, "description": desc, "url": SITE + yol, "areaServed": {"@type": "Country", "name": "Türkiye"}, "provider": ORG}
    if fiyat: o["offers"] = {"@type": "Offer", "name": "Google Ads kurulumu", "price": fiyat, "priceCurrency": "TRY"}
    return o
def makale(h1, desc, yol, ilk):
    return {"@type": "Article", "headline": h1, "description": desc, "image": f"{SITE}/img/og-image.png", "datePublished": ilk, "dateModified": TODAY, "author": ORG, "publisher": ORG, "mainEntityOfPage": SITE + yol, "inLanguage": "tr"}

# ---- 1) Yeni / yeniden yazılan sayfalar
old = re.search(r'<script type="application/ld\+json">\s*(\{.*?\})\s*</script>', rd("index.html"), re.S)
isletme = json.loads(old[1])["@graph"]
isl = isletme[0]
isl["description"] = "Aydın merkezli, Türkiye geneline çalışan Google Ads yönetimi, Google Ads saldırı engelleme ve web tasarım ajansı."
isl["slogan"] = "Google Ads reklamınızı kurar, yönetir ve saldırılardan koruruz"
isl["knowsAbout"] = ["Google Ads", "Google Ads yönetimi", "Google Ads saldırı engelleme", "Sahte tıklama", "Geçersiz tıklama itirazı", "Sponsorlu reklam", "Anahtar kelime araştırması", "Dönüşüm takibi", "Google Analytics 4", "Web tasarım"]
for c in isl.get("contactPoint", []): c.pop("contactOption", None)
of = [servis("Google Ads yönetimi", "Google Ads yönetimi", "Hesap kurulumu, anahtar kelime, teklif, dönüşüm takibi ve aylık raporlama.", "/hizmetler/google-ads.html"), servis("Google Ads saldırı engelleme", "Sahte tıklama engelleme", "Rakip ve bot tıklarının tespiti, hariç tutma, cihaz takibi ve itiraz dosyası.", "/hizmetler/sahte-tiklama-engelleme.html"), servis("Web tasarım", "Web tasarım", "Hızlı ve mobil uyumlu kurumsal web siteleri.", "/hizmetler/web-tasarim.html")]
for o in of: o["provider"] = {"@id": f"{SITE}/#organization"}
isl["makesOffer"] = [{"@type": "Offer", "itemOffered": o} for o in of]
for x in isletme[1:]:
    if x.get("@type") == "WebSite": x["description"] = "Google Ads yönetimi ve saldırı engelleme ajansı"; x["dateModified"] = TODAY
wr("index.html", head("Google Ads Yönetimi ve Saldırı Engelleme | Sponsorlu Reklam", "Google Ads reklamınızı kurar, yönetir, rakip ve bot tıklarından koruruz. Kurulum 5.000 TL. Aydın merkezli, Türkiye geneline çalışan sponsorlu reklam ajansı.", "/", [x for x in isletme if x.get("@type") != "FAQPage"] + [faq("index")]) + "\n" + HEADER + "\n\n<main>\n" + icerik("index", "index") + "\n</main>\n" + SON)

d = "Google Ads yönetimi nedir, kurulum nasıl yapılır, aylık yönetim ücreti nasıl belirlenir? Hizmet kapsamı, kurulum fiyatı ve ajans seçerken sorulacak sorular."
yazi("/hizmetler/google-ads.html", "google-ads", "google-ads", "Google Ads Yönetimi ve Kurulumu: Kapsam ve Aylık Ücret", d, "Google Ads yönetimi ve kurulumu", "Hesabınızı kurar, doğru aramalara çıkarır ve harcadığınız paranın kaç telefon getirdiğini gösteririz.", [("Hizmetler", "/hizmetler.html"), ("Google Ads yönetimi", "/hizmetler/google-ads.html")], [servis("Google Ads yönetimi ve kurulumu", "Google Ads yönetimi", d, "/hizmetler/google-ads.html", "5000")])
d = "Google Ads saldırısı nasıl anlaşılır, rakip ve bot tıklaması nasıl engellenir, Google'dan iade nasıl istenir? Gerçek kayıtlardan örnekle anlattık."
yazi("/hizmetler/sahte-tiklama-engelleme.html", "saldiri", "saldiri", "Google Ads Saldırı Engelleme ve Sahte Tıklama Koruması", d, "Google Ads saldırı engelleme ve sahte tıklama koruması", "Reklamınıza kimin tıkladığını kayıtlardan bulur, tekrarını keser ve Google'a sunacağınız kanıtı hazırlarız.", [("Hizmetler", "/hizmetler.html"), ("Saldırı engelleme", "/hizmetler/sahte-tiklama-engelleme.html")], [servis("Google Ads saldırı engelleme", "Sahte tıklama engelleme", d, "/hizmetler/sahte-tiklama-engelleme.html")])
d = "Sponsorlu reklam ne demek, Google ve Instagram'da nasıl verilir, ücreti nasıl oluşur? Adımlar, örnek bütçe hesabı ve SEO ile farkı."
yazi("/sponsorlu-reklam-nedir.html", "sponsorlu", "sponsorlu", "Sponsorlu Reklam Nedir, Nasıl Verilir? Ücretleri (2026)", d, "Sponsorlu reklam nedir, nasıl verilir ve ücreti nasıl oluşur?", "Google'da, Instagram'da ve YouTube'da gördüğünüz ücretli reklamların nasıl çalıştığını baştan anlatıyoruz.", [("Sponsorlu reklam nedir?", "/sponsorlu-reklam-nedir.html")], [makale("Sponsorlu reklam nedir, nasıl verilir ve ücreti nasıl oluşur?", d, "/sponsorlu-reklam-nedir.html", TODAY)], "article")
d = "AntiClick nedir, Google Ads sahte tıklarını nasıl tespit eder, ücreti ne kadar? Nasıl kurulduğunu ve neyi yapamadığını açıkça anlattık."
yazi("/blog/anticlick-nedir.html", "anticlick", "anticlick", "AntiClick Nedir? Google Ads Sahte Tıklama Koruması", d, "AntiClick nedir, Google Ads'i sahte tıklardan nasıl korur?", "Aynı ekibin geliştirdiği yazılımı, yapabildikleri ve yapamadıklarıyla tanıtıyoruz.", [("Rehberler", "/blog.html"), ("AntiClick nedir?", "/blog/anticlick-nedir.html")], [makale("AntiClick nedir, Google Ads'i sahte tıklardan nasıl korur?", d, "/blog/anticlick-nedir.html", TODAY)], "article")
d = "Hüveyda nedir? Sitenizin Google'da ve ChatGPT, Gemini gibi yapay zekâ yanıtlarında neden görünmediğini ücretsiz ölçen SEO ve GEO hizmetinin tanıtımı."
yazi("/blog/huveyda-nedir.html", "huveyda", "huveyda", "Hüveyda Nedir? Yapay Zekâda Görünürlük Analizi", d, "Hüveyda nedir, sitenizi yapay zekâda nasıl görünür kılar?", "Google'da ve yapay zekâ yanıtlarında neden çıkmadığınızı ölçen hizmeti tanıtıyoruz.", [("Rehberler", "/blog.html"), ("Hüveyda nedir?", "/blog/huveyda-nedir.html")], [makale("Hüveyda nedir, sitenizi yapay zekâda nasıl görünür kılar?", d, "/blog/huveyda-nedir.html", TODAY)], "article")
d = "Google Ads hesap kontrolü, 3 günlük takip ya da 10 günlük yönetim için gün seçin. Fiyatlar açık: 1.000 TL, 1.500 TL ve 5.000 TL. Ödeme sonradan."
wr("rezervasyon.html", head("Google Ads Rezervasyonu: Paket ve Gün Seçin | Sponsorlu Reklam", d, "/rezervasyon.html", [{"@type": "Service", "name": "Google Ads kontrol, takip ve yönetim paketleri", "serviceType": "Google Ads yönetimi", "description": d, "url": SITE + "/rezervasyon.html", "areaServed": {"@type": "Country", "name": "Türkiye"}, "provider": ORG, "offers": [{"@type": "Offer", "name": n, "price": f, "priceCurrency": "TRY"} for n, f in (("Google Ads Hesap Kontrolü", "1000"), ("3 Günlük Yakın Takip", "1500"), ("10 Günlük Profesyonel Yönetim", "5000"))]}, crumbs([("Ana sayfa", "/"), ("Rezervasyon", "/rezervasyon.html")]), faq("rezervasyon")]) + "\n" + HEADER + """

<main>
<section class="page-hero"><div class="container"><div class="breadcrumb"><a href="/">Ana sayfa</a> / Rezervasyon</div><h1>Google Ads için gününüzü ayırın</h1><p>Paketinizi ve gününüzü seçin, sizi arayıp saati birlikte belirleyelim. Şimdi ödeme yapmazsınız.</p></div></section>
<section class="section"><div class="container">
""" + icerik("rezervasyon", "rezervasyon") + """
</div></section>
<section class="section section-alt"><div class="container"><div class="section-header"><h2>Sık sorulanlar</h2></div>
""" + sss_html("rezervasyon") + "\n</div></section>\n</main>\n" + SON.replace('<script src="/js/site.js" defer></script>', '<script src="/js/site.js" defer></script>\n<script src="/js/rezervasyon-2.js" defer></script>'))
YENI = {"rezervasyon.html", "index.html", "hizmetler/google-ads.html", "hizmetler/sahte-tiklama-engelleme.html", "sponsorlu-reklam-nedir.html", "blog/anticlick-nedir.html", "blog/huveyda-nedir.html"}

# ---- 2) Eski sayfalar: ortak üst/alt bölüm, yazı tipi, yan alan, kısa yanıt
BASLIK = {"blog/google-ads-hesabi-kurulumu.html": "Google Ads Hesabı Açma ve Kurulum: Adım Adım Rehber (2026)", "blog/youtube-reklamlari-nasil-verilir.html": "YouTube Reklam Verme: YouTube Reklamı Nasıl Verilir? (2026)", "blog/google-ads-sahte-tiklama-engelleme.html": "Sahte Tıklamaya Karşı 9 Adımlı Savunma Planı | Google Ads", "blog/google-ads-reklam-zamanlamasi.html": "Google Ads Reklam Zaman Planlaması: Gün ve Saat Ayarı"}
DUZELT = {"blog/google-ads-ip-engelleme-siniri.html": [("<li><strong>Kampanya bazında çalışır.</strong> Bir IP'yi bir kampanyada engellemek, diğer kampanyalarda da engellendiği anlamına gelmez. Her kampanyanın listesini ayrı yönetmeniz gerekir.</li>", "<li><strong>Kampanya ayarı yalnız o kampanyada geçerlidir.</strong> Bir IP'yi bir kampanyada engellemek diğerlerini etkilemez. Bütün kampanyalara uygulamak için <a href=\"https://support.google.com/google-ads/answer/2456098\" rel=\"noopener\">hesap ayarlarındaki IP hariç tutma</a> bölümünü kullanın; Performance Max kampanyalarında tek yol budur.</li>")]}
# Kaynağı olmayan rakam ve grafikler çıkarıldı (2026-12): bir daha eklemeyin, kaynak yoksa yazmayın.
ORNEK = """<h2 id="istatistikler">3. Gerçek Bir Hesapta Saldırı Nasıl Görünüyor?</h2>
    <p>Aralık 2026'da yerel bir hizmet işletmesinin hesabını inceledik. O gün gelen 21 reklam tıkının 13'ü aynı telefon modelinden, aynı operatörden ve aynı davranışla gelmişti. Ziyaretçi her seferinde internet adresini değiştirmiş, sayfada 2-5 saniye kalmış ve hiç kaydırmamıştı. 12 tıkta \"Ara\" düğmesine basarak gerçek müşteri gibi görünmeye çalışmıştı.</p>
    <p>Engellendikten sonra yeni bir tarayıcı kimliğiyle geri döndü. Yani yalnız IP engellemek bu saldırıyı durdurmaya yetmezdi. Nasıl takip ettiğimizi <a href="/hizmetler/sahte-tiklama-engelleme.html#ornek">Google Ads saldırı engelleme</a> sayfasında adım adım anlattık.</p>

    <!-- Bölüm 4 -->
    """
def temizle(f, s):
    if f == "blog/google-ads-bot-saldirisi-gecersiz-tiklama.html":
        s = re.sub(r'<div class="stat-row">.*?(?=<!-- Bölüm 2 -->)', "", s, flags=re.S)
        s = re.sub(r'(?:<!-- Bölüm 3[^>]*-->\s*)?<h2 id="istatistikler">.*?(?=<h2 id="tespit">)', lambda m: ORNEK, s, count=1, flags=re.S)
        s = s.replace("Sektör İstatistikleri ve Grafikler</a>", "Gerçek Bir Hesapta Saldırı Nasıl Görünüyor?</a>").replace("Yüksek (%90+)", "Yüksek").replace("Düşük (%30-50)", "Düşük")
    if f == "blog/google-ads-reklam-nasil-verilir.html": s = re.sub(r"<p>Rakamlar tabloya bakar:.*?</p>\n?", "", s, flags=re.S)
    if f == "blog/seo-mu-google-ads-mi.html": s = s.replace(" Stanford araştırması (2019), aynı anda görünen markaların tıklama olasılığının %20 arttığını gösteriyor.", "").replace("tıklama oranınız iki katına çıkar. Aynı sorguda iki kez görünmek güven oluşturur.", "sayfada iki kez yer alırsınız. Bu, markanızın fark edilme şansını artırır.")
    if f == "sss.html": s = s.replace("Biz IP engelleme ve yapay zeka destekli kitle engelleme ile sahte tıklamaların %70-90'ını yakalıyoruz.", "Tıkları cihaz, saat ve davranışa göre inceliyor, tekrar edenleri hariç tutuyor ve gerekirse Google'a inceleme başvurusu hazırlıyoruz. Bütün sahte tıkları yakalama sözü vermiyoruz.")
    s = s.replace('font-family="Inter, sans-serif"', 'font-family="Onest, sans-serif"')
    if f.startswith("web-tasarim/"): s = s.replace('viewBox="0 0 720 270"', 'viewBox="0 0 830 270"')
    if f == "referanslar.html":
        R = json.loads(rd("scripts/yenileme/referanslar.json")); n = sum(len(v) for v in R.values())
        s = re.sub(r"<!--siteler-->.*?<!--/siteler-->\n?", "", s, flags=re.S)
        gr = "".join(f'<h3>{k} <span class="say">{len(v)} site</span></h3><ul class="siteler">' + "".join(f'<li><a href="https://{d}/" rel="noopener">{html.escape(t)}<span>{d}</span></a></li>' for t, d in v) + "</ul>" for k, v in R.items())
        blok = f'<!--siteler--><section class="section section-alt"><div class="container"><div class="section-header"><h2>Çalıştığımız ve yayında olan {n} site</h2><p>Bağlantıya dokunup siteyi kendiniz gezebilirsiniz. Listeyi {TODAY_TR} tarihinde tek tek açarak kontrol ettik.</p></div>{gr}</div></section><!--/siteler-->\n'
        i = s.index('<section class="section section-alt">'); s = s[:i] + blok + s[i:]
        s = s.replace("Bu sayfada uydurma logo duvarı yok. Kimsenin adını izinsiz kullanmıyoruz. Burada gördüğünüz her referans, bizimle gerçekten çalışmış ve sitesinin bağlantısını paylaşmamıza onay vermiş bir işletme.", "Bu sayfada uydurma logo duvarı yok. Burada gördüğünüz siteler, birlikte çalıştığımız ve şu an yayında olan siteler.")
        s = re.sub(r"<title>.*?</title>", f"<title>Referanslarımız: Çalıştığımız {n} Web Sitesi | Sponsorlu Reklam</title>", s, count=1, flags=re.S)
    # Google Ads görüşmesi artık paketli: "ücretsiz görüşme" yalnız sitesi olmayanlar için geçerli.
    if f.startswith(("blog/", "google-ads/")) and "remarketing" not in f or f in ("sss.html", "blog.html"):
        s = re.sub(r"ücretsiz (bir )?(?:ön )?(görüşme)", lambda m: (m[1] or "") + m[2], s).replace("Ücretsiz ön görüşme için rezervasyon", "Görüşme için rezervasyon").replace("Ücretsiz görüşme", "Görüşme").replace("Hesabınızı ücretsiz denetlemek için görüşme rezervasyonu", "Hesabınızı denetletmek için rezervasyon")
    if f == "iletisim.html": s = s.replace("ücretsiz görüşme rezervasyonu", "görüşme rezervasyonu").replace("Google Ads hizmetleri için ücretsiz görüşme talep edin", "Google Ads hizmetleri için bilgi alın").replace("ücretsiz görüşme talep edin", "bilgi alın").replace("talepleriniz veya ücretsiz görüşme için", "talepleriniz için").replace("Ücretsiz görüşme almak ister misiniz?", "Gününüzü ayırmak ister misiniz?").replace("15-30 dakikalık tanışma görüşmesini", "Google Ads kontrol ve takip paketleri için gününüzü")
    if f == "iletisim.html": s = s.replace(' style="grid-template-columns: 1fr 1.3fr; gap: 3rem;"', ' style="align-items:start"')
    return s
def ortak(s):
    s = re.sub(r'<header class="site-header">.*?</header>', lambda m: HEADER, s, count=1, flags=re.S)
    s = re.sub(r'<footer class="site-footer">.*?</footer>', lambda m: FOOTER, s, count=1, flags=re.S)
    s = re.sub(r'(?:\.\./)*/?js/main\.js', "/js/site.js", s)
    s = re.sub(r'<link rel="preload" as="font"[^>]*(?:inter|playfair)[^>]*>\n?', "", s)
    if "onest-latin.woff2\" crossorigin" not in s: s = s.replace('<link rel="canonical"', '<link rel="preload" as="font" type="font/woff2" href="/fonts/onest-latin.woff2" crossorigin>\n<link rel="canonical"', 1)
    for a, b in (("#0a2540", "#10213a"), ("#c9a961", "#ffc233"), ("#856221", "#8a5200"), ("#1a3a5c", "#1f3a5f"), ("'Playfair Display'", "Onest"), ("Playfair Display", "Onest")): s = s.replace(a, b)
    return re.sub(r'<meta name="keywords"[^>]*>\n?', "", s)
say = {"ortak": 0, "kisa": 0, "yan": 0}
for f in sorted(glob.glob("**/*.html", recursive=True)):
    f = f.replace("\\", "/"); s = rd(f)
    if f in YENI or f.startswith("scripts/") or 'class="site-header"' not in s: continue
    s = ortak(s); say["ortak"] += 1
    s = temizle(f, s)
    for a, b in DUZELT.get(f, []):
        assert a in s or b in s, f; s = s.replace(a, b)
    if f in BASLIK:
        t = html.escape(BASLIK[f]); assert len(BASLIK[f]) <= 62, BASLIK[f]
        s = re.sub(r"<title>.*?</title>", f"<title>{t}</title>", s, count=1, flags=re.S)
    if f.startswith("blog/"):
        s = re.sub(r"<!--yan-->.*?<!--/yan-->\n?", "", s, flags=re.S); s = re.sub(r"<!--kisa-->.*?<!--/kisa-->\n?", "", s, flags=re.S)
        s, n = re.subn(r'(<div class="container article-content"[^>]*>)', lambda m: m[1] + f"\n<!--yan-->{yan('/' + f)}<!--/yan-->", s, count=1); say["yan"] += n
        k = KISA.get(f[5:-5])
        if k:
            kutu = f'<!--kisa--><div class="kisa"><strong class="b">Kısa yanıt</strong><p>{k}</p></div><!--/kisa-->\n'
            m = re.search(r'<p class="article-meta">.*?</p>\n?', s, re.S) or re.search(r'<!--/yan-->\n?', s) or re.search(r'<section class="section">\s*<div class="container[^>]*>\n?', s)
            assert m, f; s = s[:m.end()] + kutu + s[m.end():]; say["kisa"] += 1
            s = re.sub(r'"dateModified": ?"[^"]+"', f'"dateModified": "{TODAY}T09:00:00+03:00"', s, count=1)
        if '"BreadcrumbList"' not in s:
            h = html.unescape(re.sub("<[^>]+>", "", re.search(r"<h1.*?</h1>", s, re.S)[0])).strip()
            ld = json.dumps({"@context": "https://schema.org", **crumbs([("Ana sayfa", "/"), ("Rehberler", "/blog.html"), (h, "/" + f)])}, ensure_ascii=False)
            s = s.replace("</head>", f'<script type="application/ld+json">\n{ld}\n</script>\n</head>', 1)
    wr(f, s)
for f in ("lib/article.js", "build-blog.js", "build-iller.js", "scripts/build-il-web-tasarim.js"):
    s = rd(f); n = s.count('<header class="site-header">'); s = ortak(s); wr(f, s); print("şablon", f, n)

# ---- 3) Rehber listesi kartları
b = rd("blog.html"); b = re.sub(r"<!--yeni-->.*?<!--/yeni-->\n?", "", b, flags=re.S)
kart = lambda t, h, y, p: f'      <article class="card">\n        <span class="tag tag-gold">{t}</span>\n        <h3 class="mt-3"><a href="{y}" style="color:inherit;">{h}</a></h3>\n        <p class="article-meta">{TODAY_TR}</p>\n        <p>{p}</p>\n        <a href="{y}" class="btn btn-ghost mt-3">Yazıyı oku</a>\n      </article>\n'
b = b.replace('<div class="grid grid-3">\n', '<div class="grid grid-3">\n<!--yeni-->' + kart("Google Ads", "Sponsorlu reklam nedir, nasıl verilir?", "/sponsorlu-reklam-nedir.html", "Google, Instagram ve YouTube'da sponsorlu reklamın adımları, ücretinin nasıl oluştuğu ve örnek bütçe hesabı.") + kart("Saldırı engelleme", "AntiClick nedir?", "/blog/anticlick-nedir.html", "Google Ads sahte tıklarını tespit eden yazılım: nasıl çalışır, ücreti ne kadar, neyi yapamaz?") + kart("Yapay zekâ ve SEO", "Hüveyda nedir?", "/blog/huveyda-nedir.html", "Google'da ve yapay zekâ yanıtlarında neden görünmediğinizi ücretsiz ölçen hizmetin tanıtımı.") + "<!--/yeni-->", 1); wr("blog.html", b)

# ---- 4) Google'ın 404 bildirdiği eski adresler → ilgili sayfa
Y = {"yerel-isletmeler-icin-cografi-hedefleme.html": "/blog/yerel-isletmeler-icin-cografi-hedefleme.html", "contact/index.html": "/iletisim.html", "services/index.html": "/hizmetler.html", "denizli-web-tasarim/index.html": "/web-tasarim/denizli.html", "google-ads-reklam-kurulumu/index.html": "/hizmetler/google-ads.html", "online-hizmet-sozlesmesi/index.html": "/aylik-yonetim-sozlesmesi.html"}
B = {"sahte-tiklama-nedir": "/blog/click-fraud-nedir-nasil-calisir.html", "google-ads-kampanya-yapisi": "/hizmetler/google-ads.html", "google-ads-ajans-secimi": "/blog/google-ads-reklam-ajanslari-secim-rehberi.html", "web-tasarim-fiyatlari": "/paketler.html", "akilli-teklif-stratejileri": "/blog/google-ads-akilli-teklif-stratejileri.html", "b2b-google-ads": "/hizmetler/google-ads.html", "e-ticaret-web-tasarim": "/hizmetler/web-tasarim.html", "web-tasarim-renk-psikolojisi": "/hizmetler/web-tasarim.html", "web-sitesi-hiz-optimizasyonu": "/blog/kurumsal-site-acilis-hizi.html", "google-shopping-kampanyasi": "/blog/google-alisveris-reklamlari-merchant-center.html", "wordpress-vs-ozel-yazilim": "/hizmetler/web-tasarim.html", "google-ads-donusum-takibi-kurulumu": "/blog/google-analytics-4-donusum-takibi.html", "ux-kullanici-deneyimi": "/blog/landing-page-nedir.html", "mevsimsel-reklam-stratejisi": "/blog/google-ads-reklam-zamanlamasi.html", "google-ads-reklam-uzantilari": "/blog/reklam-uzantilari-assets-rehberi.html", "donusum-orani-optimizasyonu": "/blog/landing-page-nedir.html", "marka-kampanyasi-nedir": "/hizmetler/google-ads.html", "google-ads-arama-terimleri-raporu": "/blog/arama-terimleri-raporu-nasil-okunur.html", "google-ads-facebook-ads": "/sponsorlu-reklam-nedir.html", "youtube-video-reklam": "/blog/youtube-reklamlari-nasil-verilir.html", "click-fraud-koruma-araclari": "/blog/anticlick-nedir.html", "sahte-tiklama-tespit": "/blog/sahte-tiklama-nasil-tespit-edilir.html", "google-reklam-verme": "/google-reklam-verme.html", "google-ads-ip-engelleme": "/blog/google-ads-ip-engelleme-siniri.html", "reklam-butcesi-koruma": "/blog/butce-yakan-7-hata.html", "rakip-tiklama-saldirisi": "/blog/rakip-tiklamasindan-korunma.html", "google-ads-hesabi-acma-rehberi": "/blog/google-ads-hesabi-kurulumu.html"}
Y.update({f"blog/{k}.html": v for k, v in B.items()})
for il in "adana eskisehir bursa malatya konya ankara sanliurfa balikesir diyarbakir sakarya tekirdag istanbul manisa kayseri mersin samsun kocaeli gaziantep hatay trabzon".split(): Y[f"google-ads/{il}.html"] = "/hizmetler/google-ads.html"
for il in "sakarya hatay sanliurfa malatya manisa kocaeli samsun diyarbakir tekirdag".split(): Y[f"web-tasarim/{il}.html"] = "/hizmetler/web-tasarim.html"
for eski, yeni in Y.items():
    assert os.path.exists(yeni.lstrip("/")), yeni
    if os.path.exists(eski) and 'http-equiv="refresh"' not in rd(eski): raise SystemExit("DOLU SAYFA: " + eski)
    t = html.unescape(re.search(r"<title>(.*?)</title>", rd(yeni.lstrip("/")), re.S)[1]).strip()
    wr(eski, f'<!DOCTYPE html>\n<html lang="tr"><head><meta charset="UTF-8">\n<title>{html.escape(t)}</title>\n<link rel="canonical" href="{SITE}{yeni}">\n<meta http-equiv="refresh" content="0; url={yeni}">\n</head><body><p>Bu sayfa taşındı: <a href="{yeni}">{html.escape(t)}</a></p></body></html>\n')
wr("scripts/yenileme/yonlendirmeler.csv", "".join(f"{SITE}/{re.sub('index.html$', '', k)},{SITE}{v},301\n" for k, v in Y.items()))

# ---- 5) Site haritası, llms.txt, robots.txt
sm = rd("sitemap.xml"); degisen = {"/", "/blog.html", "/referanslar.html", "/rezervasyon.html"} | {"/" + y for y in YENI if y != "index.html"} | {f"/blog/{k}.html" for k in KISA}
for y in sorted(degisen):
    u = SITE + y
    if f"<loc>{u}</loc>" in sm: sm = re.sub(rf"(<loc>{re.escape(u)}</loc>\s*<lastmod>)[^<]+", rf"\g<1>{TODAY}", sm)
    else: sm = sm.replace("</urlset>", f"  <url>\n    <loc>{u}</loc>\n    <lastmod>{TODAY}</lastmod>\n  </url>\n</urlset>")
wr("sitemap.xml", sm)
l = rd("llms.txt")
l = re.sub(r"^> .*$", "> Sponsorlu Reklam, Aydın merkezli ve Türkiye geneline çalışan bir Google Ads ajansıdır. İki ana hizmeti Google Ads yönetimi ile Google Ads saldırı engelleme (sahte tıklama koruması); ayrıca web sitesi yapar. Google Ads kurulumu tek seferlik 5.000 TL'dir.", l, count=1, flags=re.M)
if "sponsorlu-reklam-nedir" not in l:
    l = l.replace("## Temel hizmetler\n", "## Temel hizmetler\n\n- [Sponsorlu reklam nedir?](https://sponsorlureklam.com.tr/sponsorlu-reklam-nedir.html): Sponsorlu reklamın tanımı, Google'da nasıl verildiği, ücretin nasıl oluştuğu.", 1)
    l = l.replace("## Şehir bazlı", "## Kısa yanıtlar (alıntılanabilir)\n\n" + "\n".join(f"- {q} {a}" for k in ("saldiri", "sponsorlu", "google-ads") for q, a in SSS[k][:4]) + "\n\n## İlgili ürünler (aynı ekip)\n\n- [AntiClick nedir?](https://sponsorlureklam.com.tr/blog/anticlick-nedir.html): Google Ads sahte tıklama tespit yazılımı, anticlick.com.tr\n- [Hüveyda nedir?](https://sponsorlureklam.com.tr/blog/huveyda-nedir.html): Google ve yapay zekâ görünürlük analizi, huveyda.com.tr\n\n## Şehir bazlı", 1)
wr("llms.txt", l)
r = rd("robots.txt")
if "Claude-SearchBot" not in r: r = r.replace("User-agent: Claude-Web\nAllow: /", "User-agent: Claude-Web\nAllow: /\n\nUser-agent: Claude-SearchBot\nAllow: /\n\nUser-agent: Claude-User\nAllow: /", 1)
wr("robots.txt", r)
print(say, "yönlendirme", len(Y))
