module.exports = {
  slug: "yapay-zeka-ile-negatif-kelime-bulma",
  tag: "Yapay zekâ", section: "Yapay zekâ", crumb: "Yapay zekâ ile negatif kelime",
  title: "Yapay Zekâ ile Negatif Kelime Bulma: Hazır İstemler",
  h1: "Yapay zekâ ile arama terimlerinden negatif kelime nasıl bulunur?",
  desc: "Google Ads arama terimleri raporunu ChatGPT, Claude ya da Gemini ile inceleyip negatif kelime adaylarını bulun: hazır istemler, kontrol listesi, sınırlar.",
  ogDesc: "Arama terimleri raporunu yapay zekâya okutup negatif kelime adaylarını bulma: hazır istemler, Türkçe ek sorunu ve yükleme öncesi kontrol listesi.",
  readMin: 8, date: "2027-01-01", dateDisp: "1 Ocak 2027",
  lead: "Yüzlerce satırlık arama terimleri raporunu tek tek okumak yorucudur. Yapay zekâ satırları gruplar ve aday çıkarır; neyin engelleneceğine siz karar verirsiniz. İstemler ve kontrol adımları bu sayfada.",
  kisa: "Google Ads'ten arama terimleri raporunu indirin, kişisel bilgi içeren satırları silin ve yapay zekâya hizmetlerinizi, bölgenizi ve sunmadıklarınızı yazarak raporu verin. Ondan hazır liste değil, gerekçeli aday listesi isteyin. Her adayı \"Bunu arayan biri müşterim olabilir mi?\" sorusuyla kontrol edin. Rapordan eklenen negatifler varsayılan olarak tam eşleme olur; daha geniş engellemek istiyorsanız eşleme türünü kendiniz değiştirin.",
  yan: [["Google Ads yönetimi", "/hizmetler/google-ads.html"], ["Negatif kelime listesi hazırlama", "/blog/negatif-anahtar-kelime-listesi.html"], ["Arama terimleri raporu okuma", "/blog/arama-terimleri-raporu-nasil-okunur.html"], ["Yapay zekâ ile reklam metni", "/blog/yapay-zeka-ile-reklam-metni-yazma.html"]],
  html: `
<p><strong>Açık not:</strong> Bu rehberdeki kurallar ve sınırlar Google Ads, OpenAI, Anthropic ve Gemini yardım sayfalarına dayanır; hepsi 1 Ocak 2027'de okundu. Araçların bu işteki doğruluğunu ölçen bir test yapmadık. Örnek aramaları anlatmak için biz yazdık; gerçek bir hesaptan alınmadı.</p>
<p>Negatif kelimenin ne olduğunu ve sektör örneklerini arıyorsanız önce <a href="/blog/negatif-anahtar-kelime-listesi.html">negatif anahtar kelime listesi rehberini</a> okuyun. Bu sayfa yalnız raporu yapay zekâ ile inceleme işini anlatır.</p>
<h2>1. Yapay zekâ bu işte neyi yapar, neyi yapamaz?</h2>
<div class="table-wrap"><table><thead><tr><th>Yapay zekâya bırakabilirsiniz</th><th>Sizde kalmalı</th></tr></thead><tbody>
<tr><td>Benzer aramaları gruplamak</td><td>Hangi grubun müşteri getirdiğini bilmek</td></tr>
<tr><td>Sık geçen alakasız kelimeleri bulmak</td><td>Kelimenin iyi aramaları da kapatıp kapatmayacağına karar vermek</td></tr>
<tr><td>Bir kelimenin ekli biçimlerini sıralamak</td><td>Gerçekten aranan biçimleri seçmek</td></tr>
<tr><td>Her aday için gerekçe yazmak</td><td>Harcama ve dönüşüm toplamını raporda doğrulamak</td></tr>
</tbody></table></div>
<p>Araç, hangi aramanın telefonla satışa döndüğünü bilmez. Dönüşüm takibiniz yoksa siz de göremezsiniz; önce <a href="/blog/donusum-takibi-kurmadan-reklam.html">dönüşüm takibini</a> kurun.</p>
<h2>2. Raporu hazırlayın</h2>
<h3>2.1. Raporu indirin</h3>
<ol>
<li>Google Ads'te Kampanyalar &gt; Analizler ve raporlar &gt; Arama terimleri sayfasını açın.</li>
<li>Tarih aralığını seçin. Az tıklama alan hesapta bir hafta yetmeyebilir; daha uzun bir dönem alın.</li>
<li>Tabloda arama terimi, kampanya, reklam grubu, tıklama, maliyet ve dönüşüm sütunları kalsın.</li>
<li>İndir düğmesiyle dosyayı kaydedin.</li>
</ol>
<p>Rapor bütün aramaları göstermez. Google, yeterli sorgu etkinliği olmayan bazı terimleri gizlilik nedeniyle rapordan çıkarıyor. Yapay zekâ da yalnız gördüğünüz kısmı inceler.</p>
<h3>2.2. Kişisel bilgileri silin</h3>
<p>İnsanlar arama kutusuna ad, telefon ya da adres yazabilir. Dosyayı yüklemeden önce bu satırları silin. Müşteri kimliği, hesap adı ve şifre gibi bilgilere bu iş için gerek yok.</p>
<h3>2.3. Ücretsiz planda dosya yüklenir mi?</h3>
<div class="table-wrap"><table><thead><tr><th>Araç</th><th>Yardım sayfasında yazan</th></tr></thead><tbody>
<tr><td>ChatGPT</td><td>Ücretsiz kullanıcı günde 3 dosya yükleyebilir. CSV ve XLSX desteklenir.</td></tr>
<tr><td>Claude</td><td>CSV yüklenebilir. XLSX için kod yürütme ve dosya oluşturma ayarının açık olması gerekir. Ücretsiz plana özel günlük sayıyı doğrulayamadık.</td></tr>
<tr><td>Gemini</td><td>Oturum açınca e-tablo eklenebilir; istem başına en fazla 10 dosya.</td></tr>
</tbody></table></div>
<p>Dosya yükleyemiyorsanız en çok harcayan satırları kopyalayıp sohbete yapıştırmanız da yeterli olur.</p>
<h2>3. Hazır istemler</h2>
<h3>3.1. Aday listesi istemi</h3>
<p>Köşeli parantezleri doldurun ve raporla birlikte gönderin:</p>
<blockquote><p>Ekteki dosya Google Ads arama terimleri raporumdur.<br>
İşletmem: [iş]. Sunduğum hizmetler: [liste]. Sunmadıklarım: [liste]. Hizmet bölgem: [bölge]. Ücretsiz sunduğum bir şey: [örnek: keşif / yok].<br>
Görev: Müşterim olma ihtimali düşük aramaları bul ve nedenine göre grupla: iş arayan, kendin yap, ücretsiz arayan, sunmadığım hizmet, bölge dışı, diğer.<br>
Tablo ver: negatif kelime adayı, raporda geçtiği aramalar, toplam maliyet, toplam dönüşüm, neden, bu kelimenin yanlışlıkla engelleyebileceği iyi aramalar.<br>
Kurallar: Yalnız raporda geçen kelimeleri yaz. Dönüşüm getiren aramayı aday yapma; ayrı listede göster. Emin olmadığını "kararsız" diye işaretle ve bana sor.</p></blockquote>
<h3>3.2. Ters kontrol istemi</h3>
<p>İlk listeden sonra aynı sohbette şunu sorun:</p>
<blockquote><p>Şimdi listendeki her adayı çürütmeye çalış. Bu kelimeyi arayıp yine de müşterim olabilecek birinin yazacağı üç arama örneği ver. Örnek bulabildiğin adayları "riskli" diye işaretle. Anahtar kelimelerim şunlar: [liste]. Bir aday bunlardan birini engelliyorsa ayrıca söyle.</p></blockquote>
<h3>3.3. Türkçe ekler istemi</h3>
<p>Google Ads'te negatif kelimeler yakın varyasyonlarla eşleşmez. Yardım sayfasındaki örneğe göre "çiçekler" negatifi, "kırmızı çiçek" aramasını engellemez. Eş anlamlıları, tekil ve çoğul biçimleri ayrıca eklemeniz gerekir. Türkçede ek çok olduğu için bu kural daha da önemlidir:</p>
<blockquote><p>Onayladığım negatifler: [liste]. Her biri için raporda geçen ekli biçimleri yaz. Raporda geçmeyen ama sık aranabilecek en fazla üç biçimi ayrı sütunda öner. Büyük harfli biçim ve yazım hatası ekleme.</p></blockquote>
<p>Son cümlenin nedeni şu: Google, büyük küçük harf farkını ve yazım hatalarını negatiflerde kendisi hesaba katıyor. "Ucretsiz" gibi Türkçe harfsiz yazımların bu kapsama girip girmediğini yardım sayfasından doğrulayamadık; raporda görürseniz ayrıca ekleyin.</p>
<h2>4. Adayları nasıl kontrol edersiniz?</h2>
<p>Aşağıdaki örnekte işletme, ücretsiz keşif yapan bir klima servisidir.</p>
<div class="table-wrap"><table><thead><tr><th>Aday</th><th>İlk bakışta</th><th>Karar</th></tr></thead><tbody>
<tr><td>iş ilanı</td><td>İş arayan kişi</td><td>Ekle; "iş ilanları" biçimini de düşün</td></tr>
<tr><td>ücretsiz</td><td>Para ödemek istemeyen kişi</td><td>Tek başına ekleme; "ücretsiz keşif" aramasını kapatır</td></tr>
<tr><td>nasıl yapılır</td><td>Kendisi yapmak isteyen kişi</td><td>Sıralı eşlemeyle ekle</td></tr>
<tr><td>fiyat</td><td>Yalnız fiyat soran kişi</td><td>Ekleme; satın almaya yakın olabilir</td></tr>
<tr><td>kombi</td><td>Sunulmayan hizmet</td><td>Kombi hizmeti yoksa ekle</td></tr>
</tbody></table></div>
<ol>
<li>Araçtaki maliyet toplamını raporda o kelimeyi süzerek doğrulayın. Yapay zekâ toplama hatası yapabilir.</li>
<li>Adayın raporda gerçekten geçtiğine bakın.</li>
<li>Dönüşüm getirmiş bir aramayı kapatmadığınızdan emin olun.</li>
<li>Az tıklama almış aramayı, yalnız dönüşüm getirmedi diye kapatmayın. Ölçü, aramanın işinizle ilgisidir.</li>
</ol>
<h2>5. Listeyi Google Ads'e ekleyin</h2>
<h3>5.1. Doğru eşleme türünü seçin</h3>
<div class="table-wrap"><table><thead><tr><th>Tür</th><th>Yazılışı</th><th>Ne zaman engeller?</th></tr></thead><tbody>
<tr><td>Geniş</td><td>iş ilanı</td><td>Kelimelerin hepsi aramada varsa, sırası farklı olsa da</td></tr>
<tr><td>Sıralı</td><td>"iş ilanı"</td><td>Kelimeler aynı sırada geçiyorsa; başka kelime eklenebilir</td></tr>
<tr><td>Tam</td><td>[iş ilanı]</td><td>Arama aynı kelimelerden, aynı sırada oluşuyorsa</td></tr>
</tbody></table></div>
<h3>5.2. Ekleme adımları</h3>
<ol>
<li>Arama terimleri sayfasında terimlerin kutularını işaretleyin ve "Negatif anahtar kelime olarak ekle"yi seçin.</li>
<li>Reklam grubu, kampanya ya da negatif anahtar kelime listesi düzeyini belirleyin.</li>
<li>Eşleme türünü kontrol edin. Bu yolla eklenen terim varsayılan olarak negatif tam eşleme olur, yani yalnız o aramayı kapatır.</li>
<li>Kaydedin.</li>
</ol>
<p>Ortak liste için yol: Araçlar &gt; Paylaşılan kitaplık &gt; Hariç tutma listeleri &gt; Negatif anahtar kelime listeleri. Her satıra bir kelime yazın; virgül, ünlem, yüzde ve eşittir işareti hata verir. Yapay zekânın koyduğu madde işaretlerini de silin.</p>
<h3>5.3. Sınırlar</h3>
<div class="table-wrap"><table><thead><tr><th>Yer</th><th>Üst sınır</th></tr></thead><tbody>
<tr><td>Hesap düzeyi</td><td>1.000 negatif kelime</td></tr>
<tr><td>Bir kampanya</td><td>10.000 negatif kelime</td></tr>
<tr><td>Bir ortak liste</td><td>5.000 negatif kelime</td></tr>
<tr><td>Hesaptaki ortak liste sayısı</td><td>20</td></tr>
</tbody></table></div>
<p>Küçük bir işletme bu sınırlara genellikle yaklaşmaz. Amaç uzun liste değil, doğru listedir.</p>
<h2>6. Performance Max ve AI Max kampanyalarında durum</h2>
<ul>
<li><strong>Performance Max:</strong> Negatif kelime kampanya ya da hesap düzeyinde eklenebilir; yalnız Arama Ağı ve Alışveriş gösterimlerinde geçerlidir. Arama terimleri sayfasındaki açılır menüde bu kampanyalar için ayrı bir görünüm vardır. Google, gereğinden fazla negatifin performansa zarar verebileceği uyarısını yapıyor.</li>
<li><strong>AI Max:</strong> Negatif kelimeler <a href="/blog/google-ads-ai-max-nedir.html">AI Max</a> açıkken de geçerlidir. Google, AI Max'i açtıktan sonra negatif eklemek için en az iki hafta beklemenizi öneriyor. Açıkça alakasız bir aramayı beklemeden kapatmak sizin kararınızdır.</li>
</ul>
<h2>7. Google Ads'in kendi yardımcısı bu işi yapar mı?</h2>
<p>Google Ads içindeki yapay zekâ yardımcısının adı Ask Advisor. Google, Mayıs 2026 duyurusunda aracın İngilizce hesaplarda beta olarak sunulduğunu yazdı. Türkçe hesaplara açıldığına ya da negatif kelime önerdiğine dair resmî bir açıklama bulamadık.</p>
<h2>8. Ekledikten sonra ne yapmalı?</h2>
<ul>
<li>Eklediğiniz tarihi, kelimeyi ve nedenini bir tabloya yazın. Bir kelimeyi geri almak istediğinizde işinize yarar.</li>
<li>Sonraki kontrolde gösterim ya da dönüşüm beklenmedik biçimde düştüyse son eklediğiniz negatiflere bakın.</li>
<li>Yeni bir hizmete başladıysanız eski negatifleri gözden geçirin.</li>
<li>İyi aramaları da not edin; <a href="/blog/yapay-zeka-ile-reklam-metni-yazma.html">reklam metni istemine</a> ekleyebilirsiniz.</li>
</ul>
<p>Alakasız arama ile sahte tıklama aynı şey değildir. Aramalar doğru ama aynı kişiler tekrar tekrar tıklıyorsa negatif kelime çözmez; <a href="/blog/sahte-tiklama-nasil-tespit-edilir.html">sahte tıklama tespiti</a> rehberine bakın.</p>`,
  faq: [
    ["ChatGPT'ye Google Ads raporumu yüklemek güvenli mi?", "Rapordaki kişisel bilgileri, hesap adını ve müşteri kimliğini silmeden yüklemeyin. Sohbetlerin model eğitiminde kullanılmasını araçların gizlilik ayarlarından sınırlayabilirsiniz."],
    ["Yapay zekânın verdiği negatif listeyi olduğu gibi ekleyebilir miyim?", "Hayır. Araç işinizi tam bilmez ve müşteri getiren bir aramayı kapatabilir. Her adayı raporda kontrol edin ve engelleyeceği iyi aramaları düşünün."],
    ["Negatif kelimenin çoğulunu ayrıca eklemem gerekir mi?", "Evet. Google'a göre negatif kelimeler yakın varyasyonlarla eşleşmez; tekil, çoğul ve eş anlamlı biçimler ayrıca eklenir. Büyük küçük harf ve yazım hataları için ayrıca ekleme gerekmez."],
    ["Rapordan eklediğim negatif neden benzer aramaları engellemiyor?", "Arama terimleri raporundan eklenen terim varsayılan olarak negatif tam eşleme olur ve yalnız o aramayı kapatır. Daha geniş engelleme için sıralı ya da geniş eşlemeyi seçin."],
  ],
  kaynak: [
    ["Google Ads Yardım: negatif anahtar kelimeler hakkında", "https://support.google.com/google-ads/answer/2453972?hl=tr"],
    ["Google Ads Yardım: arama terimleri raporu", "https://support.google.com/google-ads/answer/2472708?hl=tr"],
    ["Google Ads Yardım: rapordan negatif anahtar kelime ekleme", "https://support.google.com/google-ads/answer/7102466?hl=tr"],
    ["Google Ads Yardım: negatif listeler ve hesap düzeyi negatifler", "https://support.google.com/google-ads/answer/7102995?hl=tr"],
    ["Google Ads Yardım: hesap sınırları", "https://support.google.com/google-ads/answer/6372658?hl=tr"],
    ["Google Ads Yardım: Performance Max'te negatif kelimeler", "https://support.google.com/google-ads/answer/15726455?hl=tr"],
    ["Google Ads Yardım: Performance Max'te negatif kelime uyarısı (İngilizce)", "https://support.google.com/google-ads/answer/16668865?hl=en"],
    ["Google Ads Yardım: Performance Max arama terimleri", "https://support.google.com/google-ads/answer/16327396?hl=tr"],
    ["Google Ads Yardım: AI Max ve negatif kelimeler (İngilizce)", "https://support.google.com/google-ads/answer/15913066?hl=en"],
    ["Google Ads Yardım: AI Max raporları (İngilizce)", "https://support.google.com/google-ads/answer/16470459?hl=en"],
    ["Google: Ask Advisor duyurusu, 20 Mayıs 2026 (İngilizce)", "https://blog.google/products/ads-commerce/ask-advisor/"],
    ["OpenAI Yardım: ChatGPT'ye dosya yükleme", "https://help.openai.com/en/articles/8555545-uploading-files-audio-and-videos-to-chatgpt"],
    ["Claude Yardım: dosya yükleme", "https://support.claude.com/en/articles/8241126-upload-files-to-claude"],
    ["Claude Yardım: dosya oluşturma ve veri analizi", "https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude"],
    ["Gemini Yardım: dosya ekleme", "https://support.google.com/gemini/answer/14903178?hl=tr"],
  ],
  cta: { h2: "Arama terimlerinize birlikte bakalım", p: "Bütçenizin hangi aramalara gittiğini bilmiyorsanız yazın. Raporu birlikte açalım, önce hangi aramaların kapatılması gerektiğini bulalım." },
};
