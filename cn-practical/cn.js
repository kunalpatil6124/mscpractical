/**
 * MSCPRACTICAL - Computer Networks Interactive Lab Controller
 * Handles practical switching, tab toggles, syntax copy actions, search, and responsive layout.
 */

document.addEventListener('DOMContentLoaded', () => {
  const sidebar = document.getElementById('lab-sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  const sidebarToggle = document.getElementById('sidebar-toggle');
  const searchInput = document.getElementById('search-input');
  const searchClear = document.getElementById('search-clear');
  const filterPills = document.querySelectorAll('.filter-pill');
  const sidebarItems = document.querySelectorAll('.sidebar-item');
  const practicalViews = document.querySelectorAll('.practical-view');

  let currentPracticalId = 'practical-1';
  let activeFilter = 'all';

  /* ===========================================================
     1. Navigation & State Management
     =========================================================== */
  function switchPractical(practicalId, updateHash = true) {
    const targetView = document.getElementById(practicalId);
    if (!targetView) return;

    currentPracticalId = practicalId;

    // Update active view
    practicalViews.forEach(view => {
      view.classList.toggle('active', view.id === practicalId);
    });

    // Update active sidebar item
    sidebarItems.forEach(item => {
      item.classList.toggle('active', item.dataset.target === practicalId);
    });

    if (updateHash) {
      if (history.pushState) {
        history.pushState(null, null, `#${practicalId}`);
      } else {
        location.hash = practicalId;
      }
    }

    // Close mobile sidebar if open
    closeMobileSidebar();

    // Scroll to top of stage
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });

    // Re-initialize icons in newly active view if needed
    if (window.lucide && typeof lucide.createIcons === 'function') {
      lucide.createIcons();
    }
  }

  // Handle URL hash on initial load
  function initFromHash() {
    const hash = window.location.hash.replace('#', '');
    if (hash && document.getElementById(hash)) {
      switchPractical(hash, false);
    } else {
      switchPractical('practical-1', false);
    }
  }

  // Listen to popstate / hashchange for browser back/forward buttons
  window.addEventListener('hashchange', () => {
    const hash = window.location.hash.replace('#', '');
    if (hash && document.getElementById(hash)) {
      switchPractical(hash, false);
    }
  });

  // Attach click to sidebar items
  sidebarItems.forEach(item => {
    item.addEventListener('click', () => {
      const target = item.dataset.target;
      switchPractical(target, true);
    });
  });

  // Attach click to prev/next buttons
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.target;
      if (target) {
        switchPractical(target, true);
      }
    });
  });

  /* ===========================================================
     2. Code Tab Switching (Server.py vs Client.py)
     =========================================================== */
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const parentId = btn.dataset.parent;
      const tabType = btn.dataset.tab; // 'server' or 'client'
      const parentView = document.getElementById(parentId);
      if (!parentView) return;

      // Update tab buttons
      parentView.querySelectorAll('.tab-btn').forEach(t => {
        t.classList.toggle('active', t.dataset.tab === tabType);
      });

      // Update code panels
      parentView.querySelectorAll('.code-panel').forEach(panel => {
        panel.classList.toggle('active', panel.dataset.panel === tabType);
      });

      // Update filename label in titlebar
      const filenameLabel = parentView.querySelector('.current-file-label');
      if (filenameLabel) {
        filenameLabel.textContent = tabType === 'server' ? 'server.py' : 'client.py';
      }
    });
  });

  /* ===========================================================
     3. Copy Code Utilities
     =========================================================== */
  async function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (err) {
        // Fallback below
      }
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      const successful = document.execCommand('copy');
      document.body.removeChild(ta);
      return successful;
    } catch (e) {
      document.body.removeChild(ta);
      return false;
    }
  }

  // Copy currently active tab code
  document.querySelectorAll('.copy-current-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const parentId = btn.dataset.parent;
      const parentView = document.getElementById(parentId);
      if (!parentView) return;

      const activeTabBtn = parentView.querySelector('.tab-btn.active');
      const activeType = activeTabBtn ? activeTabBtn.dataset.tab : 'server';

      const rawStore = parentView.querySelector(`.raw-code-store[data-raw-type="${activeType}"]`);
      if (!rawStore) return;

      const codeToCopy = rawStore.value;
      const btnText = btn.querySelector('.btn-text');
      const originalText = btnText ? btnText.textContent : 'Copy Code';

      const ok = await copyText(codeToCopy);
      if (ok) {
        btn.classList.add('success');
        if (btnText) btnText.textContent = `${activeType === 'server' ? 'Server' : 'Client'} Code Copied ✓`;
        setTimeout(() => {
          btn.classList.remove('success');
          if (btnText) btnText.textContent = originalText;
        }, 1800);
      }
    });
  });

  // Copy all code (server + client)
  document.querySelectorAll('.copy-all-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const parentId = btn.dataset.parent;
      const parentView = document.getElementById(parentId);
      if (!parentView) return;

      const practicalTitle = parentView.querySelector('.practical-title')?.textContent || 'Practical';
      const serverCode = parentView.querySelector('.raw-code-store[data-raw-type="server"]')?.value || '';
      const clientCode = parentView.querySelector('.raw-code-store[data-raw-type="client"]')?.value || '';

      const combined = [
        `# ====================================================================`,
        `# ${practicalTitle}`,
        `# Component: Server Implementation (server.py)`,
        `# ====================================================================`,
        ``,
        serverCode,
        ``,
        `# ====================================================================`,
        `# ${practicalTitle}`,
        `# Component: Client Implementation (client.py)`,
        `# ====================================================================`,
        ``,
        clientCode
      ].join('\n');

      const btnText = btn.querySelector('.btn-text');
      const originalText = btnText ? btnText.textContent : 'Copy All Code';

      const ok = await copyText(combined);
      if (ok) {
        btn.classList.add('success');
        if (btnText) btnText.textContent = 'All Code Copied ✓';
        setTimeout(() => {
          btn.classList.remove('success');
          if (btnText) btnText.textContent = originalText;
        }, 1800);
      }
    });
  });

  // Terminal command quick copy
  document.querySelectorAll('.term-copy-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const cmd = btn.dataset.cmd;
      if (!cmd) return;
      const ok = await copyText(cmd);
      if (ok) {
        btn.innerHTML = '<i data-lucide="check" style="color:#10b981; width:16px; height:16px;"></i>';
        if (window.lucide) lucide.createIcons();
        setTimeout(() => {
          btn.innerHTML = '<i data-lucide="copy" style="width:16px; height:16px;"></i>';
          if (window.lucide) lucide.createIcons();
        }, 1500);
      }
    });
  });

  /* ===========================================================
     4. Search & Filter
     =========================================================== */
  function applyFilters() {
    const query = (searchInput.value || '').toLowerCase().trim();

    sidebarItems.forEach(item => {
      const title = item.querySelector('.sidebar-item-title')?.textContent.toLowerCase() || '';
      const meta = item.querySelector('.sidebar-item-meta')?.textContent.toLowerCase() || '';
      const proto = item.dataset.proto || '';

      const matchesQuery = !query || title.includes(query) || meta.includes(query) || proto.includes(query);
      const matchesProto = activeFilter === 'all' || proto === activeFilter;

      if (matchesQuery && matchesProto) {
        item.style.display = 'flex';
      } else {
        item.style.display = 'none';
      }
    });

    if (searchClear) {
      searchClear.style.display = query ? 'flex' : 'none';
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }

  if (searchClear) {
    searchClear.addEventListener('click', () => {
      searchInput.value = '';
      applyFilters();
      searchInput.focus();
    });
  }

  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activeFilter = pill.dataset.filter;
      applyFilters();
    });
  });

  /* ===========================================================
     5. Mobile Sidebar Drawer
     =========================================================== */
  function openMobileSidebar() {
    if (sidebar) sidebar.classList.add('open');
    if (overlay) overlay.classList.add('open');
  }

  function closeMobileSidebar() {
    if (sidebar) sidebar.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
  }

  if (sidebarToggle) {
    sidebarToggle.addEventListener('click', openMobileSidebar);
  }

  if (overlay) {
    overlay.addEventListener('click', closeMobileSidebar);
  }

  /* ===========================================================
     6. Keyboard Navigation Shortcuts
     =========================================================== */
  document.addEventListener('keydown', (e) => {
    // Avoid interfering when user is typing in search input
    if (document.activeElement === searchInput) return;

    const currentNumMatch = currentPracticalId.match(/\d+/);
    if (!currentNumMatch) return;
    const currentNum = parseInt(currentNumMatch[0], 10);

    // Left Arrow -> Previous practical
    if (e.key === 'ArrowLeft' && currentNum > 1) {
      switchPractical(`practical-${currentNum - 1}`, true);
    }
    // Right Arrow -> Next practical
    else if (e.key === 'ArrowRight' && currentNum < 8) {
      switchPractical(`practical-${currentNum + 1}`, true);
    }
    // Number key '1' -> Server tab
    else if (e.key === '1') {
      const activeView = document.getElementById(currentPracticalId);
      const serverTab = activeView?.querySelector('.tab-btn[data-tab="server"]');
      if (serverTab) serverTab.click();
    }
    // Number key '2' -> Client tab
    else if (e.key === '2') {
      const activeView = document.getElementById(currentPracticalId);
      const clientTab = activeView?.querySelector('.tab-btn[data-tab="client"]');
      if (clientTab) clientTab.click();
    }
  });

  // Initialize view
  initFromHash();
});
