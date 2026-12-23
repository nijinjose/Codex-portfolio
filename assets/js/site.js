(() => {
  'use strict';

  const root = document.documentElement;
  const body = document.body;
  const header = document.querySelector('[data-site-header]');
  const nav = document.querySelector('[data-site-nav]');
  const navToggle = document.querySelector('[data-nav-toggle]');
  const themeToggle = document.querySelector('[data-theme-toggle]');
  const themeColour = document.querySelector('meta[name="theme-color"]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const setTheme = (theme, persist = true) => {
    root.dataset.theme = theme;
    if (persist) {
      try {
        localStorage.setItem('nj-theme', theme);
      } catch (_) {}
    }

    if (themeToggle) {
      const nextTheme = theme === 'dark' ? 'light' : 'dark';
      themeToggle.setAttribute('aria-label', `Switch to ${nextTheme} theme`);
    }

    if (themeColour) {
      themeColour.setAttribute('content', theme === 'dark' ? '#080a09' : '#f2f3ed');
    }
  };

  setTheme(root.dataset.theme || 'dark', false);

  themeToggle?.addEventListener('click', () => {
    setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
  });

  const colourPreference = window.matchMedia('(prefers-color-scheme: light)');
  colourPreference.addEventListener?.('change', (event) => {
    try {
      if (localStorage.getItem('nj-theme')) return;
    } catch (_) {}
    setTheme(event.matches ? 'light' : 'dark', false);
  });

  const pageRegions = document.querySelectorAll('.site-main, .site-footer');
  const setPageInert = (inert) => pageRegions.forEach((region) => { region.inert = inert; });

  const closeNavigation = () => {
    if (!nav || !navToggle) return;
    setPageInert(false);
    nav.classList.remove('is-open');
    header?.classList.remove('is-open');
    body.classList.remove('nav-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.querySelector('.sr-only').textContent = 'Open navigation';
  };

  const openNavigation = () => {
    if (!nav || !navToggle) return;
    setPageInert(true);
    nav.classList.add('is-open');
    header?.classList.add('is-open');
    body.classList.add('nav-open');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.querySelector('.sr-only').textContent = 'Close navigation';
  };

  navToggle?.addEventListener('click', () => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    isOpen ? closeNavigation() : openNavigation();
  });

  nav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeNavigation);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !nav?.classList.contains('is-open')) return;
    closeNavigation();
    navToggle?.focus();
  });

  window.matchMedia('(min-width: 781px)').addEventListener?.('change', (event) => {
    if (event.matches) closeNavigation();
  });

  const updateHeader = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 16);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  const normalisePath = (value) => {
    const path = new URL(value, window.location.href).pathname.replace(/index\.html$/, '');
    return path.endsWith('/') ? path : `${path}/`;
  };

  nav?.querySelectorAll('a[href]').forEach((link) => {
    const target = new URL(link.href, window.location.href);
    const isSectionLink = Boolean(target.hash);
    if (!isSectionLink && normalisePath(link.href) === normalisePath(window.location.href)) {
      link.setAttribute('aria-current', 'page');
    }
  });

  const sectionLinks = [...(nav?.querySelectorAll('a[href*="#"]') ?? [])]
    .map((link) => ({ link, section: document.getElementById(new URL(link.href).hash.slice(1)) }))
    .filter(({ section }) => section);

  if (sectionLinks.length && 'IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const match = sectionLinks.find(({ section }) => section === entry.target);
        if (entry.isIntersecting) match.link.setAttribute('aria-current', 'true');
        else match.link.removeAttribute('aria-current');
      });
    }, { rootMargin: '-45% 0px -55% 0px' });
    sectionLinks.forEach(({ section }) => sectionObserver.observe(section));
  }

  const revealItems = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || reducedMotion.matches) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    revealItems.forEach((item, index) => {
      item.style.transitionDelay = `${Math.min(index % 4, 3) * 55}ms`;
      revealObserver.observe(item);
    });
  }

  // Drift orbit on the homepage. Without this script, or with reduced motion, it is a still picture.
  const orbit = document.querySelector('[data-orbit]');
  if (orbit && !reducedMotion.matches && 'IntersectionObserver' in window) {
    // Start angles are spaced so that satellites and labels never meet where the orbits cross.
    const satellites = [...orbit.querySelectorAll('[data-start]')].map((element) => ({
      element,
      craft: element.querySelector('.sat-craft'),
      label: element.querySelector('text'),
      tilt: Number(element.dataset.tilt),
      start: Number(element.dataset.start),
      drifts: element.classList.contains('sat-model'),
    }));
    const gap = orbit.querySelector('[data-orbit-gap]');
    const target = orbit.querySelector('[data-orbit-target]');
    const toggle = orbit.querySelector('[data-orbit-toggle]');
    const labels = {
      nominal: { drift: 'MONITORED', release: 'GATED', rollback: 'READY' },
      drift: { drift: 'DETECTED', release: 'HELD', rollback: 'READY' },
      correcting: { drift: 'CORRECTING', release: 'HELD', rollback: 'ACTIVE' },
    };
    const degreesPerSecond = 6;
    const radians = (degrees) => degrees * (Math.PI / 180);
    const ease = (value) => value * value * (3 - 2 * value);
    const between = (value, from, to) => ease(Math.min(Math.max((value - from) / (to - from), 0), 1));

    // Offset from the core along a tilted orbit, matching the ellipses drawn in hero.html.
    const place = (tilt, degrees, distance = 1) => {
      const x = 150 * Math.cos(radians(degrees)) * distance;
      const y = 73 * Math.sin(radians(degrees)) * distance;
      return [
        x * Math.cos(radians(tilt)) - y * Math.sin(radians(tilt)),
        x * Math.sin(radians(tilt)) + y * Math.cos(radians(tilt)),
      ];
    };
    const point = (x, y) => `${(250 + x).toFixed(1)} ${(165 + y).toFixed(1)}`;

    const measure = () => satellites.forEach((satellite) => {
      satellite.labelWidth = satellite.label.getComputedTextLength();
    });

    const setState = (state) => {
      if (orbit.dataset.state === state) return;
      orbit.dataset.state = state;
      orbit.querySelectorAll('[data-orbit-text]').forEach((element) => {
        element.textContent = labels[state][element.dataset.orbitText];
      });
    };

    const draw = (seconds) => {
      const cycle = seconds % 18;
      const drift = between(cycle, 5, 10) - between(cycle, 12, 15.5);
      if (cycle >= 12 && cycle < 15.5) setState('correcting');
      else setState(drift > 0.25 ? 'drift' : 'nominal');

      satellites.forEach(({ element, craft, label, labelWidth, tilt, start, drifts }) => {
        const degrees = start + seconds * degreesPerSecond;
        const [x, y] = place(tilt, degrees, drifts ? 1 + drift * 0.24 : 1);
        const distance = Math.hypot(x, y);
        element.setAttribute('transform', `translate(${point(x, y)})`);
        craft.setAttribute('transform', `rotate(${(Math.atan2(y, x) * (180 / Math.PI) - 90).toFixed(1)})`);
        // Labels sit on the far side from the core, so they never cover it.
        // The model's label leaves extra room for its thruster.
        label.setAttribute('x', ((x / distance) * (labelWidth / 2 + (drifts ? 26 : 16))).toFixed(1));
        label.setAttribute('y', ((y / distance) * (drifts ? 32 : 27) + 5).toFixed(1));
        if (!drifts) return;
        const [plannedX, plannedY] = place(tilt, degrees);
        gap.setAttribute('d', `M${point(plannedX, plannedY)}L${point(x, y)}`);
        target.setAttribute('cx', (250 + plannedX).toFixed(1));
        target.setAttribute('cy', (165 + plannedY).toFixed(1));
      });
    };

    let elapsed = 0;
    let last = 0;
    let frame = 0;
    let visible = false;
    let paused = false;

    const step = (now) => {
      elapsed += Math.min(Math.max(now - last, 0), 100) / 1000;
      last = now;
      draw(elapsed);
      frame = requestAnimationFrame(step);
    };

    const update = () => {
      cancelAnimationFrame(frame);
      if (!visible || paused) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    };

    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener('resize', measure);

    orbit.querySelector('[data-orbit-note]').hidden = true;
    toggle.hidden = false;
    toggle.setAttribute('aria-label', 'Pause animation');
    toggle.addEventListener('click', () => {
      paused = !paused;
      orbit.classList.toggle('is-paused', paused);
      toggle.textContent = paused ? 'PLAY' : 'PAUSE';
      toggle.setAttribute('aria-label', paused ? 'Play animation' : 'Pause animation');
      update();
    });

    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    }).observe(orbit);
  }

  const article = document.querySelector('[data-article-body]');
  const toc = document.querySelector('[data-toc]');
  const headings = article
    ? [...article.querySelectorAll('h2, h3')].filter((heading) => !heading.closest('.article-signoff'))
    : [];

  const slugify = (value) => value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');

  if (toc && headings.length) {
    const usedIds = new Set();

    headings.forEach((heading) => {
      let id = heading.id || slugify(heading.textContent) || 'section';
      let suffix = 2;
      while (usedIds.has(id) || (document.getElementById(id) && document.getElementById(id) !== heading)) {
        id = `${slugify(heading.textContent) || 'section'}-${suffix++}`;
      }
      heading.id = id;
      usedIds.add(id);

      const link = document.createElement('a');
      link.href = `#${id}`;
      link.textContent = heading.textContent;
      link.dataset.level = heading.tagName.slice(1);
      toc.appendChild(link);
    });

    const tocLinks = [...toc.querySelectorAll('a')];
    const activateLink = (id) => {
      tocLinks.forEach((link) => {
        link.classList.toggle('is-active', link.hash === `#${id}`);
      });
    };

    if ('IntersectionObserver' in window) {
      const headingObserver = new IntersectionObserver((entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) activateLink(visible[0].target.id);
      }, { rootMargin: '-15% 0px -70% 0px', threshold: 0 });
      headings.forEach((heading) => headingObserver.observe(heading));
    }
  } else {
    document.querySelector('.article-aside')?.remove();
  }

  const progressBar = document.querySelector('[data-reading-progress]');
  const updateReadingProgress = () => {
    if (!progressBar || !article) return;
    const articleTop = article.offsetTop;
    const articleHeight = article.offsetHeight;
    const available = Math.max(articleHeight - window.innerHeight, 1);
    const progress = Math.min(Math.max((window.scrollY - articleTop) / available, 0), 1);
    progressBar.style.width = `${progress * 100}%`;
  };

  if (progressBar && article) {
    updateReadingProgress();
    window.addEventListener('scroll', updateReadingProgress, { passive: true });
    window.addEventListener('resize', updateReadingProgress);
  }

  const copyText = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }

    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    body.appendChild(field);
    field.select();
    document.execCommand('copy');
    field.remove();
  };

  document.querySelector('[data-copy-link]')?.addEventListener('click', async (event) => {
    const button = event.currentTarget;
    const label = button.textContent;
    try {
      await copyText(window.location.href);
      button.textContent = 'Link copied';
      setTimeout(() => { button.textContent = label; }, 1800);
    } catch (_) {
      button.textContent = 'Copy unavailable';
      setTimeout(() => { button.textContent = label; }, 1800);
    }
  });

  document.querySelectorAll('.prose pre').forEach((pre) => {
    const code = pre.querySelector('code');
    if (!code) return;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'code-copy';
    button.textContent = 'COPY';
    button.setAttribute('aria-label', 'Copy code block');
    button.addEventListener('click', async () => {
      try {
        await copyText(code.textContent);
        button.textContent = 'COPIED';
        setTimeout(() => { button.textContent = 'COPY'; }, 1600);
      } catch (_) {
        button.textContent = 'FAILED';
        setTimeout(() => { button.textContent = 'COPY'; }, 1600);
      }
    });
    pre.appendChild(button);
  });
})();
