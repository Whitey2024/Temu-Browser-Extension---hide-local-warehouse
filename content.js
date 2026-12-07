(function () {
  'use strict';

  // Labels that indicate a Local Warehouse / local listing.
  // Keep these relatively specific to reduce false positives.
  const LOCAL_PATTERNS = [
    /local\s*warehouse/i,
    /^local$/i,
    /ships\s*from\s*(nearby|local)/i,
    /no\s*import\s*charges.*local/i,
    /yerel\s*depo/i,          // Turkish
    /^yerel$/i,
    /entrepôt\s*local/i,      // French
    /magazzino\s*locale/i,    // Italian
    /almacén\s*local/i,       // Spanish
    /lokales\s*lager/i        // German
  ];

  let enabled = true;
  let hiddenCount = 0;
  let debounceTimer = null;

  // Load saved preference
  chrome.storage.sync.get({ enabled: true }, (data) => {
    enabled = data.enabled !== false;
    if (enabled) {
      runFilter();
    }
  });

  // React to toggle from popup
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'sync' && changes.enabled) {
      enabled = changes.enabled.newValue;
      if (enabled) {
        runFilter();
      } else {
        // Show previously hidden items
        document.querySelectorAll('[data-temu-local-hidden="true"]').forEach((el) => {
          el.style.display = '';
          el.removeAttribute('data-temu-local-hidden');
        });
        hiddenCount = 0;
        updateBadge(0);
      }
    }
  });

  function matchesLocalLabel(text) {
    if (!text) return false;
    const cleaned = text.trim();
    return LOCAL_PATTERNS.some((re) => re.test(cleaned));
  }

  function findProductCard(el) {
    // Prefer known / common Temu product card containers
    let card =
      el.closest('div[role="group"]') ||
      el.closest('[data-tooltip]') ||
      el.closest('div[class*="goods"]') ||
      el.closest('div[class*="product"]') ||
      el.closest('div[class*="item"]');

    if (card) {
      // Climb one or two levels if the matched element is deep inside the card
      // so we hide the whole listing tile rather than a small badge.
      let parent = card.parentElement;
      if (parent && parent.children.length <= 3) {
        // Likely a wrapper
        const grand = parent.parentElement;
        if (grand && grand.querySelectorAll('img').length > 0) {
          return grand;
        }
        return parent;
      }
      return card;
    }

    // Fallback: walk up a few levels looking for a container that has an image + price-like content
    let current = el;
    for (let i = 0; i < 6 && current; i++) {
      current = current.parentElement;
      if (!current) break;
      if (current.querySelector('img') && current.textContent.length > 20) {
        return current;
      }
    }
    return el.parentElement || el;
  }

  function hideIfLocal(node) {
    if (!enabled || !node || node.nodeType !== Node.ELEMENT_NODE) return;

    // Check the node itself and its direct text
    const text = node.textContent || '';
    if (!matchesLocalLabel(text) && !matchesLocalLabel(node.getAttribute?.('aria-label'))) {
      // Also check short child spans/divs that often hold the badge
      const shortChildren = node.querySelectorAll('span, div, p, label');
      let found = false;
      for (const child of shortChildren) {
        const t = (child.textContent || '').trim();
        if (t.length < 40 && matchesLocalLabel(t)) {
          found = true;
          break;
        }
      }
      if (!found) return;
    }

    const card = findProductCard(node);
    if (!card || card.getAttribute('data-temu-local-hidden') === 'true') return;

    // Extra safety: don't hide the entire page
    if (card === document.body || card === document.documentElement) return;
    if (card.offsetHeight > window.innerHeight * 0.8) return;

    card.style.display = 'none';
    card.setAttribute('data-temu-local-hidden', 'true');
    hiddenCount += 1;
  }

  function scanPage() {
    if (!enabled) return;

    // Fast path: look at spans and short text nodes that commonly hold the badge
    const candidates = document.querySelectorAll('span, div, p, label, a');
    for (const el of candidates) {
      const t = (el.textContent || '').trim();
      if (t.length > 0 && t.length < 50 && matchesLocalLabel(t)) {
        hideIfLocal(el);
      }
    }

    updateBadge(hiddenCount);
  }

  function runFilter() {
    if (!enabled) return;
    scanPage();
  }

  function updateBadge(count) {
    try {
      chrome.runtime.sendMessage({ type: 'updateBadge', count }).catch(() => {});
    } catch (e) {
      // Extension context may be invalidated
    }
  }

  // Initial run + delayed runs for late-loaded content
  runFilter();
  setTimeout(runFilter, 800);
  setTimeout(runFilter, 2000);

  // Observe DOM changes (infinite scroll, SPA navigation, etc.)
  const observer = new MutationObserver(() => {
    if (!enabled) return;
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(runFilter, 250);
  });

  observer.observe(document.documentElement || document.body, {
    childList: true,
    subtree: true
  });

  // Also re-run on history changes (Temu is an SPA)
  const pushState = history.pushState;
  history.pushState = function () {
    pushState.apply(this, arguments);
    setTimeout(runFilter, 400);
  };
  window.addEventListener('popstate', () => setTimeout(runFilter, 400));
})();
