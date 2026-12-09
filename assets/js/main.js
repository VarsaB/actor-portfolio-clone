/* Menu, current-section highlight, header state, click-to-load YouTube, footer year.
   Smooth scrolling is CSS (scroll-behavior), switched off for reduced motion. */
(() => {
  const root = document.documentElement;
  const header = document.querySelector('[data-header]');
  const toggle = document.querySelector('[data-menu-toggle]');
  const nav = document.getElementById('site-nav');
  const desktop = window.matchMedia('(min-width: 1024px)');
  const outside = [document.getElementById('main'), document.querySelector('.site-footer')];

  /* ---- Mobile menu (full-screen panel) ---- */
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  function setMenu(open, returnFocus = true) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('[data-menu-label]').textContent = open ? 'Close' : 'Menu';
    nav.toggleAttribute('data-open', open);
    root.classList.toggle('menu-open', open);
    outside.forEach(el => { if (el) el.inert = open; });
    if (open) {
      const first = nav.querySelector('a');
      if (first) first.focus();
    } else if (returnFocus) {
      toggle.focus();
    }
  }

  toggle.addEventListener('click', () => setMenu(!isOpen()));
  nav.addEventListener('click', e => {
    if (e.target.closest('a') && isOpen()) setMenu(false, false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isOpen()) setMenu(false);
  });
  desktop.addEventListener('change', e => {
    if (e.matches && isOpen()) setMenu(false, false);
  });

  /* ---- Solid header after scrolling past the top ---- */
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---- Highlight the nav link of the section in the middle of the viewport ---- */
  const links = new Map();
  nav.querySelectorAll('a[href^="#"]').forEach(a => links.set(a.hash.slice(1), a));

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const key = entry.target.dataset.nav || entry.target.id;
        links.forEach((a, id) => {
          if (id === key) a.setAttribute('aria-current', 'location');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -54% 0px' });
    document.querySelectorAll('main section[id]').forEach(s => observer.observe(s));
  }

  /* ---- Lite YouTube: show a thumbnail; play inside the page only when asked ---- */
  const validId = id => /^[\w-]{11}$/.test(id);
  // YouTube refuses to play embeds on a page opened as a local file (Error 153: no referrer)
  const isLocalFile = location.protocol === 'file:';

  function playInline(box) {
    if (!box || box.dataset.loaded) return;
    const id = (box.dataset.youtubeId || '').trim();
    if (!validId(id)) return;
    box.dataset.loaded = 'true';

    if (isLocalFile) {
      const note = document.createElement('p');
      note.className = 'video__notice';
      note.textContent = 'Videos play here once the site is online. YouTube blocks playback when the page is opened as a local file.';
      box.replaceChildren(note);
      return;
    }

    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
    iframe.title = box.dataset.title || 'YouTube video player';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    box.replaceChildren(iframe);
    iframe.focus({ preventScroll: true });
  }

  document.querySelectorAll('[data-youtube-id]').forEach(box => {
    const button = box.querySelector('.video__play');
    if (!button) return;
    const ok = validId((box.dataset.youtubeId || '').trim());
    button.disabled = !ok;
    if (ok) button.addEventListener('click', () => playInline(box));
  });

  // "Play video" buttons and links elsewhere on the page (e.g. Contact) play the matching card;
  // links keep their href, so the page scrolls to the video while it starts.
  document.querySelectorAll('[data-play]').forEach(trigger => {
    trigger.addEventListener('click', () => playInline(document.getElementById(trigger.dataset.play)));
  });

  /* ---- Zumba reels: "Show more" paging ---- */
  const reelGrid = document.querySelector('[data-reel-grid]');
  const moreBtn = document.querySelector('[data-reel-more]');
  if (reelGrid && moreBtn) {
    const pageSize = Number(reelGrid.dataset.page) || 12;
    const hiddenItems = () => reelGrid.querySelectorAll(':scope > li[hidden]');
    const updateMore = () => {
      const left = hiddenItems().length;
      moreBtn.parentElement.hidden = left === 0;
      const count = moreBtn.querySelector('[data-reel-remaining]');
      if (count) count.textContent = `(${left} more)`;
    };
    moreBtn.addEventListener('click', () => {
      const next = [...hiddenItems()].slice(0, pageSize);
      next.forEach(li => { li.hidden = false; });
      if (next[0]) next[0].querySelector('a').focus({ preventScroll: true });
      updateMore();
    });
    updateMore();
  }

  /* ---- Zumba reels: full-screen player. Instagram's embed is cropped to the video only:
     its header (54px) is shifted out of view at the top and the footer is cut off below. ---- */
  const reelModal = document.getElementById('reel-modal');
  if (reelGrid && reelModal && typeof reelModal.showModal === 'function') {
    const frame = reelModal.querySelector('[data-reel-frame]');
    const heading = reelModal.querySelector('[data-reel-modal-title]');
    const EMBED_HEADER = 54;
    let opener = null, ratio = 1.25, wentFullscreen = false;

    let cardView = false; // reels Instagram won't play outside Instagram open in the boxed pop-up
    const head = reelModal.querySelector('.reel-modal__head');
    const sizeStage = () => {
      if (!reelModal.open) return;
      let availW, availH;
      if (cardView) { // boxed pop-up: as wide as the box, no taller than the screen
        availW = Math.min(416, window.innerWidth - 32) - 2;
        availH = window.innerHeight - 34 - head.offsetHeight;
      } else {
        const cs = getComputedStyle(reelModal);
        availW = reelModal.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
        availH = reelModal.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      }
      const w = Math.floor(Math.min(availW, availH / ratio));
      const h = Math.floor(w * ratio);
      frame.style.width = w + 'px';
      frame.style.height = h + 'px';
      const iframe = frame.querySelector('iframe');
      if (iframe) iframe.style.height = (h + EMBED_HEADER + 400) + 'px';
    };

    reelGrid.addEventListener('click', e => {
      const card = e.target.closest('[data-reel]');
      if (!card || e.ctrlKey || e.metaKey || e.shiftKey) return; // let modified clicks open Instagram
      e.preventDefault();
      opener = card;
      ratio = parseFloat(card.dataset.ratio) || 1.25;
      cardView = card.dataset.embed === 'card';
      reelModal.classList.toggle('reel-modal--card', cardView);
      const code = card.dataset.reel;
      heading.textContent = card.dataset.title || 'Zumba reel';
      const iframe = document.createElement('iframe');
      iframe.src = 'https://www.instagram.com/reel/' + encodeURIComponent(code) + '/embed/';
      iframe.title = 'Instagram reel: ' + (card.dataset.title || code);
      iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      iframe.allowFullscreen = true;
      iframe.scrolling = 'no';
      frame.replaceChildren(iframe);
      root.classList.add('modal-open');
      reelModal.showModal();
      sizeStage();
      // Go truly full screen where the browser allows it (not on iPhone, where the dialog already fills the screen)
      wentFullscreen = false;
      if (!cardView && reelModal.requestFullscreen && !document.fullscreenElement) {
        reelModal.requestFullscreen().then(() => { wentFullscreen = true; }).catch(() => {});
      }
    });

    window.addEventListener('resize', sizeStage);
    document.addEventListener('fullscreenchange', () => {
      sizeStage();
      // Leaving full screen (Esc) closes the player too
      if (!document.fullscreenElement && wentFullscreen && reelModal.open) reelModal.close();
    });

    reelModal.addEventListener('close', () => {
      frame.replaceChildren(); // stops playback
      root.classList.remove('modal-open');
      if (document.fullscreenElement === reelModal) document.exitFullscreen().catch(() => {});
      wentFullscreen = false;
      if (opener) opener.focus({ preventScroll: true });
    });
    reelModal.querySelector('[data-reel-close]').addEventListener('click', () => reelModal.close());
    // A click on the black area around the video closes the player
    reelModal.addEventListener('click', e => {
      if (!cardView) { if (e.target === reelModal) reelModal.close(); return; }
      const r = reelModal.getBoundingClientRect(); // boxed pop-up: a click outside the box closes it
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) reelModal.close();
    });
  }

  /* ---- Gallery: first 12 photos on tablet and up, then "Show all photos" ---- */
  const gallery = document.querySelector('[data-gallery]');
  const galleryBtn = document.querySelector('[data-gallery-more]');
  if (gallery && galleryBtn && gallery.children.length > 12) {
    gallery.setAttribute('data-collapsed', '');
    const count = galleryBtn.querySelector('[data-gallery-count]');
    if (count) count.textContent = '(' + (gallery.children.length - 12) + ' more)';
    galleryBtn.addEventListener('click', () => {
      gallery.removeAttribute('data-collapsed');
      galleryBtn.setAttribute('aria-expanded', 'true');
      const first = gallery.children[12];
      first.tabIndex = -1;
      first.focus({ preventScroll: true });
    });
  }

  /* ---- Photo viewer: click any photo on the page to see it full size, full screen.
     Arrows move through every photo on the page in order. ---- */
  const lightbox = document.getElementById('lightbox');
  if (lightbox && typeof lightbox.showModal === 'function') {
    const links = [...document.querySelectorAll('main .gallery__link')];
    const big = lightbox.querySelector('[data-lightbox-img]');
    const caption = lightbox.querySelector('[data-lightbox-caption]');
    const counter = lightbox.querySelector('[data-lightbox-count]');
    let index = 0, opener = null;
    const preload = i => { const im = new Image(); im.src = links[(i + links.length) % links.length].href; };
    const show = i => {
      index = (i + links.length) % links.length;
      const link = links[index];
      const thumb = link.querySelector('img');
      big.width = Number(link.dataset.fullW) || thumb.width;
      big.height = Number(link.dataset.fullH) || thumb.height;
      big.src = link.href;
      big.alt = thumb.alt;
      const fig = link.closest('figure');
      const figcap = fig && fig.querySelector('figcaption');
      caption.textContent = link.dataset.caption || (figcap ? figcap.textContent : thumb.alt);
      counter.textContent = (index + 1) + ' / ' + links.length;
      preload(index + 1); preload(index - 1);
    };
    document.addEventListener('click', e => {
      const link = e.target.closest('main .gallery__link');
      if (!link || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      opener = link;
      show(links.indexOf(link));
      document.documentElement.classList.add('modal-open');
      lightbox.showModal();
    });
    lightbox.querySelector('[data-lightbox-prev]').addEventListener('click', () => show(index - 1));
    lightbox.querySelector('[data-lightbox-next]').addEventListener('click', () => show(index + 1));
    lightbox.querySelector('[data-lightbox-close]').addEventListener('click', () => lightbox.close());
    lightbox.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(index - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); show(index + 1); }
    });
    // A click on the dark area around the photo closes the viewer
    lightbox.addEventListener('click', e => {
      if (e.target === lightbox || e.target.classList.contains('lightbox__figure')) lightbox.close();
    });
    // Swipe left or right on touch screens
    let touchX = null;
    lightbox.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
    lightbox.addEventListener('touchend', e => {
      if (touchX === null) return;
      const dx = e.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) > 50) show(dx < 0 ? index + 1 : index - 1);
    });
    lightbox.addEventListener('close', () => {
      document.documentElement.classList.remove('modal-open');
      big.removeAttribute('src');
      if (opener) opener.focus({ preventScroll: true });
    });
  }

  /* ---- Section titles: one size for all of them, each on one line from tablet up.
     The size is the largest at which every title fits its column; phones keep the
     standard size and let long titles wrap. ---- */
  const titles = [...document.querySelectorAll('.section-title')];
  const fitTitles = () => {
    titles.forEach(t => { t.style.fontSize = ''; t.style.whiteSpace = ''; });
    if (window.innerWidth < 768) return;
    let size = Infinity;
    titles.forEach(t => {
      t.style.whiteSpace = 'nowrap';
      const base = parseFloat(getComputedStyle(t).fontSize);
      const room = t.clientWidth, need = t.scrollWidth;
      size = Math.min(size, need > room ? base * room / need * 0.98 : base);
    });
    titles.forEach(t => { t.style.fontSize = size + 'px'; });
  };
  let fitQueued = false;
  const queueFit = () => {
    if (fitQueued) return;
    fitQueued = true;
    requestAnimationFrame(() => { fitQueued = false; fitTitles(); });
  };
  fitTitles();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitTitles);
  window.addEventListener('resize', queueFit);

  /* ---- Projects: one clip plays at a time ---- */
  const clips = [...document.querySelectorAll('.project-card__video')];
  clips.forEach(v => {
    v.addEventListener('play', () => {
      clips.forEach(o => { if (o !== v && !o.paused) o.pause(); });
      v.closest('.project-card').classList.add('is-playing');
    });
    v.addEventListener('pause', () => v.closest('.project-card').classList.remove('is-playing'));
  });

  /* ---- Footer year ---- */
  const year = String(new Date().getFullYear());
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = year; });
})();
