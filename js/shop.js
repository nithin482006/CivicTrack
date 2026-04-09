/* ============================================================
   CivicTrack — shop.js
   Shop page: filtering, sorting, comparison, FAQ accordion
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  initFilters();
  initPillTabs();
  initViewToggle();
  initCompare();
  initFAQ();
  initCartButtons();
  initMobileFilterToggle();

});

/* ── Sliding Pill Tab Filters ───────────────────────────────── */
function initPillTabs() {
  const slider   = document.getElementById('pill-slider');
  const tabs     = document.querySelectorAll('.pill-tab');
  const track    = document.querySelector('.pill-track');
  const pillWrap = document.querySelector('.filter-pill-tabs');
  if (!slider || !tabs.length || !track) return;

  function moveSlider(tab) {
    const trackRect  = track.getBoundingClientRect();
    const tabRect    = tab.getBoundingClientRect();
    const scrollLeft = pillWrap ? pillWrap.scrollLeft : 0;
    slider.style.width = tabRect.width + 'px';
    slider.style.left  = (tabRect.left - trackRect.left + scrollLeft) + 'px';
  }

  // Set initial slider position
  const initActive = document.querySelector('.pill-tab.active');
  if (initActive) setTimeout(() => moveSlider(initActive), 60);

  // Reposition on resize
  window.addEventListener('resize', () => {
    const cur = document.querySelector('.pill-tab.active');
    if (cur) moveSlider(cur);
  }, { passive: true });

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      moveSlider(tab);
      // Scroll tab into view on mobile
      tab.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      // Update filter state
      const cat = tab.dataset.cat;
      activeFilters.categories = cat === 'All' ? [] : [cat];
      applyFilters();
    });
  });
}

/* ── Product Data ───────────────────────────────────────────── */
const PRODUCTS = [
  { id: 'basic',       name: 'Basic Reporting',      desc: 'Submit and track civic issues',                    price: 0,    category: 'Core',       badge: 'popular',    features: ['Submit issues', 'Track status', 'Email updates'] },
  { id: 'priority',    name: 'Priority Reporting',   desc: 'Faster visibility for urgent issues',              price: 99,   category: 'Premium',    badge: 'fast',       features: ['Everything in Basic', 'Priority queue', 'Fast processing', 'SMS updates'] },
  { id: 'analytics',  name: 'Issue Analytics',       desc: 'Insights on local civic trends',                   price: 199,  category: 'Analytics',  badge: 'new',        suffix: '/mo', features: ['Trend graphs', 'Area heatmaps', 'Monthly reports', 'CSV export'] },
  { id: 'api',         name: 'API Access',            desc: 'Integrate civic data into your apps',              price: 499,  category: 'Developer',  badge: 'pro',        suffix: '/mo', features: ['REST API', 'Webhooks', 'Sandbox', 'SDK', '99.9% uptime'] },
  { id: 'dashboard',  name: 'City Dashboard',         desc: 'Admin panel for municipalities',                   price: 999,  category: 'Government', badge: 'enterprise', suffix: '/mo', features: ['Full admin', 'Custom branding', 'SLA', 'Dedicated support', 'Analytics'] },
  { id: 'verified',   name: 'Verified Badge',         desc: 'Highlight yourself as a trusted reporter',          price: 49,   category: 'Add-on',     badge: 'trusted',    features: ['Verified checkmark', 'Priority listing', 'Trust score boost'] },
  { id: 'bulk',        name: 'Bulk Reporting Tool',   desc: 'Upload multiple issues at once via CSV',            price: 299,  category: 'Utility',    badge: 'efficient',  features: ['CSV upload', 'Batch geocoding', 'Duplicate check', 'Bulk status track'] },
  { id: 'sms',         name: 'SMS Alerts',            desc: 'Get real-time updates via SMS',                    price: 29,   category: 'Notification', badge: 'convenient', suffix: '/mo', features: ['Status SMS', 'Resolution alerts', 'Custom keywords'] },
  { id: 'heatmap',    name: 'Geo Heatmaps',           desc: 'Visualize civic problem hotspots in your area',    price: 149,  category: 'Analytics',  badge: 'insightful', features: ['Live heatmap', 'Time filters', 'Share maps', 'Embed support'] },
  { id: 'moderation', name: 'Community Moderation',   desc: 'Tools for local leaders & community managers',     price: 199,  category: 'Governance', badge: 'leader',     suffix: '/mo', features: ['Approve/reject issues', 'Moderation queue', 'Leader badge', 'Area ownership'] },
];

/* ── Filter State ───────────────────────────────────────────── */
let activeFilters = {
  categories:  [],
  maxPrice:    1000,
  badges:      [],
  sort:        'default',
  search:      '',
};

