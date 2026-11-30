/* ============================================================
   NISCHAL MAHAT PORTFOLIO: shared behavior
   Checks for element existence so this one file works safely
   across every page.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- mobile nav toggle ---------- */
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    const setMenu = (open) => {
      navLinks.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    navToggle.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => setMenu(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) { setMenu(false); navToggle.focus(); }
    });
  }

  /* ---------- highlight active nav link ---------- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) link.classList.add('active');
    /* the thesis and the two project pages belong to the Projects section */
    if (['thesis.html', 'kp-research.html', 'kp-workflow.html'].includes(currentPage) && href === 'projects.html') link.classList.add('active');
  });

  /* ---------- footer year ---------- */
  const yearEl = document.querySelector('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- gallery tabs ----------
     Each tab shows one panel. The address bar remembers the open tab
     (gallery.html#charts), so a link can open a tab directly. */
  const galleryTabs = Array.from(document.querySelectorAll('.gallery-tab'));
  const galleryPanels = document.querySelectorAll('.gallery-panel');
  if (galleryTabs.length && galleryPanels.length) {
    const showTab = (tab, updateUrl) => {
      galleryTabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      galleryPanels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      const panel = document.getElementById(tab.dataset.target);
      if (panel) panel.classList.add('active');
      if (updateUrl && tab.dataset.slug) history.replaceState(null, '', '#' + tab.dataset.slug);
    };

    galleryTabs.forEach(tab => {
      const panel = document.getElementById(tab.dataset.target);
      const count = panel ? panel.querySelectorAll('.g-item').length : 0;
      if (panel && count === 0) panel.classList.add('is-empty');
      const badge = document.createElement('span');
      badge.className = 'tab-count';
      badge.textContent = count;
      tab.appendChild(badge);
      tab.setAttribute('aria-controls', tab.dataset.target);
      tab.addEventListener('click', () => showTab(tab, true));
    });

    const fromHash = () => {
      const slug = decodeURIComponent(window.location.hash.slice(1));
      const match = galleryTabs.find(t => t.dataset.slug === slug);
      if (match) showTab(match, false);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
  }

  /* ---------- lightbox: full-screen viewer with zoom ----------
     Works for every <a class="g-media"> (gallery) and every certificate image.
     Arrow keys / swipe move between pictures of the same tab, Esc closes,
     click or + zooms, drag to move around a zoomed picture. */
  const lb = buildLightbox();

  function buildLightbox() {
    const box = document.createElement('div');
    box.className = 'lb';
    box.hidden = true;
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Image viewer');
    box.innerHTML = `
      <div class="lb-bar">
        <span class="lb-count"></span>
        <div class="lb-tools">
          <button type="button" class="lb-btn lb-zoom-out" aria-label="Zoom out"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3M8 11h6"/></svg></button>
          <button type="button" class="lb-btn lb-zoom-in" aria-label="Zoom in"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/></svg></button>
          <a class="lb-btn lb-open" target="_blank" rel="noopener" aria-label="Open original image in a new tab"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg></a>
          <button type="button" class="lb-btn lb-close" aria-label="Close viewer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
        </div>
      </div>
      <div class="lb-stage">
        <button type="button" class="lb-btn lb-nav lb-prev" aria-label="Previous image"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m15 6-6 6 6 6"/></svg></button>
        <img alt="">
        <button type="button" class="lb-btn lb-nav lb-next" aria-label="Next image"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m9 6 6 6-6 6"/></svg></button>
      </div>
      <div class="lb-caption" aria-live="polite"></div>`;
    document.body.appendChild(box);

    const img = box.querySelector('.lb-stage img');
    const stage = box.querySelector('.lb-stage');
    const count = box.querySelector('.lb-count');
    const caption = box.querySelector('.lb-caption');
    const openLink = box.querySelector('.lb-open');
    const prevBtn = box.querySelector('.lb-prev');
    const nextBtn = box.querySelector('.lb-next');
    let items = [];
    let index = 0;
    let lastFocus = null;
    let scale = 1, x = 0, y = 0;
    const MAX = 4;

    const apply = () => {
      img.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
      box.classList.toggle('zoomed', scale > 1);
    };
    const reset = () => { scale = 1; x = 0; y = 0; img.style.transformOrigin = '0 0'; apply(); };

    /* zoom around a point given in screen coordinates */
    const zoomTo = (next, cx, cy) => {
      next = Math.min(Math.max(next, 1), MAX);
      const r = img.getBoundingClientRect();
      if (cx === undefined) { cx = r.left + r.width / 2; cy = r.top + r.height / 2; }
      const px = (cx - r.left) / scale;      /* point on the unscaled image */
      const py = (cy - r.top) / scale;
      x += px * (scale - next);
      y += py * (scale - next);
      scale = next;
      if (scale === 1) { x = 0; y = 0; }
      apply();
    };

    const show = (i) => {
      index = (i + items.length) % items.length;
      const item = items[index];
      reset();
      img.src = item.src;
      img.alt = item.alt;
      img.classList.toggle('is-light', item.light);
      caption.innerHTML = item.caption;
      caption.hidden = !item.caption;
      openLink.href = item.src;
      count.textContent = items.length > 1 ? `${index + 1} / ${items.length}` : '';
      prevBtn.hidden = nextBtn.hidden = items.length < 2;
    };

    const open = (list, i) => {
      items = list;
      lastFocus = document.activeElement;
      box.hidden = false;
      document.body.classList.add('lb-lock');
      show(i);
      box.querySelector('.lb-close').focus();
    };
    const close = () => {
      box.hidden = true;
      document.body.classList.remove('lb-lock');
      img.removeAttribute('src');
      if (lastFocus) lastFocus.focus();
    };

    box.querySelector('.lb-close').addEventListener('click', close);
    box.querySelector('.lb-zoom-in').addEventListener('click', () => zoomTo(scale * 1.6));
    box.querySelector('.lb-zoom-out').addEventListener('click', () => zoomTo(scale / 1.6));
    prevBtn.addEventListener('click', () => show(index - 1));
    nextBtn.addEventListener('click', () => show(index + 1));

    /* click the dark area to close, click the picture to zoom */
    stage.addEventListener('click', (e) => { if (e.target === stage) close(); });
    stage.addEventListener('wheel', (e) => {
      e.preventDefault();
      zoomTo(scale * (e.deltaY < 0 ? 1.15 : 1 / 1.15), e.clientX, e.clientY);
    }, { passive: false });

    /* pointer: tap to zoom, drag to pan when zoomed, swipe to change picture */
    let down = null, moved = false;
    img.addEventListener('pointerdown', (e) => {
      down = { x: e.clientX, y: e.clientY, ox: x, oy: y };
      moved = false;
      img.setPointerCapture(e.pointerId);
    });
    img.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - down.x, dy = e.clientY - down.y;
      if (Math.abs(dx) + Math.abs(dy) > 6) moved = true;
      if (scale > 1 && moved) {
        box.classList.add('dragging');
        x = down.ox + dx; y = down.oy + dy; apply();
      }
    });
    img.addEventListener('pointerup', (e) => {
      if (!down) return;
      const dx = e.clientX - down.x;
      box.classList.remove('dragging');
      if (!moved) {
        if (scale > 1) zoomTo(1); else zoomTo(2.5, e.clientX, e.clientY);
      } else if (scale === 1 && Math.abs(dx) > 50 && items.length > 1) {
        show(index + (dx < 0 ? 1 : -1));
      }
      down = null;
    });
    img.addEventListener('pointercancel', () => { down = null; box.classList.remove('dragging'); });

    document.addEventListener('keydown', (e) => {
      if (box.hidden) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight' && items.length > 1) show(index + 1);
      else if (e.key === 'ArrowLeft' && items.length > 1) show(index - 1);
      else if (e.key === '+' || e.key === '=') zoomTo(scale * 1.6);
      else if (e.key === '-') zoomTo(scale / 1.6);
      else if (e.key === 'Tab') {           /* keep keyboard focus inside the viewer */
        const f = Array.from(box.querySelectorAll('button:not([hidden]), a[href]'));
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    return { open };
  }

  /* gallery: every picture in the same tab forms one set */
  document.querySelectorAll('.gallery-panel').forEach(panel => {
    const links = Array.from(panel.querySelectorAll('a.g-media'));
    const list = links.map(a => {
      const fig = a.closest('.g-item');
      const cap = fig ? fig.querySelector('figcaption') : null;
      const pic = a.querySelector('img');
      return {
        src: a.getAttribute('href'),
        alt: pic ? pic.alt : '',
        caption: cap ? cap.innerHTML : '',
        light: !!(fig && fig.classList.contains('g-chart'))
      };
    });
    links.forEach((a, i) => a.addEventListener('click', (e) => { e.preventDefault(); lb.open(list, i); }));
  });

  /* ---------- certificate images (certifications page) ----------
     Each certificate slot names a file without its extension, e.g.
     data-cert="data-analyst-in-python". The script tries .jpg, .jpeg,
     .png and .webp in assets/images/certificates/ and shows the first
     one it finds. If none exists yet, the slot stays hidden. */
  document.querySelectorAll('.cert-shot[data-cert]').forEach(slot => {
    const name = slot.dataset.cert;
    const title = slot.dataset.title || 'Certificate';
    const exts = ['jpg', 'jpeg', 'png', 'webp', 'JPG', 'JPEG', 'PNG'];
    const tryNext = (i) => {
      if (i >= exts.length) return;
      const src = `assets/images/certificates/${name}.${exts[i]}`;
      const probe = new Image();
      probe.onload = () => {
        const link = document.createElement('a');
        link.href = src;
        link.setAttribute('aria-label', `Enlarge certificate: ${title}`);
        const pic = document.createElement('img');
        pic.src = src;
        pic.alt = `Certificate: ${title}`;
        pic.width = probe.naturalWidth;
        pic.height = probe.naturalHeight;
        pic.loading = 'lazy';
        link.appendChild(pic);
        slot.appendChild(link);
        slot.hidden = false;
        link.addEventListener('click', (e) => {
          e.preventDefault();
          lb.open([{ src, alt: pic.alt, caption: `<strong>${title}</strong>`, light: true }], 0);
        });
      };
      probe.onerror = () => tryNext(i + 1);
      probe.src = src;
    };
    tryNext(0);
  });

  /* ---------- "Read more" dialogs (certifications page) ---------- */
  const openDialog = (id, updateUrl) => {
    const dlg = document.getElementById(id);
    if (!dlg || typeof dlg.showModal !== 'function') return false;
    if (!dlg.open) dlg.showModal();
    const body = dlg.querySelector('.cd-body');
    if (body) body.scrollTop = 0;
    if (updateUrl) history.replaceState(null, '', '#' + id);
    return true;
  };
  document.querySelectorAll('[data-dialog]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      if (openDialog(btn.dataset.dialog, true)) e.preventDefault();
    });
  });
  document.querySelectorAll('.cert-dialog').forEach(dlg => {
    const closeBtn = dlg.querySelector('.cd-close');
    if (closeBtn) closeBtn.addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });   /* click on the backdrop */
    dlg.addEventListener('close', () => {
      if (window.location.hash === '#' + dlg.id) history.replaceState(null, '', window.location.pathname);
    });
  });
  const dialogFromHash = () => {
    if (window.location.hash.startsWith('#cert-')) openDialog(window.location.hash.slice(1), false);
  };
  dialogFromHash();
  window.addEventListener('hashchange', dialogFromHash);

  /* ---------- reveal-on-scroll ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('visible'));
  }

  /* ---------- profile photo (contact page) ----------
     A web page cannot look inside a folder by itself, so this tries a
     short list of file names in the "my-photo" folder, one after another,
     and uses the first one that exists. Name your picture "photo"
     (photo.jpg, photo.jpeg, photo.png or photo.webp) and it will be found. */
  const photoBox = document.querySelector('#profile-photo');
  if (photoBox) {
    const folder = encodeURIComponent(photoBox.dataset.folder || 'my-photo');
    const names = ['photo', 'Photo', 'profile', 'Profile', 'nischal', 'Nischal', 'me'];
    const extensions = ['jpg', 'jpeg', 'png', 'webp', 'JPG', 'JPEG', 'PNG'];
    const candidates = [];
    names.forEach(n => extensions.forEach(x => candidates.push(`${folder}/${n}.${x}`)));

    const tryNext = (i) => {
      if (i >= candidates.length) return;          /* nothing found: keep the "N" badge */
      const img = new Image();
      img.alt = 'Portrait of Nischal Mahat';
      img.onload = () => {
        photoBox.appendChild(img);
        photoBox.hidden = false;
        const badge = document.querySelector('#profile-avatar');
        if (badge) badge.style.display = 'none';
      };
      img.onerror = () => tryNext(i + 1);
      img.src = candidates[i];
    };
    tryNext(0);
  }

});
