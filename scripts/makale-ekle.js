/**
 * Elle yazılmış makaleleri siteye ekler.
 * Kullanım: node scripts/makale-ekle.js scripts/makaleler/<dosya>.js
 * Dosya bir makale dizisi dışa aktarır. Alanlar lib/article.js ile aynıdır; ek olarak:
 *   kisa (kısa yanıt metni), yan [[etiket, adres]], html (bölümler),
 *   faq [[soru, yanıt]], kaynak [[ad, adres]]
 */
const path = require("path");
const { applyToSite } = require("../lib/article.js");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const WA = "https://wa.me/905468445576?text=Merhaba%2C%20Google%20Ads%20hesab%C4%B1m%20i%C3%A7in%20bilgi%20almak%20istiyorum.";

function govde(a) {
  const yan = `<aside class="yan" aria-label="İlgili sayfalar"><p class="baslik">İlgili sayfalar</p><ul>${a.yan.map(([l, h]) => `<li><a href="${h}">${esc(l)}</a></li>`).join("")}</ul><p class="baslik">Hesabınıza bakalım</p><p>Reklamınızdaki sorunu birlikte bulalım.</p><p><a class="btn btn-primary btn-block" href="${WA}">WhatsApp'tan yazın</a></p></aside>`;
  const meta = `<p class="article-meta">Hazırlayan: Sponsorlu Reklam ekibi · Güncelleme: ${esc(a.dateDisp)} · ${a.readMin} dk okuma</p>`;
  const kisa = `<div class="kisa"><strong class="b">Kısa yanıt</strong><p>${a.kisa}</p></div>`;
  const sss = `<h2>Sık sorulan sorular</h2>\n<div class="sss">${a.faq.map(([q, c]) => `<details><summary>${esc(q)}</summary><p>${esc(c)}</p></details>`).join("")}</div>`;
  const kaynak = `<div class="kaynak"><p><strong>Kaynaklar</strong> (erişim: ${esc(a.dateDisp)})</p><ul>${a.kaynak.map(([l, h]) => `<li><a href="${h}" rel="noopener nofollow">${esc(l)}</a></li>`).join("")}</ul></div>`;
  return [yan, meta, kisa, a.html.trim(), sss, kaynak].join("\n");
}

const list = require(path.resolve(process.argv[2]));
for (const a of list) {
  a.body = govde(a);
  a.metaHtml = " ";
  console.log("eklendi:", applyToSite(a));
}
