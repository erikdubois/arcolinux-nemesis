// Everything the pages do in the browser, except search (search.js). The choices of the visitor are applied
// before the first paint by the small script in src/layout/page.html.
(function () {
  const root = document.documentElement;
  const $ = id => document.getElementById(id);
  const save = (key, value) => { try { localStorage.setItem(key, value); } catch (e) { /* private mode */ } };

  // ── Dark or light ──
  const themeButton = document.querySelector('[data-theme-toggle]');
  function showTheme() {
    const light = root.classList.contains('light');
    themeButton.setAttribute('aria-pressed', light ? 'true' : 'false');
    themeButton.title = light ? 'Switch to the dark look' : 'Switch to the light look';
    document.querySelector('meta[name="theme-color"]').content = light ? '#f6f8fb' : '#0f172a';
  }
  themeButton.addEventListener('click', () => {
    save('kiro-theme', root.classList.toggle('light') ? 'light' : 'dark');
    showTheme();
  });
  showTheme();

  // ── Menus that open and close: colours, accessibility, small screens ──
  const MENUS = [['[data-accent-menu]', 'accent-menu'], ['[data-a11y-menu]', 'a11y-menu'], ['[data-menu-toggle]', 'mobile-menu']];
  function closeMenus(except) {
    MENUS.forEach(([button, id]) => {
      if (id === except) return;
      $(id).classList.add('hidden');
      document.querySelector(button).setAttribute('aria-expanded', 'false');
    });
  }

  // ── Larger text, high contrast ──
  const A11Y = { large: 'a11y-large', contrast: 'a11y-contrast' };
  function showA11y() {
    document.querySelectorAll('[data-a11y-toggle]').forEach(button => {
      const on = root.classList.contains(A11Y[button.dataset.a11yToggle]);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
      button.querySelector('[data-a11y-state]').textContent = on ? 'On' : 'Off';
    });
  }
  showA11y();

  // ── Picture viewer ──
  const viewer = $('zoom-overlay');
  let pictures = [];
  let shown = 0;
  let opener = null;
  function showPicture(i) {
    shown = (i + pictures.length) % pictures.length;
    const button = pictures[shown];
    $('zoom-image').src = button.dataset.zoom || button.dataset.galleryImg;
    $('zoom-image').alt = button.dataset.galleryAlt || button.getAttribute('aria-label') || '';
    const many = pictures.length > 1;
    $('zoom-counter').textContent = many ? `${shown + 1} / ${pictures.length}` : '';
    $('zoom-prev').style.display = $('zoom-next').style.display = many ? '' : 'none';
  }
  function openPicture(button) {
    opener = button;
    pictures = [...document.querySelectorAll('[data-zoom], [data-gallery-img]')].filter(b => b.offsetParent !== null);
    showPicture(pictures.indexOf(button));
    viewer.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    $('zoom-close').focus();
  }
  function closePicture() {
    viewer.classList.add('hidden');
    $('zoom-image').removeAttribute('src');
    document.body.style.overflow = '';
    opener?.focus();
  }

  document.addEventListener('click', async event => {
    const hit = selector => event.target.closest(selector);

    for (const [button, id] of MENUS) {
      const pressed = hit(button);
      if (!pressed) continue;
      closeMenus(id);
      pressed.setAttribute('aria-expanded', $(id).classList.toggle('hidden') ? 'false' : 'true');
      return;
    }
    const accent = hit('[data-accent]');
    if (accent) applyAccent(accent.dataset.accent);
    const a11y = hit('[data-a11y-toggle]');
    if (a11y) {
      const name = A11Y[a11y.dataset.a11yToggle];
      save(`kiro-${name}`, root.classList.toggle(name) ? '1' : '0');
      showA11y();
      return;
    }
    if (!hit('#a11y-menu') && !hit('#mobile-menu')) closeMenus();
    if (hit('#mobile-menu a')) closeMenus();

    const copy = hit('[data-copy]');
    if (copy) {
      const text = copy.dataset.copy || copy.closest('[data-code]')?.querySelector('code').textContent || '';
      const label = copy.textContent;
      try {
        await navigator.clipboard.writeText(text);
        copy.textContent = 'Copied';
      } catch (e) {
        copy.textContent = 'Select and copy it by hand';
      }
      setTimeout(() => { copy.textContent = label; }, 1500);
      return;
    }

    const tab = hit('[data-picker-tab]');
    if (tab) {
      document.querySelectorAll('[data-picker-tab]').forEach(t => {
        const active = t === tab;
        t.setAttribute('aria-selected', active ? 'true' : 'false');
        t.classList.toggle('bg-accent-500/15', active);
        t.classList.toggle('text-accent-300', active);
        t.classList.toggle('text-slate-400', !active);
      });
      document.querySelectorAll('[data-picker-pane]').forEach(p => p.classList.toggle('hidden', p.dataset.pickerPane !== tab.dataset.pickerTab));
      return;
    }

    if (hit('#zoom-prev')) return showPicture(shown - 1);
    if (hit('#zoom-next')) return showPicture(shown + 1);
    if (hit('#zoom-close') || hit('#zoom-backdrop')) return closePicture();
    const picture = hit('[data-zoom], [data-gallery-img]');
    if (picture) openPicture(picture);
  });

  document.addEventListener('keydown', event => {
    if (viewer.classList.contains('hidden')) {
      if (event.key === 'Escape') closeMenus();
      return;
    }
    if (event.key === 'Escape') closePicture();
    if (event.key === 'ArrowLeft') showPicture(shown - 1);
    if (event.key === 'ArrowRight') showPicture(shown + 1);
  });

  // ── Back to top ──
  const up = document.querySelector('[data-back-to-top]');
  const showUp = () => { up.style.display = window.scrollY > 400 ? 'inline-flex' : 'none'; };
  showUp();
  window.addEventListener('scroll', showUp, { passive: true });
  up.addEventListener('click', () => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));

  // ── A link to one question or heading ──
  // Open the question, then hold the page there while pictures above it load, until the visitor scrolls.
  function goToHash() {
    if (location.hash.length < 2) return;
    const target = $(decodeURIComponent(location.hash.slice(1)));
    if (!target) return;
    if (target.tagName === 'DETAILS') target.open = true;
    const jump = () => target.scrollIntoView({ behavior: 'instant' });
    jump();
    const watch = new ResizeObserver(jump);
    watch.observe(document.body);
    const stop = () => watch.disconnect();
    ['wheel', 'touchmove', 'keydown', 'pointerdown'].forEach(name => window.addEventListener(name, stop, { passive: true, once: true }));
    setTimeout(stop, 3000);
  }
  goToHash();
  window.addEventListener('hashchange', goToHash);
})();
