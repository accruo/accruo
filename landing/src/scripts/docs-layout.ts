const STORAGE_KEY = 'accruo:docs:sidebar-scroll';

function isReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function readStoredScroll(): number | null {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw === null) return null;
    const parsed = Number(raw);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
  } catch {
    return null;
  }
}

function writeStoredScroll(value: number): void {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, String(Math.round(value)));
  } catch {
    // Ignore storage access errors in private browsing.
  }
}

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
}

function initDocsShell(shell: HTMLElement): void {
  const banner = shell.querySelector<HTMLElement>('[data-docs-banner]');
  const header = shell.querySelector<HTMLElement>('[data-docs-header]');
  const sidebarWrap = shell.querySelector<HTMLElement>('[data-docs-nav-wrap]');
  const sidebarScroll = shell.querySelector<HTMLElement>('[data-docs-nav-scroll]');
  const searchBox = shell.querySelector<HTMLElement>('[data-docs-search]');
  const searchInput = shell.querySelector<HTMLInputElement>('[data-docs-search-input]');
  const emptyNotice = shell.querySelector<HTMLElement>('[data-docs-search-empty]');
  const outlineLinks = Array.from(
    shell.querySelectorAll<HTMLAnchorElement>('[data-docs-outline-link]'),
  );
  const article = shell.querySelector<HTMLElement>('[data-docs-article]');
  const mobileSectionLabel = shell.querySelector<HTMLElement>('[data-docs-mobile-section]');

  // ── 1. Floating Header State Machine ───────────────────────────────────
  let headerState: 'static' | 'entering' | 'floating' | 'exiting' = 'static';
  let exitTimer: number | null = null;

  function setHeaderState(next: 'static' | 'entering' | 'floating' | 'exiting'): void {
    headerState = next;
    if (header) header.dataset.state = next;
  }

  function updateHeader(initial = false): void {
    if (!banner || !header) return;
    const pastBanner = banner.getBoundingClientRect().bottom <= 0;

    if (pastBanner) {
      if (exitTimer !== null) {
        window.clearTimeout(exitTimer);
        exitTimer = null;
      }
      if (headerState === 'floating') return;
      if (initial || isReducedMotion() || headerState === 'exiting') {
        setHeaderState('floating');
        return;
      }
      setHeaderState('entering');
      void header.offsetHeight;
      setHeaderState('floating');
      return;
    }

    if (headerState === 'static' || headerState === 'exiting') return;
    if (initial || isReducedMotion()) {
      setHeaderState('static');
      return;
    }

    setHeaderState('exiting');
    exitTimer = window.setTimeout(() => {
      exitTimer = null;
      if (banner.getBoundingClientRect().bottom > 0) {
        setHeaderState('static');
      }
    }, 120);
  }

  // ── 2. Sidebar Scroll Masks, Arrows, Persistence & Filter ──────────────
  function syncSidebarEdges(): void {
    if (!sidebarWrap || !sidebarScroll) return;
    const { scrollTop, clientHeight, scrollHeight } = sidebarScroll;
    const moreAbove = scrollTop > 2;
    const moreBelow = scrollTop + clientHeight < scrollHeight - 2;

    sidebarWrap.toggleAttribute('data-more-above', moreAbove);
    sidebarWrap.toggleAttribute('data-more-below', moreBelow);
    sidebarScroll.toggleAttribute('data-more-above', moreAbove);
    sidebarScroll.toggleAttribute('data-more-below', moreBelow);
  }

  if (sidebarScroll && sidebarWrap) {
    const storedScroll = readStoredScroll();
    const activeLink = sidebarScroll.querySelector<HTMLElement>('a[aria-current="page"]');

    if (storedScroll !== null) {
      sidebarScroll.scrollTop = storedScroll;
    }

    if (activeLink) {
      const linkRect = activeLink.getBoundingClientRect();
      const scrollRect = sidebarScroll.getBoundingClientRect();
      const linkTop = linkRect.top - scrollRect.top + sidebarScroll.scrollTop;
      const linkBottom = linkTop + linkRect.height;
      const viewTop = sidebarScroll.scrollTop + 40;
      const viewBottom = sidebarScroll.scrollTop + sidebarScroll.clientHeight - 56;
      if (storedScroll === null || linkTop < viewTop || linkBottom > viewBottom) {
        const targetTop = linkTop - sidebarScroll.clientHeight / 2 + linkRect.height / 2;
        sidebarScroll.scrollTop = Math.max(0, targetTop);
      }
    }

    syncSidebarEdges();

    sidebarScroll.addEventListener(
      'scroll',
      () => {
        syncSidebarEdges();
        writeStoredScroll(sidebarScroll.scrollTop);
      },
      { passive: true },
    );

    sidebarWrap.querySelectorAll<HTMLButtonElement>('[data-dir]').forEach((arrow) => {
      arrow.addEventListener('click', () => {
        const dir = arrow.dataset.dir === 'up' ? -1 : 1;
        const delta = Math.max(120, Math.round(sidebarScroll.clientHeight * 0.6));
        sidebarScroll.scrollBy({
          top: dir * delta,
          behavior: isReducedMotion() ? 'instant' : 'smooth',
        });
      });
    });

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(() => syncSidebarEdges());
      observer.observe(sidebarScroll);
    }
  }

  function applySearchFilter(rawQuery: string): void {
    const query = rawQuery.trim().toLowerCase();
    if (searchBox) searchBox.dataset.hasQuery = query.length > 0 ? 'true' : 'false';

    if (!sidebarScroll) return;
    const groups = Array.from(sidebarScroll.querySelectorAll<HTMLElement>('[data-docs-nav-group]'));
    let visibleTotal = 0;

    for (const group of groups) {
      const items = Array.from(group.querySelectorAll<HTMLElement>('[data-docs-nav-item]'));
      let visibleInGroup = 0;
      for (const item of items) {
        const text = (item.textContent ?? '').trim().toLowerCase();
        const matches = query.length === 0 || text.includes(query);
        item.hidden = !matches;
        if (matches) {
          visibleInGroup += 1;
          visibleTotal += 1;
        }
      }
      group.hidden = visibleInGroup === 0;
    }

    if (emptyNotice) {
      emptyNotice.hidden = visibleTotal > 0;
    }
    syncSidebarEdges();
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => applySearchFilter(searchInput.value));
    searchInput.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        if (searchInput.value.length > 0) {
          searchInput.value = '';
          applySearchFilter('');
        } else {
          searchInput.blur();
        }
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (
      !searchInput ||
      event.key !== '/' ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey ||
      isEditableElement(event.target)
    ) {
      return;
    }
    if (shell.querySelector('dialog[open]')) return;
    const style = window.getComputedStyle(searchInput);
    if (style.display === 'none' || searchInput.offsetParent === null) return;
    event.preventDefault();
    searchInput.focus();
    searchInput.select();
  });

  // ── 3. Outline 20% Viewport Tracking (rAF-throttled) ───────────────────
  const headings = article
    ? Array.from(article.querySelectorAll<HTMLElement>('h2[id], h3[id]'))
    : [];

  function updateOutline(): void {
    if (headings.length === 0) return;
    const threshold = window.innerHeight * 0.2;
    let active = headings[0];

    for (const heading of headings) {
      if (heading.getBoundingClientRect().top <= threshold) {
        active = heading;
      } else {
        break;
      }
    }

    const activeHref = `#${active.id}`;
    for (const link of outlineLinks) {
      if (link.getAttribute('href') === activeHref) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    }

    if (mobileSectionLabel) {
      mobileSectionLabel.textContent = (active.textContent ?? '').trim();
    }
  }

  // ── 4. Combined Scroll / Resize Driver ─────────────────────────────────
  let rafId = 0;

  function runScrollFrame(initial = false): void {
    rafId = 0;
    updateHeader(initial);
    updateOutline();
  }

  function scheduleScrollUpdate(): void {
    if (rafId !== 0) return;
    rafId = window.requestAnimationFrame(() => runScrollFrame(false));
  }

  window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
  window.addEventListener(
    'resize',
    () => {
      syncSidebarEdges();
      scheduleScrollUpdate();
    },
    { passive: true },
  );

  runScrollFrame(true);

  // ── 5. Narrow-Screen Bottom Sheets (<dialog showModal()>) ──────────────
  const dialogs = Array.from(shell.querySelectorAll<HTMLDialogElement>('dialog[data-docs-sheet]'));

  shell.querySelectorAll<HTMLButtonElement>('[data-open-sheet]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const targetId = trigger.dataset.openSheet;
      if (!targetId) return;
      const dialog = shell.querySelector<HTMLDialogElement>(`#${targetId}`);
      if (!dialog) return;

      for (const other of dialogs) {
        if (other !== dialog && other.open) other.close();
      }
      if (!dialog.open) {
        dialog.showModal();
      }

      window.requestAnimationFrame(() => {
        const current = dialog.querySelector<HTMLElement>(
          '[aria-current="page"], [aria-current="location"]',
        );
        current?.scrollIntoView({ block: 'center', behavior: 'instant' });
      });
    });
  });

  for (const dialog of dialogs) {
    dialog.querySelectorAll<HTMLButtonElement>('[data-close-sheet]').forEach((btn) => {
      btn.addEventListener('click', () => dialog.close());
    });

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) {
        const rect = dialog.getBoundingClientRect();
        const outside =
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom;
        if (outside) dialog.close();
        return;
      }

      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href]');
      if (!link) return;
      const href = link.getAttribute('href') ?? '';
      if (href.startsWith('#')) {
        event.preventDefault();
        const heading = document.getElementById(href.slice(1));
        dialog.close();
        if (heading) {
          heading.scrollIntoView({
            behavior: isReducedMotion() ? 'instant' : 'smooth',
            block: 'start',
          });
          window.history.replaceState(null, '', href);
        }
        return;
      }
      dialog.close();
    });
  }
}

document.querySelectorAll<HTMLElement>('[data-docs-shell]').forEach(initDocsShell);
