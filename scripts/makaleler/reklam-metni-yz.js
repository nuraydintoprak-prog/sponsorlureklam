module.exports = {
  slug: "yapay-zeka-ile-reklam-metni-yazma",
  tag: "Yapay zekâ", section: "Yapay zekâ", crumb: "Yapay zekâ ile reklam metni",
  title: "Yapay Zekâ ile Reklam Metni Yazma: Google Ads Rehberi",
  h1: "Yapay zekâ ile Google Ads reklam metni nasıl yazılır?",
  desc: "Yapay zekâ ile Google Ads reklam metni yazma: hazır istem, karakter sınırları, yayın öncesi kontrol listesi, Google kuralları ve Türkiye'de ispat yükü.",
  ogDesc: "ChatGPT, Gemini ya da Claude ile reklam metni taslağı çıkarma: hazır istem, karakter sınırları, kontrol listesi ve uymanız gereken kurallar.",
  readMin: 8, date: "2026-12-31", dateDisp: "31 Aralık 2026",
  lead: "Yapay zekâ bir dakikada onlarca başlık yazar; hangisinin doğru, hangisinin yayınlanabilir olduğunu ise siz seçersiniz. Hazır istem, kontrol listesi ve uymanız gereken kurallar bu sayfada.",
  kisa: "Yapay zekâya önce işletmenizin gerçek bilgilerini verin, sonra 30 karakteri geçmeyen 15 başlık ve 90 karakteri geçmeyen 4 açıklama isteyin. Çıkan metni olduğu gibi yayınlamayın: karakter sayısını, fiyatı, \"en iyi\" gibi iddiaları ve Google'ın yazım kurallarını tek tek kontrol edin. Türkiye'de reklamdaki iddiayı ispatlamak reklam verenin yükümlülüğüdür; metni yapay zekânın yazmış olması bunu değiştirmez.",
  yan: [["Google Ads yönetimi", "/hizmetler/google-ads.html"], ["Reklam metninde 7 kural", "/blog/reklam-metni-yazarken-7-altin-kural.html"], ["ChatGPT, Gemini, Claude karşılaştırması", "/blog/chatgpt-gemini-claude-karsilastirma.html"], ["AI Max nedir?", "/blog/google-ads-ai-max-nedir.html"]],
  html: `
<p><strong>Açık not:</strong> Bu rehber Google'ın yardım ve politika sayfalarına, Türkiye'deki yönetmelik metnine ve yapay zekâ şirketlerinin yardım sayfalarına dayanır; hepsi 31 Aralık 2026'da okundu. Araçların yazdığı metinleri birbiriyle yarıştıran bir test yapmadık. Örnek başlıkları anlatmak için biz yazdık; gerçek bir müşteriye ait değildir.</p>
<h2>1. Yapay zekâ reklam metninde ne işe yarar, neyi yapamaz?</h2>
<div class="table-wrap"><table><thead><tr><th>İyi olduğu iş</th><th>Sizin yapmanız gereken iş</th></tr></thead><tbody>
<tr><td>Aynı mesajı farklı kelimelerle yazmak</td><td>Mesajın doğru olduğunu bilmek</td></tr>
<tr><td>Çok sayıda başlık taslağı çıkarmak</td><td>Hangisinin müşteriye uyduğunu seçmek</td></tr>
<tr><td>Uzun cümleyi kısaltmak</td><td>Karakteri saymak; araçlar sayıda yanılabilir</td></tr>
<tr><td>Müşterinin sorabileceği soruları sıralamak</td><td>Gerçek arama terimlerine bakmak</td></tr>
</tbody></table></div>
<p>Araç, hesabınızı ve işletmenizi bilmez. Bilgi vermezseniz boşluğu "yılların deneyimi", "uygun fiyat" gibi genel sözlerle doldurabilir, hatta sizde olmayan bir garanti yazabilir.</p>
<h2>2. Metin hangi sınırlara uymalı?</h2>
<p>Arama reklamlarında standart tür duyarlı arama ağı reklamıdır. Siz parçaları yazarsınız, Google bunları birleştirir.</p>
<div class="table-wrap"><table><thead><tr><th>Parça</th><th>En az</th><th>En fazla</th><th>Karakter sınırı</th></tr></thead><tbody>
<tr><td>Başlık</td><td>3</td><td>15</td><td>30</td></tr>
<tr><td>Açıklama</td><td>2</td><td>4</td><td>90</td></tr>
<tr><td>Yol alanı (adresin devamı)</td><td>Zorunlu değil</td><td>2</td><td>15</td></tr>
</tbody></table></div>
<h3>2.1. Parçalar neden tek başına anlamlı olmalı?</h3>
<p>Google bir reklamda en fazla üç başlık gösterir; ikinci ve üçüncü başlığın çıkması garanti değildir. Parçalar herhangi bir sırada gelebilir. Bu yüzden "Üstelik ücretsiz" gibi önceki cümleye bağlı bir başlık yazdırmayın.</p>
<h3>2.2. Sabitleme gerekir mi?</h3>
<p>Google, çoğu reklamveren için sabitlemeyi önermiyor. Her reklamda mutlaka çıkması gereken bir metin varsa Başlık 1, Başlık 2 ya da Açıklama 1 konumuna sabitlenir. Aynı konuma iki üç farklı metin sabitlemek, Google'a seçim alanı bırakır.</p>
<h2>3. Adım adım: bilgiden yayına</h2>
<h3>3.1. Önce bilgi notunu hazırlayın</h3>
<p>Şu yedi satırı kendiniz doldurun. İyi sonucun çoğu buradan gelir.</p>
<ol>
<li>Hizmet ya da ürün, tek cümle</li>
<li>Hizmet verdiğiniz bölge</li>
<li>Çalışma saatleri</li>
<li>Fiyat ya da fiyatın nasıl belirlendiği</li>
<li>Belgeleyebildiğiniz farkınız (yetki belgesi, garanti süresi, kuruluş yılı)</li>
<li>Müşteriden istediğiniz hareket: telefon, WhatsApp, form</li>
<li>Yazılmasını istemediğiniz ifadeler</li>
</ol>
<h3>3.2. Bu istemi kopyalayın</h3>
<p>İstem, yapay zekâya yazdığınız talimattır. Köşeli parantezleri doldurup ChatGPT, Gemini ya da Claude'a yapıştırabilirsiniz:</p>
<blockquote><p>Google Ads duyarlı arama ağı reklamı için Türkçe metin yaz.<br>
Hizmet: [hizmet]. Bölge: [bölge]. Çalışma saatleri: [saat]. Fiyat bilgisi: [fiyat ya da "yazma"]. Belgeli farkımız: [bilgi]. İstenen hareket: [telefon / WhatsApp / form]. Hedef aramalar: [3-5 arama].<br>
Kurallar: 15 başlık yaz, her biri boşluk dahil en fazla 30 karakter olsun. 4 açıklama yaz, her biri en fazla 90 karakter olsun. Her satır tek başına anlamlı olsun. Aynı mesajı tekrarlama. Yalnız sana verdiğim bilgileri kullan; bilgi eksikse uydurma, bana sor. "En iyi", "1 numara", "garantili sonuç" yazma. Tümü büyük harfli kelime, emoji, art arda ünlem ve telefon numarası kullanma.<br>
Başlıkları dört gruba ayır: hizmet ve bölge, fark, güven, hareket çağrısı. Tablo ver; yanına karakter sayısını yaz.</p></blockquote>
<h3>3.3. Taslağı daraltın</h3>
<p>İlk çıktı genellikle birbirine benzer. Şu iki ek soru işi hızlandırır:</p>
<ul>
<li>"Hangi başlıklar aynı şeyi söylüyor? Onları çıkar, yerlerine verdiğim bilgilerden farklı bir konu yaz."</li>
<li>"Bu başlıklardan hangisi verdiğim bilgiyle kanıtlanamıyor?"</li>
</ul>
<h3>3.4. Zayıf ve güçlü başlık örneği</h3>
<div class="table-wrap"><table><thead><tr><th>Zayıf</th><th>Neden?</th><th>Daha iyisi</th></tr></thead><tbody>
<tr><td>Kaliteli ve Güvenilir Hizmet</td><td>Her işletme yazabilir</td><td>Aydın Klima Servisi</td></tr>
<tr><td>Türkiye'nin 1 Numarası</td><td>İspatı gerekir</td><td>Yetki Belgeli Klima Servisi</td></tr>
<tr><td>HEMEN ARA!!!</td><td>Büyük harf ve tekrar kuralına takılır</td><td>Servis İçin Bugün Arayın</td></tr>
<tr><td>En Ucuz Fiyatlar Bizde</td><td>İspatı zor, fiyatı söylemiyor</td><td>Fiyatı Telefonda Öğrenin</td></tr>
</tbody></table></div>
<p>Sağ sütundaki her başlık 30 karakterin altındadır. Yetki belgesi örneğini yalnız belgeniz varsa kullanın.</p>
<h2>4. Yayınlamadan önce kontrol listesi</h2>
<ol>
<li><strong>Karakter:</strong> Sayıyı araca bırakmayın; Google Ads ekranı sınırı aşan metni gösterir.</li>
<li><strong>Doğruluk:</strong> Fiyat, saat, bölge, garanti ve belge bilgisini tek tek okuyun.</li>
<li><strong>Sayfada karşılığı var mı?</strong> Reklamdaki teklif açılış sayfasında da bulunmalı. Google, hedefte bulunmayan teklifleri yanlış beyan politikasına aykırı sayıyor.</li>
<li><strong>Tekrar:</strong> İki başlık yan yana gelince aynı şeyi söylüyor mu?</li>
<li><strong>Dil:</strong> Yüksek sesle okuyun. Müşterinize böyle konuşmuyorsanız değiştirin.</li>
<li><strong>Rakip adı:</strong> Metinde başka bir marka geçiyorsa çıkarın.</li>
</ol>
<h2>5. Google'ın metin kuralları</h2>
<div class="table-wrap"><table><thead><tr><th>Konu</th><th>Google ne diyor?</th></tr></thead><tbody>
<tr><td>Büyük harf</td><td>Dikkat çekmek için aşırı büyük harf kullanılamaz. Kısaltma, marka ve kupon kodu ayrıca incelenebilir.</td></tr>
<tr><td>Noktalama ve simge</td><td>Art arda noktalama ("çiçekler!!"), standart dışı simge ve emoji uygun değil.</td></tr>
<tr><td>Tekrar</td><td>Aynı kelimenin gereksiz tekrarı uygun değil.</td></tr>
<tr><td>Telefon numarası</td><td>Reklam metnine yazılmaz; bunun için <a href="/blog/reklam-uzantilari-assets-rehberi.html">telefon öğesi</a> kullanılır.</td></tr>
<tr><td>Ticari marka</td><td>Marka sahibi şikâyet ederse Google inceler ve kullanımı kısıtlayabilir.</td></tr>
</tbody></table></div>
<p>Google, bütün reklam içeriklerinin nasıl oluşturulduğuna bakılmaksızın aynı politikaya tabi olduğunu yazıyor. Yapay zekâ ile üretilen öğeleri yayından önce incelemek de reklamverenin işi. Reklamınız reddedildiyse <a href="/blog/google-ads-reklam-onaylanmadi.html">onaylanmayan reklam rehberine</a> bakın.</p>
<h2>6. Türkiye'de reklam veren neyi ispatlamak zorunda?</h2>
<p>Bu bölüm genel bilgidir, hukuki görüş değildir. Kaynak, Ticari Reklam ve Haksız Ticari Uygulamalar Yönetmeliği'dir.</p>
<ul>
<li><strong>İspat yükü (madde 9):</strong> Reklam verenler, reklamlarındaki iddiaların doğruluğunu ispatla yükümlüdür.</li>
<li><strong>"1 numara" iddiası:</strong> Reklam Kurulu, Mayıs 2026 toplantısında "Türkiye'nin 1 Numaralı Banyo Kesesi Markası" ifadesini ispatlanamadığı için mevzuata aykırı buldu.</li>
<li><strong>İndirim (madde 14):</strong> İndirimden önceki fiyat, başlangıç ve bitiş tarihi, miktar sınırlıysa miktar açıkça yazılır. Mallarda önceki fiyat, indirimin başlangıcından önceki 10 gün içindeki en düşük fiyattır. Hizmetlerde bir önceki fiyat esas alınır.</li>
<li><strong>Yapay zekâ (madde 18):</strong> 1 Ağustos 2026'da yürürlüğe giren değişiklik, tüketicinin ekonomik davranışını önemli ölçüde etkileyecek şekilde yapay zekâ kullanılmasının açıkça belirtilmesini istiyor. Yapay zekâyla taslağı çıkarılmış sıradan bir arama reklamının bu kapsama girip girmediği metinden net anlaşılmıyor. Emin olmak için avukatınıza sorun.</li>
</ul>
<h2>7. Google Ads'in kendi metin üretimi</h2>
<h3>7.1. Metin özelleştirme</h3>
<p>Google Ads, sitenizden, mevcut reklamlarınızdan ve anahtar kelimelerinizden yeni başlık ve açıklama üretebilir. Özelliğin adı "metin özelleştirme"; <a href="/blog/google-ads-ai-max-nedir.html">AI Max</a> ile çalışır ve AI Max açılınca varsayılan olarak açık gelir. Yardım sayfasına göre Google Ads'deki bütün dilleri destekler.</p>
<p>Kapatmak için: Kampanyalar &gt; Ayarlar &gt; ilgili kampanya &gt; AI Max &gt; "Öğe optimizasyonu" bölümü. Metin özelleştirmeyi kapatınca nihai URL genişletmesi de kapanır.</p>
<h3>7.2. Metin kuralları</h3>
<p>Beta aşamasındaki "metin kuralları" ile Google'ın yazdığı metne sınır koyabilirsiniz: kampanya başına 25 hariç tutulan terim ve 40 mesaj kısıtlaması. "Ucuz" kelimesini yasaklamak ya da belli bir üslubu istememek buna örnektir. Beta olduğu için hesabınızda görünmeyebilir.</p>
<h3>7.3. Reklam gücü puanı ne kadar önemli?</h3>
<p>Reklam gücü, metninizin çeşitliliği hakkında geri bildirimdir. Google, bu puanın reklam sıralaması, kalite puanı ya da açık artırma hesabında kullanılmadığını yazıyor. Puanı "Mükemmel" yapmak için gerçek olmayan bir başlık eklemeyin.</p>
<h2>8. Yapay zekâya hangi bilgiyi vermemelisiniz?</h2>
<p>Müşteri adı, telefon numarası, hesap şifresi ve gizli fiyat anlaşmalarını yazmayın; reklam metni için bunlara gerek yok. Sohbetlerin model eğitiminde kullanılmasını sınırlayan ayarlar şunlar:</p>
<ul>
<li><strong>ChatGPT:</strong> Settings &gt; Data controls &gt; "Improve the model for everyone". Kişisel planlarda varsayılan olarak açıktır.</li>
<li><strong>Claude:</strong> Settings &gt; Privacy &gt; "Help Improve our AI models".</li>
<li><strong>Gemini:</strong> "Gemini Geçmişi" ayarı. Google, inceleme uzmanlarının görmesini istemediğiniz gizli bilgileri girmemenizi söylüyor.</li>
</ul>
<h2>9. Metin yayında: sonuca nasıl bakılır?</h2>
<ul>
<li>Tek başına tıklama oranına bakmayın. Çok tıklanan ama telefon getirmeyen başlık bütçe harcar; önce <a href="/blog/donusum-takibi-kurmadan-reklam.html">dönüşüm takibini</a> kurun.</li>
<li>Bir reklam grubunda en fazla 3 etkin duyarlı arama ağı reklamı olabilir. Google en az 2 tane öneriyor; ikisine farklı mesaj verin.</li>
<li><a href="/blog/arama-terimleri-raporu-nasil-okunur.html">Arama terimleri raporundaki</a> gerçek ifadeleri bir sonraki isteme ekleyin. Müşterinin kelimesi, yapay zekânın tahmininden değerlidir.</li>
</ul>
<p>Hangi aracı seçeceğinizi bilmiyorsanız <a href="/blog/chatgpt-gemini-claude-karsilastirma.html">ChatGPT, Gemini ve Claude karşılaştırmasına</a>, metnin temel ilkeleri için <a href="/blog/reklam-metni-yazarken-7-altin-kural.html">reklam metninde 7 kurala</a> bakın.</p>`,
  faq: [
    ["Yapay zekâ ile yazılan reklam metni Google Ads'te yasak mı?", "Hayır. Google, reklam içeriklerinin nasıl oluşturulduğuna bakılmaksızın aynı politikalara tabi olduğunu yazıyor. Metnin doğru olması, yanıltmaması ve yazım kurallarına uyması gerekir."],
    ["Google Ads başlığı en fazla kaç karakter olur?", "Duyarlı arama ağı reklamında her başlık en fazla 30, her açıklama en fazla 90 karakterdir. En fazla 15 başlık ve 4 açıklama yazabilirsiniz."],
    ["Reklam metni için hangi yapay zekâ daha iyi?", "Bu iş için araçları ölçen bir test yapmadık, bu yüzden bir kazanan göstermiyoruz. Verdiğiniz bilgi ve son kontrol, seçtiğiniz araçtan daha belirleyicidir."],
    ["Google'ın kendi kendine metin yazmasını kapatabilir miyim?", "Evet. Kampanyanın AI Max ayarlarındaki öğe optimizasyonu bölümünden metin özelleştirmeyi kapatabilirsiniz. Bu durumda nihai URL genişletmesi de kapanır."],
  ],
  kaynak: [
    ["Google Ads Yardım: duyarlı arama ağı reklamları", "https://support.google.com/google-ads/answer/7684791?hl=tr"],
    ["Google Ads Yardım: reklam gücü", "https://support.google.com/google-ads/answer/9921843?hl=tr"],
    ["Google Ads Yardım: hesap sınırları", "https://support.google.com/google-ads/answer/6372658?hl=tr"],
    ["Google Ads Yardım: metin özelleştirme", "https://support.google.com/google-ads/answer/11259373?hl=tr"],
    ["Google Ads Yardım: AI Max ayarları", "https://support.google.com/google-ads/answer/15909989?hl=tr"],
    ["Google Ads Yardım: metin kuralları (beta)", "https://support.google.com/google-ads/answer/16489313?hl=tr"],
    ["Google Ads Yardım: üretken yapay zekâ öğeleri ve reklamverenin sorumluluğu", "https://support.google.com/google-ads/answer/14150986?hl=tr"],
    ["Google reklam politikası: büyük harf kullanımı", "https://support.google.com/adspolicy/answer/14848295?hl=tr"],
    ["Google reklam politikası: noktalama işaretleri ve simgeler", "https://support.google.com/adspolicy/answer/14847994?hl=tr"],
    ["Google reklam politikası: tekrar", "https://support.google.com/adspolicy/answer/14848296?hl=tr"],
    ["Google reklam politikası: reklam metninde telefon numarası", "https://support.google.com/adspolicy/answer/14848200?hl=tr"],
    ["Google reklam politikası: yanlış beyan", "https://support.google.com/adspolicy/answer/6020955?hl=tr"],
    ["Google reklam politikası: ticari markalar", "https://support.google.com/adspolicy/answer/6118?hl=tr"],
    ["Ticari Reklam ve Haksız Ticari Uygulamalar Yönetmeliği", "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=20435&MevzuatTur=7&MevzuatTertip=5"],
    ["Resmî Gazete, 1 Temmuz 2026: yönetmelik değişikliği", "https://resmigazete.gov.tr/eskiler/2026/07/20260701-9.htm"],
    ["Reklam Kurulu 369 sayılı toplantı bülteni (Mayıs 2026)", "https://ticaret.gov.tr/data/5d1c9edd13b87615344cd4c8/_369_Reklam_Kurulu_Basin_Bulteni.pdf"],
    ["OpenAI Yardım: ChatGPT veri ayarları", "https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt"],
    ["Claude Gizlilik Merkezi: model iyileştirme ayarı", "https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings"],
    ["Gemini Yardım: gizlilik", "https://support.google.com/gemini/answer/13594961?hl=tr"],
  ],
  cta: { h2: "Reklam metinlerinize birlikte bakalım", p: "Reklamınız gösteriliyor ama telefon gelmiyorsa sorun metinde, kelimede ya da sayfada olabilir. Yazın, önce hangisi olduğunu bulalım." },
};
