/* Shared JS for the static practicals site.
   - Handles repository title sync when configured
   - Adds copy-to-clipboard for code blocks with visual feedback
   - Highlights active nav links, smooth scroll, and back-to-top button
*/

/* ========== Configuration & helpers ========== */

const repoOwner = document.querySelector('meta[name="repo-owner"]')?.content || '';
const repoName = document.querySelector('meta[name="repo-name"]')?.content || '';

function setSiteTitle(title) {
  document.title = title;
  const titleEl = document.getElementById('site-title');
  if (titleEl) titleEl.textContent = title;
}

/* ========== Get repo name from GitHub API (only when repo-name meta is set) ========== */
async function resolveRepoName() {
  if (!repoOwner || !repoName) {
    return;
  }

  const api = `https://api.github.com/repos/${encodeURIComponent(repoOwner)}/${encodeURIComponent(repoName)}`;
  try {
    const resp = await fetch(api, { cache: 'no-store' });
    if (!resp.ok) throw new Error('network');
    const json = await resp.json();
    const name = json.name || `${repoOwner}/${repoName}`;
    setSiteTitle(name);
  } catch (e) {
    const inferred = inferFromLocation() || repoName;
    if (inferred) setSiteTitle(inferred);
  }
}

function inferFromLocation() {
  try {
    const segs = location.pathname.split('/').filter(Boolean);
    if (segs.length >= 1) return segs[segs.length - 1];
  } catch (e) { /* ignore */ }
  return null;
}

/* ========== Copy to clipboard ========== */

async function copyCodeToClipboard(codeEl) {
  if (!codeEl) return false;
  const text = codeEl.innerText;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      // fall back
    }
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    document.body.removeChild(ta);
    return true;
  } catch (e) {
    document.body.removeChild(ta);
    return false;
  }
}

function initCopyButtons() {
  const buttons = document.querySelectorAll('.copy-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', async () => {
      const targetId = btn.dataset.copyTarget;
      const codeEl = document.getElementById(targetId);
      if (!codeEl) return;

      const originalHTML = btn.innerHTML;
      btn.textContent = 'Copying…';
      btn.disabled = true;

      const ok = await copyCodeToClipboard(codeEl);
      if (ok) {
        btn.classList.add('success');
        btn.textContent = 'Copied ✓';
      } else {
        btn.textContent = 'Copy Failed';
      }

      setTimeout(() => {
        btn.classList.remove('success');
        btn.innerHTML = originalHTML;
        btn.disabled = false;
      }, 1500);
    });
  });
}

/* ========== Navigation & UI helpers ========== */

function initActiveNav() {
  const currentUrl = new URL(window.location.href);
  document.querySelectorAll('.nav a').forEach(link => {
    try {
      const linkUrl = new URL(link.getAttribute('href'), window.location.href);
      if (linkUrl.pathname === currentUrl.pathname) {
        link.classList.add('active');
      }
    } catch (e) { /* ignore */ }
  });
}

function initSmoothLinks() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
        if (history.replaceState) {
          history.replaceState(null, '', href);
        }
      }
    });
  });
}

function initBackToTop() {
  if (document.body.scrollHeight < window.innerHeight * 1.4) return;
  const btn = document.createElement('button');
  btn.className = 'back-to-top';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'Back to top');
  btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>';
  document.body.appendChild(btn);

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  const toggle = () => {
    btn.classList.toggle('visible', window.scrollY > 320);
  };
  window.addEventListener('scroll', toggle, { passive: true });
  toggle();
}

function initYearFilter() {
  const tabs = document.querySelectorAll('.year-tab');
  const sections = document.querySelectorAll('.year-section');
  if (!tabs.length || !sections.length) return;

  const applyFilter = (targetYear) => {
    tabs.forEach(t => t.classList.toggle('active', t.dataset.yearFilter === targetYear));
    sections.forEach(sec => {
      const show = targetYear === 'all' || sec.dataset.year === targetYear;
      sec.classList.toggle('hidden', !show);
    });
  };

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      applyFilter(tab.dataset.yearFilter);
    });
  });

  // Ensure clicking #msc-year-1 or #msc-year-2 nav anchors shows all sections
  document.querySelectorAll('a[href="#msc-year-1"], a[href="#msc-year-2"]').forEach(link => {
    link.addEventListener('click', () => {
      applyFilter('all');
    });
  });
}

/* ========== Init on DOMContentLoaded ========== */
document.addEventListener('DOMContentLoaded', () => {
  resolveRepoName();
  initCopyButtons();
  initActiveNav();
  initSmoothLinks();
  initBackToTop();
  initYearFilter();
});
