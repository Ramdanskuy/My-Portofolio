/* Pilihan bahasa. Teks Inggris ditulis di atribut data-en pada elemennya di index.html. */
(() => {
  let lang = 'id';
  try { lang = localStorage.getItem('lang') === 'en' ? 'en' : 'id'; } catch {}
  document.documentElement.lang = lang;
  if (lang === 'en') document.querySelectorAll('[data-en]').forEach((el) => { el.textContent = el.dataset.en; });
  document.querySelectorAll('[data-lang]').forEach((b) => {
    b.setAttribute('aria-pressed', b.dataset.lang === lang);
    b.addEventListener('click', () => {
      if (b.dataset.lang === lang) return;
      try { localStorage.setItem('lang', b.dataset.lang); } catch {}
      location.reload(); // animasi huruf dibangun ulang dari teks yang baru
    });
  });
})();
