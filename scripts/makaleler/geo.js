module.exports = {
  slug: "yapay-zeka-aramalarinda-gorunmek-geo-rehberi",
  tag: "Yapay zekâ", section: "Yapay zekâ", crumb: "GEO rehberi",
  title: "GEO Nedir? Yapay Zekâ Aramalarında Görünme Rehberi (2026)",
  h1: "GEO nedir? ChatGPT, Gemini ve AI Bakışı yanıtlarında görünme rehberi",
  desc: "GEO nedir, SEO'dan farkı ne? Sitenizin ChatGPT, Gemini, Claude ve Google AI Bakışı yanıtlarında kaynak olması için 7 adım ve bot izinleri tablosu.",
  ogDesc: "Yapay zekâ yanıtlarında kaynak gösterilmek için gerekenler: bot izinleri, okunabilir içerik, ölçüm ve Google'ın resmî önerileri.",
  readMin: 8, date: "2026-12-30", dateDisp: "30 Aralık 2026",
  lead: "Müşteriler artık soruyu yapay zekâya da soruyor. Sitenizin o yanıtlarda kaynak olması için ne gerektiğini resmî belgelerden derledik.",
  kisa: "GEO (üretken motor optimizasyonu), sitenizin ChatGPT, Gemini, Claude ve Google AI Bakışı gibi yapay zekâ yanıtlarında kaynak gösterilmesi için yapılan çalışmadır. Temeli SEO ile aynıdır: sayfa dizine alınmış, botlara açık ve soruya doğrudan yanıt veren bir metne sahip olmalıdır. Google, AI özellikleri için özel bir dosya ya da işaretleme gerekmediğini açıkça yazar. Kimse yapay zekâ yanıtında yer garantisi veremez.",
  yan: [["Hüveyda nedir?", "/blog/huveyda-nedir.html"], ["SEO mu, Google Ads mi?", "/blog/seo-mu-google-ads-mi.html"], ["Google İşletme Profili", "/blog/google-isletme-profili-yerel-seo.html"], ["Web tasarım hizmeti", "/hizmetler/web-tasarim.html"]],
  html: `
<p><strong>Açık not:</strong> Bu rehber Google, OpenAI, Anthropic ve Perplexity'nin 30 Aralık 2026'da okunan resmî belgelerine dayanır. Yapay zekâ yanıtlarının nasıl seçildiğini hiçbir şirket tam olarak açıklamaz; aşağıdaki adımlar görünme şansını artırır, sonucu garanti etmez.</p>
<h2>1. GEO nedir?</h2>
<p>GEO, İngilizce "generative engine optimization" sözünün kısaltmasıdır. Amaç, yapay zekâ bir soruyu yanıtlarken sitenizi okuyabilmesi, anlayabilmesi ve kaynak olarak göstermesidir.</p>
<h3>1.1. SEO ile farkı ne?</h3>
<p>SEO, arama sonuçları listesinde üst sırada çıkmayı hedefler. GEO, yanıtın içinde kaynak olmayı hedefler. İkisi rakip değildir: Google'ın belgesine göre bir sayfanın AI özelliklerinde yer alabilmesi için önce Google Arama'da dizine alınmış ve kısa açıklamayla (snippet) gösterilebilir olması gerekir.</p>
<h3>1.2. Türkiye'de neden şimdi önemli?</h3>
<p>Google, AI Modu ve AI Bakışı özelliklerini Türkiye'de 18 Şubat 2026'da kullanıma açtı. Aramaların bir bölümünde kullanıcı artık bağlantı listesinden önce yapay zekânın özetini görüyor.</p>
<h2>2. Google resmî olarak ne öneriyor?</h2>
<p>Google'ın "AI özellikleri ve web siteniz" belgesinin üç açık mesajı var:</p>
<ul>
<li>Sayfa dizine alınmış ve snippet ile gösterilebilir olmalı.</li>
<li>Yeni bir makine dosyası, yapay zekâ metin dosyası ya da özel işaretleme oluşturmanız gerekmez. Google Arama llms.txt dosyasını kullanmaz ve yapılandırılmış veri zorunlu değildir.</li>
<li>Sonucu Search Console'daki üretken yapay zekâ performans raporundan izleyebilirsiniz.</li>
</ul>
<p>Yani Google tarafında "GEO için gizli bir ayar" yoktur. İyi SEO yapılmış, soruya net yanıt veren sayfa aynı zamanda yapay zekâ yanıtına adaydır. llms.txt dosyası başka araçlar için yararlı olabilir, ama Google için bir sıralama etkeni değildir.</p>
<h2>3. Hangi bot ne yapar?</h2>
<p>Yapay zekâ şirketleri eğitim botu ile arama botunu ayırır. Eğitim botunu engelleyip arama botuna izin verebilirsiniz.</p>
<div class="table-wrap"><table><thead><tr><th>Bot</th><th>Şirket</th><th>Görevi</th></tr></thead><tbody>
<tr><td>OAI-SearchBot</td><td>OpenAI</td><td>ChatGPT aramasında sitenizi göstermek</td></tr>
<tr><td>GPTBot</td><td>OpenAI</td><td>Model eğitimi</td></tr>
<tr><td>ChatGPT-User</td><td>OpenAI</td><td>Kullanıcı istediğinde sayfayı o an açmak</td></tr>
<tr><td>Claude-SearchBot</td><td>Anthropic</td><td>Arama için dizine almak</td></tr>
<tr><td>ClaudeBot</td><td>Anthropic</td><td>Model eğitimi</td></tr>
<tr><td>Claude-User</td><td>Anthropic</td><td>Kullanıcı istediğinde sayfayı o an açmak</td></tr>
<tr><td>PerplexityBot</td><td>Perplexity</td><td>Perplexity sonuçlarında sitenizi göstermek</td></tr>
<tr><td>Googlebot</td><td>Google</td><td>Arama ve AI Bakışı dahil dizine almak</td></tr>
<tr><td>Google-Extended</td><td>Google</td><td>Gemini eğitimi ve dayanak verisi izni; Arama sıralamasını etkilemez</td></tr>
</tbody></table></div>
<p>OpenAI'nin belgesine göre OAI-SearchBot'u engelleyen siteler ChatGPT arama yanıtlarında gösterilmez; robots.txt değişikliği yaklaşık 24 saatte işlenir. Perplexity, PerplexityBot'a izin verilmesini önerir.</p>
<h2>4. Yapay zekâ yanıtlarında görünmek için 7 adım</h2>
<h3>4.1. Kapıyı açın</h3>
<p>robots.txt dosyanızda arama botlarına izin verin. Güvenlik duvarınız (örneğin Cloudflare) botu robots.txt'den bağımsız olarak engelliyor olabilir; ikisini de kontrol edin.</p>
<h3>4.2. Bilgiyi metin olarak yazın</h3>
<p>Telefon, adres, çalışma saati ve fiyat görselin içinde ya da sonradan yüklenen bir bölümde duruyorsa bot okuyamayabilir. Bu bilgileri sayfanın düz metninde verin.</p>
<h3>4.3. Soruya ilk paragrafta yanıt verin</h3>
<p>Başlık bir soruysa hemen altındaki iki üç cümle o sorunun yanıtı olsun. Yapay zekâ çoğu zaman bu kısa bölümü alıntılar. Bu sayfanın başındaki "Kısa yanıt" kutusu aynı amaçla yazıldı.</p>
<h3>4.4. Kim olduğunuzu açık yazın</h3>
<p>İşletme adı, adres, telefon ve hizmet bölgesi her sayfada aynı olsun. Google İşletme Profili'ndeki bilgilerle uyuşsun; ayrıntısı <a href="/blog/google-isletme-profili-yerel-seo.html">Google İşletme Profili rehberinde</a>.</p>
<h3>4.5. Kaynak ve tarih gösterin</h3>
<p>Rakam veriyorsanız kaynağını, sayfayı güncellediyseniz tarihini yazın. Doğrulanabilen bilgi, hem okuyan insana hem yanıt hazırlayan yapay zekâya güven verir.</p>
<h3>4.6. Başka yerlerde de anılın</h3>
<p>Yapay zekâ yalnız sizin sitenizi okumaz. Sektör dizinleri, yerel haber siteleri ve müşteri yorumları gibi bağımsız kaynaklarda doğru bilgilerle yer almanız görünürlüğü destekler. Satın alınmış toplu bağlantılardan uzak durun.</p>
<h3>4.7. Ölçün</h3>
<p>Search Console'daki üretken yapay zekâ performans raporuna bakın. Ayrıca ayda bir, müşterinizin soracağı beş soruyu ChatGPT, Gemini ve Claude'a sorup adınızın geçip geçmediğini not edin. Yanıtlar her seferinde değişebildiği için tek bir denemeye göre karar vermeyin.</p>
<h2>5. Yapay zekâ yanıtlarında reklam var mı?</h2>
<p>Google'da yapay zekâ yanıtının içindeki reklamlar şimdilik yalnız İngilizce ve belirli ülkelerde gösteriliyor; listede Türkiye yok. Türkiye'de reklamlar AI Bakışı panelinin üstünde ve altında görünmeye devam ediyor. ChatGPT ise ücretsiz ve Go planlarında etiketli reklam gösteriyor; ayrıntısı <a href="/blog/chatgpt-reklam-verme.html">ChatGPT'de reklam verme yazısında</a>.</p>
<p>Reklam ve GEO birbirinin yerine geçmez. Reklam bugün müşteri getirir; GEO ve SEO zaman içinde ücretsiz görünürlük sağlar. Hangisine önce başlanacağını <a href="/blog/seo-mu-google-ads-mi.html">SEO mu, Google Ads mi yazısında</a> karşılaştırdık.</p>
<h2>6. Sitenizi nasıl kontrol edersiniz?</h2>
<p>Bot izinlerini ve okunabilirliği elle kontrol edebilir ya da aynı ekibin geliştirdiği <a href="/blog/huveyda-nedir.html">Hüveyda'nın ücretsiz analizini</a> kullanabilirsiniz. Araçların ayrıntılı incelemeleri: <a href="/blog/chatgpt-incelemesi-reklamverenler-icin.html">ChatGPT</a>, <a href="/blog/gemini-incelemesi-google-ads-yapay-zeka.html">Gemini</a>, <a href="/blog/claude-incelemesi-reklamverenler-icin.html">Claude</a>.</p>`,
  faq: [
    ["GEO nedir?", "GEO (üretken motor optimizasyonu), bir sitenin ChatGPT, Gemini, Claude ve Google AI Bakışı gibi yapay zekâ yanıtlarında kaynak gösterilmesi için yapılan çalışmadır."],
    ["GEO için llms.txt dosyası şart mı?", "Google için hayır. Google'ın belgesi, Arama'nın llms.txt dosyasını kullanmadığını ve özel bir dosya ya da işaretleme gerekmediğini yazar. Dosya başka araçlar için yararlı olabilir."],
    ["Sitemin ChatGPT'de çıkması için ne yapmalıyım?", "robots.txt dosyanızda OAI-SearchBot botuna izin verin ve güvenlik duvarınızın bu botu engellemediğini kontrol edin. OpenAI'ye göre değişiklik yaklaşık 24 saatte işlenir; izin vermek yer garantisi değildir."],
    ["Yapay zekâ yanıtında birinci çıkma garantisi verilebilir mi?", "Hayır. Yanıtların nasıl seçildiği tam olarak açıklanmaz ve aynı soruya verilen yanıt değişebilir. Yapılabilecek olan, sitenin okunabilir ve kaynak gösterilebilir olmasını sağlamaktır."],
  ],
  kaynak: [
    ["Google Arama Merkezi: AI özellikleri ve web siteniz", "https://developers.google.com/search/docs/appearance/ai-features"],
    ["Google Arama Merkezi: üretken yapay zekâ kontrolleri", "https://developers.google.com/search/docs/fundamentals/gen-ai-controls"],
    ["Google Türkiye: AI Modu ve AI Bakışı dönemi (18 Şubat 2026)", "https://blog.google/intl/tr-tr/urun-duyurulari/turkiyede-ai-modu-ve-ai-bakisi-donemi-basliyor/"],
    ["Google Ads yardım: AI Overviews ve AI Mode'da reklamlar", "https://support.google.com/google-ads/answer/18826097?hl=en"],
    ["OpenAI: botlar ve robots.txt", "https://developers.openai.com/api/docs/bots"],
    ["Claude yardım: Anthropic'in web botları", "https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler"],
    ["Perplexity: botlar", "https://docs.perplexity.ai/guides/bots"],
  ],
  cta: { h2: "Siteniz yapay zekâya açık mı?", p: "Reklamınızın gittiği sayfanın hem müşteriye hem botlara net konuştuğundan emin olalım." },
};