/* ── Render Products ────────────────────────────────────────── */
function renderProducts(products) {
  const grid     = document.querySelector('.products-grid');
  const countEl  = document.querySelector('.results-count span');
  const noResult = document.querySelector('.no-results');
  if (!grid) return;

  const cards = grid.querySelectorAll('.product-card');
  let visible = 0;

  cards.forEach(card => {
    const pid = card.dataset.id;
    const p   = products.find(x => x.id === pid);
    if (p) { card.classList.remove('hidden'); visible++; }
    else    { card.classList.add('hidden'); }
  });

  if (countEl) countEl.textContent = visible;
  if (noResult) noResult.classList.toggle('visible', visible === 0);
}

/* ── Apply Filters ──────────────────────────────────────────── */
function applyFilters() {
  let result = [...PRODUCTS];

  // Category
  if (activeFilters.categories.length > 0) {
    result = result.filter(p => activeFilters.categories.includes(p.category));
  }

  // Price
  result = result.filter(p => p.price <= activeFilters.maxPrice);

  // Search
  if (activeFilters.search.trim()) {
    const q = activeFilters.search.toLowerCase();
    result = result.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }

  // Sort
  switch (activeFilters.sort) {
    case 'price-asc':  result.sort((a,b) => a.price - b.price); break;
    case 'price-desc': result.sort((a,b) => b.price - a.price); break;
    case 'name-asc':   result.sort((a,b) => a.name.localeCompare(b.name)); break;
    case 'name-desc':  result.sort((a,b) => b.name.localeCompare(a.name)); break;
    default: break;
  }

  renderProducts(result);
}

/* ── Init Filters ───────────────────────────────────────────── */
function initFilters() {
  // Category checkboxes
  document.querySelectorAll('.category-filter').forEach(cb => {
    cb.addEventListener('change', () => {
      activeFilters.categories = [...document.querySelectorAll('.category-filter:checked')]
        .map(c => c.value);
      applyFilters();
    });
  });

  // Price range
  const priceRange = document.getElementById('price-range');
  const priceValue = document.getElementById('price-value');
  if (priceRange) {
    priceRange.addEventListener('input', () => {
      activeFilters.maxPrice = parseInt(priceRange.value);
      if (priceValue) priceValue.textContent = priceRange.value == 1000 ? 'Any' : `₹${priceRange.value}`;
      applyFilters();
    });
  }

  // Sort select
  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      activeFilters.sort = sortSelect.value;
      applyFilters();
    });
  }

  // Search
  const searchInput = document.getElementById('shop-search');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      activeFilters.search = searchInput.value;
      applyFilters();
    });
  }

  // Reset
  const resetBtn = document.querySelector('.filter-reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      activeFilters = { categories: [], maxPrice: 1000, badges: [], sort: 'default', search: '' };
      document.querySelectorAll('.category-filter').forEach(cb => cb.checked = false);
      if (priceRange) { priceRange.value = 1000; }
      if (priceValue)  priceValue.textContent = 'Any';
      if (sortSelect)  sortSelect.value = 'default';
      if (searchInput) searchInput.value = '';
      applyFilters();
    });
  }

  // Accordion filter sections
  document.querySelectorAll('.filter-section h5').forEach(heading => {
    heading.addEventListener('click', () => {
      heading.classList.toggle('open');
      const body = heading.nextElementSibling;
      if (body) {
        body.style.display = body.style.display === 'none' ? '' : 'none';
      }
    });
  });
}

/* ── View Toggle ────────────────────────────────────────────── */
function initViewToggle() {
  const grid    = document.querySelector('.products-grid');
  const gridBtn = document.getElementById('view-grid');
  const listBtn = document.getElementById('view-list');
  if (!grid) return;

  gridBtn && gridBtn.addEventListener('click', () => {
    grid.classList.remove('list-view');
    gridBtn.classList.add('active');
    listBtn && listBtn.classList.remove('active');
  });
  listBtn && listBtn.addEventListener('click', () => {
    grid.classList.add('list-view');
    listBtn.classList.add('active');
    gridBtn && gridBtn.classList.remove('active');
  });
}

/* ── Compare System ─────────────────────────────────────────── */
let compareList = [];

