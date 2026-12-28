// Sponsorlu Reklam — menü ve soru-cevap (Cloudflare .js dosyalarını uzun önbelleğe alır: değişince dosya adını değiştirin)
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', function () {
      toggle.setAttribute('aria-expanded', String(nav.classList.toggle('is-open')));
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); toggle.focus(); }
    });
  }
  document.querySelectorAll('.faq-q').forEach(function (btn) {
    btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('click', function () {
      var open = btn.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
      if (btn.nextElementSibling) btn.nextElementSibling.classList.toggle('open', open);
    });
  });
  var path = window.location.pathname.replace(/index\.html$/, '');
  document.querySelectorAll('.nav a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === path || (href === '/blog.html' && path.indexOf('/blog/') === 0)) { a.classList.add('active'); a.setAttribute('aria-current', 'page'); }
  });
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
