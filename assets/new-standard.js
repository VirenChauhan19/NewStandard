(() => {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const countdowns = new Map();
  const dateWithOffset = /^(\d{4})-(\d{2})-(\d{2})T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/;
  let countdownTimer;

  function syncHeader() {
    const header = document.querySelector('[data-ns-header]');
    if (!header) return;
    header.classList.add('is-ready');
    header.classList.toggle('is-scrolled', window.scrollY > 28);
  }

  function readRelease(value) {
    const match = dateWithOffset.exec(value);
    if (!match) return NaN;
    const calendarDay = new Date(`${value.slice(0, 10)}T00:00:00Z`);
    if (calendarDay.getUTCDate() !== Number(match[3])) return NaN;
    return Date.parse(value);
  }

  function tickCountdowns() {
    const now = Date.now();
    for (const [section, release] of countdowns) {
      const digits = section.querySelector('[data-ns-digits]');
      const remaining = Math.ceil((release - now) / 1000);

      if (remaining <= 0) {
        const expired = section.querySelector('[data-ns-expired]');
        const notify = section.querySelector('[data-ns-notify]');
        digits.hidden = true;
        expired.hidden = false;
        if (expired.textContent.trim() && !notify.contains(document.activeElement) && !notify.querySelector('[role="status"], [role="alert"]')) {
          notify.hidden = true;
        }
        countdowns.delete(section);
        continue;
      }

      const values = {
        days: Math.floor(remaining / 86400),
        hours: Math.floor((remaining % 86400) / 3600),
        minutes: Math.floor((remaining % 3600) / 60),
        seconds: remaining % 60,
      };

      for (const unit of digits.querySelectorAll('[data-ns-unit]')) {
        unit.textContent = String(values[unit.dataset.nsUnit]).padStart(2, '0');
      }
      digits.hidden = false;
    }

    if (countdowns.size === 0) {
      window.clearInterval(countdownTimer);
      countdownTimer = undefined;
    }
  }

  const revealObserver = 'IntersectionObserver' in window && new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-revealed');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.15 });

  function setupBackground(template) {
    if (motion.matches || navigator.connection?.saveData || template.dataset.ready || !('IntersectionObserver' in window)) return;
    template.dataset.ready = 'true';
    const section = template.closest('.ns-hero');
    const toggle = section.querySelector('[data-ns-video-toggle]');
    const video = template.content.querySelector('video').cloneNode(true);
    let pausedByVisitor = false;
    let visible = false;

    function syncVideo() {
      if (visible && !motion.matches && !pausedByVisitor && !document.hidden) {
        if (!video.isConnected) template.after(video);
        video.play().catch(() => {});
      } else {
        video.pause();
      }
      video.classList.toggle('is-playing', !motion.matches && video.currentTime > 0);
      toggle.hidden = motion.matches || (video.paused && video.currentTime === 0);
      toggle.textContent = pausedByVisitor ? 'Resume background video' : 'Pause background video';
    }

    video.muted = true;
    video.playsInline = true;
    video.addEventListener('playing', () => {
      video.classList.add('is-playing');
      toggle.hidden = false;
    });
    video.addEventListener('error', () => {
      video.classList.remove('is-playing');
      toggle.hidden = true;
    });
    toggle.addEventListener('click', () => {
      pausedByVisitor = !pausedByVisitor;
      syncVideo();
    });

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncVideo();
    });
    observer.observe(section);
    motion.addEventListener('change', syncVideo);
    document.addEventListener('visibilitychange', syncVideo);

    section.closest('.shopify-section')?.addEventListener('shopify:section:unload', () => {
      observer.disconnect();
      video.pause();
      motion.removeEventListener('change', syncVideo);
      document.removeEventListener('visibilitychange', syncVideo);
    }, { once: true });
  }

  function localizeEventTime(time) {
    try {
      time.textContent = new Intl.DateTimeFormat(document.documentElement.lang || undefined, {
        year: 'numeric', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit',
        timeZone: time.dataset.nsTimezone, timeZoneName: 'short',
      }).format(Number(time.dataset.nsEventTime) * 1000);
    } catch {
      // Use the server-rendered date if the supplied timezone is invalid.
    }
  }

  function setupGearFilters(shelf) {
    const filters = shelf.querySelector('[data-ns-gear-filters]');
    if (!filters?.hidden) return;

    const items = [...shelf.querySelectorAll('[data-ns-gear-category]')];
    const categories = [...new Set(items.map((item) => item.dataset.nsGearCategory.trim()).filter(Boolean))];
    if (categories.length < 2) return;

    const buttons = ['', ...categories].map((category) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = category || 'All gear';
      button.setAttribute('aria-pressed', String(!category));
      button.addEventListener('click', () => {
        for (const option of buttons) option.setAttribute('aria-pressed', String(option === button));
        for (const item of items) item.hidden = Boolean(category && item.dataset.nsGearCategory.trim() !== category);
      });
      return button;
    });

    filters.append(...buttons);
    filters.hidden = false;
  }

  function mount(root) {
    syncHeader();
    for (const section of root.querySelectorAll('[data-ns-countdown]')) {
      const release = readRelease(section.dataset.nsCountdown);
      const label = section.querySelector('[data-ns-release-label]');
      if (Number.isFinite(release)) {
        countdowns.set(section, release);
        if (label) label.textContent = new Intl.DateTimeFormat(document.documentElement.lang || undefined, { dateStyle: 'long', timeStyle: 'short' }).format(release) + ' (local time)';
      } else {
        section.querySelector('[data-ns-date-error]')?.removeAttribute('hidden');
        if (label) label.hidden = true;
      }
    }
    tickCountdowns();
    if (countdowns.size && !countdownTimer) countdownTimer = window.setInterval(tickCountdowns, 1000);

    if (revealObserver && !motion.matches && !window.Shopify?.designMode) {
      for (const item of root.querySelectorAll('[data-ns-reveal]')) revealObserver.observe(item);
    }
    for (const time of root.querySelectorAll('[data-ns-event-time]')) localizeEventTime(time);
    for (const template of root.querySelectorAll('[data-ns-background-video]')) setupBackground(template);
    for (const shelf of root.querySelectorAll('[data-ns-gear-shelf]')) setupGearFilters(shelf);
  }

  document.addEventListener('click', (event) => {
    const play = event.target.closest('[data-ns-play]');
    if (play && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      const screen = play.closest('[data-ns-film]');
      const player = screen.querySelector('template')?.content.cloneNode(true);
      if (player) {
        event.preventDefault();
        screen.replaceChildren(player);
        screen.querySelector('iframe').focus();
        screen.closest('.ns-film').querySelector('[data-ns-watch-link]')?.removeAttribute('hidden');
      }
    }

    const link = event.target.closest('.ns-menu a');
    for (const menu of document.querySelectorAll('[data-ns-menu-details][open]')) {
      if (!menu.contains(event.target) || link) menu.open = false;
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const menu = event.target.closest('[data-ns-menu-details][open]');
    if (!menu) return;
    menu.open = false;
    menu.querySelector('summary').focus();
  });

  window.addEventListener('scroll', syncHeader, { passive: true });
  window.addEventListener('pageshow', syncHeader);
  document.addEventListener('shopify:section:load', (event) => mount(event.target));
  document.addEventListener('shopify:section:unload', (event) => {
    for (const section of event.target.querySelectorAll('[data-ns-countdown]')) countdowns.delete(section);
    for (const item of event.target.querySelectorAll('[data-ns-reveal]')) revealObserver?.unobserve?.(item);
    tickCountdowns();
  });
  motion.addEventListener('change', () => {
    if (!motion.matches) {
      for (const template of document.querySelectorAll('[data-ns-background-video]')) setupBackground(template);
    }
  });
  mount(document);
})();
