/**
 * SpendWise Unified UI Engine
 * Shared Icon Sprite, Single Global Theme System, Notifications, Modals & Navigation
 */
(function() {
  'use strict';

  // --- 1. Comprehensive Icon Sprite ---
  const SPRITE = `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">
<symbol id="i-home" viewBox="0 0 24 24"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/></symbol>
<symbol id="i-wallet" viewBox="0 0 24 24"><path d="M20 7H5a2 2 0 010-4h13v4"/><path d="M3 5v14a2 2 0 002 2h15V7"/><circle cx="16" cy="14" r="1"/></symbol>
<symbol id="i-receipt" viewBox="0 0 24 24"><path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6"/></symbol>
<symbol id="i-calendar" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/></symbol>
<symbol id="i-trend" viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/></symbol>
<symbol id="i-chart" viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></symbol>
<symbol id="i-target" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></symbol>
<symbol id="i-flag" viewBox="0 0 24 24"><path d="M5 22V4M5 4h13l-2 4 2 4H5"/></symbol>
<symbol id="i-settings" viewBox="0 0 24 24"><path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="18" cy="18" r="2"/></symbol>
<symbol id="i-logout" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></symbol>
<symbol id="i-moon" viewBox="0 0 24 24"><path d="M21 13A9 9 0 1111 3a7 7 0 0010 10z"/></symbol>
<symbol id="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></symbol>
<symbol id="i-bulb" viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 00-4 10c1 1 1 2 1 3h6c0-1 0-2 1-3a6 6 0 00-4-10z"/></symbol>
<symbol id="i-alert" viewBox="0 0 24 24"><path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h0"/></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></symbol>
<symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></symbol>
<symbol id="i-lock" viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/></symbol>
<symbol id="i-bell" viewBox="0 0 24 24"><path d="M6 8a6 6 0 0112 0c0 7 3 8 3 8H3s3-1 3-8M10 21h4"/></symbol>
<symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/></symbol>
<symbol id="i-users" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2 21a7 7 0 0114 0M16 4.5a3.5 3.5 0 010 7M18 21a7 7 0 00-3-5.7"/></symbol>
<symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></symbol>
<symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s7-6 7-12a7 7 0 10-14 0c0 6 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/></symbol>
<symbol id="i-phone" viewBox="0 0 24 24"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 006 6L16 13l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z"/></symbol>
<symbol id="i-camera" viewBox="0 0 24 24"><path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13" r="4"/></symbol>
<symbol id="i-plane" viewBox="0 0 24 24"><path d="M22 3L2 11l7 3 3 7z"/><path d="M22 3L9 14"/></symbol>
<symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 21s-9-6-9-12a5 5 0 019-3 5 5 0 019 3c0 6-9 12-9 12z"/></symbol>
<symbol id="i-utensils" viewBox="0 0 24 24"><path d="M6 3v8a2 2 0 004 0V3M8 3v18M18 21V3c-3 1-4 5-4 9h4"/></symbol>
<symbol id="i-film" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 12h18"/></symbol>
<symbol id="i-book" viewBox="0 0 24 24"><path d="M3 4h7a2 2 0 012 2v14a2 2 0 00-2-2H3zM21 4h-7a2 2 0 00-2 2v14a2 2 0 012-2h7z"/></symbol>
<symbol id="i-car" viewBox="0 0 24 24"><path d="M3 16v-4l2-5h14l2 5v4zM3 16v2M21 16v2M3 12h18"/></symbol>
<symbol id="i-bag" viewBox="0 0 24 24"><path d="M5 8h14l1 13H4z"/><path d="M9 8V6a3 3 0 016 0v2"/></symbol>
<symbol id="i-calc" viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h1M12 12h1M8 16h1M12 16h1"/></symbol>
<symbol id="i-upload" viewBox="0 0 24 24"><path d="M12 16V4M7 9l5-5 5 5M4 20h16"/></symbol>
<symbol id="i-download" viewBox="0 0 24 24"><path d="M12 4v12M7 11l5 5 5-5M4 20h16"/></symbol>
<symbol id="i-grad" viewBox="0 0 24 24"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/></symbol>
<symbol id="i-bank" viewBox="0 0 24 24"><path d="M3 10l9-6 9 6zM5 10v8M10 10v8M14 10v8M19 10v8M3 21h18"/></symbol>
<symbol id="i-laptop" viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="11" rx="1"/><path d="M2 20h20"/></symbol>
<symbol id="i-mobile" viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></symbol>
<symbol id="i-life" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/><path d="M5.6 5.6l3.9 3.9M14.5 14.5l3.9 3.9M18.4 5.6l-3.9 3.9M9.5 14.5l-3.9 3.9"/></symbol>
<symbol id="i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></symbol>
<symbol id="i-zap" viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></symbol>
<symbol id="i-link" viewBox="0 0 24 24"><path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/></symbol>
<symbol id="i-palette" viewBox="0 0 24 24"><path d="M12 3a9 9 0 100 18c1.5 0 2-1 1.5-2s0-2 1.5-2h2a3 3 0 003-3c0-6-4-11-8-11z"/><circle cx="8" cy="11" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16" cy="11" r="1"/></symbol>
<symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></symbol>
<symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></symbol>
<symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>
<symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>
<symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></symbol>
<symbol id="i-printer" viewBox="0 0 24 24"><path d="M7 9V3h10v6M7 17H4v-7h16v7h-3"/><rect x="7" y="14" width="10" height="7"/></symbol>
<symbol id="i-down-right" viewBox="0 0 24 24"><path d="M7 7l10 10M17 8v9H8"/></symbol>
<symbol id="i-up-right" viewBox="0 0 24 24"><path d="M7 17L17 7M8 7h9v9"/></symbol>
<symbol id="i-trophy" viewBox="0 0 24 24"><path d="M8 4h8v6a4 4 0 01-8 0zM8 6H4v2a3 3 0 003 3M16 6h4v2a3 3 0 01-3 3M12 14v4M8 21h8"/></symbol>
<symbol id="i-brain" viewBox="0 0 24 24"><path d="M9 4a3 3 0 00-3 3 3 3 0 00-2 5 3 3 0 002 5 3 3 0 006 1V4a3 3 0 00-3 0zM15 4a3 3 0 013 3 3 3 0 012 5 3 3 0 01-2 5 3 3 0 01-6 1V4"/></symbol>
<symbol id="i-hourglass" viewBox="0 0 24 24"><path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9"/></symbol>
<symbol id="i-card" viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/></symbol>
<symbol id="i-compass" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></symbol>
<symbol id="i-layout" viewBox="0 0 24 24"><rect x="3" y="3" width="8" height="10" rx="2"/><rect x="13" y="3" width="8" height="6" rx="2"/><rect x="13" y="11" width="8" height="10" rx="2"/><rect x="3" y="15" width="8" height="6" rx="2"/></symbol>
<symbol id="i-trash" viewBox="0 0 24 24"><path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2M10 11v6M14 11v6"/></symbol>
<symbol id="i-edit" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></symbol>
<symbol id="i-chevron-down" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></symbol>
<symbol id="i-chevron-up" viewBox="0 0 24 24"><path d="M18 15l-6-6-6 6"/></symbol>
<symbol id="i-refresh" viewBox="0 0 24 24"><path d="M21 12a9 9 0 11-2.64-6.36"/><path d="M21 3v6h-6"/></symbol>
<symbol id="i-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></symbol>
<symbol id="i-more-horizontal" viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></symbol>
</svg>`;

  // --- 2. Single Global Theme System ---
  const STORAGE_KEY = 'spendwiseTheme';

  function getSavedTheme() {
    try {
      let v = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('spendwise_theme');
      if (!v && localStorage.getItem('sw-dark') === '1') v = 'dark';
      if (v === 'dark' || v === 'light') return v;
    } catch (_) {}
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function updateThemeToggles(isDark) {
    // When isDark is true, show Sun icon so user knows clicking will switch to light
    const iconId = isDark ? 'i-sun' : 'i-moon';
    const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';
    const targets = document.querySelectorAll('#themeToggle, #theme, [data-theme-toggle]');

    targets.forEach(el => {
      el.innerHTML = `<svg class="ic" aria-hidden="true"><use href="#${iconId}" /></svg>`;
      el.setAttribute('aria-label', label);
      el.setAttribute('title', label);
      el.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    });

    // Synchronize switches (settings.html uses darkThemeSwitch, other pages may use darkMode)
    const switches = document.querySelectorAll('#darkMode, #darkThemeSwitch');
    switches.forEach(sw => {
      if (sw && sw.checked !== isDark) {
        sw.checked = isDark;
      }
    });
  }

  function applyTheme(theme, persist = false) {
    const isDark = (theme === 'dark');
    const activeTheme = isDark ? 'dark' : 'light';

    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.setAttribute('data-theme', activeTheme);
    document.documentElement.style.colorScheme = activeTheme;

    if (document.body) {
      document.body.classList.toggle('dark', isDark);
      document.body.setAttribute('data-theme', activeTheme);
      document.body.style.colorScheme = activeTheme;
    }

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, activeTheme);
        localStorage.setItem('spendwise_theme', activeTheme);
        localStorage.setItem('sw-dark', isDark ? '1' : '0');
      } catch (_) {}
    }

    updateThemeToggles(isDark);

    // Notify listeners (e.g. Chart.js redraws on Dashboard & Reports)
    window.dispatchEvent(new CustomEvent('spendwise-theme-change', {
      detail: { theme: activeTheme, isDark }
    }));
  }

  function toggleTheme() {
    const isDark = document.documentElement.classList.contains('dark') ||
                   document.documentElement.getAttribute('data-theme') === 'dark';
    applyTheme(isDark ? 'light' : 'dark', true);
  }

  // Expose global SpendWise Theme API
  window.SpendWiseTheme = {
    get: getSavedTheme,
    apply: applyTheme,
    set: function(theme) {
      applyTheme(theme, true);
    },
    toggle: toggleTheme,
    updateIcons: updateThemeToggles
  };

  // Immediate early initialization to prevent theme flashing
  (function initEarlyTheme() {
    const saved = getSavedTheme();
    const isDark = (saved === 'dark');
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.setAttribute('data-theme', saved);
    document.documentElement.style.colorScheme = saved;
    if (document.body) {
      document.body.classList.toggle('dark', isDark);
      document.body.setAttribute('data-theme', saved);
      document.body.style.colorScheme = saved;
    }
  })();

  // --- 3. Unified Toast Notification API ---
  function ensureToastContainer() {
    let container = document.getElementById('spendwiseToastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'spendwiseToastContainer';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    return container;
  }

  window.showToast = function(message, type = 'success', duration = 3200) {
    if (typeof type === 'boolean') {
      type = type ? 'error' : 'success';
    }

    const container = ensureToastContainer();
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    let iconSymbol = 'i-check';
    if (type === 'error') iconSymbol = 'i-alert';
    else if (type === 'warning') iconSymbol = 'i-hourglass';
    else if (type === 'info') iconSymbol = 'i-bulb';

    toast.innerHTML = `<svg class="ic"><use href="#${iconSymbol}" /></svg><span>${escapeHTML(message)}</span>`;
    container.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.add('show');
    });

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 320);
    }, duration);

    // Also sync with legacy inline #toast elements if present
    const legacyToast = document.getElementById('toast');
    if (legacyToast && legacyToast !== toast) {
      legacyToast.textContent = message;
      legacyToast.className = `toast show ${type}`;
      setTimeout(() => legacyToast.classList.remove('show'), duration);
    }
  };

  // --- 4. Confirmation Dialog Modal API ---
  window.spendwiseConfirm = function({
    title = 'Confirm Action',
    message = 'Are you sure you want to proceed?',
    confirmText = 'Confirm',
    cancelText = 'Cancel',
    danger = false,
    isDestructive = false
  } = {}) {
    const isDanger = Boolean(danger || isDestructive);
    const prevFocus = document.activeElement;
    return new Promise(resolve => {
      const backdrop = document.createElement('div');
      backdrop.className = 'sw-modal-backdrop';
      backdrop.innerHTML = `
        <div class="sw-modal-content" role="dialog" aria-modal="true" aria-labelledby="swModalTitle">
          <h3 id="swModalTitle" style="margin:0 0 10px;font-size:18px;">${escapeHTML(title)}</h3>
          <p style="margin:0 0 22px;color:var(--muted);font-size:14px;line-height:1.5;">${escapeHTML(message)}</p>
          <div style="display:flex;justify-content:flex-end;gap:10px;">
            <button type="button" class="btn btn-secondary" id="swModalCancel">
              ${escapeHTML(cancelText)}
            </button>
            <button type="button" class="btn ${isDanger ? 'btn-danger' : ''}" id="swModalConfirm">
              ${escapeHTML(confirmText)}
            </button>
          </div>
        </div>
      `;

      document.body.appendChild(backdrop);
      requestAnimationFrame(() => {
        backdrop.classList.add('open');
        backdrop.querySelector('#swModalCancel')?.focus();
      });

      const close = result => {
        document.removeEventListener('keydown', keyHandler);
        backdrop.classList.remove('open');
        setTimeout(() => {
          backdrop.remove();
          if (prevFocus && typeof prevFocus.focus === 'function') {
            try { prevFocus.focus(); } catch (_) {}
          }
        }, 200);
        resolve(result);
      };

      backdrop.querySelector('#swModalCancel').onclick = () => close(false);
      backdrop.querySelector('#swModalConfirm').onclick = () => close(true);
      backdrop.onclick = e => {
        if (e.target === backdrop) close(false);
      };

      const keyHandler = e => {
        if (e.key === 'Escape') {
          close(false);
        }
      };
      document.addEventListener('keydown', keyHandler);
    });
  };

  function escapeHTML(str) {
    return String(str ?? '').replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  // --- 5. Main Boot & Wiring ---
  function bootSpendWiseUI() {
    if (window.__swUiBooted) return;
    window.__swUiBooted = true;

    // Inject sprite if not present
    if (!document.getElementById('spendwise-icons')) {
      const div = document.createElement('div');
      div.id = 'spendwise-icons';
      div.style.display = 'none';
      div.innerHTML = SPRITE;
      document.body.insertAdjacentElement('afterbegin', div);
    }

    // Mark app pages so decorative background shapes do not compete with ledger data
    const isAppPage = ['/dashboard', '/income', '/expenses', '/budget', '/reports', '/goals', '/settings'].some(p => location.pathname.startsWith(p));
    if (isAppPage) {
      document.body.classList.add('sw-app-page');
    }

    // Inject subtle geometric Passbook Ledger background shapes on public/auth pages only
    if (!isAppPage && !document.getElementById('swBgCanvas')) {
      const bg = document.createElement('div');
      bg.id = 'swBgCanvas';
      bg.className = 'sw-bg-canvas';
      bg.setAttribute('aria-hidden', 'true');
      bg.innerHTML = `
        <div class="sw-bg-shape sw-bg-seal">
          <svg viewBox="0 0 200 200" fill="none" stroke="currentColor">
            <circle cx="100" cy="100" r="88" stroke-width="1.2" stroke-dasharray="6 6" />
            <circle cx="100" cy="100" r="68" stroke-width="1.4" />
            <circle cx="100" cy="100" r="44" stroke-width="1" stroke-dasharray="3 5" />
            <path d="M100 6v14M100 180v14M6 100h14M180 100h14" stroke-width="1.4" />
          </svg>
        </div>
        <div class="sw-bg-shape sw-bg-arc">
          <svg viewBox="0 0 180 180" fill="none" stroke="currentColor">
            <path d="M20 20h60M20 20v60" stroke-width="1.5" />
            <path d="M20 130A110 110 0 0 0 130 20" stroke-width="1.2" stroke-dasharray="5 5" />
            <circle cx="48" cy="48" r="10" stroke-width="1.2" />
            <path d="M48 34v28M34 48h28" stroke-width="1" />
          </svg>
        </div>
        <div class="sw-bg-shape sw-bg-rings">
          <svg viewBox="0 0 160 160" fill="none" stroke="currentColor">
            <circle cx="62" cy="70" r="36" stroke-width="1.3" />
            <circle cx="94" cy="70" r="36" stroke-width="1.3" />
            <circle cx="78" cy="98" r="36" stroke-width="1.1" stroke-dasharray="4 4" />
          </svg>
        </div>
        <div class="sw-bg-shape sw-bg-diamond">
          <svg viewBox="0 0 160 160" fill="none" stroke="currentColor">
            <rect x="34" y="34" width="92" height="92" transform="rotate(45 80 80)" stroke-width="1.3" />
            <rect x="50" y="50" width="60" height="60" transform="rotate(45 80 80)" stroke-width="1.1" stroke-dasharray="4 4" />
            <circle cx="80" cy="80" r="5" fill="currentColor" stroke="none" />
          </svg>
        </div>
        <div class="sw-bg-shape sw-bg-lines">
          <svg viewBox="0 0 220 110" fill="none" stroke="currentColor">
            <path d="M12 24h180M12 46h150M12 68h196M12 90h120" stroke-width="1.2" />
            <path d="M36 10v90" stroke-width="1.4" stroke-dasharray="3 4" />
          </svg>
        </div>
        <div class="sw-bg-shape sw-bg-poly1">
          <svg viewBox="0 0 60 60" fill="none" stroke="currentColor">
            <polygon points="30,6 54,48 6,48" stroke-width="1.4" />
            <circle cx="30" cy="34" r="4" stroke-width="1.2" />
          </svg>
        </div>
        <div class="sw-bg-shape sw-bg-poly2">
          <svg viewBox="0 0 48 48" fill="none" stroke="currentColor">
            <rect x="10" y="10" width="28" height="28" rx="4" transform="rotate(15 24 24)" stroke-width="1.4" />
            <path d="M24 17v14M17 24h14" stroke-width="1.2" />
          </svg>
        </div>
      `;
      document.body.insertAdjacentElement('afterbegin', bg);
    }

    // Process [data-i] icons
    document.querySelectorAll('[data-i]').forEach(el => {
      const iconName = el.dataset.i;
      el.innerHTML = `<svg class="ic"><use href="#i-${iconName}" /></svg>` + el.innerHTML;
      el.removeAttribute('data-i');
    });

    // Apply active theme to document and body
    const activeTheme = getSavedTheme();
    applyTheme(activeTheme, false);

    // Bind Theme Toggle Buttons
    document.addEventListener('click', e => {
      const btn = e.target.closest('#themeToggle, #theme, [data-theme-toggle]');
      if (btn) {
        e.preventDefault();
        toggleTheme(e);
      }
    });

    // Bind Dark Theme Switches if present in settings or preferences
    const dmSwitches = document.querySelectorAll('#darkMode, #darkThemeSwitch');
    dmSwitches.forEach(dmSwitch => {
      dmSwitch.checked = (getSavedTheme() === 'dark');
      dmSwitch.addEventListener('change', () => {
        applyTheme(dmSwitch.checked ? 'dark' : 'light', true);
      });
    });

    // Listen to OS system preference changes (if user hasn't explicitly set preference)
    try {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
        if (!localStorage.getItem(STORAGE_KEY) && !localStorage.getItem('spendwise_theme')) {
          applyTheme(e.matches ? 'dark' : 'light', false);
        }
      });
    } catch (_) {}

    // Compact Layout Switch
    const clSwitch = document.getElementById('compactLayout');
    if (clSwitch) {
      clSwitch.addEventListener('change', () => {
        document.body.classList.toggle('compact-mode', clSwitch.checked);
      });
    }

    // --- Mobile Sidebar Navigation Drawer & Scrim ---
    function ensureScrim() {
      let scrim = document.getElementById('scrim') || document.getElementById('sidebarScrim') || document.querySelector('.scrim, .sidebar-scrim');
      if (!scrim) {
        scrim = document.createElement('div');
        scrim.className = 'scrim';
        scrim.id = 'scrim';
        document.body.appendChild(scrim);
      }
      return scrim;
    }

    const scrim = ensureScrim();
    const toggleMenu = open => {
      const willOpen = typeof open === 'boolean' ? open : !document.body.classList.contains('open');
      document.body.classList.toggle('open', willOpen);
      const side = document.getElementById('side') || document.getElementById('sidebar') || document.querySelector('.side, .sidebar');
      if (side) {
        side.classList.toggle('open', willOpen);
      }
      if (scrim) {
        scrim.classList.toggle('show', willOpen);
      }
    };

    document.addEventListener('click', e => {
      if (e.target.closest('#menu, #mobileMenu, .menu-btn, .mobile-menu-btn')) {
        e.preventDefault();
        toggleMenu();
      } else if (e.target.closest('#scrim, #sidebarScrim, .scrim, .sidebar-scrim') || (document.body.classList.contains('open') && !e.target.closest('.side, .sidebar'))) {
        toggleMenu(false);
      }
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && document.body.classList.contains('open')) {
        toggleMenu(false);
      }
    });

    // --- Active Link Highlighting in Sidebar & Navbar ---
    const currentPath = window.location.pathname.replace(/\/$/, '') || '/';
    document.querySelectorAll('.dash-nav a, .sidebar-bottom a, .nav a, .nav-links a').forEach(a => {
      const href = a.getAttribute('href');
      if (!href) return;
      const cleanHref = href.split('?')[0].split('#')[0].replace(/\/$/, '') || '/';
      if (cleanHref === currentPath) {
        a.classList.add('active', 'on');
        a.setAttribute('aria-current', 'page');
        const parentLi = a.closest('li');
        if (parentLi) parentLi.classList.add('active');
      }
    });

    // --- Profile Dropdown Menus ---
    const profileBtn = document.getElementById('profileBtn');
    const profileMenu = document.getElementById('profileMenu');
    if (profileBtn && profileMenu && !profileBtn.dataset.swProfileBound) {
      profileBtn.dataset.swProfileBound = 'true';
      profileBtn.addEventListener('click', e => {
        e.stopPropagation();
        const isOpen = profileMenu.classList.toggle('show');
        profileBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
      document.addEventListener('click', e => {
        if (!e.target.closest('.profile')) {
          profileMenu.classList.remove('show');
          profileBtn.setAttribute('aria-expanded', 'false');
        }
      });
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && profileMenu.classList.contains('show')) {
          profileMenu.classList.remove('show');
          profileBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    // --- Global Unified Logout Handler ---
    async function handleLogout(e) {
      if (e) e.preventDefault();
      try {
        await fetch('/api/logout', { method: 'POST', credentials: 'same-origin' });
      } catch (_) {}
      try {
        localStorage.removeItem('spendwiseUser');
      } catch (_) {}
      window.location.href = '/login';
    }

    document.querySelectorAll('#logout, #logoutBtn, #profileLogout, #logoutLink, #sidebarLogout').forEach(el => {
      el.addEventListener('click', handleLogout);
    });

    // --- 6. Top Navigation Progress Bar Engine ---
    function ensureTopProgressBar() {
      let bar = document.getElementById('sw-progress-bar');
      if (!bar) {
        bar = document.createElement('div');
        bar.id = 'sw-progress-bar';
        document.body.appendChild(bar);
      }
      return bar;
    }

    function startTopProgressBar() {
      const bar = ensureTopProgressBar();
      bar.classList.add('active');
      bar.style.width = '28%';
      setTimeout(() => {
        if (bar.classList.contains('active')) {
          bar.style.width = '78%';
        }
      }, 70);
    }

    function finishTopProgressBar() {
      const bar = document.getElementById('sw-progress-bar');
      if (!bar) return;
      bar.style.width = '100%';
      setTimeout(() => {
        bar.classList.remove('active');
        setTimeout(() => {
          bar.style.width = '0%';
        }, 180);
      }, 140);
    }

    // --- Page transitions & internal navigation ---
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href]');
      if (!a || e.metaKey || e.ctrlKey || a.target || a.hasAttribute('download')) return;
      const href = a.getAttribute('href');
      if (!href || href[0] === '#' || /^(https?:|mailto:|tel:|javascript:)/.test(href)) return;
      if (href === window.location.pathname + window.location.search) return;

      e.preventDefault();
      startTopProgressBar();
      document.body.classList.add('leaving');
      setTimeout(() => {
        window.location.href = href;
      }, 160);
    });

    window.addEventListener('pageshow', e => {
      document.body.classList.remove('leaving');
      finishTopProgressBar();
    });

    // --- 7. Compatibility Helpers (No decorative animations) ---
    window.spendwiseConfetti = function() {};

    window.spendwiseAnimateNumber = function(el, targetTextOrNum) {
      if (!el) return;
      if (targetTextOrNum !== undefined) {
        el.textContent = targetTextOrNum;
      }
    };

    function prefersReducedMotion() {
      return typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    window.spendwiseHighlightRow = function(rowEl) {
      if (!rowEl || prefersReducedMotion()) return;
      rowEl.classList.remove('sw-row-new');
      void rowEl.offsetWidth;
      rowEl.classList.add('sw-row-new');
      setTimeout(() => rowEl.classList.remove('sw-row-new'), 1300);
    };

    window.spendwiseAnimateProgress = function(container = document) {
      if (!container) return;
      const bars = container.querySelectorAll('.progress-fill, .progress-bar, .bar-fill, .track i');
      const reduced = prefersReducedMotion();
      bars.forEach(bar => {
        const targetWidth = bar.getAttribute('data-width') || bar.style.width;
        if (!targetWidth) return;
        const numPercent = parseFloat(targetWidth) || 0;
        if (bar.classList.contains('progress-fill') || bar.classList.contains('progress-bar')) {
          bar.classList.remove('warning', 'danger');
          bar.removeAttribute('data-danger');
          if (numPercent >= 100) {
            bar.classList.add('danger');
            bar.setAttribute('data-danger', 'true');
          } else if (numPercent >= 80) {
            bar.classList.add('warning');
          }
        }
        if (reduced) {
          bar.style.width = targetWidth;
          return;
        }
        bar.style.width = '0%';
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            bar.style.width = targetWidth;
          });
        });
      });
    };

    window.spendwiseAnimateDelete = function(rowElement, callback) {
      if (!rowElement || !rowElement.parentNode || prefersReducedMotion()) {
        if (rowElement && rowElement.parentNode) {
          rowElement.parentNode.removeChild(rowElement);
        }
        if (callback) callback();
        return Promise.resolve();
      }
      rowElement.classList.add('sw-row-removing');
      return new Promise(resolve => {
        setTimeout(() => {
          if (rowElement.parentNode) {
            rowElement.parentNode.removeChild(rowElement);
          }
          if (callback) callback();
          resolve();
        }, 180);
      });
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootSpendWiseUI);
  } else {
    bootSpendWiseUI();
  }
})();

