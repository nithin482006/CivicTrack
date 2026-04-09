/* ============================================================
   CivicTrack — home.js
   Homepage: Leaflet map, counter animations, testimonial carousel
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Hero Map (Leaflet) ───────────────────────────────────────
  if (document.getElementById('hero-map')) {
    initHeroMap();
  }

  // ── Bento Map (Leaflet) ──────────────────────────────────────
  if (document.getElementById('bento-map')) {
    initBentoMap();
  }

  // ── Counter Animations ───────────────────────────────────────
  initCounters();

  // ── Testimonials Marquee ─────────────────────────────────────
  initTestimonialsMarquee();

  // ── Hero Particles ───────────────────────────────────────────
  initHeroParticles();

  // ── Report Issue Modal ───────────────────────────────────────
  initReportModal();

  // ── Issue type chips ─────────────────────────────────────────
  initIssueTags();

});

/* ── Hero Map ──────────────────────────────────────────────── */
function initHeroMap() {
  const map = L.map('hero-map', {
    center: [12.9716, 77.5946],
    zoom: 13,
    zoomControl: false,
    attributionControl: false,
    dragging: false,
    scrollWheelZoom: false,
    doubleClickZoom: false,
  });

  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    subdomains: 'abcd',
    maxZoom: 19,
  }).addTo(map);

  addIssueMarkers(map, [12.9716, 77.5946]);
  addStatusLegend(map, 'hero-map');
}

/* ── Bento Map ─────────────────────────────────────────────── */
function initBentoMap() {
  const map = L.map('bento-map', {
    center: [12.9790, 77.5950],
    zoom: 12,
    zoomControl: true,
    attributionControl: false,
    scrollWheelZoom: false,
  });

  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    subdomains: 'abcd',
    maxZoom: 19,
  }).addTo(map);

  addIssueMarkers(map, [12.9790, 77.5950], 18);
  addHeatmapCircles(map);
}

/* ── Shared marker data ─────────────────────────────────────── */
const issueData = [
  { lat: 12.9716, lng: 77.5946, type: 'pothole',    status: 'resolved',     label: 'Pothole',        emoji: '🕳️' },
  { lat: 12.9750, lng: 77.5980, type: 'streetlight', status: 'in-progress',  label: 'Streetlight',    emoji: '💡' },
  { lat: 12.9700, lng: 77.5910, type: 'garbage',    status: 'reported',     label: 'Garbage',        emoji: '🗑️' },
  { lat: 12.9780, lng: 77.5960, type: 'pothole',    status: 'reported',     label: 'Pothole',        emoji: '🕳️' },
  { lat: 12.9730, lng: 77.5930, type: 'water',      status: 'in-progress',  label: 'Water Leak',     emoji: '💧' },
  { lat: 12.9760, lng: 77.5970, type: 'garbage',    status: 'resolved',     label: 'Garbage',        emoji: '🗑️' },
  { lat: 12.9805, lng: 77.5990, type: 'streetlight', status: 'resolved',    label: 'Streetlight',    emoji: '💡' },
  { lat: 12.9690, lng: 77.5900, type: 'road',       status: 'reported',     label: 'Road Damage',    emoji: '🚧' },
  { lat: 12.9740, lng: 77.5920, type: 'park',       status: 'in-progress',  label: 'Park Issue',     emoji: '🌳' },
  { lat: 12.9770, lng: 77.5985, type: 'pothole',    status: 'in-progress',  label: 'Pothole',        emoji: '🕳️' },
  { lat: 12.9725, lng: 77.5960, type: 'water',      status: 'resolved',     label: 'Water Leak',     emoji: '💧' },
  { lat: 12.9755, lng: 77.5935, type: 'road',       status: 'reported',     label: 'Road Damage',    emoji: '🚧' },
];

const statusColors = {
  resolved:    '#10B981',
  'in-progress': '#2563EB',
  reported:    '#F59E0B',
};

