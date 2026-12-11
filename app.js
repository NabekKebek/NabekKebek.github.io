// ============================================================
// LANGUAGE SYSTEM
// ============================================================
function setLanguage(lang) {
  document.body.classList.remove('lang-fr', 'lang-en');
  document.body.classList.add('lang-' + lang);
  document.documentElement.lang = lang === 'fr' ? 'fr' : 'en';
  localStorage.setItem('nabek-lang', lang);
  document.getElementById('langOverlay').style.display = 'none';
}

function toggleLanguage() {
  const current = document.body.classList.contains('lang-en') ? 'en' : 'fr';
  const next = current === 'fr' ? 'en' : 'fr';
  setLanguage(next);
}

// Check saved language on load
(function() {
  const saved = localStorage.getItem('nabek-lang');
  if (saved) {
    document.body.classList.remove('lang-fr', 'lang-en');
    document.body.classList.add('lang-' + saved);
    document.documentElement.lang = saved === 'fr' ? 'fr' : 'en';
    document.getElementById('langOverlay').style.display = 'none';
  }
})();

// ============================================================
// TAB SYSTEM
// ============================================================
function showTab(tabId) {
  // Hide all panels
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  // Show target panel
  const target = document.getElementById(tabId);
  if (target) target.classList.add('active');
  // Update nav buttons
  document.querySelectorAll('.tab-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.tab === tabId);
  });
  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
  // Save active tab
  localStorage.setItem('nabek-tab', tabId);
}

// Restore active tab on load
(function() {
  const savedTab = localStorage.getItem('nabek-tab');
  if (savedTab && document.getElementById(savedTab)) {
    showTab(savedTab);
  }
})();

// Initialize links filter on page load
(function() {
  if (document.getElementById('linkSearch')) {
    filterLinks();
  }
})();

// ============================================================
// THEME TOGGLE
// ============================================================
function toggleTheme() {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  localStorage.setItem('nabek-theme', isDark ? 'dark' : 'light');
}

// Restore theme on load
(function() {
  const savedTheme = localStorage.getItem('nabek-theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark');
  }
})();

// ============================================================
// SEARCH / FILTER LINKS
// ============================================================
function filterLinks() {
  const query = document.getElementById('linkSearch').value.toLowerCase();
  const rows = document.querySelectorAll('#linkList .link-row');
  let visible = 0;
  rows.forEach(row => {
    const text = row.textContent.toLowerCase();
    const match = text.includes(query);
    row.style.display = match ? 'flex' : 'none';
    if (match) visible++;
  });
  document.getElementById('noLinks').style.display = visible === 0 ? 'block' : 'none';
}

// ============================================================
// CONTACT FORM — CONNECTÉ À FORMSPREE
// ============================================================
// Les formulaires utilisent action="https://formspree.io/f/ID"
// Crée un compte gratuit sur https://formspree.io/





// ============================================================
// SUB-TAB SYSTEM (Personnel)
// ============================================================
function showSubTab(subTabId) {
  const activeTab = document.querySelector('.tab-panel.active');
  if (!activeTab) return;
  activeTab.querySelectorAll('.sub-tab-panel').forEach(p => p.classList.remove('active'));
  const target = activeTab.querySelector('#' + subTabId);
  if (target) target.classList.add('active');
  activeTab.querySelectorAll('.sub-tab-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.subtab === subTabId);
  });
}
// ============================================================
// KEYBOARD NAVIGATION
// ============================================================
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    const overlay = document.getElementById('langOverlay');
    if (overlay && overlay.style.display !== 'none') {
      // Default to French if they press Escape
      setLanguage('fr');
    }
  }
});
