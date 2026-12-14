/* ============================================================
   Thesis page behaviour (/projects/thesis/ only)
   Contents highlighting, reading progress, figure zoom, printing.
   The page still reads fine if this file fails to load.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- contents: closed by default on small screens ---------- */
  const tocWrap = document.querySelector('.toc-wrap');
  const smallScreen = window.matchMedia('(max-width: 1020px)');
  if (tocWrap && smallScreen.matches) tocWrap.removeAttribute('open');

  /* ---------- opening a link to something inside a collapsed block ---------- */
  const openParents = (el) => {
    let node = el;
    while (node) {
      if (node.tagName === 'DETAILS') node.open = true;
      node = node.parentElement;
    }
  };
  const goToHash = () => {
    if (!window.location.hash) return;
    const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (target) { openParents(target); target.scrollIntoView(); }
  };
  window.addEventListener('hashchange', goToHash);
  goToHash();

  const tocLinks = Array.from(document.querySelectorAll('.toc a'));
  tocLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (tocWrap && smallScreen.matches) tocWrap.removeAttribute('open');
    });
  });

  /* ---------- highlight the section being read + progress bar ---------- */
  const targets = tocLinks
    .map(link => ({ link, el: document.getElementById(link.getAttribute('href').slice(1)) }))
    .filter(t => t.el);
  const bar = document.querySelector('.read-progress span');
  const article = document.querySelector('.thesis-article');
  const toTop = document.getElementById('to-top');

  let ticking = false;
  const update = () => {
    ticking = false;
    let current = null;
    targets.forEach(t => {
      if (t.el.getBoundingClientRect().top <= 140) current = t;
    });
    tocLinks.forEach(l => l.classList.remove('current'));
    if (current) current.link.classList.add('current');

    if (bar && article) {
      const rect = article.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const done = Math.min(Math.max(-rect.top / (total > 0 ? total : 1), 0), 1);
      bar.style.width = (done * 100) + '%';
    }
    if (toTop) toTop.classList.toggle('show', window.scrollY > 900);
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }, { passive: true });
  update();

  if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0 }));

  /* ---------- click a figure to enlarge it ---------- */
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    const big = lightbox.querySelector('img');
    const close = () => { lightbox.hidden = true; big.removeAttribute('src'); };
    document.querySelectorAll('.zoomable').forEach(img => {
      img.setAttribute('tabindex', '0');
      const open = () => { big.src = img.src; big.alt = img.alt; lightbox.hidden = false; };
      img.addEventListener('click', open);
      img.addEventListener('keydown', (e) => { if (e.key === 'Enter') open(); });
    });
    lightbox.addEventListener('click', close);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !lightbox.hidden) close(); });
  }

  /* ---------- print / save as PDF: open every collapsed block first ---------- */
  const printBtn = document.getElementById('print-btn');
  if (printBtn) printBtn.addEventListener('click', () => window.print());
  window.addEventListener('beforeprint', () => {
    document.querySelectorAll('.thesis-article details').forEach(d => { d.open = true; });
  });

});