function addIssueMarkers(map, center, count = 12) {
  const items = issueData.slice(0, count);
  items.forEach(issue => {
    const color = statusColors[issue.status];
    const icon  = L.divIcon({
      className: 'custom-pin',
      html: `
        <div style="
          width:34px; height:34px;
          background: ${color};
          border-radius: 50% 50% 50% 4px;
          transform: rotate(-45deg);
          border: 2px solid rgba(255,255,255,0.3);
          box-shadow: 0 4px 16px ${color}99;
          display: flex; align-items: center; justify-content: center;
          position: relative;
        ">
          <span style="transform: rotate(45deg); font-size: 14px;">${issue.emoji}</span>
        </div>
        <div class="pin-pulse" style="
          position: absolute; top: 0; left: 0;
          width: 34px; height: 34px;
          border-radius: 50%;
          border: 2px solid ${color};
          animation: pulse-ring 2s ease-out infinite;
          opacity: 0.5;
        "></div>
      `,
      iconSize:   [34, 34],
      iconAnchor: [17, 34],
      popupAnchor:[0, -36],
    });

    const popup = L.popup({
      className: 'civic-popup',
      closeButton: false,
      maxWidth: 200,
    }).setContent(`
      <div style="padding:10px 12px; background:#1F2937; border-radius:10px; border:1px solid rgba(255,255,255,0.08);">
        <div style="font-weight:700; font-size:13px; color:#fff; margin-bottom:4px;">${issue.emoji} ${issue.label}</div>
        <div style="display:flex; align-items:center; gap:6px;">
          <span style="width:8px;height:8px;border-radius:50%;background:${color};display:inline-block;"></span>
          <span style="font-size:11px;color:rgba(249,250,251,0.6);text-transform:capitalize;">${issue.status.replace('-', ' ')}</span>
        </div>
      </div>
    `);

    L.marker([issue.lat, issue.lng], { icon })
      .bindPopup(popup)
      .addTo(map);
  });
}

function addHeatmapCircles(map) {
  const hotspots = [
    { lat: 12.9716, lng: 77.5946, radius: 800, color: '#F59E0B', count: 23 },
    { lat: 12.9780, lng: 77.5970, radius: 600, color: '#EF4444', count: 15 },
    { lat: 12.9730, lng: 77.5920, radius: 500, color: '#10B981', count: 8  },
  ];
  hotspots.forEach(h => {
    L.circle([h.lat, h.lng], {
      radius: h.radius,
      color: h.color,
      fillColor: h.color,
      fillOpacity: 0.08,
      weight: 1,
      opacity: 0.3,
    }).addTo(map);
  });
}

function addStatusLegend(map, containerId) {
  // Append legend as floating card via DOM (already in HTML)
}

/* ── Counter Animations ─────────────────────────────────────── */
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        entry.target.dataset.animated = 'true';
        const target   = parseInt(entry.target.dataset.count);
        const suffix   = entry.target.dataset.suffix  || '';
        const duration = parseInt(entry.target.dataset.duration) || 2000;
        window.animateCounter(entry.target, 0, target, duration, suffix);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  counters.forEach(c => observer.observe(c));
}

/* ── Testimonials — Infinite Dual-Column Marquee ────────────── */
function initTestimonialsMarquee() {
  const container = document.getElementById('testimonials-marquee');
  if (!container) return;

  const data = [
    { text: 'Reported a pothole right outside my building and saw action within days! CivicTrack made it incredibly easy.', name: 'Ravi Kumar',   city: 'Bangalore', stars: 5, service: 'Basic Reporting',        initial: 'R' },
    { text: 'The tracking feature keeps me informed at every step. I always know what is happening with my reported issues.', name: 'Anita Sharma', city: 'Delhi',     stars: 5, service: 'SMS Alerts',            initial: 'A' },
    { text: 'Love the map view — it is extremely intuitive. You can see at a glance what is happening across your entire neighbourhood.', name: 'Rahul Mehta',  city: 'Mumbai',    stars: 4, service: 'Geo Heatmaps',           initial: 'R' },
    { text: 'Finally, a platform where citizen voices genuinely matter. The community voting ensures critical issues get prioritized.', name: 'Sneha Iyer',   city: 'Chennai',   stars: 5, service: 'Community Voting',       initial: 'S' },
    { text: 'Duplicate detection is a game-changer. No more fragmented reports for the same pothole — everything consolidated beautifully.', name: 'Arjun Singh',  city: 'Pune',      stars: 4, service: 'Smart Reporting',        initial: 'A' },
    { text: 'As a local community leader, the moderation tools keep our neighbourhood issues organized and actionable at all times.', name: 'Priya Nair',   city: 'Kochi',     stars: 5, service: 'Community Moderation',   initial: 'P' },
    { text: 'The analytics help me understand recurring city issues and present data-backed arguments to the municipal corporation.', name: 'Vikram Patel', city: 'Ahmedabad', stars: 5, service: 'Issue Analytics',        initial: 'V' },
    { text: 'Simple and effective. Even my parents, who are not tech-savvy, can report issues. The UI is just that intuitive.', name: 'Neha Gupta',  city: 'Jaipur',    stars: 4, service: 'Basic Reporting',        initial: 'N' },
    { text: 'The premium features are absolutely worth it. My community has seen a dramatic improvement in issue resolution times.', name: 'Karan Verma',  city: 'Hyderabad', stars: 5, service: 'Priority Reporting',    initial: 'K' },
  ];

  function card(t) {
    const stars = Array.from({ length: 5 }, (_, i) =>
      `<span style="color:${i < t.stars ? '#F59E0B' : 'rgba(255,255,255,0.15)'};font-size:13px">★</span>`
    ).join('');
    return `
      <article class="testimonial-card" aria-label="Testimonial from ${t.name}">
        <div class="testimonial-quote" aria-hidden="true">&ldquo;</div>
        <p class="testimonial-text">${t.text}</p>
        <div class="testimonial-author">
          <div class="testimonial-avatar" aria-hidden="true">${t.initial}</div>
          <div>
            <div class="testimonial-name">${t.name}</div>
            <div class="testimonial-meta">${t.city}</div>
          </div>
          <div class="stars" aria-label="${t.stars} out of 5 stars">${stars}</div>
        </div>
        <span class="testimonial-service">${t.service}</span>
      </article>`;
  }

  const col1 = data.filter((_, i) => i % 2 === 0); // 5 cards — scrolls up
  const col2 = data.filter((_, i) => i % 2 === 1); // 4 cards — scrolls down
  const html1 = [...col1, ...col1].map(card).join('');
  const html2 = [...col2, ...col2].map(card).join('');

  container.innerHTML = `
    <div class="testimonials-marquee">
      <div class="marquee-fade-edge marquee-fade-top"  aria-hidden="true"></div>
      <div class="marquee-fade-edge marquee-fade-bottom" aria-hidden="true"></div>
      <div class="marquee-col marquee-col-up">
        <div class="marquee-inner">${html1}</div>
      </div>
      <div class="marquee-col marquee-col-down">
        <div class="marquee-inner">${html2}</div>
      </div>
    </div>`;
}

