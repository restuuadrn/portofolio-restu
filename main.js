/* Navigasi, tema, animasi masuk, dan salin email. Tidak ada permintaan data ke server. */
(() => {
  'use strict';

  const select = (selector, root = document) => root.querySelector(selector);
  const nav = select('#nav');
  const menu = select('.menu-toggle');
  const theme = select('.theme-toggle');
  function refreshTheme() {
    const dark = document.documentElement.dataset.theme === 'dark';
    const label = dark ? 'Aktifkan tema terang' : 'Aktifkan tema gelap';
    theme.title = label;
    theme.setAttribute('aria-label', label);
    select('use', theme).setAttribute('href', dark ? '#sun' : '#moon');
    select('meta[name="theme-color"]').content = dark ? '#0b0c0e' : '#fafbf9';
  }
  refreshTheme();
  theme.addEventListener('click', () => {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('restu-theme', root.dataset.theme); } catch {}
    refreshTheme();
  });

  function showNav(open) {
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    select('use', menu).setAttribute('href', open ? '#close' : '#menu');
    nav.classList.toggle('open', open);
  }
  menu.addEventListener('click', event => {
    const open = !nav.classList.contains('open');
    showNav(open);
    if (open && event.detail === 0) select('a', nav).focus();
  });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target) && nav.classList.contains('open')) showNav(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      showNav(false);
      menu.focus();
    }
  });
  document.addEventListener('focusin', event => {
    if (!event.target.closest('.site-header') && nav.classList.contains('open')) showNav(false);
  });
  window.matchMedia('(max-width: 800px)').addEventListener('change', () => showNav(false));

  // Tautan navigasi mengikuti bagian yang sedang dibaca.
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const sections = links.map(link => select(link.hash));
  let pending = false;
  function updateNav() {
    pending = false;
    const nearBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
    let active = 0;
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= Math.max(110, innerHeight * .27)) active = index;
    });
    if (nearBottom) active = links.length - 1;
    links.forEach((link, index) => {
      if (active === index) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  function queueNav() {
    if (!pending) {
      pending = true;
      requestAnimationFrame(updateNav);
    }
  }
  ['scroll', 'resize', 'hashchange', 'load'].forEach(type =>
    window.addEventListener(type, queueNav, { passive: true }));

  updateNav();

  // Konten selalu terlihat, termasuk jika animasi dibatasi oleh pengunjung.
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const reveal = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.add('reveal');
        reveal.unobserve(target);
      }
    }, { threshold: 0.06 });
    document.querySelectorAll('.project, .about > div, .cert-list li, .contact').forEach(el => {
      if (el.getBoundingClientRect().top > innerHeight) reveal.observe(el);
    });
  }

  const copy = select('.copy-email');
  const status = select('.copy-status');
  const email = select('.email-link');
  let timeout;
  copy.addEventListener('click', async () => {
    clearTimeout(timeout);
    try {
      await navigator.clipboard.writeText(email.textContent.trim());
      status.textContent = 'Email tersalin';
      select('use', copy).setAttribute('href', '#tick');
    } catch {
      const range = document.createRange();
      range.selectNodeContents(email);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'Pilih Salin atau tekan Ctrl+C';
    }
    timeout = setTimeout(() => {
      select('use', copy).setAttribute('href', '#copy');
      status.textContent = '';
    }, 2800);
  });
})();
