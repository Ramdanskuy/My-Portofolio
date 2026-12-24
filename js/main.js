/* Animasi portofolio. Memakai GSAP (js/vendor). */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const t = (id, en) => (document.documentElement.lang === 'en' ? en : id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- Menu HP ---------- */
  const menu = $('#menu');
  const menuBtn = $('.menu-btn');
  const setMenu = (open) => {
    menu.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.textContent = open ? t('Tutup', 'Close') : 'Menu';
  };
  menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  menu.addEventListener('click', (e) => e.target.closest('a') && setMenu(false));
  addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));

  /* ---------- Penanda bagian aktif di menu ---------- */
  const spy = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      const link = $(`a[href="#${target.id}"]`, menu);
      if (link) link.classList.toggle('is-active', isIntersecting);
    });
  }, { rootMargin: '-50% 0px -50% 0px' });
  $$('main section[id]').forEach((s) => spy.observe(s));

  /* ---------- Ledakan komik ---------- */
  const pow = (x, y, word) => {
    const el = document.createElement('div');
    el.className = 'pow';
    el.setAttribute('aria-hidden', 'true');
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.innerHTML = '<svg><use href="#burst"/></svg><b></b>';
    $('b', el).textContent = word;
    document.body.append(el);
    if (calm || !window.gsap) return void setTimeout(() => el.remove(), 900);
    gsap.timeline({ onComplete: () => el.remove() })
      .from(el, { scale: 0, rotation: gsap.utils.random(-70, 70), duration: 0.35, ease: 'back.out(3)' })
      .to(el, { scale: 1.35, opacity: 0, duration: 0.25, ease: 'power2.in' }, '+=0.22');
  };
  const words = ['Klik!', 'Zap!', 'Bam!', 'Pow!'];
  let turn = 0;
  document.addEventListener('click', (e) => {
    const empty = e.target.closest('a[href="#"]');
    if (empty) e.preventDefault(); // tautan yang belum diisi
    if (e.detail === 0 && !empty) return; // klik dari keyboard
    if (e.target.closest('input, textarea, label')) return;
    const r = e.target.getBoundingClientRect();
    const x = e.detail ? e.clientX : r.left + r.width / 2;
    const y = e.detail ? e.clientY : r.top;
    pow(x, y, empty ? t('Segera!', 'Soon!') : words[turn++ % words.length]);
  });

  /* ---------- Form: buka aplikasi email dengan pesan terisi ---------- */
  const form = $('.letter');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const to = form.getAttribute('action');
    const subject = encodeURIComponent(t(`Pesan dari ${d.get('name')} lewat portofolio`, `Portfolio message from ${d.get('name')}`));
    const body = encodeURIComponent(`${d.get('message')}\n\n${d.get('name')}\n${d.get('email')}`);
    const open = () => {
      location.href = `${to}?subject=${subject}&body=${body}`;
      $('.form-note').textContent = t('Aplikasi email Anda akan terbuka. Silakan kirim pesan Anda dari sana.', 'Your email app will open. Please send your message from there.');
    };
    if (calm || !window.gsap) return open();
    gsap.timeline()
      .to('.plane', { x: -14, y: 8, duration: 0.2 })
      .to('.plane', { x: 420, y: -320, rotation: 18, scale: 1.8, duration: 0.7, ease: 'power2.in' })
      .add(open)
      .set('.plane', { x: 0, y: 0, rotation: 0, scale: 0 })
      .to('.plane', { scale: 1, duration: 0.4, ease: 'back.out(3)' }, '+=0.4');
  });

  /* Mulai dari sini semuanya gerakan. Tanpa GSAP, halaman tampil diam. */
  if (calm || !window.gsap) {
    $('.intro').remove();
    return;
  }
  gsap.registerPlugin(ScrollTrigger, Draggable);

  const split = (el) => {
    const text = el.textContent.trim();
    el.textContent = '';
    text.split(' ').forEach((w, i) => {
      if (i) el.append(' ');
      const word = document.createElement('span');
      word.className = 'word';
      [...w].forEach((c) => {
        const s = document.createElement('span');
        s.className = 'char';
        s.textContent = c;
        word.append(s);
      });
      el.append(word);
    });
    return $$('.char', el);
  };

  /* ---------- Pembuka + hero ---------- */
  const nameChars = $$('.hero-name [data-split]').flatMap(split);
  const intro = gsap.timeline({ defaults: { ease: 'back.out(1.8)' } });
  intro
    .to('.intro i', { yPercent: (i) => (i % 2 ? 105 : -105), duration: 0.7, stagger: 0.06, ease: 'power4.inOut' }, 0.1)
    .set('.intro', { display: 'none' })
    .from('.art-bg', { scale: 0, rotation: -25, duration: 0.6 }, 0.45)
    .from('.art-figure img', { yPercent: 105, duration: 0.8, ease: 'back.out(1.2)' }, 0.6)
    .from(nameChars, { scale: 3.2, opacity: 0, rotation: () => gsap.utils.random(-35, 35), duration: 0.42, stagger: 0.045, ease: 'power4.in' }, 0.5)
    .to('.hero-text', { keyframes: { x: [0, -9, 8, -5, 3, 0], y: [0, 5, -5, 3, -2, 0] }, duration: 0.35, ease: 'none' }, '>-0.02')
    .from('.bubble-hello', { scale: 0, rotation: -20, duration: 0.5 }, '<')
    .from('.art-burst', { scale: 0, rotation: 120, duration: 0.6 }, '<')
    .from('.caption', { xPercent: -30, opacity: 0, duration: 0.4, stagger: 0.1 }, '<0.1')
    .from('.hero-cta .btn', { y: 50, opacity: 0, duration: 0.45, stagger: 0.1, clearProps: 'transform,opacity' }, '<0.1')
    .from('.site-header > *', { y: -90, duration: 0.5, stagger: 0.08, clearProps: 'transform' }, '<');

  // gerakan diam: balon dan karakter "bernapas"
  gsap.to('.bubble-hello', { rotation: 3, y: -5, duration: 1.4, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 3 });
  gsap.to('.art-burst b', { scale: 1.16, duration: 0.6, repeat: -1, yoyo: true, ease: 'sine.inOut' });

  // huruf melompat saat disentuh kursor
  nameChars.forEach((c) => c.addEventListener('pointerenter', () => {
    if (intro.isActive() || gsap.isTweening(c)) return;
    gsap.timeline()
      .to(c, { yPercent: -16, rotation: gsap.utils.random(-14, 14), duration: 0.16, ease: 'power2.out' })
      .to(c, { yPercent: 0, rotation: 0, duration: 0.6, ease: 'bounce.out' });
  }));

  // sinar berhenti berputar saat tidak terlihat
  const rays = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('is-off', !e.isIntersecting)));
  $$('.rays').forEach((r) => rays.observe(r));

  // kedalaman mengikuti kursor
  if (mouse) {
    const layers = $$('.hero [data-depth]').map((el) => ({
      d: +el.dataset.depth,
      x: gsap.quickTo(el, 'x', { duration: 0.7, ease: 'power3' }),
      y: gsap.quickTo(el, 'y', { duration: 0.7, ease: 'power3' }),
    }));
    $('.hero').addEventListener('pointermove', (e) => {
      const nx = e.clientX / innerWidth - 0.5;
      const ny = e.clientY / innerHeight - 0.5;
      layers.forEach((l) => { l.x(nx * l.d * 1.6); l.y(Math.max(ny, -0.2) * l.d * 0.6); });
    });
    // tombol magnet
    $$('[data-magnet]').forEach((b) => {
      const x = gsap.quickTo(b, 'x', { duration: 0.35, ease: 'power3' });
      const y = gsap.quickTo(b, 'y', { duration: 0.35, ease: 'power3' });
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        x((e.clientX - r.left - r.width / 2) * 0.22);
        y((e.clientY - r.top - r.height / 2) * 0.3);
      });
      b.addEventListener('pointerleave', () => { x(0); y(0); });
    });
  }

  // hero menjauh saat digulir
  gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })
    .to('.hero-text', { yPercent: 28, ease: 'none' }, 0)
    .to('.art-panel', { rotation: -9, yPercent: 12, ease: 'none' }, 0);

  gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

  /* ---------- Pita: arah dan kecepatan mengikuti guliran ---------- */
  const track = $('.ribbon-track');
  const unit = track.firstElementChild;
  for (let i = 0; i < 5; i++) track.append(unit.cloneNode(true));
  const ribbon = gsap.to(track, { xPercent: -100 / 6, duration: 16, repeat: -1, ease: 'none' });
  ribbon.totalTime(16 * 100); // supaya bisa mundur
  ScrollTrigger.create({
    trigger: '.ribbon',
    start: 'top bottom',
    end: 'bottom top',
    onUpdate: (st) => {
      const v = gsap.utils.clamp(-7, 7, st.getVelocity() / 260);
      if (Math.abs(v) < 0.4) return;
      gsap.timeline({ overwrite: true })
        .to(ribbon, { timeScale: v, duration: 0.15, overwrite: true })
        .to(ribbon, { timeScale: Math.sign(v), duration: 1.1 });
    },
  });

  /* ---------- Judul tiap bagian ---------- */
  $$('[data-title]').forEach((t) => {
    const chars = split(t);
    gsap.timeline({ scrollTrigger: { trigger: t, start: 'top 84%' } })
      .fromTo(t, { '--wipe': 0 }, { '--wipe': 1, duration: 0.45, ease: 'power4.out' })
      .from(chars, { yPercent: 90, scale: 0, rotation: -30, duration: 0.45, stagger: 0.03, ease: 'back.out(2.4)' }, 0.15);
  });

  /* ---------- About: kata demi kata ditinta ---------- */
  const about = $('[data-ink]');
  const inked = about.textContent.trim().split(/\s+/).map((w) => {
    const s = document.createElement('span');
    s.textContent = w;
    return s;
  });
  about.replaceChildren(...inked.flatMap((s) => [s, ' ']));
  gsap.from(inked, {
    opacity: 0.35,
    stagger: 0.1,
    ease: 'none',
    scrollTrigger: { trigger: about, start: 'top 82%', end: 'bottom 62%', scrub: 0.4 },
  });

  gsap.from('.sticker', {
    y: -420, rotation: () => gsap.utils.random(-90, 90), opacity: 0,
    duration: 1.1, stagger: 0.16, ease: 'bounce.out',
    scrollTrigger: { trigger: '.stickers', start: 'top 75%' },
    onComplete: () => {
      $('.stickers').classList.add('can-drag');
      Draggable.create('.sticker', {
        bounds: '.about',
        onPress() { gsap.to(this.target, { scale: 1.12, duration: 0.2 }); },
        onRelease() { gsap.to(this.target, { scale: 1, rotation: gsap.utils.random(-12, 12), duration: 0.7, ease: 'elastic.out(1, .4)' }); },
      });
    },
  });

  gsap.from('.facts > div', {
    x: -60, opacity: 0, duration: 0.5, stagger: 0.12, ease: 'back.out(1.6)',
    scrollTrigger: { trigger: '.facts', start: 'top 85%' },
  });
  gsap.from('.focus li', {
    y: 120, rotation: (i) => [-8, 5, 9, -6][i], autoAlpha: 0, duration: 0.7, stagger: 0.12, ease: 'back.out(1.5)', clearProps: 'transform',
    scrollTrigger: { trigger: '.focus', start: 'top 85%' },
  });

  /* ---------- Skills ---------- */
  $$('.skill-row').forEach((row) => {
    gsap.timeline({ scrollTrigger: { trigger: row, start: 'top 84%' } })
      .from($('h3', row), { xPercent: -40, opacity: 0, duration: 0.45, ease: 'back.out(1.6)' })
      .from($$('li', row), { scale: 0, rotation: () => gsap.utils.random(-50, 50), duration: 0.5, stagger: 0.05, ease: 'back.out(2.2)', clearProps: 'transform' }, 0.1);
  });

  /* ---------- Education ---------- */
  gsap.timeline({ scrollTrigger: { trigger: '.strip', start: 'top 76%' } })
    .from('.panel-a', { xPercent: -130, duration: 0.7, ease: 'back.out(1.1)' })
    .from('.panel-b', { xPercent: 130, duration: 0.7, ease: 'back.out(1.1)' }, 0.12)
    .from('.panel-in > *', { y: 34, opacity: 0, duration: 0.4, stagger: 0.07, ease: 'back.out(2)' }, 0.45)
    .add(() => $$('[data-count]').forEach((el) => {
      const n = { v: +el.dataset.count - 24 };
      gsap.to(n, { v: +el.dataset.count, duration: 1.1, ease: 'power3.out', onUpdate: () => { el.textContent = Math.round(n.v); } });
    }), 0.45);

  // titik halftone yang membesar di dekat kursor
  const cv = $('.halftone');
  const cx = cv.getContext('2d');
  const p = { x: -999, y: -999, on: false };
  let W = 0, H = 0;
  const GAP = 24;
  const size = () => {
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  const paint = (time) => {
    const px = p.on ? p.x : W * (0.5 + 0.42 * Math.sin(time * 0.5));
    const py = p.on ? p.y : H * (0.5 + 0.36 * Math.cos(time * 0.37));
    cx.clearRect(0, 0, W, H);
    cx.fillStyle = '#7d1a31';
    cx.beginPath();
    for (let row = 0, y = 0; y < H + GAP; y += GAP * 0.87, row++) {
      for (let x = row % 2 ? GAP / 2 : 0; x < W + GAP; x += GAP) {
        const near = Math.max(0, 1 - Math.hypot(x - px, y - py) / 330);
        const r = 2.6 + 1.5 * Math.sin(x * 0.008 + y * 0.011 + time * 1.4) + near * near * 10;
        cx.moveTo(x + r, y);
        cx.arc(x, y, r, 0, 6.2832);
      }
    }
    cx.fill();
  };
  size();
  new ResizeObserver(size).observe(cv);
  $('.education').addEventListener('pointermove', (e) => {
    const r = cv.getBoundingClientRect();
    p.x = e.clientX - r.left; p.y = e.clientY - r.top; p.on = true;
  });
  $('.education').addEventListener('pointerleave', () => { p.on = false; });
  new IntersectionObserver(([e]) => {
    gsap.ticker.remove(paint);
    if (e.isIntersecting) gsap.ticker.add(paint);
  }).observe(cv);

  /* ---------- Projects ---------- */
  const cards = $$('.project');
  cards.forEach((card, i) => {
    const inner = $('.project-in', card);
    const chars = split($('h3', card));
    gsap.timeline({ scrollTrigger: { trigger: card, start: 'top 80%' } })
      .from(inner, { y: 150, rotation: i % 2 ? 6 : -6, autoAlpha: 0, duration: 0.8, ease: 'back.out(1.3)' })
      .from(chars, { scale: 0, yPercent: 60, rotation: 25, duration: 0.45, stagger: 0.035, ease: 'back.out(2.6)' }, 0.3)
      .from($$('.tags li', card), { scale: 0, duration: 0.35, stagger: 0.07, ease: 'back.out(3)' }, 0.45);
    gsap.fromTo($('.shot img', card), { yPercent: -4.5 }, {
      yPercent: 4.5, ease: 'none',
      scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
  // kartu pertama mundur saat kartu kedua menumpuk di atasnya
  gsap.matchMedia().add('(min-width: 900px) and (min-height: 760px)', () => {
    cards.slice(0, -1).forEach((card, i) => {
      gsap.to(card, {
        scale: 0.93, rotation: -3, ease: 'none',
        scrollTrigger: { trigger: cards[i + 1], start: 'top 85%', end: 'top 104px', scrub: true },
      });
    });
  });

  /* ---------- Sertifikat: kartu terbuka, lalu dicap ---------- */
  ScrollTrigger.batch('.cert', {
    start: 'top 88%',
    once: true,
    onEnter: (batch) => batch.forEach((c, i) => {
      gsap.timeline({ delay: i * 0.12 })
        .to(c, { autoAlpha: 1, rotationY: 0, y: 0, duration: 0.6, ease: 'back.out(1.5)', clearProps: 'transform' })
        .to($('.seal', c), { scale: 1, opacity: 1, rotation: 0, duration: 0.3, ease: 'power4.in' })
        .to(c, { keyframes: { x: [0, -6, 5, -3, 0] }, duration: 0.25, ease: 'none', clearProps: 'transform' });
    }),
  });
  gsap.set('.cert', { autoAlpha: 0, rotationY: -80, y: 60 });
  gsap.set('.cert .seal', { scale: 3, opacity: 0, rotation: -60 });

  /* ---------- Kontak dan footer ---------- */
  gsap.from('.contact-cta', {
    x: -70, opacity: 0, duration: 0.5, ease: 'back.out(1.6)',
    scrollTrigger: { trigger: '.contact-cta', start: 'top 88%' },
  });
  gsap.timeline({ scrollTrigger: { trigger: '.contact-card', start: 'top 82%' } })
    .from('.contact-card', { y: 160, rotation: 4, autoAlpha: 0, duration: 0.8, ease: 'back.out(1.3)' })
    .from('.contact-info h3, .contact-list li', { x: -50, opacity: 0, duration: 0.45, stagger: 0.09, ease: 'back.out(1.8)' }, 0.35)
    .from('.letter input, .letter textarea', { scaleX: 0, transformOrigin: 'left', duration: 0.5, stagger: 0.1, ease: 'power4.out', clearProps: 'transform' }, 0.4);
  gsap.timeline({ scrollTrigger: { trigger: '.site-footer', start: 'top 90%' } })
    .from('.footer-logo, .footer-nav a', { y: 40, opacity: 0, duration: 0.45, stagger: 0.07, ease: 'back.out(2)', clearProps: 'transform' })
    .from('.footer-social a', { scale: 0, rotation: 60, duration: 0.45, stagger: 0.09, ease: 'back.out(2.6)', clearProps: 'transform' }, 0.3)
    .from('.footer-bottom > *', { y: 20, opacity: 0, duration: 0.4, stagger: 0.1, clearProps: 'transform' }, 0.45);

  document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