/* ── Hero Particles ─────────────────────────────────────────── */
function initHeroParticles() {
  const container = document.querySelector('.hero-particles');
  if (!container) return;
  const count = 18;
  const colors = ['rgba(30,58,138,0.6)', 'rgba(16,185,129,0.4)', 'rgba(245,158,11,0.3)'];
  for (let i = 0; i < count; i++) {
    const span = document.createElement('span');
    const size = Math.random() * 6 + 2;
    span.style.cssText = `
      width: ${size}px; height: ${size}px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      left: ${Math.random() * 100}%;
      top:  ${Math.random() * 100}%;
      --dur:   ${Math.random() * 6 + 4}s;
      --delay: ${Math.random() * 4}s;
      filter: blur(${size > 5 ? 1 : 0}px);
    `;
    container.appendChild(span);
  }
}

/* ── Report Issue Modal ──────────────────────────────────────── */
function initReportModal() {
  const modal    = document.getElementById('report-modal');
  const openBtns = document.querySelectorAll('[data-open-report]');
  const closeBtn = document.getElementById('modal-close');
  const form     = document.getElementById('report-form');
  if (!modal) return;

  const open  = () => { modal.classList.add('open'); document.body.style.overflow = 'hidden'; };
  const close = () => { modal.classList.remove('open'); document.body.style.overflow = ''; };

  openBtns.forEach(btn => btn.addEventListener('click', open));
  closeBtn && closeBtn.addEventListener('click', close);
  modal.addEventListener('click', e => { if (e.target === modal) close(); });

  // Form submit
  form && form.addEventListener('submit', e => {
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled    = true;
    submitBtn.textContent = 'Submitting…';
    setTimeout(() => {
      // Show success
      form.innerHTML = `
        <div style="text-align:center; padding: 2rem 0;">
          <div style="font-size:64px; margin-bottom:1rem; animation: bounce-in 0.5s ease;">✅</div>
          <h3 style="color:#10B981; margin-bottom:0.5rem;">Issue Reported!</h3>
          <p style="color:rgba(249,250,251,0.6); font-size:0.9rem;">Your issue has been submitted and will be reviewed shortly.<br>Reference ID: <strong>#CVT-${Math.floor(Math.random()*90000)+10000}</strong></p>
        </div>
      `;
      setTimeout(close, 3500);
    }, 1500);
  });

  // Location auto-detect
  const locBtn = document.getElementById('detect-location');
  locBtn && locBtn.addEventListener('click', () => {
    locBtn.textContent = '📍 Detecting…';
    navigator.geolocation?.getCurrentPosition(
      pos => {
        const locInput = document.getElementById('issue-location');
        if (locInput) locInput.value = `${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`;
        locBtn.textContent = '✓ Location detected';
        locBtn.style.color = '#10B981';
      },
      () => {
        const locInput = document.getElementById('issue-location');
        if (locInput) locInput.value = 'Bangalore, Karnataka, India';
        locBtn.textContent = '✓ Location set';
        locBtn.style.color = '#10B981';
      }
    );
  });
}

/* ── Issue type chips ───────────────────────────────────────── */
function initIssueTags() {
  document.querySelectorAll('.issue-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.issue-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const typeInput = document.getElementById('issue-type');
      if (typeInput) typeInput.value = chip.dataset.type;
    });
  });
}
