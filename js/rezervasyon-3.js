// Rezervasyon formu. Takvim ve kayıt AntiClick sunucusunda tutulur (api/rezervasyon).
// Site CSP'si innerHTML'e izin vermez: öğeler DOM ile kurulur. Cloudflare .js dosyalarını uzun önbelleğe alır: değişince dosya adını değiştirin.
(function () {
  var form = document.getElementById('rezForm');
  if (!form) return;
  var api = location.hostname === 'localhost' ? 'http://localhost:3100/api/rezervasyon' : form.getAttribute('data-api');
  var $ = function (id) { return document.getElementById(id); };
  var seciliGun = '';
  var takvimHatasi = false;
  var TEL = '0546 844 55 76';

  function secili(ad) {
    var e = form.querySelector('input[name="' + ad + '"]:checked');
    return e ? e.value : '';
  }
  function yaz(gun, secenek) {
    secenek.timeZone = 'Europe/Istanbul';
    return new Intl.DateTimeFormat('tr-TR', secenek).format(new Date(gun + 'T12:00:00+03:00'));
  }
  function ekle(ust, etiket, sinif, metin) {
    var e = document.createElement(etiket);
    if (sinif) e.className = sinif;
    if (metin) e.textContent = metin;
    ust.appendChild(e);
    return e;
  }

  function takvimiKur(v) {
    var kutu = $('gunler');
    kutu.textContent = '';
    v.gunler.forEach(function (g) {
      var b = ekle(kutu, 'button');
      b.type = 'button';
      b.disabled = g.kalan < 1;
      b.setAttribute('aria-pressed', String(g.gun === seciliGun && g.kalan > 0));
      ekle(b, 'span', '', yaz(g.gun, { weekday: 'long' }));
      ekle(b, 'span', 'g', yaz(g.gun, { day: 'numeric', month: 'short' }));
      var y = ekle(b, 'span', 'y');
      y.setAttribute('aria-hidden', 'true');
      for (var i = 0; i < v.kapasite; i++) ekle(y, 'i', i < v.kapasite - g.kalan ? 'd' : '');
      ekle(b, 'span', 'k', g.kalan < 1 ? 'Dolu' : (v.kapasite - g.kalan) + ' dolu, ' + g.kalan + ' boş');
      b.addEventListener('click', function () {
        seciliGun = g.gun;
        kutu.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        $('gunDurum').textContent = 'Seçtiğiniz gün: ' + yaz(g.gun, { day: 'numeric', month: 'long', weekday: 'long' });
      });
    });
  }
  function takvimiGetir() {
    return fetch(api).then(function (r) { if (!r.ok) throw new Error(); return r.json(); }).then(function (v) {
      if (v.gunler.some(function (g) { return g.gun === seciliGun && g.kalan < 1; })) seciliGun = '';
      takvimiKur(v);
      if (!seciliGun) $('gunDurum').textContent = '';
    }).catch(function () {
      takvimHatasi = true;
      $('gunDurum').textContent = 'Takvim şu an açılamadı. Rezervasyon için bizi arayın: ' + TEL;
    });
  }

  form.querySelectorAll('input[name="sitevar"]').forEach(function (r) {
    r.addEventListener('change', function () {
      $('siteYok').hidden = r.value !== 'yok';
      $('siteVar').hidden = r.value !== 'var';
      if (r.value === 'var' && !$('gunler').children.length && takvimHatasi) takvimiGetir();
    });
  });
  var istenen = new URLSearchParams(location.search).get('paket');
  form.querySelectorAll('input[name="paket"]').forEach(function (r) { if (r.value === istenen) r.checked = true; });

  takvimiGetir(); // seçim beklenmeden yüklenir

  function hata(metin, odak) {
    $('rezHata').textContent = metin;
    if (odak) odak.focus();
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (secili('sitevar') !== 'var') return;
    hata('');
    if (!secili('paket')) return hata('Lütfen bir paket seçin.', form.querySelector('input[name="paket"]'));
    if (!seciliGun) return hata('Lütfen takvimden bir gün seçin.', $('gunler').querySelector('button:not(:disabled)'));
    if ($('rezAd').value.trim().length < 3) return hata('Lütfen adınızı ve soyadınızı yazın.', $('rezAd'));
    if ($('rezTel').value.replace(/\D/g, '').length < 10) return hata('Telefon numaranızı yazın. Örnek: 0532 123 45 67', $('rezTel'));
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test($('rezMail').value.trim())) return hata('E-posta adresinizi yazın.', $('rezMail'));
    if ($('rezSite').value.indexOf('.') < 1) return hata('Web sitenizin adresini yazın. Örnek: siteniz.com', $('rezSite'));
    if (!secili('odeme')) return hata('Lütfen ödeme şeklini seçin.', form.querySelector('input[name="odeme"]'));
    if (!$('rezOnay').checked) return hata('Devam etmek için bilgilendirme kutusunu işaretleyin.', $('rezOnay'));

    var dugme = $('rezGonder');
    dugme.disabled = true;
    dugme.textContent = 'Kaydediliyor…';
    var bitir = function () { dugme.disabled = false; dugme.textContent = 'Rezervasyonu tamamla'; };
    var eposta = $('rezMail').value.trim();
    fetch(api, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ gun: seciliGun, paket: secili('paket'), odeme: secili('odeme'), ad: $('rezAd').value, telefon: $('rezTel').value, eposta: eposta, site: $('rezSite').value, not: $('rezNot').value, onay: true })
    }).then(function (r) { return r.json(); }).then(function (v) {
      bitir();
      if (!v.ok) {
        hata(v.hata || 'Kayıt yapılamadı. Lütfen bizi arayın: ' + TEL);
        if (v.dolu) { seciliGun = ''; takvimiGetir(); }
        return;
      }
      $('rezTamamYazi').textContent = v.gun + ' için yeriniz ayrıldı. Saati netleştirmek için sizi arayacağız. Onayı ' + eposta + ' adresine gönderiyoruz.';
      form.hidden = true;
      $('rezTamam').hidden = false;
      $('rezTamam').focus();
      $('rezTamam').scrollIntoView({ block: 'center' });
    }).catch(function () {
      bitir();
      hata('Bağlantı kurulamadı. Yeniden deneyin ya da bizi arayın: ' + TEL);
    });
  });
})();