function initCompare() {
  const bar      = document.getElementById('compare-bar');
  const itemsWrap = document.getElementById('compare-bar-items');
  const modal    = document.getElementById('compare-modal');
  const closeBtn = document.getElementById('compare-modal-close');
  const compareNow = document.getElementById('compare-now-btn');

  document.querySelectorAll('.btn-compare').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const card  = btn.closest('.product-card');
      const pid   = card?.dataset.id;
      const pname = card?.dataset.name;
      if (!pid) return;

      if (btn.classList.contains('active')) {
        // Remove
        compareList = compareList.filter(x => x.id !== pid);
        btn.classList.remove('active');
        btn.title = 'Compare';
      } else {
        if (compareList.length >= 3) {
          showToast('Maximum 3 plans for comparison');
          return;
        }
        compareList.push({ id: pid, name: pname });
        btn.classList.add('active');
        btn.title = 'Remove from comparison';
      }

      updateCompareBar();
    });
  });

  function updateCompareBar() {
    if (!bar || !itemsWrap) return;
    bar.classList.toggle('visible', compareList.length > 0);

    itemsWrap.innerHTML = '';
    compareList.forEach(p => {
      const item = document.createElement('div');
      item.className = 'compare-bar-item';
      item.innerHTML = `
        <span>${p.name}</span>
        <span class="remove-compare" data-id="${p.id}" title="Remove">✕</span>
      `;
      itemsWrap.appendChild(item);
    });

    // Empty slots
    for (let i = compareList.length; i < 3; i++) {
      const slot = document.createElement('div');
      slot.className = 'compare-empty-slot';
      slot.textContent = '+ Add plan';
      itemsWrap.appendChild(slot);
    }

    // Remove listeners
    itemsWrap.querySelectorAll('.remove-compare').forEach(x => {
      x.addEventListener('click', () => {
        const pid = x.dataset.id;
        compareList = compareList.filter(c => c.id !== pid);
        document.querySelectorAll(`.btn-compare[data-id="${pid}"]`).forEach(b => b.classList.remove('active'));
        // Also remove active on product card  
        document.querySelectorAll(`.product-card[data-id="${pid}"] .btn-compare`).forEach(b => b.classList.remove('active'));
        updateCompareBar();
        if (compareList.length === 0 && bar) bar.classList.remove('visible');
      });
    });
  }

  compareNow && compareNow.addEventListener('click', () => {
    if (compareList.length < 2) { showToast('Select at least 2 plans to compare'); return; }
    buildCompareTable();
    modal && modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  closeBtn && closeBtn.addEventListener('click', () => {
    modal && modal.classList.remove('open');
    document.body.style.overflow = '';
  });
  modal && modal.addEventListener('click', e => {
    if (e.target === modal) { modal.classList.remove('open'); document.body.style.overflow = ''; }
  });
}

function buildCompareTable() {
  const tbody = document.getElementById('compare-tbody');
  if (!tbody) return;
  const selected = PRODUCTS.filter(p => compareList.find(c => c.id === p.id));

  const allFeatures = ['Submit issues', 'Track status', 'Email updates', 'SMS updates',
    'Priority queue', 'Analytics dashboard', 'API access', 'Admin panel',
    'Bulk upload', 'Heatmaps', 'Dedicated support', 'Custom branding'];

  let rows = `
    <tr>
      <th>Plan</th>
      ${selected.map(p => `<th class="plan-name-cell">${p.name}</th>`).join('')}
    </tr>
    <tr>
      <td>Price</td>
      ${selected.map(p => `<td class="price-cell">${p.price === 0 ? 'Free' : '₹' + p.price}${p.suffix || ''}</td>`).join('')}
    </tr>
    <tr>
      <td>Category</td>
      ${selected.map(p => `<td>${p.category}</td>`).join('')}
    </tr>
  `;
  allFeatures.forEach(f => {
    rows += `
      <tr>
        <td>${f}</td>
        ${selected.map(p => `<td>${p.features.includes(f) ? '<span class="check-yes">✓</span>' : '<span class="check-no">—</span>'}</td>`).join('')}
      </tr>
    `;
  });

  tbody.innerHTML = rows;
}

/* ── FAQ ────────────────────────────────────────────────────── */
function initFAQ() {
  document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');
    question && question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
}

/* ── Cart / Add to Plan Buttons ─────────────────────────────── */
function initCartButtons() {
  document.querySelectorAll('.btn-add-plan').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      if (btn.classList.contains('added')) return;
      const originalText = btn.textContent;
      btn.textContent  = 'Adding…';
      btn.disabled     = true;
      setTimeout(() => {
        btn.textContent = '✓ Added';
        btn.classList.add('added');
        btn.disabled = false;
        showToast(`${btn.closest('.product-card')?.dataset.name || 'Plan'} added to your plan!`);
      }, 700);
    });
  });
}

/* ── Mobile Filter Toggle ───────────────────────────────────── */
function initMobileFilterToggle() {
  const toggleBtn = document.getElementById('mobile-filter-btn');
  const sidebar   = document.querySelector('.filter-sidebar');
  if (!toggleBtn || !sidebar) return;
  toggleBtn.addEventListener('click', () => {
    sidebar.classList.toggle('mobile-open');
    toggleBtn.textContent = sidebar.classList.contains('mobile-open') ? '✕ Close Filters' : '⚙ Filters';
  });
}

/* ── Toast Notification ─────────────────────────────────────── */
function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.style.cssText = `
      position: fixed; bottom: 6rem; right: 1.5rem; z-index: 9999;
      background: #1F2937; border: 1px solid rgba(255,255,255,0.1);
      border-radius: 10px; padding: 0.75rem 1.25rem;
      font-size: 0.875rem; color: #F9FAFB;
      box-shadow: 0 10px 40px rgba(0,0,0,0.5);
      transform: translateY(20px); opacity: 0;
      transition: all 0.3s cubic-bezier(0.34,1.56,0.64,1);
      pointer-events: none; max-width: 260px;
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';
  });
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(20px)';
  }, 3000);
}