/* ===== Notification bell (self-contained; injects itself into .top-actions) ===== */
(function(){
  function initBell(){
    var themeBtn = document.getElementById('themeToggle');
    var bar = document.querySelector('.top-actions');
    if(!bar && themeBtn && document.querySelector('header.top, .top')){
      bar = themeBtn.parentElement;
    }
    if(!bar || document.getElementById('notifBtn')) return;

    var wrap = document.createElement('div');
    wrap.className = 'notif-wrap';
    wrap.innerHTML =
      '<button class="notif-btn" id="notifBtn" type="button" aria-label="Notifications" title="Notifications">' +
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>' +
        '<span class="notif-badge" id="notifBadge">0</span>' +
      '</button>' +
      '<div class="notif-panel" id="notifPanel"></div>';

    if(themeBtn && bar.contains(themeBtn)){
      bar.insertBefore(wrap, themeBtn);
    } else {
      bar.insertBefore(wrap, bar.firstChild);
    }

    var btn = wrap.querySelector('#notifBtn');
    var badge = wrap.querySelector('#notifBadge');
    var panel = wrap.querySelector('#notifPanel');
    var items = [];

    function esc(v){
      return String(v == null ? '' : v).replace(/[&<>"']/g, function(c){
        return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c];
      });
    }

    function ago(iso){
      var d = new Date(iso);
      if(isNaN(d)) return '';
      var s = Math.floor((Date.now() - d.getTime()) / 1000);
      if(s < 60) return 'Just now';
      if(s < 3600) return Math.floor(s / 60) + ' min ago';
      if(s < 86400) return Math.floor(s / 3600) + ' h ago';
      return Math.floor(s / 86400) + ' d ago';
    }

    function setBadge(n){
      badge.textContent = n > 9 ? '9+' : n;
      badge.classList.toggle('show', n > 0);
    }

    function render(){
      var html = '<div class="notif-head"><span>Notifications</span><button type="button" id="notifReadAll">Mark all read</button></div>';
      if(!items.length){
        html += '<div class="notif-empty">You are all caught up.</div>';
      } else {
        html += items.map(function(n){
          return '<div class="notif-item ' + (n.is_read ? '' : 'unread ') + esc(n.severity) + '" data-id="' + n.id + '">' +
            '<span class="notif-dot"></span>' +
            '<div class="notif-body">' +
              '<p class="notif-title">' + esc(n.title) + '</p>' +
              '<p class="notif-msg">' + esc(n.message) + '</p>' +
              '<div class="notif-time">' + esc(ago(n.created_at)) + '</div>' +
            '</div>' +
            '<button class="notif-x" type="button" data-del="' + n.id + '" aria-label="Dismiss">&times;</button>' +
          '</div>';
        }).join('');
      }
      panel.innerHTML = html;
    }

    // Toast only alerts newer than the last one this browser has seen
    function toastNew(){
      var maxId = 0;
      items.forEach(function(n){ if(n.id > maxId) maxId = n.id; });
      var last = null;
      try { last = localStorage.getItem('swLastNotifId'); } catch(e) {}
      if(last !== null && window.showToast){
        items.filter(function(n){ return n.id > Number(last) && !n.is_read && n.severity !== 'info'; })
             .slice(0, 2)
             .forEach(function(n){ window.showToast(n.title + ': ' + n.message, 'error'); });
      }
      try { localStorage.setItem('swLastNotifId', String(maxId)); } catch(e) {}
    }

    async function load(){
      try {
        var r = await fetch('/api/notifications', {headers: {'Accept': 'application/json'}});
        if(!r.ok) return;
        var d = await r.json();
        if(!d.success) return;
        items = d.notifications || [];
        setBadge(d.unread_count || 0);
        render();
        toastNew();
      } catch(e) { console.error(e); }
    }

    btn.addEventListener('click', function(e){
      e.stopPropagation();
      panel.classList.toggle('show');
    });

    document.addEventListener('click', function(e){
      if(!wrap.contains(e.target)) panel.classList.remove('show');
    });

    panel.addEventListener('click', async function(e){
      e.stopPropagation();
      var del = e.target.closest('[data-del]');
      if(del){
        await fetch('/api/notifications/' + del.getAttribute('data-del'), {method: 'DELETE'});
        return load();
      }
      if(e.target.id === 'notifReadAll'){
        await fetch('/api/notifications/read-all', {method: 'POST'});
        return load();
      }
      var row = e.target.closest('.notif-item');
      if(row && row.classList.contains('unread')){
        await fetch('/api/notifications/' + row.getAttribute('data-id') + '/read', {method: 'POST'});
        return load();
      }
    });

    window.refreshNotifications = load;
    load();
    setInterval(function(){ if(!document.hidden) load(); }, 60000);
  }

  // --- 7. 60-Day Account Policy Calendar Enforcement Engine ---
  const POLICY_DAYS = 60;
  let policyData = null;
  let policyFetchPromise = null;

  function parseISODateStr(val) {
    if (!val) return '';
    return String(val).slice(0, 10);
  }

  function computePolicyFromUser(user) {
    if (!user || (!user.created_at && !user.policy_min_date)) return null;
    let minDate = user.policy_min_date || parseISODateStr(user.created_at);
    let maxDate = user.policy_max_date;
    if (!maxDate && minDate) {
      const d = new Date(minDate + "T00:00:00");
      d.setDate(d.getDate() + POLICY_DAYS);
      maxDate = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    }
    const minMonth = user.policy_min_month || (minDate ? minDate.slice(0, 7) : '');
    const maxMonth = user.policy_max_month || (maxDate ? maxDate.slice(0, 7) : '');
    return {
      minDate,
      maxDate,
      minMonth,
      maxMonth,
      createdAt: user.created_at,
      expiryDate: user.expiry_date || maxDate,
      daysRemaining: user.days_remaining
    };
  }

  function formatDateNice(dateStr) {
    if (!dateStr) return '';
    const parts = dateStr.slice(0, 10).split('-');
    if (parts.length < 3) return dateStr;
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const m = parseInt(parts[1], 10) - 1;
    return `${parseInt(parts[2], 10)} ${months[m] || parts[1]} ${parts[0]}`;
  }

  async function fetchPolicy(force) {
    if (policyData && !force) return policyData;
    if (policyFetchPromise) return policyFetchPromise;

    policyFetchPromise = (async () => {
      // 0. Try reading rendered min/max directly from DOM
      try {
        const renderedDate = document.querySelector('#expense_date, #date, input[type="date"][min][max]');
        if (renderedDate && renderedDate.min && renderedDate.max && renderedDate.min.length === 10 && renderedDate.max.length === 10) {
          policyData = {
            minDate: renderedDate.min,
            maxDate: renderedDate.max,
            minMonth: renderedDate.min.slice(0, 7),
            maxMonth: renderedDate.max.slice(0, 7),
            createdAt: renderedDate.min,
            expiryDate: renderedDate.max
          };
        }
      } catch (_) {}

      // 1. Try cached user or session
      try {
        const cached = JSON.parse(sessionStorage.getItem('spendwise_policy') || localStorage.getItem('spendwiseUser') || 'null');
        const computed = computePolicyFromUser(cached);
        if (computed) policyData = computed;
      } catch (_) {}

      // 2. Fetch /api/trial for fresh dates
      try {
        const res = await fetch('/api/trial', { credentials: 'same-origin', headers: { 'Accept': 'application/json' } });
        if (res.ok) {
          const d = await res.json();
          if (d.success && (d.min_date || d.created_at)) {
            const minDate = d.min_date || parseISODateStr(d.created_at);
            const maxDate = d.max_date || parseISODateStr(d.expiry_date);
            policyData = {
              minDate,
              maxDate,
              minMonth: d.min_month || (minDate ? minDate.slice(0, 7) : ''),
              maxMonth: d.max_month || (maxDate ? maxDate.slice(0, 7) : ''),
              createdAt: d.created_at,
              expiryDate: d.expiry_date,
              daysRemaining: d.days_remaining
            };
            try { sessionStorage.setItem('spendwise_policy', JSON.stringify(policyData)); } catch(_) {}
            return policyData;
          }
        }
      } catch (_) {}

      // 3. Fallback to /api/me
      try {
        const res = await fetch('/api/me', { credentials: 'same-origin', headers: { 'Accept': 'application/json' } });
        if (res.ok) {
          const d = await res.json();
          if (d.success && d.user) {
            if (d.user.currency && window.SpendWiseCurrency) {
              window.SpendWiseCurrency.setCode(d.user.currency);
            }
            const computed = computePolicyFromUser(d.user);
            if (computed) {
              policyData = computed;
              try { sessionStorage.setItem('spendwise_policy', JSON.stringify(policyData)); } catch(_) {}
              return policyData;
            }
          }
        }
      } catch (_) {}

      return policyData;
    })();

    const res = await policyFetchPromise;
    policyFetchPromise = null;
    return res;
  }

  function clampDate(dateStr) {
    if (!policyData || !dateStr) return dateStr;
    const d = String(dateStr).slice(0, 10);
    if (policyData.minDate && d < policyData.minDate) return policyData.minDate;
    if (policyData.maxDate && d > policyData.maxDate) return policyData.maxDate;
    return d;
  }

  function clampMonth(monthStr) {
    if (!policyData || !monthStr) return monthStr;
    const m = String(monthStr).slice(0, 7);
    if (policyData.minMonth && m < policyData.minMonth) return policyData.minMonth;
    if (policyData.maxMonth && m > policyData.maxMonth) return policyData.maxMonth;
    return m;
  }

  function isDateOutOfBounds(dateStr) {
    if (!policyData || !dateStr) return false;
    const d = String(dateStr).slice(0, 10);
    if (d.length < 10) return false;
    if (policyData.minDate && d < policyData.minDate) return true;
    if (policyData.maxDate && d > policyData.maxDate) return true;
    return false;
  }

  function isMonthOutOfBounds(monthStr) {
    if (!policyData || !monthStr) return false;
    const m = String(monthStr).slice(0, 7);
    if (m.length < 7) return false;
    if (policyData.minMonth && m < policyData.minMonth) return true;
    if (policyData.maxMonth && m > policyData.maxMonth) return true;
    return false;
  }

  function getSafeDefaultDate() {
    const today = new Date();
    const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
    if (!policyData) return todayStr;
    return clampDate(todayStr);
  }

  function getSafeDefaultMonth() {
    const today = new Date();
    const todayM = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;
    if (!policyData) return todayM;
    return clampMonth(todayM);
  }

  function applyToInput(el) {
    if (!el || el.dataset.noPolicy === 'true') return;
    const isMonth = el.type === 'month' || el.id === 'budget_month';

    // If policyData is not yet set, inspect element's own min/max
    if (!policyData && el.min && el.max) {
      if (isMonth) {
        policyData = { minMonth: el.min, maxMonth: el.max };
      } else {
        policyData = {
          minDate: el.min,
          maxDate: el.max,
          minMonth: el.min.slice(0, 7),
          maxMonth: el.max.slice(0, 7)
        };
      }
    }

    if (!policyData) return;

    const minVal = isMonth ? policyData.minMonth : policyData.minDate;
    const maxVal = isMonth ? policyData.maxMonth : policyData.maxDate;

    if (minVal) el.min = minVal;
    if (maxVal) el.max = maxVal;

    el.setAttribute('data-policy-enforced', 'true');
    const label = `60-Day Policy Limit: ${formatDateNice(policyData.minDate || minVal)} to ${formatDateNice(policyData.maxDate || maxVal)}`;
    el.title = label;

    // Attach guard listeners if not already bound
    if (!el.dataset.policyBound) {
      el.dataset.policyBound = 'true';

      const updateValidity = function() {
        const val = el.value;
        if (!val) {
          el.setCustomValidity('');
          return;
        }
        if (isMonth) {
          if (isMonthOutOfBounds(val)) {
            el.setCustomValidity(`Month must be between ${minVal} and ${maxVal} under our 60-day policy.`);
          } else {
            el.setCustomValidity('');
          }
        } else {
          if (isDateOutOfBounds(val)) {
            el.setCustomValidity(`Date must be between ${policyData.minDate || minVal} and ${policyData.maxDate || maxVal} under our 60-day policy.`);
          } else {
            el.setCustomValidity('');
          }
        }
      };

      const changeOrBlurHandler = function() {
        const val = el.value;
        if (!val) return;
        if (isMonth) {
          if (isMonthOutOfBounds(val)) {
            const clamped = clampMonth(val);
            el.value = clamped;
            el.setCustomValidity('');
            if (window.showToast) {
              window.showToast(`Selected month is outside your 60-day account limit (${minVal} to ${maxVal}). Adjusted to ${clamped}.`, 'error');
            }
          }
        } else {
          if (isDateOutOfBounds(val)) {
            const clamped = clampDate(val);
            el.value = clamped;
            el.setCustomValidity('');
            if (window.showToast) {
              window.showToast(`Selected date is outside your 60-day account limit (${formatDateNice(policyData.minDate)} to ${formatDateNice(policyData.maxDate)}). Adjusted to ${clamped}.`, 'error');
            }
          }
        }
      };

      el.addEventListener('input', updateValidity);
      el.addEventListener('change', changeOrBlurHandler);
      el.addEventListener('blur', changeOrBlurHandler);
    }

    // Clamp current value if needed
    if (el.value) {
      if (isMonth && isMonthOutOfBounds(el.value)) {
        el.value = clampMonth(el.value);
      } else if (!isMonth && isDateOutOfBounds(el.value)) {
        el.value = clampDate(el.value);
      }
    }
  }

  function updateHintElements() {
    if (!policyData) return;
    const readable = `${formatDateNice(policyData.minDate)} – ${formatDateNice(policyData.maxDate)}`;
    const monthReadable = `${policyData.minMonth} – ${policyData.maxMonth}`;

    const hints = [
      { id: 'expenseDateHint', text: `60-day window: ${readable}`, tip: `SpendWise stores entries within 60 days of account creation (${readable}). Dates outside this window cannot be picked.` },
      { id: 'incomeDateHint', text: `60-day window: ${readable}`, tip: `SpendWise stores entries within 60 days of account creation (${readable}). Dates outside this window cannot be picked.` },
      { id: 'goalDeadlineHint', text: `60-day window: ${readable}`, tip: `Goal target dates must fall between ${readable}.` },
      { id: 'reportsDateHint', text: `60-day window: ${readable}`, tip: `Report data is retained for ${readable}.` },
      { id: 'budgetMonthHint', text: `60-day window: ${monthReadable}`, tip: `Budgets can be created for months between ${monthReadable}.` }
    ];

    hints.forEach(h => {
      const el = document.getElementById(h.id);
      if (!el) return;
      el.innerHTML = '';
      const span = document.createElement('span');
      span.textContent = h.text;
      el.appendChild(span);

      const wrap = document.createElement('span');
      wrap.className = 'sw-policy-wrap';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sw-info-tip-btn';
      btn.setAttribute('aria-label', 'About 60-day date policy');
      btn.setAttribute('aria-expanded', 'false');
      btn.textContent = 'i';
      const pop = document.createElement('span');
      pop.className = 'sw-info-popover';
      pop.setAttribute('role', 'tooltip');
      pop.textContent = h.tip;
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const isOpen = wrap.classList.toggle('open');
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
      wrap.appendChild(btn);
      wrap.appendChild(pop);
      el.appendChild(wrap);
    });

    if (!window.__swPolicyTipDocBound) {
      window.__swPolicyTipDocBound = true;
      document.addEventListener('click', () => {
        document.querySelectorAll('.sw-policy-wrap.open').forEach(w => {
          w.classList.remove('open');
          w.querySelector('.sw-info-tip-btn')?.setAttribute('aria-expanded', 'false');
        });
      });
    }
  }

  function applyToAll() {
    if (!policyData) return;
    const selectors = [
      '#expense_date',
      '#date',
      '#deadline',
      '#fromDate',
      '#toDate',
      '#budget_month',
      'input[type="date"]',
      'input[type="month"]'
    ];
    document.querySelectorAll(selectors.join(',')).forEach(applyToInput);
    updateHintElements();
    window.dispatchEvent(new CustomEvent('spendwise-policy-ready', { detail: policyData }));
  }

  window.SpendWisePolicy = {
    DAYS: POLICY_DAYS,
    get data() { return policyData; },
    setPolicy: function(data) {
      if (data) {
        policyData = computePolicyFromUser(data) || data;
        try { sessionStorage.setItem('spendwise_policy', JSON.stringify(policyData)); } catch(_) {}
        applyToAll();
      }
    },
    fetchPolicy,
    clampDate,
    clampMonth,
    isDateOutOfBounds,
    isMonthOutOfBounds,
    getSafeDefaultDate,
    getSafeDefaultMonth,
    formatDateNice,
    applyToInput,
    applyToAll
  };

  async function initPolicy() {
    await fetchPolicy();
    applyToAll();
  }

  function initBrandLogo() {
    const isAppPage = ['/income', '/expenses', '/budget', '/goals', '/reports', '/settings', '/dashboard'].some(p => location.pathname.startsWith(p));
    if (isAppPage) {
      document.querySelectorAll('.dash-brand, aside .brand, .sidebar .brand, .side .brand').forEach(el => {
        if (el.tagName === 'A') {
          el.href = '/';
          el.setAttribute('title', 'Home');
        } else {
          el.style.cursor = 'pointer';
          el.setAttribute('title', 'Home');
          if (!el.dataset.boundHome) {
            el.dataset.boundHome = 'true';
            el.addEventListener('click', () => { window.location.href = '/'; });
          }
        }
      });
    }
  }

  // ========================================================================
  // GLOBAL CURRENCY PREFERENCE ENGINE
  // ========================================================================
  const CURRENCY_MAP = {
    INR: { code: 'INR', symbol: '₹', locale: 'en-IN' },
    USD: { code: 'USD', symbol: '$', locale: 'en-US' },
    EUR: { code: 'EUR', symbol: '€', locale: 'en-IE' },
    GBP: { code: 'GBP', symbol: '£', locale: 'en-GB' }
  };

  function getCurrencyCode() {
    try {
      const saved = localStorage.getItem('spendwiseCurrency');
      if (saved && CURRENCY_MAP[saved]) return saved;
    } catch (_) {}
    return 'INR';
  }

  function getCurrencyMeta() {
    return CURRENCY_MAP[getCurrencyCode()] || CURRENCY_MAP.INR;
  }

  function formatMoney(val, decimals = 2) {
    const meta = getCurrencyMeta();
    const num = Number(val || 0);
    return meta.symbol + num.toLocaleString(meta.locale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  }

  function applyCurrencyDom() {
    const meta = getCurrencyMeta();
    document.querySelectorAll('.currency, .amount-wrap > span').forEach(el => {
      if (['₹', '$', '€', '£'].includes(el.textContent.trim())) {
        el.textContent = meta.symbol;
      }
    });
    document.querySelectorAll('label').forEach(lbl => {
      if (/\([₹$€£]\)/.test(lbl.textContent)) {
        lbl.textContent = lbl.textContent.replace(/\([₹$€£]\)/g, `(${meta.symbol})`);
      }
    });
    document.querySelectorAll('.stat-value, .stat-val, .vl').forEach(el => {
      const txt = el.textContent.trim();
      if (/^[₹$€£]0(?:\.00)?$/.test(txt)) {
        el.textContent = meta.symbol + txt.slice(1);
      }
    });
  }

  function setCurrencyCode(code) {
    const next = CURRENCY_MAP[code] ? code : 'INR';
    const prev = getCurrencyCode();
    try { localStorage.setItem('spendwiseCurrency', next); } catch (_) {}
    document.documentElement.setAttribute('data-currency', next);
    applyCurrencyDom();
    if (next !== prev) {
      window.dispatchEvent(new CustomEvent('spendwise-currency-change', { detail: CURRENCY_MAP[next] }));
    }
  }

  window.SpendWiseCurrency = {
    getCode: getCurrencyCode,
    getSymbol: () => getCurrencyMeta().symbol,
    getLocale: () => getCurrencyMeta().locale,
    setCode: setCurrencyCode,
    format: formatMoney,
    applyDom: applyCurrencyDom
  };

  // ========================================================================
  // SHARED CSV EXPORT & DATE RANGE FILTER HELPERS
  // ========================================================================
  function csvCell(v) {
    let s = String(v ?? '');
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    if (/[",\r\n]/.test(s)) s = '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  window.SpendWiseExportCSV = function(filename, headers, rows) {
    const lines = [headers.map(csvCell).join(',')];
    (rows || []).forEach(r => lines.push(r.map(csvCell).join(',')));
    const blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      URL.revokeObjectURL(url);
      a.remove();
    }, 100);
  };

  window.SpendWiseDateRange = {
    getBounds: function(preset, customFrom, customTo) {
      const now = new Date();
      const fmt = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      if (!preset || preset === 'all') return { from: '', to: '' };
      if (preset === 'this-month') {
        const f = new Date(now.getFullYear(), now.getMonth(), 1);
        const t = new Date(now.getFullYear(), now.getMonth() + 1, 0);
        return { from: fmt(f), to: fmt(t) };
      }
      if (preset === 'last-30') {
        const f = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 29);
        const t = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        return { from: fmt(f), to: fmt(t) };
      }
      if (preset === 'last-90') {
        const f = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 89);
        const t = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        return { from: fmt(f), to: fmt(t) };
      }
      if (preset === 'custom') {
        return { from: customFrom || '', to: customTo || '' };
      }
      return { from: '', to: '' };
    },
    matches: function(dateStr, bounds) {
      if (!bounds || (!bounds.from && !bounds.to)) return true;
      const d = String(dateStr || '').slice(0, 10);
      if (!d) return false;
      if (bounds.from && d < bounds.from) return false;
      if (bounds.to && d > bounds.to) return false;
      return true;
    }
  };

  function bootExtras(){
    if (window.__swExtrasBooted) return;
    window.__swExtrasBooted = true;
    applyCurrencyDom();
    initBell();
    initPolicy();
    initBrandLogo();
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', bootExtras);
  } else {
    bootExtras();
  }
})();
